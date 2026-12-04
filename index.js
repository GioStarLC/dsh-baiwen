/**
 * dsh-baiwen — Host half.
 *
 * The browser half owns the 100-question workflow; this half keeps one
 * durable JSON record in the profile directory and serves it over a
 * loopback-only route. localStorage is the instant cache; the file survives
 * app restarts even though the web GUI changes its loopback port.
 *
 * Safety rules:
 * - loopback requests only;
 * - JSON content type is the CSRF gate;
 * - an allowlist-shaped store is written, never an arbitrary payload;
 * - a stale write is refused with the current record (revision fence);
 * - writes are atomic (temp file + rename).
 *
 * @module dsh-baiwen
 */
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { homedir } from 'node:os'

export const name = 'dsh-baiwen'
export const inject = ['webServer']

const API_PREFIX = '/dsh-baiwen'
export const STORE_FILE = 'baiwen-store.json'
const STORE_VERSION = 1
const BODY_LIMIT_BYTES = 1024 * 1024
const MAX_SUBJECTS = 100
const MAX_TEXT = 4000

function dshHome() {
  const override = process.env.DSH_HOME
  return override !== undefined && override.trim() !== '' ? override : join(homedir(), '.dsh')
}

function argvProfile() {
  const argv = process.argv
  for (let index = 0; index < argv.length; index += 1) {
    const value = argv[index]
    if (value === '--profile') {
      const next = argv[index + 1]
      if (typeof next === 'string' && next.trim() !== '' && !next.startsWith('-')) return next.trim()
      return undefined
    }
    if (typeof value === 'string' && value.startsWith('--profile=')) {
      const next = value.slice('--profile='.length).trim()
      return next === '' ? undefined : next
    }
  }
  return undefined
}

function fromFileUrl(value) {
  if (!value.startsWith('file://')) return value
  try {
    return fileURLToPath(value)
  } catch {
    return value
  }
}

function profileDirOf(ctx) {
  try {
    const loader = ctx?.get?.('loader')
    if (loader !== undefined && typeof loader.entries === 'function') {
      for (const entry of loader.entries()) {
        const options = entry?.options ?? {}
        if (options.name !== 'cordis:include') continue
        const config = options.config
        if (config === null || typeof config !== 'object') continue
        const path = config.path
        if (typeof path !== 'string' || !path.includes('cordis.yml')) continue
        return dirname(fromFileUrl(path))
      }
    }
  } catch {
    /* loader absent: fall back to the default location */
  }
  return join(dshHome(), 'profiles', argvProfile() ?? 'web')
}

export function storePathOf(ctx) {
  return join(profileDirOf(ctx), STORE_FILE)
}

function text(value, max = MAX_TEXT) {
  if (value === null || value === undefined) return ''
  return String(value).slice(0, max)
}

function iso(value) {
  if (typeof value !== 'string' || value.trim() === '') return null
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date.toISOString()
}

function plain(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value) ? value : undefined
}

const VERDICTS = new Set(['yes', 'no', 'unsure', 'na'])
const CONFIDENCE = new Set(['high', 'medium', 'low'])
const DECISION_STATUS = new Set(['draft', 'recorded', 'abandoned'])

function pickAnswer(value) {
  const source = plain(value)
  if (source === undefined || !VERDICTS.has(source.verdict)) return undefined
  return {
    verdict: source.verdict,
    note: text(source.note, 4000),
    evidence: text(source.evidence, 600),
    confidence: CONFIDENCE.has(source.confidence) ? source.confidence : 'medium',
    flagNote: text(source.flagNote, 2000),
    updatedAt: iso(source.updatedAt) ?? new Date().toISOString(),
  }
}

function pickDecision(value, depth = 0) {
  const source = plain(value) ?? {}
  const sells = Array.isArray(source.sellRules) ? source.sellRules.slice(0, 3).map((rule) => text(rule, 500)) : []
  while (sells.length < 3) sells.push('')
  const checks = Array.isArray(source.finalChecks) ? source.finalChecks.slice(0, 3).map(Boolean) : []
  while (checks.length < 3) checks.push(false)
  return {
    thesis: text(source.thesis, 4000),
    maxPrice: text(source.maxPrice, 40),
    positionPct: Math.max(0, Math.min(100, Number(source.positionPct) || 0)),
    worstCase: text(source.worstCase, 1000),
    sellRules: sells,
    counterView: text(source.counterView, 4000),
    finalChecks: checks,
    status: DECISION_STATUS.has(source.status) ? source.status : 'draft',
    recordedAt: iso(source.recordedAt),
    previousDecision: depth < 1 && source.previousDecision ? pickDecision(source.previousDecision, depth + 1) : null,
  }
}

