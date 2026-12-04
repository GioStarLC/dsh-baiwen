import { QUESTIONS, QUESTION_BY_ID, TOTAL, SECTIONS } from './core/questions.js'
import {
  currentQuestionId,
  gateOf,
  nextUnanswered,
  progressOf,
  redFlagsOf,
  statusOf,
  countToday,
  formatDate,
  decisionMarkdown,
} from './core/logic.js'
import {
  abandonSubject,
  emptyStore,
  emptySubject,
  fillDemoSubject,
  recordDecision,
  reopenSubject,
  sanitizeStore,
  seedStore,
} from './core/store.js'

const STORAGE_KEY = 'dsh-baiwen:store'
const STORE_ROUTE = '/dsh-baiwen/store'

function clone(value) {
  return JSON.parse(JSON.stringify(value))
}

function nowIso(now) {
  return new Date(now).toISOString()
}

function browserStorage() {
  try {
    return {
      get: () => globalThis.localStorage?.getItem(STORAGE_KEY) ?? null,
      set: (value) => globalThis.localStorage?.setItem(STORAGE_KEY, value),
      remove: () => globalThis.localStorage?.removeItem(STORAGE_KEY),
    }
  } catch {
    return { get: () => null, set: () => {}, remove: () => {} }
  }
}

async function browserCopy(text) {
  try {
    await globalThis.navigator?.clipboard?.writeText(text)
    return true
  } catch {
    return false
  }
}

function browserDownload(filename, text, mime = 'text/markdown;charset=utf-8') {
  if (typeof document === 'undefined') return false
  const blob = new Blob([text], { type: mime })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.style.display = 'none'
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  return true
}

/**
 * The one state container shared by the overlay, the composer chip and the
 * standalone demo. It knows nothing about DSH: transport, storage, clipboard
 * and composer insertion are injected.
 */
