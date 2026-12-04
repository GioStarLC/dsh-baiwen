import React from 'react'
import { TOTAL, progressOf } from '../core/logic.js'
import { Desk, ModalHost, Popover, Toast } from './pages.jsx'
import { cx } from './primitives.jsx'

function useRuntime(runtime) {
  return React.useSyncExternalStore(runtime.subscribe, runtime.getSnapshot, runtime.getSnapshot)
}

export function App({ runtime }) {
  const state = useRuntime(runtime)
  if (!state.ready) return null
  return (
    <div className="bw-scope">
      {state.deskOpen ? <Desk runtime={runtime} state={state} /> : null}
      {state.popoverOpen ? <Popover runtime={runtime} state={state} /> : null}
      {state.modal ? <ModalHost runtime={runtime} state={state} /> : null}
      <Toast toast={state.toast} />
    </div>
  )
}

export function Chip({ runtime }) {
  const state = useRuntime(runtime)
  const subject = runtime.activeSubject()
  const progress = subject ? progressOf(subject) : null
  const percentage = progress ? Math.round((progress.answered / TOTAL) * 100) : 0
  return (
    <span className="bw-chip-scope">
      <button
        type="button"
        className={cx('bw-entry', state.popoverOpen && 'open')}
        aria-expanded={state.popoverOpen}
        aria-haspopup="dialog"
        title={subject ? `百问 · ${subject.name} ${progress.answered}/${TOTAL}` : '百问 · 还没添加标的'}
        onClick={(event) => {
          const rect = event.currentTarget.getBoundingClientRect()
          runtime.togglePopover({ left: rect.left, top: rect.top, width: rect.width, height: rect.height })
        }}
      >
        <span className="bw-entry-ring" style={{ '--p': percentage }} />
        <b>百问</b>
        <span className="n">{progress ? `${progress.answered}/${TOTAL}` : '+'}</span>
      </button>
    </span>
  )
}
