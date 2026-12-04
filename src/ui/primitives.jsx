import React from 'react'
import {
  QUESTIONS,
  QUESTION_BY_ID,
  SECTIONS,
  answerStatus,
  formatDate,
  formatTime,
} from '../core/logic.js'

export const e = React.createElement
export const cx = (...parts) => parts.filter(Boolean).join(' ')

const ICON_PATHS = {
  search: ['M11 4.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13z', 'M16.2 16.2L21 21'],
  plus: ['M12 5v14', 'M5 12h14'],
  sliders: ['M4 7h9', 'M17 7h3', 'M4 17h3', 'M11 17h9', 'M15 5v4', 'M9 15v4'],
  close: ['M6 6l12 12', 'M18 6L6 18'],
  left: ['M14.5 5.5L8 12l6.5 6.5'],
  right: ['M9.5 5.5L16 12l-6.5 6.5'],
  down: ['M6 9l6 6 6-6'],
  link: [
    'M10.5 13.5a4 4 0 0 0 5.7 0l2.4-2.4a4 4 0 0 0-5.7-5.7L11.6 6.7',
    'M13.5 10.5a4 4 0 0 0-5.7 0l-2.4 2.4a4 4 0 0 0 5.7 5.7l1.3-1.3',
  ],
  spark: [
    'M12 3.5l1.5 5.2 5.2 1.5-5.2 1.5L12 17l-1.5-5.3L5.3 10.2l5.2-1.5L12 3.5z',
    'M18.5 16.5l.7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7.7-2.3z',
  ],
  check: ['M5 12.5l4.5 4.5L19 7'],
  alert: ['M12 4l9 15.5H3L12 4z', 'M12 9.5v4', 'M12 16.5v.1'],
  lock: ['M6 10h12v10H6z', 'M8 10V7.5a4 4 0 0 1 8 0V10'],
  more: ['M5 12h.01', 'M12 12h.01', 'M19 12h.01'],
  doc: ['M6 3.5h8l4 4V20.5H6z', 'M14 3.5v4h4', 'M9 12h6', 'M9 15.5h6'],
  grid: ['M4 4h6v6H4z', 'M14 4h6v6h-6z', 'M4 14h6v6H4z', 'M14 14h6v6h-6z'],
  arrow: ['M5 12h13', 'M13 6.5l5.5 5.5L13 17.5'],
  upRight: ['M7 17L17 7', 'M9 7h8v8'],
  trash: ['M4 7h16', 'M9 7V5h6v2', 'M6 7l1 14h10l1-14'],
  refresh: ['M20 12a8 8 0 1 1-2.3-5.6', 'M20 4v5h-5'],
  download: ['M12 3v12', 'M7 10l5 5 5-5', 'M4 21h16'],
  book: [
    'M4 5.5h6a2.5 2.5 0 0 1 2.5 2.5v11A2.5 2.5 0 0 0 10 16.5H4z',
    'M20 5.5h-6A2.5 2.5 0 0 0 11.5 8v11a2.5 2.5 0 0 1 2.5-2.5h6z',
  ],
  clock: ['M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16z', 'M12 7.5V12l3 2'],
}