export function createRuntime(options = {}) {
  const storage = options.storage ?? browserStorage()
  const transport = options.transport ?? {
    get: async () => null,
    post: async (store) => ({ ok: true, store }),
  }
  const copy = options.copy ?? browserCopy
  const download = options.download ?? browserDownload
  const clock = options.now ?? (() => Date.now())
  const composerRef = { current: null }
  const POST_DEBOUNCE = 350

  let state = {
    ready: false,
    store: emptyStore(),
    view: 'library',
    questionId: null,
    popoverOpen: false,
    deskOpen: false,
    anchor: null,
    modal: null,
    filter: 'all',
    toast: null,
    saving: false,
    error: null,
    storagePath: null,
    revision: 0,
    demoFilling: false,
  }
  const listeners = new Set()
  let saveTimer = null
  let toastTimer = null
  let disposed = false
  let saveChain = Promise.resolve()

  const getSnapshot = () => state
  const subscribe = (listener) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }
  const emit = () => {
    if (disposed) return
    for (const listener of listeners) {
      try {
        listener()
      } catch {
        /* a broken subscriber must not break the store */
      }
    }
  }
  const update = (patch) => {
    state = { ...state, ...patch }
    emit()
  }

  const activeSubject = () => {
    const subjects = state.store.subjects ?? []
    const activeId = state.store.ui?.activeId
    return subjects.find((subject) => subject.id === activeId) ?? subjects[0] ?? null
  }

  const subjectById = (id) => state.store.subjects.find((subject) => subject.id === id) ?? null

  const currentSubjectId = () => activeSubject()?.id ?? null

  const persistLocal = () => {
    try {
      storage.set(JSON.stringify(state.store))
    } catch {
      /* quota / privacy mode: the host copy still exists */
    }
  }

  const setStore = (next, save = true) => {
    state = { ...state, store: next, revision: next.revision ?? 0 }
    emit()
    if (save) {
      persistLocal()
      scheduleSave()
    }
  }

  const scheduleSave = () => {
    if (disposed) return
    if (saveTimer !== null) clearTimeout(saveTimer)
    saveTimer = setTimeout(() => {
      saveTimer = null
      void flush()
    }, POST_DEBOUNCE)
  }

  const flush = async () => {
    update({ saving: true })
    saveChain = saveChain.then(async () => {
      try {
        // Read both inside the chain: a queued flush must not carry the
        // revision from before the previous write landed.
        const snapshot = state.store
        const baseRevision = snapshot.revision ?? 0
        const result = await transport.post(snapshot, baseRevision)
        if (result?.ok === false && result?.error === 'conflict') {
          update({
            saving: false,
            error: '档案已在另一个窗口更新。先刷新，再继续。',
            revision: result.store?.revision ?? state.revision,
          })
          return
        }
        if (result?.store?.revision) {
          state = {
            ...state,
            store: { ...state.store, revision: result.store.revision },
            revision: result.store.revision,
            saving: false,
            error: null,
          }
          persistLocal()
          emit()
          return
        }
        update({ saving: false, error: null })
      } catch (error) {
        update({
          saving: false,
          error: `宿主档案暂不可用，答案已保存在浏览器。${error?.message ? `（${error.message}）` : ''}`,
        })
      }
    })
    return saveChain
  }

  const mutateSubject = (id, mutator, { save = true } = {}) => {
    const next = clone(state.store)
    const index = next.subjects.findIndex((subject) => subject.id === id)
    if (index < 0) return null
    const subject = next.subjects[index]
    mutator(subject, next)
    subject.updatedAt = nowIso(clock())
    next.ui.activeId = id
    setStore(next, save)
    return subject
  }

  const toast = (message, tone = 'ok') => {
    if (toastTimer !== null) clearTimeout(toastTimer)
    const id = `${Date.now()}-${Math.random()}`
    update({ toast: { id, message, tone } })
    toastTimer = setTimeout(() => {
      toastTimer = null
      if (state.toast?.id === id) update({ toast: null })
    }, 2600)
  }

  const boot = async () => {
    let local = null
    try {
      const raw = storage.get()
      if (raw) {
        const parsed = JSON.parse(raw)
        local = sanitizeStore(parsed)
      }
    } catch {
      local = null
    }
    let store = local
    if (store === null) {
      store = seedStore(clock())
      store.revision = 0
    } else if (!store.ui.demoSeeded) {
      if (store.subjects.length === 0) {
        store = seedStore(clock())
        store.revision = local.revision ?? 0
      } else {
        store.ui.demoSeeded = true
      }
    }
    const activeId = store.ui.activeId && store.subjects.some((s) => s.id === store.ui.activeId)
      ? store.ui.activeId
      : store.subjects[0]?.id ?? null
    store.ui.activeId = activeId
    state = { ...state, ready: true, store, revision: store.revision ?? 0, questionId: null }
    emit()
    persistLocal()

    try {
      const remote = await transport.get()
      if (remote?.path) state = { ...state, storagePath: remote.path }
      const remoteStore = remote?.store ? sanitizeStore(remote.store) : null
      if (remoteStore !== null && remoteStore.revision > (local?.revision ?? -1)) {
        const remoteActive = remoteStore.ui.activeId && remoteStore.subjects.some((s) => s.id === remoteStore.ui.activeId)
          ? remoteStore.ui.activeId
          : remoteStore.subjects[0]?.id ?? null
        remoteStore.ui.activeId = remoteActive
        state = {
          ...state,
          store: remoteStore,
          revision: remoteStore.revision,
          questionId: null,
          error: null,
        }
        persistLocal()
        emit()
      } else {
        await flush()
      }
    } catch (error) {
      update({ error: `宿主档案暂不可用，当前使用浏览器缓存。${error?.message ? `（${error.message}）` : ''}` })
    }
  }

  /* ---------------------------------------------------------------- */
  /* navigation                                                        */
  /* ---------------------------------------------------------------- */

  const setActive = (id, { save = true } = {}) => {
    const next = clone(state.store)
    if (!next.subjects.some((subject) => subject.id === id)) return
    next.ui.activeId = id
    setStore(next, save)
    update({ questionId: null })
  }

  const openDesk = (view = 'library', id = null) => {
    if (id) setActive(id)
    const subject = activeSubject()
    let questionId = state.questionId
    if (view === 'question' && subject) {
      questionId = currentQuestionId(subject, questionId)
    }
    update({
      deskOpen: true,
      popoverOpen: false,
      modal: null,
      view,
      questionId: questionId ?? null,
    })
  }

  const closeDesk = () => update({ deskOpen: false, modal: null })

  const openPopover = (anchor = null) => {
    const subject = activeSubject()
    const questionId = subject ? currentQuestionId(subject, state.questionId) : null
    update({ popoverOpen: true, deskOpen: false, anchor, questionId })
  }

  const closePopover = () => update({ popoverOpen: false })

  const togglePopover = (anchor = null) => {
    if (state.popoverOpen) {
      update({ popoverOpen: false })
      return
    }
    openPopover(anchor)
  }

  const setView = (view) => {
    const subject = activeSubject()
    let questionId = state.questionId
    if (view === 'question' && subject) questionId = currentQuestionId(subject, questionId)
    update({ view, questionId, modal: null })
  }

  const rememberQuestion = (qid) => {
    const current = activeSubject()
    if (!current || !QUESTION_BY_ID[qid] || current.lastQuestionId === qid) return
    const next = clone(state.store)
    const subject = next.subjects.find((item) => item.id === current.id)
    if (!subject) return
    subject.lastQuestionId = qid
    setStore(next)
  }

  const openQuestion = (qid, subjectId = null) => {
    if (subjectId) setActive(subjectId)
    rememberQuestion(qid)
    update({ view: 'question', questionId: qid, deskOpen: true, popoverOpen: false, modal: null })
  }

  const nextQuestion = ({ saveCurrent = false } = {}) => {
    const subject = activeSubject()
    if (!subject) return
    if (saveCurrent) {
      // The editor commits on its own; this only moves.
    }
    const next = nextUnanswered(subject, state.questionId)
    if (next === null) {
      const gate = gateOf(subject, state.store.settings, clock())
      if (gate.progress.isFull) {
        update({ view: 'gate', questionId: null })
        return
      }
      toast('100 问已经全部有判断了，但还有红标或依据要补。', 'info')
      return
    }
    update({ questionId: next, view: 'question' })
  }

  const prevQuestion = () => {
    const current = QUESTION_BY_ID[state.questionId]
    if (!current) return
    const index = (current.index - 2 + TOTAL) % TOTAL
    update({ questionId: QUESTIONS[index].id })
  }

  const setQuestion = (qid) => {
    if (!QUESTION_BY_ID[qid]) return
    rememberQuestion(qid)
    update({ questionId: qid, view: 'question' })
  }

  /* ---------------------------------------------------------------- */
  /* answers                                                           */
  /* ---------------------------------------------------------------- */

  const setAnswer = (qid, patch) => {
    const subject = activeSubject()
    if (!subject || !QUESTION_BY_ID[qid]) return
    mutateSubject(subject.id, (next) => {
      const before = next.answers[qid] ?? {
        verdict: null,
        note: '',
        evidence: '',
        confidence: 'medium',
        flagNote: '',
      }
      next.answers[qid] = {
        ...before,
        ...patch,
        updatedAt: nowIso(clock()),
      }
      const progress = progressOf(next)
      if (!progress.isFull) next.fullAt = null
      else if (!next.fullAt) next.fullAt = nowIso(clock())
    })
  }

  const setFlagNote = (qid, flagNote) => {
    const subject = activeSubject()
    if (!subject) return
    mutateSubject(subject.id, (next) => {
      const before = next.answers[qid]
      if (!before) return
      next.answers[qid] = { ...before, flagNote, updatedAt: nowIso(clock()) }
    })
  }

  const setDecisionField = (field, value) => {
    const subject = activeSubject()
    if (!subject) return
    mutateSubject(subject.id, (next) => {
      if (field === 'sellRule') return
      next.decision[field] = value
    })
  }

  const setSellRule = (index, value) => {
    const subject = activeSubject()
    if (!subject) return
    mutateSubject(subject.id, (next) => {
      const rules = Array.isArray(next.decision.sellRules) ? next.decision.sellRules.slice(0, 3) : ['', '', '']
      while (rules.length < 3) rules.push('')
      rules[index] = value
      next.decision.sellRules = rules
    })
  }

  const toggleFinalCheck = (index) => {
    const subject = activeSubject()
    if (!subject) return
    mutateSubject(subject.id, (next) => {
      const checks = Array.isArray(next.decision.finalChecks) ? next.decision.finalChecks.slice(0, 3) : [false, false, false]
      while (checks.length < 3) checks.push(false)
      checks[index] = !checks[index]
      next.decision.finalChecks = checks
    })
  }

  /* ---------------------------------------------------------------- */
  /* subjects and decisions                                            */
  /* ---------------------------------------------------------------- */

  const addSubject = ({ code, name, tags = [] }) => {
    const cleanCode = String(code ?? '').trim()
    const cleanName = String(name ?? '').trim()
    if (!/^\d{6}$/.test(cleanCode)) {
      toast('股票代码需要 6 位数字。', 'error')
      return null
    }
    if (cleanName === '') {
      toast('给这只股票一个名字。', 'error')
      return null
    }
    if (state.store.subjects.some((subject) => subject.code === cleanCode)) {
      toast('这只股票已经在研究对象里了。', 'error')
      return null
    }
    const subject = emptySubject({ code: cleanCode, name: cleanName, tags })
    const next = clone(state.store)
    next.subjects.unshift(subject)
    next.ui.activeId = subject.id
    setStore(next)
    update({ view: 'question', questionId: 'q01', deskOpen: true, popoverOpen: false, modal: null })
    toast(`已添加 ${cleanName}，从第 1 问开始。`)
    return subject
  }

  const deleteSubject = (id) => {
    const next = clone(state.store)
    const index = next.subjects.findIndex((subject) => subject.id === id)
    if (index < 0) return
    next.subjects.splice(index, 1)
    if (next.ui.activeId === id) next.ui.activeId = next.subjects[0]?.id ?? null
    setStore(next)
    update({ questionId: null, view: 'library', modal: null })
    toast('已删除这个标的。', 'info')
  }

  const fillDemo = (id = currentSubjectId()) => {
    const subject = subjectById(id)
    if (!subject || subject.demo !== true) return
    update({ demoFilling: true })
    const next = clone(state.store)
    const index = next.subjects.findIndex((item) => item.id === id)
    next.subjects[index] = fillDemoSubject(subject, clock())
    setStore(next)
    update({ demoFilling: false, view: 'gate', questionId: null, modal: null })
    toast('演示档案已补满 100 问。红标和最后三问还等你处理。', 'info')
  }

  const record = () => {
    const subject = activeSubject()
    if (!subject) return
    const gate = gateOf(subject, state.store.settings, clock())
    if (!gate.canRecord) {
      toast(`还差一步：${gate.blockers[0] ?? '条件未满足'}。`, 'error')
      return
    }
    const next = clone(state.store)
    const index = next.subjects.findIndex((item) => item.id === subject.id)
    next.subjects[index] = recordDecision(subject, clock())
    setStore(next)
    update({ view: 'gate', questionId: null })
    toast('决策卡已记录。它只在本机，不会下单。')
  }

  const abandon = () => {
    const subject = activeSubject()
    if (!subject) return
    const next = clone(state.store)
    const index = next.subjects.findIndex((item) => item.id === subject.id)
    next.subjects[index] = abandonSubject(subject, clock())
    setStore(next)
    update({ view: 'gate', questionId: null, modal: null })
    toast('已放弃这次买入。底稿保留。', 'info')
  }

  const reopen = () => {
    const subject = activeSubject()
    if (!subject) return
    const next = clone(state.store)
    const index = next.subjects.findIndex((item) => item.id === subject.id)
    next.subjects[index] = reopenSubject(subject, clock())
    setStore(next)
    update({ view: 'question', questionId: currentQuestionId(next.subjects[index], null), modal: null })
    toast('已重新打开研究，旧决策卡已归档。')
  }

  const setCooldown = (hours) => {
    const next = clone(state.store)
    next.settings.cooldownHours = [0, 12, 24].includes(Number(hours)) ? Number(hours) : 24
    setStore(next)
    toast('冷静期已更新。')
  }

  const exportSubject = () => {
    const subject = activeSubject()
    if (!subject) return
    const markdown = decisionMarkdown(subject)
    const ok = download(`百问-${subject.name}-${subject.code}.md`, markdown)
    toast(ok ? '决策卡已导出 Markdown。' : '当前环境不能下载，已复制到剪贴板。', ok ? 'ok' : 'info')
    if (!ok) void copy(markdown)
  }

  const exportAll = () => {
    const json = JSON.stringify(state.store, null, 2)
    const ok = download(`百问-档案-${formatDate(clock())}.json`, json, 'application/json;charset=utf-8')
    toast(ok ? '全部档案已导出 JSON。' : '当前环境不能下载。', ok ? 'ok' : 'info')
    if (!ok) void copy(json)
  }

  const reloadFromHost = async () => {
    try {
      const remote = await transport.get()
      const remoteStore = remote?.store ? sanitizeStore(remote.store) : null
      if (remoteStore === null) {
        toast('宿主档案还没有记录。', 'info')
        return
      }
      remoteStore.ui.activeId = remoteStore.ui.activeId && remoteStore.subjects.some((s) => s.id === remoteStore.ui.activeId)
        ? remoteStore.ui.activeId
        : remoteStore.subjects[0]?.id ?? null
      state = {
        ...state,
        store: remoteStore,
        revision: remoteStore.revision,
        questionId: null,
        error: null,
      }
      persistLocal()
      emit()
      toast('已从宿主档案重新载入。')
    } catch (error) {
      update({ error: `重新载入失败：${error?.message ?? error}` })
    }
  }

  /* ---------------------------------------------------------------- */
  /* AI bridge                                                         */
  /* ---------------------------------------------------------------- */

  const promptFor = (subject, qid) => {
    const question = QUESTION_BY_ID[qid]
    if (!subject || !question) return ''
    const section = SECTIONS[question.section]?.name ?? ''
    return [
      `我在做 ${subject.name}（${subject.code}）的买入前研究。第 ${question.index} 问：${question.text}`,
      `这一维是「${section}」，在问：${SECTIONS[question.section]?.description ?? ''}。`,
      '请基于公开资料给我：',
      '1) 3 个关键事实（带年份/数字）；',
      '2) 最有力的反方观点；',
      '3) 你不确定、需要我自己核实的地方。',
      '不要给买卖建议，也不要替我作答。',
    ].join('\n')
  }

  const askDSH = async (qid = state.questionId) => {
    const subject = activeSubject()
    const prompt = promptFor(subject, qid)
    if (!prompt) return
    const handle = composerRef.current
    if (handle?.setDraft) {
      const current = typeof handle.readDraft === 'function' ? handle.readDraft() : ''
      const nextDraft = current && current.trim() !== '' ? `${current.trimEnd()}\n\n${prompt}` : prompt
      handle.setDraft(nextDraft)
      toast('问题已插入输入框。发送由你决定。')
      return
    }
    const ok = await copy(prompt)
    toast(ok ? '问题已复制。粘贴到对话里问 DSH。' : '复制失败，请手动复制。', ok ? 'ok' : 'error')
  }

  const attachComposer = (handle) => {
    composerRef.current = handle
  }
  const detachComposer = (handle) => {
    if (composerRef.current === handle) composerRef.current = null
  }

  /* ---------------------------------------------------------------- */
  /* modals / lifecycle                                                */
  /* ---------------------------------------------------------------- */

  const openModal = (name, payload = null) => update({ modal: { name, payload } })
  const closeModal = () => update({ modal: null })
  const clearError = () => update({ error: null })

  const dispose = () => {
    disposed = true
    if (saveTimer !== null) clearTimeout(saveTimer)
    if (toastTimer !== null) clearTimeout(toastTimer)
    listeners.clear()
  }

  return {
    // state
    subscribe,
    getSnapshot,
    activeSubject,
    subjectById,
    currentSubjectId,
    boot,
    dispose,
    // navigation
    setActive,
    openDesk,
    closeDesk,
    openPopover,
    closePopover,
    togglePopover,
    setView,
    openQuestion,
    setQuestion,
    nextQuestion,
    prevQuestion,
    // data
    setAnswer,
    setFlagNote,
    setDecisionField,
    setSellRule,
    toggleFinalCheck,
    addSubject,
    deleteSubject,
    fillDemo,
    record,
    abandon,
    reopen,
    setCooldown,
    exportSubject,
    exportAll,
    reloadFromHost,
    // ai
    askDSH,
    attachComposer,
    detachComposer,
    // modal / misc
    openModal,
    closeModal,
    clearError,
    toast,
    // derived
    progress: () => progressOf(activeSubject()),
    gate: () => gateOf(activeSubject(), state.store.settings, clock()),
    status: () => statusOf(activeSubject(), state.store.settings, clock()),
    todayCount: () => countToday(activeSubject(), new Date(clock())),
    redFlags: () => redFlagsOf(activeSubject()),
    // constants
    STORE_ROUTE,
  }
}
