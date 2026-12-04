import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  SECTIONS,
  QUESTIONS,
  TOTAL,
  answerStatus,
  currentQuestionId,
  decisionMarkdown,
  gateOf,
  nextUnanswered,
  progressOf,
  redFlagsOf,
  statusOf,
} from '../src/core/logic.js'
import {
  createDemoSubject,
  fillDemoSubject,
  recordDecision,
  reopenSubject,
  abandonSubject,
  sanitizeStore,
  seedStore,
} from '../src/core/store.js'

test('the bank is exactly 100 questions in ten dimensions of ten', () => {
  assert.equal(TOTAL, 100)
  assert.equal(QUESTIONS.length, 100)
  assert.equal(SECTIONS.length, 10)
  for (let index = 0; index < 10; index += 1) {
    assert.equal(QUESTIONS.filter((q) => q.section === index).length, 10)
  }
  assert.equal(QUESTIONS[0].id, 'q01')
  assert.equal(QUESTIONS[99].id, 'q100')
})

test('demo: Zijin starts at 48/100, resumes q22, has two red flags', () => {
  const demo = createDemoSubject()
  const progress = progressOf(demo)
  assert.equal(demo.name, '紫金矿业')
  assert.equal(demo.code, '601899')
  assert.equal(progress.answered, 48)
  assert.equal(progress.remaining, 52)
  assert.equal(progress.flags, 2)
  assert.deepEqual(progress.sections.map((section) => section.answered), [10, 10, 8, 10, 5, 3, 2, 0, 0, 0])
  assert.equal(currentQuestionId(demo, null), 'q22')
  assert.equal(nextUnanswered(demo, 'q22'), 'q29')
  assert.equal(answerStatus(QUESTIONS.find((q) => q.id === 'q22'), demo.answers.q22), 'ev')
  assert.deepEqual(redFlagsOf(demo).map((flag) => flag.question.id), ['q35', 'q40'])
  assert.equal(redFlagsOf(demo).every((flag) => flag.explained === false), true)
  assert.equal(statusOf(demo, { cooldownHours: 24 }).label, '研究中')
})

test('demo fill unlocks the gate only after red flags and final checks', () => {
  const demo = createDemoSubject()
  const full = fillDemoSubject(demo)
  const progress = progressOf(full)
  assert.equal(progress.answered, 100)
  assert.equal(progress.isFull, true)
  let gate = gateOf(full, { cooldownHours: 24 })
  assert.equal(gate.fields, 5)
  assert.equal(gate.unexplained, 2)
  assert.equal(gate.checks, 0)
  assert.equal(gate.cooldown.passed, true)
  assert.equal(gate.canRecord, false)
  assert.deepEqual(gate.blockers, ['2 个红标还没有解释', '最后三问还差 3 项'])

  const explained = JSON.parse(JSON.stringify(full))
  explained.answers.q35.flagNote = '解释一'
  explained.answers.q40.flagNote = '解释二'
  explained.decision.finalChecks = [true, true, true]
  gate = gateOf(explained, { cooldownHours: 24 })
  assert.equal(gate.canRecord, true)
  assert.deepEqual(gate.blockers, [])

  const recorded = recordDecision(explained)
  assert.equal(recorded.decision.status, 'recorded')
  assert.ok(recorded.decision.recordedAt)
  assert.equal(statusOf(recorded, { cooldownHours: 24 }).label, '已决策')

  const reopened = reopenSubject(recorded)
  assert.equal(reopened.decision.status, 'draft')
  assert.ok(reopened.decision.previousDecision)
  const abandoned = abandonSubject(recorded)
  assert.equal(abandoned.decision.status, 'abandoned')
})

test('cooldown of 0 is immediate; 24h waits', () => {
  const full = fillDemoSubject(createDemoSubject(), Date.now())
  assert.equal(gateOf(full, { cooldownHours: 0 }).cooldown.passed, true)
  const now = Date.now()
  full.fullAt = new Date(now - 1000).toISOString()
  const gate = gateOf(full, { cooldownHours: 24 }, now)
  assert.equal(gate.cooldown.passed, false)
  assert.ok(gate.cooldown.remainingMs > 23 * 3600 * 1000)
})

test('sanitizeStore keeps lastQuestionId and drops unknown subjects', () => {
  const store = seedStore()
  store.subjects[0].lastQuestionId = 'q41'
  const clean = sanitizeStore(JSON.parse(JSON.stringify(store)))
  assert.equal(clean.subjects[0].lastQuestionId, 'q41')
  assert.equal(clean.ui.demoSeeded, true)
  assert.equal(sanitizeStore({ subjects: [{ code: 'bad' }] }).subjects.length, 0)
  assert.equal(sanitizeStore({ subjects: [] }).subjects.length, 0)
})

test('decision markdown carries the thesis and red flag explanations', () => {
  const full = fillDemoSubject(createDemoSubject())
  full.answers.q35.flagNote = '解释一'
  full.answers.q40.flagNote = '解释二'
  const markdown = decisionMarkdown(full)
  assert.match(markdown, /百问决策卡 · 紫金矿业（601899）/)
  assert.match(markdown, /一句话逻辑/)
  assert.match(markdown, /红标解释/)
  assert.match(markdown, /解释一/)
  assert.match(markdown, /不构成投资建议/)
})
