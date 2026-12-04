import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const home = await mkdtemp(join(tmpdir(), 'baiwen-host-'))
process.env.DSH_HOME = home
const { apply, pickStore } = await import('../index.js')

function makeCtx() {
  const registrations = []
  const ctx = {
    get: () => undefined,
    effect: (fn) => fn(),
    webServer: {
      register: (options) => {
        registrations.push(options)
        return () => {}
      },
    },
  }
  apply(ctx)
  return { registrations, handler: registrations[0].handler }
}

function request({ method = 'GET', url = '/dsh-baiwen/store', body, headers = {}, address = '127.0.0.1' } = {}) {
  const chunks = body === undefined ? [] : [Buffer.from(body)]
  return {
    method,
    url,
    headers,
    socket: { remoteAddress: address },
    async *[Symbol.asyncIterator]() {
      for (const chunk of chunks) yield chunk
    },
  }
}

function response() {
  let status = 0
  let text = ''
  const headers = {}
  return {
    writeHead(code, values = {}) {
      status = code
      Object.assign(headers, values)
    },
    end(value = '') {
      text = String(value)
    },
    get status() { return status },
    get body() { return text },
    get headers() { return headers },
  }
}

async function call(handler, options) {
  const res = response()
  await handler(request(options), res)
  return { status: res.status, body: JSON.parse(res.body) }
}

function sampleStore() {
  return {
    version: 1,
    subjects: [
      {
        id: 's-601899-demo',
        code: '601899',
        name: '紫金矿业',
        tags: ['黄金', '铜'],
        demo: true,
        lastQuestionId: 'q22',
        answers: {
          q22: { verdict: 'yes', note: '示例', evidence: '示例', confidence: 'medium', flagNote: '', updatedAt: new Date().toISOString() },
        },
        decision: { thesis: '示例', maxPrice: '18.5', positionPct: 6, worstCase: '示例', sellRules: ['a', 'b', 'c'], counterView: '示例', finalChecks: [true, false, false], status: 'draft' },
      },
    ],
    settings: { cooldownHours: 24 },
    ui: { demoSeeded: true, activeId: 's-601899-demo' },
  }
}

test('host store route: revision, sanitize and guards', async () => {
  const { handler, registrations } = makeCtx()
  assert.equal(registrations.length, 1)
  assert.equal(registrations[0].path, '/dsh-baiwen')

  let result = await call(handler)
  assert.equal(result.status, 200)
  assert.equal(result.body.store, null)

  result = await call(handler, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ store: sampleStore(), baseRevision: 0 }),
  })
  assert.equal(result.status, 200)
  assert.equal(result.body.store.revision, 1)
  assert.equal(result.body.store.subjects[0].lastQuestionId, 'q22')
  assert.equal(result.body.store.subjects[0].answers.q22.verdict, 'yes')
  assert.equal(result.body.store.subjects[0].decision.finalChecks.length, 3)

  result = await call(handler, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ store: sampleStore(), baseRevision: 1 }),
  })
  assert.equal(result.status, 200)
  assert.equal(result.body.store.revision, 2)

  result = await call(handler, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ store: sampleStore(), baseRevision: 1 }),
  })
  assert.equal(result.status, 409)
  assert.equal(result.body.error, 'conflict')
  assert.equal(result.body.store.revision, 2)

  result = await call(handler, {
    method: 'POST',
    headers: { 'content-type': 'text/plain' },
    body: JSON.stringify({ store: sampleStore() }),
  })
  assert.equal(result.status, 415)

  result = await call(handler, { address: '10.0.0.1' })
  assert.equal(result.status, 403)

  result = await call(handler, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: '{not json',
  })
  assert.equal(result.status, 400)

  result = await call(handler, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ store: { version: 1 }, baseRevision: 2 }),
  })
  assert.equal(result.status, 400)
})

test('pickStore drops foreign keys and caps the shape', () => {
  const picked = pickStore({
    revision: 9,
    evil: 'x',
    subjects: [{ code: '601899', name: '紫金矿业', __proto__: { polluted: true }, answers: { q01: { verdict: 'yes', note: 'n' } } }],
    settings: { cooldownHours: 12 },
    ui: { demoSeeded: true, activeId: 's-1' },
  })
  assert.equal(picked.revision, 9)
  assert.equal(picked.subjects[0].lastQuestionId, null)
  assert.equal(picked.settings.cooldownHours, 12)
  assert.equal(Object.hasOwn(picked, 'evil'), false)
  assert.equal(Object.hasOwn(picked.subjects[0], 'polluted'), false)
})

test.after(async () => {
  await rm(home, { recursive: true, force: true })
})