export function Icon({ name, size = 16, className }) {
  const paths = ICON_PATHS[name] ?? ICON_PATHS.doc
  return (
    <svg
      className={cx('bw-icon', className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={name === 'more' ? 3 : 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths.map((d, index) => (
        <path key={index} d={d} />
      ))}
    </svg>
  )
}

export function Ring({ value, size = 46, label, full = false }) {
  const percentage = Math.max(0, Math.min(100, Number(value) || 0))
  const isFull = full || percentage >= 100
  return (
    <div
      className={cx('bw-ring', isFull && 'full')}
      style={{ '--p': percentage, '--size': `${size}px` }}
    >
      <span>{label ?? percentage}</span>
    </div>
  )
}

export function Dots({ on = 0, total = 10, large = false }) {
  const items = []
  for (let index = 0; index < total; index += 1) {
    items.push(<i key={index} className={index < on ? 'on' : ''} />)
  }
  return <div className={cx('bw-dots', large && 'large')}>{items}</div>
}

export function StatusChip({ status }) {
  return <span className={cx('bw-chip', status.className)}>{status.label}</span>
}

export function MiniGrid({ subject }) {
  const answers = subject?.answers ?? {}
  return (
    <div className="bw-mini-grid">
      {QUESTIONS.map((question) => {
        const status = answerStatus(question, answers[question.id])
        const cls = status === 'ev' ? 'deep' : status === 'flag' ? 'warm' : status === 'ans' || status === 'na' || status === 'draft' ? 'on' : ''
        return <i key={question.id} className={cls} title={`${question.id} ${question.text}`} />
      })}
    </div>
  )
}

export function SectionStrip({ progress }) {
  const sections = progress?.sections ?? SECTIONS.map(() => ({ answered: 0 }))
  return (
    <div className="bw-strip">
      {sections.map((section, index) => (
        <i key={index} style={{ '--h': `${Math.round(((section.answered ?? 0) / 10) * 100)}%` }} />
      ))}
    </div>
  )
}

export function MapGrid({ subject, currentId, onPick }) {
  const answers = subject?.answers ?? {}
  return (
    <div className="bw-map">
      {SECTIONS.map((section, row) => (
        <div className={cx('bw-map-row', currentId && QUESTION_BY_ID[currentId]?.section === row && 'current')} key={section.id}>
          <span className="bw-idx">{String(row + 1).padStart(2, '0')}</span>
          <span className="bw-nm">{section.name}</span>
          {QUESTIONS.filter((question) => question.section === row).map((question) => {
            const status = answerStatus(question, answers[question.id])
            return (
              <button
                key={question.id}
                type="button"
                className={cx('bw-cell', status !== 'empty' && status, question.id === currentId && 'now')}
                title={`${question.id} · ${question.text}`}
                aria-label={`${question.id} ${question.text}`}
                onClick={() => onPick(question.id)}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}

export function Menu({ children, label = '更多' }) {
  const [open, setOpen] = React.useState(false)
  const ref = React.useRef(null)
  React.useEffect(() => {
    if (!open) return undefined
    const close = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [open])
  return (
    <span className="bw-menu-wrap" ref={ref}>
      <button type="button" className="bw-icon-btn" aria-label={label} aria-haspopup="menu" onClick={() => setOpen((value) => !value)}>
        <Icon name="more" size={16} />
      </button>
      {open ? (
        <span className="bw-menu" role="menu">
          {React.Children.map(children, (child) =>
            React.isValidElement(child)
              ? React.cloneElement(child, {
                  onClick: (event) => {
                    setOpen(false)
                    child.props.onClick?.(event)
                  },
                })
              : child,
          )}
        </span>
      ) : null}
    </span>
  )
}

export function EmptyState({ title, text, action, onAction }) {
  return (
    <div className="bw-empty">
      <div>
        <div className="mark">
          <Icon name="book" size={24} />
        </div>
        <h3>{title}</h3>
        <p>{text}</p>
        {action ? (
          <button type="button" className="bw-btn bw-btn-primary" onClick={onAction}>
            {action}
          </button>
        ) : null}
      </div>
    </div>
  )
}

export function SyncNote({ state, runtime, compact = false }) {
  if (!state.error) {
    if (compact) {
      return (
        <div className="bw-saved">
          <span className="bw-dot" />
          {state.saving ? '保存中…' : '已自动保存'}
        </div>
      )
    }
    return (
      <div className="bw-rail-foot">
        <span className="bw-dot" />
        <span>本地档案</span>
        <span>{state.saving ? '保存中…' : `已保存 ${formatTime(new Date())}`}</span>
      </div>
    )
  }
  return (
    <div className="bw-sync error">
      {state.error}
      <span className="act" onClick={() => runtime.reloadFromHost()}>
        重新载入
      </span>
    </div>
  )
}

export function formatShortDate(value) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  const now = new Date()
  if (formatDate(date) === formatDate(now)) return `今天 ${formatTime(date)}`
  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)
  if (formatDate(date) === formatDate(yesterday)) return `昨天 ${formatTime(date)}`
  return formatDate(date)
}

