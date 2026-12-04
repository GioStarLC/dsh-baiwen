import React from 'react'
import { createRoot } from 'react-dom/client'
import { createRuntime } from './runtime.js'
import { App, Chip } from './ui/app.jsx'
import { installStyles } from './ui/styles.js'

installStyles()

const storage = {
  get: () => globalThis.localStorage?.getItem('dsh-baiwen:demo-store') ?? null,
  set: (value) => globalThis.localStorage?.setItem('dsh-baiwen:demo-store', value),
  remove: () => globalThis.localStorage?.removeItem('dsh-baiwen:demo-store'),
}

const runtime = createRuntime({
  storage,
  transport: {
    get: async () => null,
    post: async (store) => ({ ok: true, store }),
  },
})

createRoot(document.getElementById('demo-overlay')).render(<App runtime={runtime} />)
createRoot(document.getElementById('demo-chip')).render(<Chip runtime={runtime} />)

runtime.boot().then(() => {
  setTimeout(() => runtime.openDesk('library'), 120)
})

window.__dshBaiwenDemo = runtime
window.baiwenOpen = () => runtime.openDesk('library')
window.baiwenReset = () => {
  storage.remove()
  window.location.reload()
}
