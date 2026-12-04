import { QUESTIONS, QUESTION_BY_ID, TOTAL, SECTIONS } from './questions.js'

export { QUESTIONS, QUESTION_BY_ID, TOTAL, SECTIONS }

export const VERDICTS = [
  { id: 'yes', label: '是', key: '1' },
  { id: 'no', label: '否', key: '2' },
  { id: 'unsure', label: '不确定', key: '3' },
  { id: 'na', label: '不适用', key: '4' },
]

export const CONFIDENCE = [
  { id: 'high', label: '高' },
  { id: 'medium', label: '中' },
  { id: 'low', label: '低' },
]

export const MAX_NA = 10
export const FINAL_CHECKS = [
  '如果明天跌 10%，我还会买吗？',
  '这笔钱 3 年内不用吗？',
  '我是在买“看懂”，还是在买“上涨”？',
]

export function verdictLabel(id) {
  return VERDICTS.find((v) => v.id === id)?.label ?? '未答'
}

export function answerComplete(question, answer) {
  if (question === undefined) return false
  if (answer === undefined || answer === null) return false
  if (!VERDICTS.some((v) => v.id === answer.verdict)) return false
  if (question.requiresNote && String(answer.note ?? '').trim() === '') return false
  return true
}

export function answerIsRedFlag(question, answer) {
  if (question === undefined || question.badAnswer === null || question.badAnswer === undefined) return false
  return answer?.verdict === question.badAnswer
}

/**
 * The cell state of the 100 map.
 *
 * - `empty`  no verdict yet
 * - `draft`  a verdict exists but a required note is still empty
 * - `flag`   the answer is the question's bad answer
 * - `na`     answered as not applicable
 * - `ev`     complete and carries a note or a source
 * - `ans`    complete without evidence
 */
export function answerStatus(question, answer) {
  if (answer === undefined || answer === null || !VERDICTS.some((v) => v.id === answer.verdict)) return 'empty'
  if (answerIsRedFlag(question, answer)) return 'flag'
  if (!answerComplete(question, answer)) return 'draft'
  if (answer.verdict === 'na') return 'na'
  if (String(answer.note ?? '').trim() !== '' || String(answer.evidence ?? '').trim() !== '') return 'ev'
  return 'ans'
}

export function progressOf(subject) {
  const answers = subject?.answers ?? {}
  const sections = SECTIONS.map((section, index) => ({
    ...section,
    index,
    total: 10,
    answered: 0,
    flags: 0,
    evidence: 0,
  }))
  let answered = 0
  let evidence = 0
  let unsure = 0
  let na = 0
  let drafts = 0
  let flags = 0
  const requiredMissing = []
  const flagList = []

  for (const question of QUESTIONS) {
    const answer = answers[question.id]
    const status = answerStatus(question, answer)
    const section = sections[question.section]
    if (status === 'draft') drafts += 1
    if (status === 'flag') {
      section.flags += 1
      flags += 1
      flagList.push({ question, answer })
      // A flagged answer still counts as answered only when it is complete.
      if (answerComplete(question, answer)) {
        answered += 1
        section.answered += 1
      }
      continue
    }
    if (status === 'empty') continue
    if (!answerComplete(question, answer)) continue
    answered += 1
    section.answered += 1
    if (status === 'ev') {
      evidence += 1
      section.evidence += 1
    }
    if (answer.verdict === 'na') na += 1
    if (answer.verdict === 'unsure') unsure += 1
  }

  // A verdict without the note a question demands stays out of `answered`;
  // list it separately so the gate can say exactly which questions are short.
  for (const question of QUESTIONS) {
    if (!question.requiresNote) continue
    const answer = answers[question.id]
    if (answer?.verdict && String(answer.note ?? '').trim() === '') requiredMissing.push(question.id)
  }

  return {
    total: TOTAL,
    answered,
    evidence,
    unsure,
    na,
    drafts,
    flags,
    flagList,
    requiredMissing,
    sections,
    remaining: Math.max(0, TOTAL - answered),
    isFull: answered === TOTAL && na <= MAX_NA && requiredMissing.length === 0,
  }
}

export function redFlagsOf(subject) {
  const answers = subject?.answers ?? {}
  return QUESTIONS
    .filter((q) => answerIsRedFlag(q, answers[q.id]))
    .map((question) => ({
      question,
      answer: answers[question.id],
      explanation: String(answers[question.id]?.flagNote ?? '').trim(),
      explained: String(answers[question.id]?.flagNote ?? '').trim() !== '',
    }))
}

