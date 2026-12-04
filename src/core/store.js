import { QUESTIONS, TOTAL, answerComplete, progressOf } from './logic.js'

export const STORE_VERSION = 1
export const DEFAULT_SETTINGS = { cooldownHours: 24 }

export function newId(prefix = 's') {
  const random = globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
  return `${prefix}-${random}`
}

export function emptyStore() {
  return {
    version: STORE_VERSION,
    revision: 0,
    subjects: [],
    settings: { ...DEFAULT_SETTINGS },
    ui: { demoSeeded: false, activeId: null },
  }
}

export function emptySubject({ code, name, tags = [], demo = false }) {
  const now = new Date().toISOString()
  return {
    id: demo ? 's-601899-demo' : newId(),
    code,
    name,
    tags: tags.slice(0, 8),
    demo,
    createdAt: now,
    updatedAt: now,
    fullAt: null,
    lastQuestionId: null,
    answers: {},
    decision: {
      thesis: '',
      maxPrice: '',
      positionPct: 0,
      worstCase: '',
      sellRules: ['', '', ''],
      counterView: '',
      finalChecks: [false, false, false],
      status: 'draft',
      recordedAt: null,
      previousDecision: null,
    },
  }
}

const VERDICT_SET = new Set(['yes', 'no', 'unsure', 'na'])
const CONFIDENCE_SET = new Set(['high', 'medium', 'low'])

function text(value, max = 4000) {
  if (value === null || value === undefined) return ''
  return String(value).slice(0, max)
}

function iso(value) {
  if (typeof value !== 'string' || value.trim() === '') return null
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date.toISOString()
}

function sanitizeAnswer(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return undefined
  if (!VERDICT_SET.has(value.verdict)) return undefined
  const answer = {
    verdict: value.verdict,
    note: text(value.note, 4000),
    evidence: text(value.evidence, 600),
    confidence: CONFIDENCE_SET.has(value.confidence) ? value.confidence : 'medium',
    flagNote: text(value.flagNote, 2000),
    updatedAt: iso(value.updatedAt) ?? new Date().toISOString(),
  }
  return answer
}

function sanitizeDecision(value) {
  const source = value !== null && typeof value === 'object' && !Array.isArray(value) ? value : {}
  const sells = Array.isArray(source.sellRules) ? source.sellRules.slice(0, 3).map((rule) => text(rule, 500)) : ['', '', '']
  while (sells.length < 3) sells.push('')
  const checks = Array.isArray(source.finalChecks) ? source.finalChecks.slice(0, 3).map(Boolean) : [false, false, false]
  while (checks.length < 3) checks.push(false)
  const status = ['draft', 'recorded', 'abandoned'].includes(source.status) ? source.status : 'draft'
  return {
    thesis: text(source.thesis, 4000),
    maxPrice: text(source.maxPrice, 40),
    positionPct: Math.max(0, Math.min(100, Number(source.positionPct) || 0)),
    worstCase: text(source.worstCase, 1000),
    sellRules: sells,
    counterView: text(source.counterView, 4000),
    finalChecks: checks,
    status,
    recordedAt: iso(source.recordedAt),
    previousDecision: source.previousDecision && typeof source.previousDecision === 'object' ? source.previousDecision : null,
  }
}

export function sanitizeSubject(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return undefined
  const code = text(value.code, 6).replace(/\D/g, '').slice(0, 6)
  if (code.length !== 6) return undefined
  const id = text(value.id, 80) || newId()
  const answers = {}
  const source = value.answers !== null && typeof value.answers === 'object' && !Array.isArray(value.answers) ? value.answers : {}
  for (const question of QUESTIONS) {
    const answer = sanitizeAnswer(source[question.id])
    if (answer !== undefined) answers[question.id] = answer
  }
  return {
    id,
    code,
    name: text(value.name, 40) || code,
    tags: Array.isArray(value.tags) ? value.tags.slice(0, 8).map((tag) => text(tag, 20)).filter(Boolean) : [],
    demo: value.demo === true,
    createdAt: iso(value.createdAt) ?? new Date().toISOString(),
    updatedAt: iso(value.updatedAt) ?? new Date().toISOString(),
    fullAt: iso(value.fullAt),
    lastQuestionId: typeof value.lastQuestionId === 'string' && /^q\d{2,3}$/.test(value.lastQuestionId) ? value.lastQuestionId : null,
    answers,
    decision: sanitizeDecision(value.decision),
  }
}