function pickSubject(value) {
  const source = plain(value)
  if (source === undefined) return undefined
  const code = text(source.code, 8).replace(/\D/g, '').slice(0, 6)
  if (code.length !== 6) return undefined
  const answers = {}
  const rawAnswers = plain(source.answers) ?? {}
  for (const key of Object.keys(rawAnswers)) {
    if (!/^q\d{2,3}$/.test(key)) continue
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') continue
    const answer = pickAnswer(rawAnswers[key])
    if (answer !== undefined) answers[key] = answer
  }
  return {
    id: text(source.id, 80) || `s-${code}`,
    code,
    name: text(source.name, 40) || code,
    tags: Array.isArray(source.tags) ? source.tags.slice(0, 8).map((tag) => text(tag, 20)).filter(Boolean) : [],
    demo: source.demo === true,
    createdAt: iso(source.createdAt) ?? new Date().toISOString(),
    updatedAt: iso(source.updatedAt) ?? new Date().toISOString(),
    fullAt: iso(source.fullAt),
    lastQuestionId: typeof source.lastQuestionId === 'string' && /^q\d{2,3}$/.test(source.lastQuestionId) ? source.lastQuestionId : null,
    answers,
    decision: pickDecision(source.decision),
  }
}

export function pickStore(value) {
  const source = plain(value)
  if (source === undefined) return undefined
  if (!Array.isArray(source.subjects)) return undefined
  const subjects = source.subjects.slice(0, MAX_SUBJECTS).map(pickSubject).filter(Boolean)
  const settings = plain(source.settings) ?? {}
  const cooldown = [0, 12, 24].includes(Number(settings.cooldownHours)) ? Number(settings.cooldownHours) : 24
  const ui = plain(source.ui) ?? {}
  const store = {
    version: STORE_VERSION,
    revision: 0,
    subjects,
    settings: { cooldownHours: cooldown },
    ui: {
      demoSeeded: ui.demoSeeded === true,
      activeId: typeof ui.activeId === 'string' ? text(ui.activeId, 80) : null,
    },
  }
  if (Number.isInteger(source.revision) && source.revision > 0) store.revision = source.revision
  return store
}

export function readStore(ctx) {
  const path = storePathOf(ctx)
  if (!existsSync(path)) return { store: undefined, path }
  try {
    const parsed = JSON.parse(readFileSync(path, 'utf8'))
    const store = pickStore(parsed)
    return { store, path }
  } catch (error) {
    return { store: undefined, path, error: String(error?.message ?? error) }
  }
}

export function writeStore(ctx, value) {
  const store = pickStore(value)
  if (store === undefined) throw new Error('store must be a JSON object with a subjects array')
  const current = readStore(ctx)
  store.revision = (current.store?.revision ?? 0) + 1
  store.savedAt = new Date().toISOString()
  const path = storePathOf(ctx)
  mkdirSync(dirname(path), { recursive: true })
  const temporary = `${path}.tmp`
  writeFileSync(temporary, `${JSON.stringify(store, null, 2)}\n`, 'utf8')
  renameSync(temporary, path)
  return store
}

function isLoopback(req) {
  const address = req?.socket?.remoteAddress ?? ''
  return (
    address === '127.0.0.1' ||
    address === '::1' ||
    address === '::ffff:127.0.0.1' ||
    address.startsWith('127.')
  )
}

function sendJson(res, status, value) {
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
  })
  res.end(JSON.stringify(value))
}

async function readJsonBody(req, limit = BODY_LIMIT_BYTES) {
  const chunks = []
  let total = 0
  for await (const chunk of req) {
    total += chunk.length
    if (total > limit) throw new Error('request body too large')
    chunks.push(chunk)
  }
  const raw = Buffer.concat(chunks).toString('utf8')
  if (raw.trim() === '') return {}
  try {
    return JSON.parse(raw)
  } catch (error) {
    throw new Error(`request body is not valid JSON: ${String(error?.message ?? error)}`)
  }
}

function routeOf(url) {
  const path = typeof url === 'string' ? url.split('?')[0] : ''
  const rest = path.startsWith(API_PREFIX) ? path.slice(API_PREFIX.length) : path
  return rest === '' ? '/' : rest.replace(/\/+$/u, '') || '/'
}

export function apply(ctx) {
  const handler = async (req, res) => {
    if (!isLoopback(req)) {
      sendJson(res, 403, { error: 'loopback requests only' })
      return
    }
    const route = routeOf(req?.url)
    try {
      if (route === '/store' && (req.method === 'GET' || req.method === 'HEAD')) {
        const { store, path } = readStore(ctx)
        sendJson(res, 200, { ok: true, store: store ?? null, path })
        return
      }
      if (route === '/store' && req.method === 'POST') {
        const contentType = req.headers?.['content-type']
        if (typeof contentType !== 'string' || !/^application\/json(?:\s*;|$)/i.test(contentType)) {
          sendJson(res, 415, { error: 'content-type must be application/json' })
          return
        }
        const body = await readJsonBody(req)
        const value = body?.store ?? body
        const base = body?.baseRevision
        if (typeof base === 'number' && Number.isFinite(base)) {
          const current = readStore(ctx)
          if (current.store !== undefined && base !== (current.store.revision ?? 0)) {
            sendJson(res, 409, {
              ok: false,
              error: 'conflict',
              store: current.store,
              path: current.path,
            })
            return
          }
        }
        const store = writeStore(ctx, value)
        sendJson(res, 200, { ok: true, store, path: storePathOf(ctx) })
        return
      }
      sendJson(res, 404, { error: `unknown route ${route}` })
    } catch (error) {
      sendJson(res, 400, { error: String(error?.message ?? error) })
    }
  }

  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'prefix',
        path: API_PREFIX,
        handler,
      }),
    'dsh-baiwen: durable store API',
  )
}

export default { name, inject, apply }
