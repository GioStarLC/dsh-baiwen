/**
 * dsh-baiwen — DSH client half.
 *
 * The UI is shared with the standalone demo (`src/demo.jsx`). This file only
 * wires it to DSH: the composer chip, the full-screen desk, the composer
 * bridge used by “问 DSH”, and the durable profile store.
 */
import React from 'react'
import { createRuntime } from './runtime.js'
import { App, Chip } from './ui/app.jsx'
import { installStyles } from './ui/styles.js'

export const name = 'dsh-baiwen'
export const inject = ['slots']

const STORE_ROUTE = '/dsh-baiwen/store'

async function getStore() {
  const response = await fetch(STORE_ROUTE, { cache: 'no-store', credentials: 'same-origin' })
  if (!response.ok) throw new Error(`store GET ${response.status}`)
  return response.json()
}

async function postStore(store, baseRevision) {
  const response = await fetch(STORE_ROUTE, {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ store, baseRevision }),
  })
  const body = await response.json().catch(() => ({}))
  if (response.status === 409) return { ok: false, error: 'conflict', store: body.store }
  if (!response.ok) throw new Error(body.error ?? `store POST ${response.status}`)
  return body
}

function makeOverlay(runtime) {
  return function BaiwenOverlay() {
    return <App runtime={runtime} />
  }
}

function makeChip(runtime) {
  return function BaiwenChip() {
    return <Chip runtime={runtime} />
  }
}

function makeComposerBridge(runtime) {
  return function BaiwenComposerBridge(props) {
    const inputActions = props?.inputActions
    const useInput = props?.useInput
    const latest = React.useRef(undefined)
    if (typeof useInput === 'function') {
      latest.current = useInput((snapshot) => snapshot)
    }
    React.useEffect(() => {
      const handle = {
        setDraft: typeof inputActions?.setDraft === 'function' ? (value) => inputActions.setDraft(value) : undefined,
        readDraft: () => latest.current?.draft ?? '',
      }
      runtime.attachComposer(handle)
      return () => runtime.detachComposer(handle)
    }, [inputActions])
    return null
  }
}

export function apply(ctx) {
  const runtime = createRuntime({
    transport: { get: getStore, post: postStore },
  })

  ctx.effect(() => installStyles(), 'dsh-baiwen: styles')

  const Overlay = makeOverlay(runtime)
  ctx.effect(
    () => ctx.slots.inject('shell.overlay', () => ctx.slots.register({ name: 'shell.overlay', id: name, order: 45 }, Overlay)),
    'dsh-baiwen: overlay',
  )

  const ChipView = makeChip(runtime)
  ctx.effect(
    () => ctx.slots.inject('conversation.input.left', () => ctx.slots.register({ name: 'conversation.input.left', id: name, order: 60 }, ChipView)),
    'dsh-baiwen: composer chip',
  )

  const Bridge = makeComposerBridge(runtime)
  ctx.effect(
    () => ctx.slots.inject('conversation.input.overlay', () => ctx.slots.register({ name: 'conversation.input.overlay', id: name, order: 70 }, Bridge)),
    'dsh-baiwen: composer bridge',
  )

  window.__dshBaiwen = runtime
  runtime.boot()

  ctx.effect(
    () => () => {
      runtime.dispose()
      if (window.__dshBaiwen === runtime) delete window.__dshBaiwen
    },
    'dsh-baiwen: teardown',
  )
}

export default { name, inject, apply }