export function sanitizeStore(value) {
  const base = emptyStore()
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return base
  const subjects = Array.isArray(value.subjects) ? value.subjects.slice(0, 100).map(sanitizeSubject).filter(Boolean) : []
  const settings = value.settings !== null && typeof value.settings === 'object' ? value.settings : {}
  const cooldown = [0, 12, 24].includes(Number(settings.cooldownHours)) ? Number(settings.cooldownHours) : DEFAULT_SETTINGS.cooldownHours
  const ui = value.ui !== null && typeof value.ui === 'object' ? value.ui : {}
  return {
    version: STORE_VERSION,
    revision: Number.isFinite(Number(value.revision)) ? Math.max(0, Math.floor(Number(value.revision))) : 0,
    subjects,
    settings: { cooldownHours: cooldown },
    ui: {
      demoSeeded: ui.demoSeeded === true,
      activeId: typeof ui.activeId === 'string' ? ui.activeId : null,
    },
  }
}

/* ------------------------------------------------------------------ */
/* 紫金矿业 demo                                                       */
/* ------------------------------------------------------------------ */

function ago(hours, now = Date.now()) {
  return new Date(now - hours * 3600 * 1000).toISOString()
}

function answer(verdict, note, options = {}) {
  return {
    verdict,
    note,
    evidence: options.evidence ?? '',
    confidence: options.confidence ?? 'medium',
    flagNote: options.flagNote ?? '',
    updatedAt: options.updatedAt ?? ago(2),
  }
}

const GENERIC = {
  business: '示例：已按公开资料做初步判断，具体数字待年报核对。',
  industry: '示例：行业供需与竞争格局已做初步判断，具体数字待补。',
  growth: '示例：增长来源已做初步判断，产量指引待核对。',
  governance: '示例：治理结构已做初步判断，需继续核对公告。',
  valuation: '示例：估值判断待补；此处为演示数据。',
}

