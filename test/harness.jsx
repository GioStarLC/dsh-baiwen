import React from 'react'
import { createRoot } from 'react-dom/client'

const status = document.getElementById('status')
const log = (...parts) => {
  const line = document.createElement('div')
  line.textContent = parts.join(' ')
  status.appendChild(line)
}

window.__ModuleLoader__ = {
  load({ id, factory }) {
    try {
      const exports = factory((name) => {
        if (name === 'react') return React
        throw new Error(`unexpected require: ${name}`)
      })
      window.__plugin = exports
      log('loaded', id, Object.keys(exports).join(','))
    } catch (error) {
      log('factory error', error.message)
      console.error(error)
    }
  },
}

const realFetch = window.fetch.bind(window)
window.fetch = async (url, options) => {
  if (String(url).includes('/dsh-baiwen/store')) {
    if (options?.method === 'POST') {
      const body = JSON.parse(options.body)
      return new Response(JSON.stringify({ ok: true, store: { ...body.store, revision: 1 }, path: '/tmp/baiwen-store.json' }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      })
    }
    return new Response(JSON.stringify({ ok: true, store: null, path: '/tmp/baiwen-store.json' }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    })
  }
  return realFetch(url, options)
}

async function main() {
  localStorage.clear()
  const code = await (await realFetch('/client.js')).text()
  ;(0, eval)(code)
  const plugin = window.__plugin
  if (!plugin) return
  const slots = []
  const cleanups = []
  const ctx = {
    effect(fn) {
      const disposer = fn()
      cleanups.push(disposer)
      return disposer
    },
    slots: {
      inject(name, callback) {
        const registration = callback()
        slots.push({ name, registration })
        return () => {}
      },
      register(options, Component) {
        return { options, Component }
      },
    },
  }
  try {
    plugin.apply(ctx)
    log('applied', plugin.name, JSON.stringify(plugin.inject))
  } catch (error) {
    log('apply error', error.message)
    console.error(error)
    return
  }
  const overlay = slots.find((slot) => slot.name === 'shell.overlay')?.registration.Component
  const chip = slots.find((slot) => slot.name === 'conversation.input.left')?.registration.Component
  const bridge = slots.find((slot) => slot.name === 'conversation.input.overlay')?.registration.Component
  log('slots', slots.map((slot) => slot.name).join(','))
  log('components', `overlay=${Boolean(overlay)}`, `chip=${Boolean(chip)}`, `bridge=${Boolean(bridge)}`)
  if (chip) createRoot(document.getElementById('chip-root')).render(React.createElement(chip))
  if (overlay) createRoot(document.getElementById('chrome-root')).render(React.createElement(overlay))
  setTimeout(() => window.__dshBaiwen?.openDesk('library'), 400)
  document.getElementById('open').onclick = () => window.__dshBaiwen?.openDesk('library')
}

main().catch((error) => {
  log('main error', error.message)
  console.error(error)
})
window.addEventListener('error', (event) => log('window error', event.message))