export function decisionOf(subject) {
  return subject?.decision ?? {}
}

/** The five fields the gate asks for, as a 0–5 count. */
export function decisionFieldCount(subject) {
  const decision = decisionOf(subject)
  let count = 0
  if (String(decision.thesis ?? '').trim() !== '') count += 1
  if (String(decision.maxPrice ?? '').trim() !== '') count += 1
  if (Number(decision.positionPct) > 0 && String(decision.worstCase ?? '').trim() !== '') count += 1
  const sells = Array.isArray(decision.sellRules) ? decision.sellRules : []
  if (sells.filter((rule) => String(rule ?? '').trim() !== '').length === 3) count += 1
  if (String(decision.counterView ?? '').trim() !== '') count += 1
  return count
}

export function finalChecksCount(subject) {
  const checks = subject?.decision?.finalChecks
  if (!Array.isArray(checks)) return 0
  return checks.slice(0, 3).filter(Boolean).length
}

export function cooldownOf(subject, settings, now = Date.now()) {
  const hours = Number(settings?.cooldownHours)
  const fullAt = subject?.fullAt ? Date.parse(subject.fullAt) : NaN
  if (!Number.isFinite(hours) || hours <= 0) return { hours: 0, passed: true, remainingMs: 0, dueAt: null }
  if (!Number.isFinite(fullAt)) return { hours, passed: false, remainingMs: null, dueAt: null }
  const dueAt = fullAt + hours * 3600 * 1000
  const remainingMs = Math.max(0, dueAt - now)
  return { hours, passed: remainingMs === 0, remainingMs, dueAt }
}

export function gateOf(subject, settings, now = Date.now()) {
  const progress = progressOf(subject)
  const flags = redFlagsOf(subject)
  const fields = decisionFieldCount(subject)
  const checks = finalChecksCount(subject)
  const cooldown = cooldownOf(subject, settings, now)
  const status = subject?.decision?.status ?? 'draft'
  const blockers = []
  if (!progress.isFull) {
    if (progress.remaining > 0) blockers.push(`还差 ${progress.remaining} 问`)
    if (progress.na > MAX_NA) blockers.push(`“不适用”超过 ${MAX_NA} 题`)
    if (progress.requiredMissing.length > 0) blockers.push(`${progress.requiredMissing.length} 道必写题还没有依据`)
  }
  const unexplained = flags.filter((flag) => !flag.explained).length
  if (unexplained > 0) blockers.push(`${unexplained} 个红标还没有解释`)
  if (fields < 5) blockers.push(`决策卡还差 ${5 - fields} 个字段`)
  if (checks < 3) blockers.push(`最后三问还差 ${3 - checks} 项`)
  if (!cooldown.passed) blockers.push('冷静期还没有过')
  const canRecord = progress.isFull && unexplained === 0 && fields === 5 && checks === 3 && cooldown.passed
  return {
    progress,
    flags,
    unexplained,
    fields,
    checks,
    cooldown,
    status,
    blockers,
    canRecord,
    isRecorded: status === 'recorded',
    isAbandoned: status === 'abandoned',
  }
}

export function nextUnanswered(subject, fromId, filter = 'all') {
  const answers = subject?.answers ?? {}
  const current = fromId ? QUESTION_BY_ID[fromId] : undefined
  const start = current ? current.index : 0
  const passes = (question) => {
    const answer = answers[question.id]
    const complete = answerComplete(question, answer)
    if (filter === 'flag') return answerIsRedFlag(question, answer)
    if (filter === 'unsure') return complete && answer?.verdict === 'unsure'
    if (filter === 'draft') return answerStatus(question, answer) === 'draft'
    return !complete
  }
  for (let offset = 1; offset <= TOTAL; offset += 1) {
    const index = ((start + offset - 1) % TOTAL) + 1
    const question = QUESTIONS[index - 1]
    if (passes(question)) return question.id
  }
  return null
}

export function prevQuestionId(id) {
  const q = QUESTION_BY_ID[id]
  if (!q) return QUESTIONS[0].id
  return QUESTIONS[(q.index - 2 + TOTAL) % TOTAL].id
}

export function currentQuestionId(subject, preferred) {
  if (preferred && QUESTION_BY_ID[preferred]) return preferred
  if (subject?.lastQuestionId && QUESTION_BY_ID[subject.lastQuestionId]) return subject.lastQuestionId
  return nextUnanswered(subject, 'q00') ?? QUESTIONS[0].id
}