export function createDemoSubject(now = Date.now()) {
  const subject = emptySubject({ code: '601899', name: '紫金矿业', tags: ['黄金', '铜', '有色'], demo: true })
  subject.createdAt = ago(12 * 24, now)
  subject.updatedAt = ago(1, now)
  const answers = {}
  const put = (id, value) => {
    answers[id] = value
  }

  put('q01', answer('yes', '示例：紫金矿业主要靠矿产金、矿产铜和冶炼加工赚钱；矿山业务是利润核心，冶炼更接近规模生意。', { evidence: '示例：公司年报业务分部', updatedAt: ago(26, now) }))
  put('q02', answer('yes', '示例：金、铜是周期品，收入随价格波动；但矿山投产后，产量和成本相对可预测。', { updatedAt: ago(26, now) }))
  put('q03', answer('no', '示例：金/铜是标准化商品，客户集中度不高，单一客户风险有限。', { updatedAt: ago(26, now) }))
  put('q04', answer('yes', '示例：黄金有避险和储备属性，铜是工业刚需；需求弹性中等，价格弹性大。', { updatedAt: ago(25, now) }))
  put('q05', answer('yes', '示例：过去 5 年增长主要靠铜金产量扩张（并购 + 改扩建），不是单纯提价。', { updatedAt: ago(25, now) }))
  put('q06', answer('yes', '示例：成本里最大的是采矿、选矿、能源和人工；对金铜价格、品位、汇率最敏感。', { updatedAt: ago(25, now) }))
  put('q07', answer('unsure', '示例：维持性资本开支不低，矿山深部开拓和环保投入是刚性支出，具体金额待核。', { confidence: 'low', updatedAt: ago(24, now) }))
  put('q08', answer('no', '示例：应收和存货占收入比例没有持续上升。', { updatedAt: ago(24, now) }))
  put('q09', answer('yes', '示例：利润主要来自矿山；冶炼/贸易贡献收入但毛利率低，投资收益占比不高。', { updatedAt: ago(24, now) }))
  put('q10', answer('unsure', '示例：如果金价跌 20%、铜价跌 15%，公司大概率先压成本、放缓低品位矿，而不是打价格战。', { confidence: 'low', updatedAt: ago(23, now) }))

  const industry = [
    ['q11', '示例：金铜行业过去 5 年受价格和资本开支周期影响，未来 3 年看矿企扩产和新能源用铜。'],
    ['q12', '示例：行业集中度在提升，头部矿企通过并购扩张。'],
    ['q13', '示例：金、铜都是全球定价，公司是价格接受者，不是价格制定者。'],
    ['q14', '示例：对手包括全球头部金铜矿企；紫金的优势在成本曲线和并购整合。'],
    ['q15', '示例：矿权、品位、资本开支、社区关系构成进入门槛，新进入者很难快速复制。'],
    ['q16', '示例：对下游议价权一般，对设备/工程款有一定账期；需看应付账款。'],
    ['q17', '示例：资源国税收、环保、出口政策是主要约束，海外项目尤其敏感。'],
    ['q18', '示例：暂无直接替代技术；铜在电网/新能源的需求较长期。'],
    ['q19', '示例：行业产能利用率需按品种拆分，铜矿供给偏紧。'],
    ['q20', '示例：十年后金铜仍会存在，但具体矿山的品位和成本会变化。'],
  ]
  industry.forEach(([id, note], index) => put(id, answer(index % 4 === 0 ? 'unsure' : 'yes', note, { confidence: index % 4 === 0 ? 'low' : 'medium', updatedAt: ago(22 - index * 0.4, now) })))

  put('q21', answer('yes', '示例：护城河是资源禀赋（高品位矿山）+ 低成本运营 + 并购整合能力，不是品牌。', { evidence: '示例：矿山成本曲线', updatedAt: ago(18, now) }))
  put('q22', answer('yes', '示例：2021–2025 年毛利率随金铜价格波动，但自产矿毛利率中枢高于同业，成本曲线在前 1/4；具体数字以年报为准。', { evidence: '示例：2025 年报 · 毛利率与同业对比', updatedAt: ago(1, now) }))
  put('q23', answer('yes', '示例：复制同等资源禀赋很难，矿权、品位、社区关系、资本开支都是门槛。', { updatedAt: ago(3, now) }))
  put('q24', answer('unsure', '示例：份额随并购和扩产提升，需核对产量口径。', { confidence: 'low', updatedAt: ago(3, now) }))
  put('q25', answer('yes', '示例：客户买的是标准化金/铜，选它主要因为成本、交付和合规，不是品牌忠诚。', { updatedAt: ago(4, now) }))
  put('q26', answer('no', '示例：金铜是价格接受者，提价能力弱；护城河体现在成本，不在提价。', { updatedAt: ago(4, now) }))
  put('q27', answer('yes', '示例：资源量/储量在增加，成本曲线没有明显恶化，护城河偏宽；需跟踪海外项目。', { evidence: '示例：储量与产量指引', updatedAt: ago(5, now) }))
  put('q28', answer('unsure', '示例：并购扩张和高负债是潜在风险；目前没有看到明显破坏护城河的动作。', { confidence: 'low', updatedAt: ago(5, now) }))

  put('q31', answer('yes', '示例：营收/利润/经营现金流过去 5 年整体增长，三者需按年报核对。', { evidence: '示例：2021–2025 年报', updatedAt: ago(7, now) }))
  put('q32', answer('yes', '示例：经营现金流/净利润大于 1 的年份居多，需剔除贸易业务影响。', { updatedAt: ago(7, now) }))
  put('q33', answer('yes', '示例：ROE 随金铜价格波动，成本控制是主要变量。', { updatedAt: ago(8, now) }))
  put('q34', answer('unsure', '示例：有息负债和短债覆盖需按最新报表核对。', { confidence: 'low', updatedAt: ago(8, now) }))
  put('q35', answer('yes', '示例：应收增速高于营收，需核对是否由贸易/冶炼业务或并表变化导致。', { evidence: '示例：2024 年报 · 应收/营收增速', confidence: 'low', updatedAt: ago(9, now) }))
  put('q36', answer('no', '示例：存货周转没有明显恶化。', { updatedAt: ago(9, now) }))
  put('q37', answer('yes', '示例：资本开支/折旧较高，扩张期资本投入大。', { updatedAt: ago(10, now) }))
  put('q38', answer('yes', '示例：自由现金流受金铜价格和资本开支影响，分红比例不高。', { updatedAt: ago(10, now) }))
  put('q39', answer('unsure', '示例：海外并购带来商誉/无形资产，需核对减值风险。', { confidence: 'low', updatedAt: ago(11, now) }))
  put('q40', answer('no', '示例：审计意见需核实；此处故意置为红标，用来演示解释流程。', { confidence: 'low', updatedAt: ago(11, now) }))

  ;[
    ['q41', '示例：增长来自铜金产量扩张、海外项目投产和资源量提升。'],
    ['q42', '示例：增长需要较大资本投入，回报率取决于项目成本和金铜价格。'],
    ['q43', '示例：金铜价格处于历史中高位，周期位置需结合实际利率和供需判断。'],
    ['q44', '示例：上一轮周期底部利润回撤较大，恢复时间取决于价格和产量。'],
    ['q45', '示例：资源量和在建项目仍有空间，天花板取决于勘探和并购。'],
  ].forEach(([id, note], index) => put(id, answer(index === 2 ? 'unsure' : 'yes', note, { confidence: index === 2 ? 'low' : 'medium', updatedAt: ago(13 + index, now) })))

  ;[
    ['q52', '示例：过去 3 年大股东/管理层减持情况需核对公告。'],
    ['q53', '示例：管理层薪酬与业绩的挂钩方式需核对年报。'],
    ['q54', '示例：股权激励的行权条件需核对公告。'],
  ].forEach(([id, note], index) => put(id, answer('unsure', note, { confidence: 'low', updatedAt: ago(17 + index, now) })))

  put('q61', answer('unsure', '示例：当前 PE/PB 处于历史什么分位，待接入估值数据后补充。', { confidence: 'low', updatedAt: ago(20, now) }))
  put('q62', answer('unsure', '示例：与同业估值对比需按金铜资源和成长性拆分。', { confidence: 'low', updatedAt: ago(20, now) }))

  subject.answers = answers
  subject.lastQuestionId = 'q22'
  subject.updatedAt = ago(1, now)
  return subject
}

export function seedStore(now = Date.now()) {
  const store = emptyStore()
  const demo = createDemoSubject(now)
  store.subjects = [demo]
  store.ui.demoSeeded = true
  store.ui.activeId = demo.id
  return store
}

/** Fill a demo subject to 100 so the gate can be explored without typing 52 answers. */
export function fillDemoSubject(subject, now = Date.now()) {
  if (!subject || subject.demo !== true) return subject
  const next = JSON.parse(JSON.stringify(subject))
  for (const question of QUESTIONS) {
    if (answerComplete(question, next.answers[question.id])) continue
    next.answers[question.id] = {
      verdict: 'unsure',
      note: '示例：待核实（演示数据）。',
      evidence: '',
      confidence: 'low',
      flagNote: '',
      updatedAt: new Date(now).toISOString(),
    }
  }
  next.fullAt = new Date(now - 25 * 3600 * 1000).toISOString()
  next.updatedAt = new Date(now).toISOString()
  const decision = next.decision
  if (!decision.thesis) decision.thesis = '示例：以合理价格买入紫金矿业的金铜资源组合，赚产量增长和成本优势的钱，不赌短期金价。'
  if (!decision.maxPrice) decision.maxPrice = '18.50'
  if (!(Number(decision.positionPct) > 0)) decision.positionPct = 6
  if (!decision.worstCase) decision.worstCase = '示例：金铜价格同时下行 20%，股价回撤 35%，对总资产影响约 -2.1%。'
  if (!decision.sellRules.some(Boolean)) decision.sellRules = ['金铜价格中枢长期下移，且成本曲线恶化', '矿山品位/产量指引连续两年不达预期', '出现风险收益更好的标的']
  if (!decision.counterView) decision.counterView = '示例：金价已处高位，若实际利率上行、美元走强，金价回落会同时压缩利润和估值；海外矿山有地缘政治风险。'
  return next
}

export function recordDecision(subject, now = Date.now()) {
  const next = JSON.parse(JSON.stringify(subject))
  next.decision.status = 'recorded'
  next.decision.recordedAt = new Date(now).toISOString()
  next.updatedAt = new Date(now).toISOString()
  return next
}

export function reopenSubject(subject, now = Date.now()) {
  const next = JSON.parse(JSON.stringify(subject))
  if (next.decision.status === 'recorded') {
    next.decision.previousDecision = {
      ...next.decision,
      previousDecision: null,
    }
  }
  next.decision.status = 'draft'
  next.decision.recordedAt = null
  next.updatedAt = new Date(now).toISOString()
  return next
}

export function abandonSubject(subject, now = Date.now()) {
  const next = JSON.parse(JSON.stringify(subject))
  next.decision.status = 'abandoned'
  next.decision.recordedAt = null
  next.updatedAt = new Date(now).toISOString()
  return next
}

export function progressSummary(subject) {
  const progress = progressOf(subject)
  return `${progress.answered}/${progress.total}`
}

export { TOTAL }