export function countToday(subject, now = new Date()) {
  const key = localDateKey(now)
  const answers = subject?.answers ?? {}
  return Object.values(answers).filter((answer) => answer?.updatedAt && localDateKey(new Date(answer.updatedAt)) === key).length
}

export function localDateKey(value) {
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function weekStats(subjects, now = new Date()) {
  const start = new Date(now)
  const day = start.getDay() === 0 ? 6 : start.getDay() - 1
  start.setDate(start.getDate() - day)
  start.setHours(0, 0, 0, 0)
  const bars = [0, 0, 0, 0, 0, 0, 0]
  const days = new Set()
  let total = 0
  let full = 0
  for (const subject of subjects) {
    if (progressOf(subject).isFull) full += 1
    for (const answer of Object.values(subject.answers ?? {})) {
      if (!answer?.updatedAt) continue
      const date = new Date(answer.updatedAt)
      if (Number.isNaN(date.getTime()) || date < start) continue
      const index = date.getDay() === 0 ? 6 : date.getDay() - 1
      if (index < 0 || index > 6) continue
      bars[index] += 1
      total += 1
      days.add(localDateKey(date))
    }
  }
  return { bars, total, days: days.size, full }
}

export function formatDate(value) {
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

export function formatTime(value) {
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}

export function formatDateTime(value) {
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return `${formatDate(date)} ${formatTime(date)}`
}

export function formatDuration(ms) {
  if (ms === null || ms === undefined) return '—'
  if (ms <= 0) return '已满'
  const hours = Math.floor(ms / 3600000)
  const minutes = Math.floor((ms % 3600000) / 60000)
  if (hours > 0) return `${hours}h ${String(minutes).padStart(2, '0')}m`
  return `${minutes}m`
}

export function statusOf(subject, settings, now = Date.now()) {
  const progress = progressOf(subject)
  const status = subject?.decision?.status
  if (status === 'recorded') return { id: 'decided', label: '已决策', className: 'green' }
  if (status === 'abandoned') return { id: 'abandoned', label: '已放弃', className: 'gray' }
  if (progress.answered === 0) return { id: 'new', label: '刚添加', className: 'gray' }
  if (progress.isFull) {
    const cooldown = cooldownOf(subject, settings, now)
    return cooldown.passed
      ? { id: 'full', label: '待决策', className: 'violet' }
      : { id: 'full', label: '冷静期', className: 'violet' }
  }
  return { id: 'researching', label: '研究中', className: 'blue' }
}

export function decisionMarkdown(subject) {
  const decision = subject?.decision ?? {}
  const progress = progressOf(subject)
  const lines = []
  lines.push(`# 百问决策卡 · ${subject?.name ?? ''}（${subject?.code ?? ''}）`)
  lines.push('')
  lines.push(`- 满百：${subject?.fullAt ? formatDate(subject.fullAt) : '—'}`)
  lines.push(`- 已答：${progress.answered} / ${progress.total}`)
  lines.push(`- 有据：${progress.evidence}`)
  lines.push(`- 红标：${progress.flags}`)
  lines.push('')
  lines.push('## 一句话逻辑')
  lines.push(decision.thesis || '—')
  lines.push('')
  lines.push('## 买入价上限')
  lines.push(decision.maxPrice ? `¥ ${decision.maxPrice}` : '—')
  lines.push('')
  lines.push('## 仓位与最坏情况')
  lines.push(`仓位：${decision.positionPct || 0}%`)
  lines.push(decision.worstCase || '—')
  lines.push('')
  lines.push('## 卖出条件')
  for (const rule of decision.sellRules ?? []) lines.push(`- ${rule || '—'}`)
  lines.push('')
  lines.push('## 反方观点')
  lines.push(decision.counterView || '—')
  lines.push('')
  lines.push('## 红标解释')
  const flags = redFlagsOf(subject)
  if (flags.length === 0) lines.push('无')
  for (const flag of flags) {
    lines.push(`### ${flag.question.id} ${flag.question.text}`)
    lines.push(`回答：${verdictLabel(flag.answer?.verdict)}`)
    lines.push(flag.explanation || '—')
    lines.push('')
  }
  lines.push('---')
  lines.push('由「百问」生成。只记录决策，不构成投资建议。')
  return lines.join('\n')
}
