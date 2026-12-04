import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  QUESTIONS,
  QUESTION_BY_ID,
  SECTIONS,
  TOTAL,
  VERDICTS,
  CONFIDENCE,
  FINAL_CHECKS,
  MAX_NA,
  answerComplete,
  answerStatus,
  currentQuestionId,
  decisionMarkdown,
  formatDate,
  formatDateTime,
  formatDuration,
  formatTime,
  gateOf,
  nextUnanswered,
  progressOf,
  redFlagsOf,
  statusOf,
  countToday,
  weekStats,
  verdictLabel,
} from '../core/logic.js'
import { Icon, Ring, Dots, StatusChip, MiniGrid, SectionStrip, MapGrid, Menu, EmptyState, SyncNote, cx } from './primitives.jsx'

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

function useRuntime(runtime) {
  return React.useSyncExternalStore(runtime.subscribe, runtime.getSnapshot, runtime.getSnapshot)
}

/* ------------------------------------------------------------------ */
/* chrome                                                              */
/* ------------------------------------------------------------------ */

function Topbar({ runtime, state, subject, view }) {
  const progress = subject ? progressOf(subject) : null
  const today = subject ? countToday(subject) : 0
  const crumbs = []
  if (view === 'library') {
    crumbs.push(<span className="bw-here" key="here">工作台</span>)
  } else {
    crumbs.push(<span key="root">研究对象</span>)
    crumbs.push(<span className="bw-slash" key="s1">/</span>)
    crumbs.push(<span className={view === 'question' ? 'bw-here' : ''} key="name">{subject?.name ?? '—'}</span>)
    if (view === 'gate') {
      crumbs.push(<span className="bw-slash" key="s2">/</span>)
      crumbs.push(<span className="bw-here" key="gate">满百决策</span>)
    }
  }
  return (
    <div className="bw-topbar">
      <div className="bw-brand">
        <div className="bw-brand-mark">百</div>
        <div className="bw-brand-name">百问</div>
      </div>
      <div className="bw-brand-sep" />
      <div className="bw-crumbs">{crumbs}</div>
      <div className="bw-topbar-spacer" />
      <div className="bw-topbar-right">
        {view === 'library' ? (
          <div className="bw-today-chip"><span className="bw-dot" />今日 {today} / 10</div>
        ) : view === 'question' ? (
          <div className="bw-today-chip"><span className="bw-dot" />今日 +{today}</div>
        ) : (
          <div className="bw-today-chip green">
            <span className="bw-dot" />
            {subject?.decision?.status === 'recorded'
              ? `记录于 ${formatDate(subject.decision.recordedAt)}`
              : subject?.decision?.status === 'abandoned'
                ? '已放弃'
                : subject?.fullAt
                  ? `满百 · ${formatDate(subject.fullAt)}`
                  : `${progress?.answered ?? 0}/${TOTAL}`}
          </div>
        )}
        {view === 'library' ? (
          <button type="button" className="bw-btn-add" onClick={() => runtime.openModal('add')}>
            <Icon name="plus" size={13} />
            添加标的
          </button>
        ) : null}
        <button type="button" className="bw-icon-btn" aria-label="设置" onClick={() => runtime.openModal('settings')}>
          <Icon name="sliders" size={16} />
        </button>
        <button type="button" className="bw-icon-btn" aria-label="关闭" onClick={() => runtime.closeDesk()}>
          <Icon name="close" size={16} />
        </button>
      </div>
    </div>
  )
}

function DemoBanner({ runtime, subject, progress, gate }) {
  if (!subject?.demo) return null
  return (
    <div className="bw-demo-note">
      <b>示例档案</b>
      <span>紫金矿业 · 所有判断都是演示数据，可随时改写。</span>
      {!progress.isFull ? (
        <span className="act" onClick={() => runtime.fillDemo(subject.id)}>演示：补满 100 问</span>
      ) : subject.decision?.status === 'recorded' ? (
        <span className="act" onClick={() => runtime.openDesk('gate', subject.id)}>查看决策卡</span>
      ) : (
        <span className="act" onClick={() => runtime.openDesk('gate', subject.id)}>去满百决策</span>
      )}
      <span className="act" style={{ color: 'var(--red)' }} onClick={() => runtime.openModal('delete', { id: subject.id })}>删除示例</span>
    </div>
  )
}

function StockHeader({ runtime, subject, view, progress }) {
  const today = countToday(subject)
  const badge = subject?.decision?.status === 'recorded'
    ? '已决策'
    : subject?.decision?.status === 'abandoned'
      ? '已放弃'
      : progress?.isFull
        ? '满百'
        : null
  return (
    <div className="bw-stock-head">
      <button type="button" className="bw-back" aria-label="返回工作台" onClick={() => runtime.setView('library')}>
        <Icon name="left" size={15} />
      </button>
      <div>
        <div className="bw-stock-name">
          {subject.name}
          <span className="bw-code">{subject.code}</span>
          {badge ? <span className="bw-gate-badge"><Icon name="check" size={12} />{badge}</span> : null}
        </div>
        <div className="bw-stock-sub">
          {subject.tags.map((tag) => <span className="bw-tag" key={tag}>{tag}</span>)}
          {subject.demo ? <span className="bw-tag" style={{ color: 'var(--amber)' }}>示例</span> : null}
          <span style={{ marginLeft: 4, fontSize: 9, color: 'var(--faint)' }}>
            {progress?.answered ?? 0} / {TOTAL} 问 · 今天 +{today}
          </span>
        </div>
      </div>
      <div className="bw-stock-head-right">
        <div className="bw-answered">
          <b>{progress?.answered ?? 0} / {TOTAL}</b>
          <span>{progress?.isFull ? '十维已满' : `还差 ${progress?.remaining ?? TOTAL} 问`}</span>
        </div>
        <Ring value={progress?.answered ?? 0} size={54} full={progress?.isFull} />
        <Menu label="更多操作">
          <button type="button" role="menuitem" onClick={() => runtime.openModal('bank')}>问题库</button>
          <button type="button" role="menuitem" onClick={() => runtime.openModal('settings')}>设置</button>
          {subject?.decision?.status === 'recorded' ? (
            <button type="button" role="menuitem" onClick={() => runtime.reopen()}>重新研究</button>
          ) : null}
          {subject?.demo && !progress?.isFull ? (
            <button type="button" role="menuitem" onClick={() => runtime.fillDemo(subject.id)}>演示：补满 100 问</button>
          ) : null}
          <button type="button" role="menuitem" className="danger" onClick={() => runtime.openModal('delete', { id: subject.id })}>删除标的</button>
        </Menu>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* library                                                             */
/* ------------------------------------------------------------------ */

function LibraryRow({ subject, active, runtime, settings }) {
  const progress = progressOf(subject)
  const status = statusOf(subject, settings)
  const currentQ = currentQuestionId(subject, null)
  const question = currentQ ? QUESTION_BY_ID[currentQ] : null
  const section = question ? SECTIONS[question.section] : null
  const open = () => {
    if (status.id === 'decided' || status.id === 'full' || status.id === 'abandoned') runtime.openDesk('gate', subject.id)
    else runtime.openDesk('question', subject.id)
  }
  return (
    <div className={cx('bw-row', active && 'current', progress.isFull && 'full')} onClick={open}>
      <Ring value={progress.answered} full={progress.isFull} />
      <div className="bw-row-id">
        <div className="bw-row-name">{subject.name} <span className="bw-code">{subject.code}</span></div>
        <div className="bw-tags">
          {subject.tags.map((tag) => <span className="bw-tag" key={tag}>{tag}</span>)}
          {subject.demo ? <span className="bw-tag" style={{ color: 'var(--amber)' }}>示例</span> : null}
        </div>
      </div>
      <div className="bw-row-mid">
        <div className="bw-row-meta">
          {status.id === 'decided' ? (
            <><b>已决策</b><span>{formatDate(subject.decision.recordedAt)} 记录</span><span>·</span><span>100 问底稿保留</span></>
          ) : status.id === 'abandoned' ? (
            <><b>已放弃</b><span>底稿保留</span><span>·</span><span>可重新研究</span></>
          ) : progress.isFull ? (
            <><b>满百</b><span>10 个维度全部完成</span><span>·</span><span>{progress.flags} 个红标</span></>
          ) : question ? (
            <><b>第 {question.index} 问</b><span>{section.name} {progress.sections[question.section].answered}/10</span><span>·</span><span>{progress.evidence} 问有据</span></>
          ) : (
            <><b>还没有开始</b><span>先答第 1 问，不用一次答完</span></>
          )}
        </div>
        <SectionStrip progress={progress} />
      </div>
      <div className="bw-row-right">
        <div className="bw-when">{subject.updatedAt ? formatDate(subject.updatedAt) : '—'}<br />{subject.updatedAt ? formatTime(subject.updatedAt) : ''}</div>
        <StatusChip status={status} />
        <button
          type="button"
          className={cx('bw-btn', status.id === 'decided' ? 'bw-btn-line' : status.id === 'full' ? 'bw-btn-soft' : progress.answered === 0 ? 'bw-btn-line' : 'bw-btn-soft')}
          onClick={(event) => { event.stopPropagation(); open() }}
        >
          {status.id === 'decided' ? '查看卡片' : status.id === 'full' ? '去决策' : status.id === 'abandoned' ? '重新看' : progress.answered === 0 ? '开始' : '继续'}
        </button>
      </div>
    </div>
  )
}

function WeekCard({ store }) {
  const stats = weekStats(store.subjects)
  const max = Math.max(1, ...stats.bars)
  const today = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1
  return (
    <div className="bw-rail-card">
      <div className="bw-rail-title">本周 <span>{formatWeekRange()}</span></div>
      <div className="bw-metrics">
        <div className="bw-metric"><b>{stats.total}</b><span>答了 {stats.total} 问</span></div>
        <div className="bw-metric"><b>{stats.days}</b><span>有记录 {stats.days} 天</span></div>
        <div className="bw-metric"><b>{stats.full}</b><span>满百 {stats.full} 只</span></div>
      </div>
      <div className="bw-week">
        {stats.bars.map((value, index) => (
          <i key={index} className={index === today ? 'today' : value > 0 ? 'on' : ''} style={{ '--h': `${Math.max(8, (value / max) * 100)}%` }} />
        ))}
      </div>
      <div className="bw-week-labels"><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span><span>日</span></div>
    </div>
  )
}

function formatWeekRange() {
  const now = new Date()
  const day = now.getDay() === 0 ? 6 : now.getDay() - 1
  const start = new Date(now)
  start.setDate(now.getDate() - day)
  const end = new Date(start)
  end.setDate(start.getDate() + 6)
  return `${formatDate(start).slice(5)} – ${formatDate(end).slice(5)}`
}

function Library({ runtime, state, subject, progress }) {
  const [filter, setFilter] = useState('all')
  const store = state.store
  const subjects = store.subjects
  const settings = store.settings
  const fullCount = subjects.filter((item) => progressOf(item).isFull).length
  const totalAnswered = subjects.reduce((sum, item) => sum + progressOf(item).answered, 0)
  const recent = subjects.find((item) => item.decision?.status === 'recorded')
  const today = subject ? countToday(subject) : 0
  const sprintSubject = subject && subject.decision?.status !== 'recorded' && subject.decision?.status !== 'abandoned'
    ? subject
    : subjects.find((item) => item.decision?.status !== 'recorded' && item.decision?.status !== 'abandoned') ?? subject
  const sprintProgress = sprintSubject ? progressOf(sprintSubject) : null
  const sprintQid = sprintSubject ? currentQuestionId(sprintSubject, null) : null
  const sprintQuestion = sprintQid ? QUESTION_BY_ID[sprintQid] : null
  const sprintSection = sprintQuestion ? SECTIONS[sprintQuestion.section] : null
  const sprintToday = sprintSubject ? countToday(sprintSubject) : 0

  const filtered = subjects.filter((item) => {
    const progress = progressOf(item)
    const status = statusOf(item, settings)
    if (filter === 'researching') return status.id === 'researching' || status.id === 'new'
    if (filter === 'full') return progress.isFull
    if (filter === 'decided') return status.id === 'decided'
    return true
  })

  const openSprint = () => {
    if (!sprintSubject) {
      runtime.openModal('add')
      return
    }
    if (sprintProgress?.isFull) runtime.openDesk('gate', sprintSubject.id)
    else runtime.openDesk('question', sprintSubject.id)
  }
  const cycleSubject = () => {
    if (subjects.length < 2) return
    const index = subjects.findIndex((item) => item.id === subject?.id)
    const next = subjects[(index + 1) % subjects.length]
    runtime.setActive(next.id)
  }

  const tasks = []
  for (const item of subjects) {
    if (tasks.length >= 3) break
    const p = progressOf(item)
    const s = statusOf(item, settings)
    if (s.id === 'decided' || s.id === 'abandoned') continue
    tasks.push({ subject: item, progress: p, status: s })
  }

  return (
    <div className="bw-lib">
      <nav className="bw-nav">
        <div className="bw-nav-label">工作台</div>
        <button type="button" className="bw-nav-item active"><Icon name="doc" size={15} />研究对象<span className="bw-n">{subjects.length}</span></button>
        <button type="button" className="bw-nav-item" onClick={openSprint}><Icon name="grid" size={15} />今日 10 问<span className="bw-n">{today}/10</span></button>
        <button type="button" className="bw-nav-item" onClick={() => runtime.openModal('bank')}><Icon name="spark" size={15} />问题库<span className="bw-n">100</span></button>
        <button type="button" className="bw-nav-item" onClick={() => runtime.openModal('decisions')}><Icon name="check" size={15} />决策记录<span className="bw-n">{subjects.filter((item) => item.decision?.status === 'recorded').length}</span></button>
        <button type="button" className="bw-nav-item" onClick={() => runtime.openModal('settings')}><Icon name="sliders" size={15} />设置</button>
        <div className="bw-nav-gap" />
        <div className="bw-nav-card">
          <div className="bw-nav-card-title">100 问 <span>10 个维度</span></div>
          <p>问够，再下手。满百才解锁买入决策卡。</p>
          <MiniGrid subject={subject} />
          <a href="#" onClick={(event) => { event.preventDefault(); runtime.openModal('bank') }}>查看问题库</a>
        </div>
        <div className="bw-nav-foot"><span className="bw-dot" />本地档案 · {state.saving ? '保存中…' : '已保存'}</div>
      </nav>

      <main className="bw-lib-main">
        <div className="bw-lib-head">
          <div>
            <h1 className="bw-h1">研究对象</h1>
            <div className="bw-sub">{subjects.length} 只股票 · 已答 {totalAnswered} 问 · 满百 {fullCount} 只</div>
          </div>
          <div className="bw-lib-head-right">
            <div className="bw-tabs">
              {[['all', '全部', subjects.length], ['researching', '进行中', subjects.filter((item) => ['researching', 'new'].includes(statusOf(item, settings).id)).length], ['full', '已满百', fullCount], ['decided', '已决策', subjects.filter((item) => statusOf(item, settings).id === 'decided').length]].map(([id, label, count]) => (
                <button type="button" key={id} className={cx('bw-tab', filter === id && 'active')} onClick={() => setFilter(id)}>{label} <b>{count}</b></button>
              ))}
            </div>
            <div className="bw-sort">按最近更新<Icon name="down" size={12} /></div>
          </div>
        </div>

        {subjects.length === 0 ? (
          <EmptyState
            title="从一只你真正想买的股票开始"
            text="每只股票一张 100 问的卷子。先不用想买多少，先把问题问完。"
            action="添加第一个标的"
            onAction={() => runtime.openModal('add')}
          />
        ) : (
          <>
            {sprintSubject ? (
              <section className="bw-sprint">
                <Ring value={Math.min(10, sprintToday) * 10} size={40} label={`${Math.min(10, sprintToday)}/10`} />
                <div className="bw-sprint-copy">
                  <div className="bw-kicker">今日冲刺</div>
                  <div className="bw-sprint-title">
                    {sprintSubject.name} · {sprintProgress?.isFull ? '满百，去决策' : sprintQuestion ? `接着第 ${sprintQuestion.index} 问` : '继续研究'}
                    <span>{sprintProgress?.isFull ? ' 100 / 100' : ` 还剩 ${sprintProgress?.remaining ?? 0} 问`}</span>
                  </div>
                  <div className="bw-sprint-sub">
                    {sprintSection ? `${sprintSection.name} ${sprintProgress?.sections[sprintQuestion.section].answered}/10` : '10 个维度全部完成'} · 约 8 分钟 · 今天已答 {sprintToday} 问
                  </div>
                </div>
                <div className="bw-sprint-right">
                  <Dots on={sprintToday} total={10} large />
                  <button type="button" className="bw-btn bw-btn-ghost" onClick={cycleSubject}>换一只</button>
                  <button type="button" className="bw-btn bw-btn-primary" onClick={openSprint}>
                    {sprintProgress?.isFull ? '去决策' : '继续答题'}
                    <Icon name="arrow" size={13} />
                  </button>
                </div>
              </section>
            ) : null}

            <div className="bw-list-head">
              <div className="bw-list-title">全部标的</div>
              <div className="bw-list-count">{filtered.length}</div>
            </div>
            <div className="bw-rows">
              {filtered.map((item) => (
                <LibraryRow key={item.id} subject={item} active={item.id === subject?.id} runtime={runtime} settings={settings} />
              ))}
            </div>

            {tasks.length > 0 ? (
              <section className="bw-next">
                <div className="bw-list-head" style={{ marginTop: 0 }}>
                  <div className="bw-list-title">接下来</div>
                  <div className="bw-list-count">按你的节奏</div>
                </div>
                <div className="bw-next-list">
                  {tasks.map(({ subject: item, progress: p, status: s }) => {
                    const qid = nextUnanswered(item, 'q00')
                    const q = qid ? QUESTION_BY_ID[qid] : null
                    const flags = redFlagsOf(item)
                    const copy = p.isFull
                      ? `满百${flags.length ? ` · 解释 ${flags.length} 个红标` : ''} · 去决策`
                      : q ? `下一批 10 问 · 约 8 分钟` : '继续研究'
                    return (
                      <div className="bw-next-row" key={item.id}>
                        <span className="bw-when-mini">{s.id === 'new' ? '开始' : p.isFull ? '决策前' : '今天'}</span>
                        <div className="bw-next-copy"><b>{item.name}</b><span>{copy}</span></div>
                        <button
                          type="button"
                          className="bw-btn bw-btn-line"
                          onClick={() => p.isFull ? runtime.openDesk('gate', item.id) : runtime.openDesk('question', item.id)}
                        >
                          {p.isFull ? '去决策' : '继续'}
                        </button>
                      </div>
                    )
                  })}
                </div>
              </section>
            ) : null}

            {subjects.length <= 1 ? (
              <section className="bw-onboard">
                <div className="bw-onboard-card">
                  <div className="bw-onboard-title">第一次用百问</div>
                  <div className="bw-onboard-steps">
                    <div><b>1</b><span>每天 10 问</span><em>不要求一次答完</em></div>
                    <div><b>2</b><span>答满 100</span><em>不确定也算判断</em></div>
                    <div><b>3</b><span>解释红标</span><em>红标不是否决票</em></div>
                    <div><b>4</b><span>写决策卡</span><em>记录，不下单</em></div>
                  </div>
                </div>
                <div className="bw-onboard-quote">
                  <p>“不是所有股票都值得你问完 100 个问题。问不完，本身就是答案。”</p>
                  <span>百问 · 原则</span>
                </div>
              </section>
            ) : null}
          </>
        )}
      </main>

      <aside className="bw-rail">
        <WeekCard store={store} />
        <div className="bw-rail-card">
          <div className="bw-rail-title">最近决策 <span>{recent ? '1 份' : '0 份'}</span></div>
          {recent ? (
            <>
              <div className="bw-decision-mini">
                <div className="bw-av">{recent.name.slice(0, 1)}</div>
                <div><b>{recent.name}</b><span>{formatDate(recent.decision.recordedAt)} · 买入决策</span></div>
              </div>
              <div className="bw-decision-lines">
                <div className="bw-decision-line"><span>买入价上限</span><b>¥ {recent.decision.maxPrice || '—'}</b></div>
                <div className="bw-decision-line"><span>仓位</span><b>{recent.decision.positionPct || 0}%</b></div>
                <div className="bw-decision-line"><span>状态</span><b>已记录</b></div>
              </div>
              <a className="bw-rail-link" href="#" onClick={(event) => { event.preventDefault(); runtime.openDesk('gate', recent.id) }}>查看决策卡<Icon name="upRight" size={10} /></a>
            </>
          ) : (
            <p style={{ margin: '8px 0 0', fontSize: 10, lineHeight: 1.55, color: 'var(--muted)' }}>还没有记录。满百后，这里会出现你的第一张决策卡。</p>
          )}
        </div>
        <div className="bw-rail-card">
          <div className="bw-rail-title">问题库 <span>100</span></div>
          <p style={{ margin: '4px 0 8px', fontSize: 9.5, lineHeight: 1.5, color: 'var(--muted)' }}>10 个维度 × 10 问。顺序可以跳，但满百才解锁决策卡。</p>
          <MiniGrid subject={subject} />
          <a className="bw-rail-link" href="#" onClick={(event) => { event.preventDefault(); runtime.openModal('bank') }}>查看 100 问<Icon name="upRight" size={10} /></a>
        </div>
        <div className="bw-rail-card">
          <div className="bw-rail-title">满百规则 <span>3 条</span></div>
          <div className="bw-rules">
            <div className="bw-rule"><i>1</i>100/100 已答，不适用最多 10 题</div>
            <div className="bw-rule"><i>2</i>红标必须写解释，不能跳过</div>
            <div className="bw-rule"><i>3</i>决策卡完整，冷静期 {store.settings.cooldownHours}h</div>
          </div>
        </div>
        <SyncNote state={state} runtime={runtime} />
      </aside>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* question view                                                       */
/* ------------------------------------------------------------------ */

function AnswerEditor({ runtime, qid, question, answer }) {
  const [note, setNote] = useState(answer?.note ?? '')
  const [evidence, setEvidence] = useState(answer?.evidence ?? '')
  useEffect(() => {
    setNote(answer?.note ?? '')
    setEvidence(answer?.evidence ?? '')
  }, [qid])

  const changeNote = (value) => {
    setNote(value)
    runtime.setAnswer(qid, { note: value })
  }
  const changeEvidence = (value) => {
    setEvidence(value)
    runtime.setAnswer(qid, { evidence: value })
  }
  return (
    <>
      <div className="bw-note-wrap">
        <textarea
          className="bw-note"
          spellCheck={false}
          value={note}
          placeholder={question.requiresNote ? '这题要写依据才算完成。写下判断、数字或你还需要核实的东西…' : '一句话记下判断也可以；有数字、来源更好…'}
          onChange={(event) => changeNote(event.target.value)}
        />
        <div className="bw-note-meta">{[...note].length} 字</div>
      </div>
      <div className="bw-evidence">
        <Icon name="link" size={12} />
        <input
          className="bw-evidence-input"
          value={evidence}
          placeholder="来源 / 页码 / 链接（可选）"
          onChange={(event) => changeEvidence(event.target.value)}
        />
        <span className="bw-conf">
          置信度
          {CONFIDENCE.map((item) => (
            <button
              type="button"
              key={item.id}
              className={cx('bw-conf-chip', answer?.confidence === item.id && 'on')}
              onClick={() => runtime.setAnswer(qid, { confidence: item.id })}
            >
              {item.label}
            </button>
          ))}
        </span>
      </div>
      <button type="button" className="bw-ai-line" onClick={() => runtime.askDSH(qid)}>
        <Icon name="spark" size={12} />
        让 DSH 帮我查这一问
        <span>只生成提问，不替你作答</span>
      </button>
    </>
  )
}

export function QuestionView({ runtime, state, subject }) {
  const [query, setQuery] = useState('')
  const qid = state.questionId && QUESTION_BY_ID[state.questionId] ? state.questionId : currentQuestionId(subject, null)
  const question = QUESTION_BY_ID[qid] ?? QUESTIONS[0]
  const answer = subject?.answers?.[question.id]
  const progress = progressOf(subject)
  const section = SECTIONS[question.section]
  const flags = redFlagsOf(subject)
  const nextId = nextUnanswered(subject, question.id)
  const currentIndex = question.index

  const go = (id) => runtime.openQuestion(id)
  const goNext = () => {
    const next = nextUnanswered(subject, question.id)
    if (next) {
      go(next)
      return
    }
    if (progress.isFull) {
      runtime.openDesk('gate')
      return
    }
    const gate = gateOf(subject, state.store.settings)
    runtime.toast(gate.blockers[0] ?? '还有条件没满足，先去满百决策看看。', 'info')
  }
  const goPrev = () => {
    const previous = QUESTIONS[(currentIndex - 2 + TOTAL) % TOTAL]
    go(previous.id)
  }

  useEffect(() => {
    const onKey = (event) => {
      if (event.defaultPrevented) return
      const target = event.target
      const typing = target instanceof HTMLElement && target.closest('input,textarea,select,[contenteditable="true"]')
      if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
        event.preventDefault()
        goNext()
        return
      }
      if (typing) return
      if (['1', '2', '3', '4'].includes(event.key)) {
        const verdict = VERDICTS[Number(event.key) - 1]
        runtime.setAnswer(question.id, { verdict: verdict.id })
        return
      }
      if (event.key === 'j' || event.key === 'ArrowRight') goNext()
      if (event.key === 'k' || event.key === 'ArrowLeft') goPrev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [question.id, subject, progress.answered, progress.requiredMissing.length])

  const jumpFilter = (kind) => {
    if (kind === 'flag') {
      const flag = flags[0]
      if (flag) go(flag.question.id)
      else runtime.toast('还没有红标。', 'info')
      return
    }
    if (kind === 'unsure') {
      const id = nextUnanswered(subject, 'q00', 'unsure')
      if (id) go(id)
      else runtime.toast('还没有“不确定”的题。', 'info')
      return
    }
    const id = nextUnanswered(subject, question.id, 'all')
    if (id) go(id)
    else runtime.toast('100 问都已经有判断了。', 'info')
  }

  const onSearch = (event) => {
    if (event.key !== 'Enter') return
    const trimmed = query.trim()
    if (trimmed === '') return
    const found = QUESTIONS.find((item) => item.text.includes(trimmed) || item.why.includes(trimmed))
    if (found) {
      go(found.id)
      setQuery('')
    } else {
      runtime.toast('没有找到包含这几个字的问题。', 'info')
    }
  }

  const verdictButtons = VERDICTS.map((verdict) => (
    <button
      type="button"
      key={verdict.id}
      className={cx('bw-verdict', answer?.verdict === verdict.id && 'on')}
      aria-pressed={answer?.verdict === verdict.id}
      onClick={() => runtime.setAnswer(question.id, { verdict: verdict.id })}
    >
      {verdict.label} <kbd>{verdict.key}</kbd>
    </button>
  ))

  return (
    <>
      <StockHeader runtime={runtime} subject={subject} view="question" progress={progress} />
      <div className="bw-panel-body">
        <aside className="bw-sections">
          <div className="bw-search">
            <Icon name="search" size={13} />
            <input
              className="bw-search-input"
              value={query}
              placeholder="搜索问题，回车跳转"
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={onSearch}
            />
          </div>
          <div className="bw-sections-label">10 个维度</div>
          <div className="bw-sec-list">
            {SECTIONS.map((item, index) => {
              const sectionProgress = progress.sections[index]
              const active = index === question.section
              return (
                <button
                  type="button"
                  key={item.id}
                  className={cx('bw-sec', active && 'active')}
                  onClick={() => {
                    const first = QUESTIONS.find((candidate) => candidate.section === index && !answerComplete(candidate, subject.answers?.[candidate.id]))
                      ?? QUESTIONS.find((candidate) => candidate.section === index)
                    if (first) go(first.id)
                  }}
                >
                  <span className="bw-num">{String(index + 1).padStart(2, '0')}</span>
                  <span className="bw-nm">{item.name}</span>
                  <span className="bw-ct">{sectionProgress.answered}/10</span>
                  <span className="bw-bar"><i style={{ '--w': `${sectionProgress.answered * 10}%` }} /></span>
                  {sectionProgress.flags > 0 ? <span className="bw-flag" /> : null}
                </button>
              )
            })}
          </div>
          <div className="bw-sec-filters">
            <button type="button" className="bw-chip red" onClick={() => jumpFilter('flag')}>红标 {progress.flags}</button>
            <button type="button" className="bw-chip amber" onClick={() => jumpFilter('unsure')}>不确定 {progress.unsure}</button>
            <button type="button" className="bw-chip gray" onClick={() => jumpFilter('unanswered')}>未答 {progress.remaining}</button>
            <div className="bw-toggle"><span className="bw-toggle-dot" />答错可以改，判断比速度重要</div>
          </div>
        </aside>

        <main className="bw-qpane">
          <div className="bw-qtop">
            <span className="bw-qkicker">第 {currentIndex} 问</span>
            <span className="bw-chip blue">{section.name}</span>
            {question.badAnswer ? <span className="bw-chip red">红标题</span> : null}
            {question.requiresNote ? <span className="bw-chip amber">需写依据</span> : null}
            <span className="bw-qnav">
              {currentIndex} / {TOTAL}
              <button type="button" aria-label="上一题" onClick={goPrev}><Icon name="left" size={12} /></button>
              <button type="button" aria-label="下一题" onClick={goNext}><Icon name="right" size={12} /></button>
            </span>
          </div>
          <h2 className="bw-qtext">{question.text}</h2>
          <div className="bw-why">
            <b>为什么问这个</b>
            <p>{question.why}</p>
          </div>
          <div className="bw-answer-label">你的判断 <span>快捷键 1–4</span></div>
          <div className="bw-verdicts">{verdictButtons}</div>
          <AnswerEditor runtime={runtime} qid={question.id} question={question} answer={answer} />
          <div className="bw-qfoot">
            {state.error ? <SyncNote state={state} runtime={runtime} compact /> : (
              <div className="bw-saved"><span className="bw-dot" />{state.saving ? '保存中…' : `已自动保存${answer?.updatedAt ? ` · ${formatTime(answer.updatedAt)}` : ''}`}</div>
            )}
            <div className="bw-spacer" />
            <button type="button" className="bw-btn-skip" onClick={goNext}>跳过</button>
            <button type="button" className="bw-btn bw-btn-primary bw-btn-next" onClick={goNext}>
              {nextId ? '保存并下一题' : progress.isFull ? '去满百决策' : '检查未答'}
              <kbd>⌘↵</kbd>
            </button>
          </div>
        </main>

        <aside className="bw-maprail">
          <div className="bw-map-card">
            <div className="bw-map-head"><b>100 问地图</b><span>{progress.answered} / {TOTAL}</span></div>
            <MapGrid subject={subject} currentId={question.id} onPick={go} />
            <div className="bw-legend">
              <span><i className="bw-cell ev" />有据</span>
              <span><i className="bw-cell ans" />已答</span>
              <span><i className="bw-cell draft" />待补</span>
              <span><i className="bw-cell flag" />红标</span>
              <span><i className="bw-cell na" />不适用</span>
            </div>
            <div className="bw-map-progress"><span>距满百 {progress.remaining} 问</span><span className="bw-track"><i style={{ width: `${progress.answered}%` }} /></span></div>
          </div>

          {flags.length > 0 ? (
            <div className="bw-flag-card">
              <div className="bw-flag-head"><Icon name="alert" size={12} />红标 {flags.length}<span>满百前需解释</span></div>
              {flags.slice(0, 2).map((flag) => (
                <div className="bw-flag-row" key={flag.question.id} onClick={() => runtime.openModal('flag', { qid: flag.question.id })}>
                  <span><b>{flag.question.id.toUpperCase()}</b> {flag.question.text} — 答「{verdictLabel(flag.answer?.verdict)}」</span>
                  <span className="bw-go">{flag.explained ? '已解释' : '去解释'}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="bw-tip-card">
              <b>目前没有红标</b>
              <p>触发红标时，这里会出现需要你解释的题。</p>
            </div>
          )}

          <div className="bw-tip-card">
            <b>按每天 10 问，约 {Math.max(1, Math.ceil(progress.remaining / 10))} 天满百</b>
            <p>{progress.remaining > 0 ? `今天还差 ${Math.max(0, 10 - countToday(subject))} 问。答不完也没关系，判断可以改。` : '100 问都答完了，去处理红标和决策卡。'}</p>
            <Dots on={countToday(subject)} total={10} />
          </div>

          <div className="bw-quote-card">
            <div className="bw-qm">“</div>
            <p>问问题不是为了找买入理由，而是为了找到不买的理由。</p>
            <span>百问 · 原则</span>
          </div>
        </aside>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* gate                                                                */
/* ------------------------------------------------------------------ */

function LockedGate({ runtime, subject, gate }) {
  const progress = gate.progress
  return (
    <div className="bw-gate-locked">
      <h3>决策卡还没解锁</h3>
      <p>满百不是点一下按钮，是 100 个判断都留下痕迹。现在打开这扇门的条件：</p>
      <div className="bw-lock-list">
        <div className={cx('bw-lock-row', progress.answered === TOTAL && 'done')}>
          <span className="bw-ic"><Icon name={progress.answered === TOTAL ? 'check' : 'clock'} size={10} /></span>
          100/100 已答 <span className="bw-v">{progress.answered} / {TOTAL}</span>
        </div>
        <div className={cx('bw-lock-row', progress.requiredMissing.length === 0 && 'done')}>
          <span className="bw-ic"><Icon name={progress.requiredMissing.length === 0 ? 'check' : 'clock'} size={10} /></span>
          必写题有依据 <span className="bw-v">{progress.requiredMissing.length === 0 ? '已齐' : `还差 ${progress.requiredMissing.length}`}</span>
        </div>
        <div className={cx('bw-lock-row', progress.na <= MAX_NA && 'done')}>
          <span className="bw-ic"><Icon name={progress.na <= MAX_NA ? 'check' : 'alert'} size={10} /></span>
          “不适用”不超过 {MAX_NA} 题 <span className="bw-v">{progress.na} 题</span>
        </div>
        <div className={cx('bw-lock-row', gate.unexplained === 0 && 'done')}>
          <span className="bw-ic"><Icon name={gate.unexplained === 0 ? 'check' : 'alert'} size={10} /></span>
          红标解释 <span className="bw-v">{gate.unexplained === 0 ? '已清' : `还差 ${gate.unexplained}`}</span>
        </div>
      </div>
      <button type="button" className="bw-btn bw-btn-primary" style={{ marginTop: 14 }} onClick={() => runtime.openDesk('question', subject.id)}>
        继续答题
        <Icon name="arrow" size={13} />
      </button>
    </div>
  )
}

function FinalChecks({ decision, onToggle }) {
  const checks = Array.isArray(decision?.finalChecks) ? decision.finalChecks : [false, false, false]
  return (
    <div className="bw-last-checks">
      <div className="bw-lc-head">落笔前，最后三问 <span>不重复计入 100 问</span></div>
      {FINAL_CHECKS.map((text, index) => (
        <button
          type="button"
          key={text}
          className={cx('bw-check-row', checks[index] && 'on')}
          onClick={() => onToggle(index)}
        >
          <span className="bw-check-box">{checks[index] ? '✓' : ''}</span>
          <span className="bw-check-text">{text}</span>
        </button>
      ))}
    </div>
  )
}

function GateChecklist({ gate }) {
  const cooldownValue = gate.cooldown.passed ? '已满' : gate.cooldown.remainingMs === null ? '未开始' : formatDuration(gate.cooldown.remainingMs)
  const rows = [
    { label: '100/100 已答', value: `${gate.progress.answered} / ${TOTAL}`, ok: gate.progress.answered === TOTAL, warn: gate.progress.answered < TOTAL },
    { label: '决策卡', value: `${gate.fields} / 5`, ok: gate.fields === 5, warn: gate.fields < 5 },
    { label: '红标解释', value: `${gate.flags.length - gate.unexplained} / ${gate.flags.length}`, ok: gate.unexplained === 0, warn: gate.unexplained > 0 },
    { label: `冷静期 ${gate.cooldown.hours}h`, value: cooldownValue, ok: gate.cooldown.passed, warn: !gate.cooldown.passed },
    { label: '最后三问', value: `${gate.checks} / 3`, ok: gate.checks === 3, warn: gate.checks < 3 },
  ]
  return (
    <div className="bw-checklist">
      {rows.map((row) => (
        <div className={cx('bw-check', row.ok ? 'ok' : row.warn ? 'warn' : 'wait')} key={row.label}>
          <span className="bw-ic"><Icon name={row.ok ? 'check' : row.warn ? 'alert' : 'clock'} size={10} /></span>
          <b>{row.label}</b>
          <span className="bw-v">{row.value}</span>
        </div>
      ))}
    </div>
  )
}

function GateRail({ runtime, subject, gate }) {
  const decision = subject.decision ?? {}
  return (
    <aside className="bw-gate-rail">
      <div className="bw-gate-card">
        <div className="bw-gate-card-title">决策闸门 <span>只差最后一道</span></div>
        <GateChecklist gate={gate} />
        <div className="bw-gate-divider" />
        <div className="bw-gate-card-title" style={{ fontSize: 10 }}>决策卡 <span>记录，不下单</span></div>
        <div className="bw-card-preview" style={{ marginTop: 7 }}>
          <div className="bw-cp-name">{subject.name} <span className="bw-code">{subject.code}</span></div>
          <div className="bw-stamp">待确认</div>
          <div className="bw-cp-line"><span>买入价上限</span><b>{decision.maxPrice ? `¥ ${decision.maxPrice}` : '—'}</b></div>
          <div className="bw-cp-line"><span>仓位</span><b>{decision.positionPct || 0}%</b></div>
          <div className="bw-cp-line"><span>卖出条件</span><b>{Array.isArray(decision.sellRules) ? decision.sellRules.filter(Boolean).length : 0} 条</b></div>
          <div className="bw-cp-line"><span>一句话逻辑</span><b>{decision.thesis ? decision.thesis.slice(0, 12) + (decision.thesis.length > 12 ? '…' : '') : '—'}</b></div>
        </div>
        <button type="button" className="bw-btn bw-btn-primary bw-gate-cta" disabled={!gate.canRecord} onClick={() => runtime.record()}>
          <Icon name={gate.canRecord ? 'check' : 'lock'} size={13} />
          记录买入决策
        </button>
        <div className="bw-gate-hint">{gate.canRecord ? '条件都齐了，可以落笔。' : gate.blockers[0] ?? '还有条件未满足。'}</div>
        <button type="button" className="bw-gate-abandon" onClick={() => runtime.abandon()}>放弃这次买入</button>
      </div>

      <div className="bw-flag-explain">
        <b>红标不是否决票</b>
        <p>它只要求你在买之前，亲口解释一次。解释会写进决策卡，方便以后复盘时对照。</p>
      </div>

      <div className="bw-cool-card">
        <div className="bw-rail-title">冷静期 <span>{gate.cooldown.hours} 小时</span></div>
        <div className="bw-cool-time">
          {gate.cooldown.passed ? `已满 · ${gate.cooldown.dueAt ? `${formatDateTime(gate.cooldown.dueAt)} 后可决策` : '可决策'}` : gate.cooldown.remainingMs === null ? '满百后开始计时' : `还剩 ${formatDuration(gate.cooldown.remainingMs)}`}
        </div>
        <div className="bw-cool-track"><i style={{ width: gate.cooldown.passed ? '100%' : '8%' }} /></div>
        <p>隔一晚再决定。急的那一下，通常不是机会。</p>
      </div>
    </aside>
  )
}

export function GateView({ runtime, state, subject }) {
  const gate = gateOf(subject, state.store.settings)
  if (gate.isRecorded || gate.isAbandoned || subject?.decision?.status === 'recorded' || subject?.decision?.status === 'abandoned') {
    return <RecordedView runtime={runtime} state={state} subject={subject} gate={gate} />
  }
  const decision = subject.decision ?? {}
  const setField = (field, value) => runtime.setDecisionField(field, value)
  const worstImpact = Number(decision.positionPct) > 0 ? (Number(decision.positionPct) * 0.5).toFixed(1) : '0.0'
  const sells = Array.isArray(decision.sellRules) ? decision.sellRules : ['', '', '']
  const checks = Array.isArray(decision.finalChecks) ? decision.finalChecks : [false, false, false]

  return (
    <>
      <StockHeader runtime={runtime} subject={subject} view="gate" progress={gate.progress} />
      <div className="bw-panel-body">
        <div className="bw-gate">
          <main className="bw-gate-main">
            <div className="bw-gate-kicker">第 10 维度 · 决策</div>
            <h2 className="bw-gate-title">{gate.progress.isFull ? '最后一步' : '满百之前'}</h2>
            <div className="bw-gate-sub">
              {gate.progress.isFull
                ? '100 个回答已经齐了。把它们收束成一张你能执行的决策卡。'
                : '决策卡会在满百后出现。现在先把还没答的、还没写依据的补上。'}
            </div>

            {!gate.progress.isFull ? (
              <LockedGate runtime={runtime} subject={subject} gate={gate} />
            ) : (
              <>
                {gate.flags.length > 0 ? (
                  <div className="bw-flag-block">
                    <div className="bw-flag-block-head">
                      <Icon name="alert" size={13} />
                      {gate.unexplained > 0 ? `${gate.unexplained} 个红标问题还没有解释` : '红标都已解释'}
                      <span>{gate.unexplained > 0 ? '解释后，决策卡才能提交' : '可以继续落笔'}</span>
                    </div>
                    {gate.flags.map((flag) => (
                      <div className="bw-flag-block-row" key={flag.question.id} onClick={() => runtime.openModal('flag', { qid: flag.question.id })}>
                        <span className="bw-q"><b>{flag.question.id.toUpperCase()}</b> {flag.question.text} — 你答了「{verdictLabel(flag.answer?.verdict)}」</span>
                        <span className="bw-act">{flag.explained ? '已解释' : '写解释'}</span>
                      </div>
                    ))}
                  </div>
                ) : null}

                <div className="bw-form">
                  <div className="bw-field">
                    <div className="bw-field-label">一句话逻辑 <span className="bw-req">必填</span><span>说不清就不买</span></div>
                    <textarea className="bw-textarea" spellCheck={false} value={decision.thesis ?? ''} placeholder="用一句话写下：你赚的是什么钱，为什么不赌另一件事。" onChange={(event) => setField('thesis', event.target.value)} />
                  </div>

                  <div className="bw-grid2">
                    <div className="bw-field">
                      <div className="bw-field-label">买入价上限 <span className="bw-req">必填</span></div>
                      <div className="bw-affix"><span className="bw-pre">¥</span><input className="bw-input" value={decision.maxPrice ?? ''} placeholder="0.00" onChange={(event) => setField('maxPrice', event.target.value)} /><span className="bw-post">元</span></div>
                      <div className="bw-helper">超过这个价，就不买。它是纪律，不是预测。</div>
                    </div>
                    <div className="bw-field">
                      <div className="bw-field-label">仓位与最坏情况 <span className="bw-req">必填</span></div>
                      <div className="bw-slider">
                        <input className="bw-range" type="range" min="0" max="30" step="1" value={Number(decision.positionPct) || 0} onChange={(event) => setField('positionPct', Number(event.target.value))} />
                        <span className="bw-val">{Number(decision.positionPct) || 0}%</span>
                      </div>
                      <div className="bw-helper">最坏情况 -50% → 总资产 <b>-{worstImpact}%</b></div>
                      <input className="bw-input" style={{ height: 31, marginTop: 5, fontSize: 10.5 }} value={decision.worstCase ?? ''} placeholder="把最坏情况写进决策卡…" onChange={(event) => setField('worstCase', event.target.value)} />
                    </div>
                  </div>

                  <div className="bw-field">
                    <div className="bw-field-label">卖出条件 <span className="bw-req">必填</span><span>三种情况，各写一条</span></div>
                    {[0, 1, 2].map((index) => (
                      <div className="bw-sell-row" key={index}>
                        <span className="bw-n">{index + 1}</span>
                        <input className="bw-input" value={sells[index] ?? ''} placeholder={index === 0 ? '基本面恶化：…' : index === 1 ? '估值过高：…' : '有更好的机会：…'} onChange={(event) => runtime.setSellRule(index, event.target.value)} />
                      </div>
                    ))}
                  </div>

                  <div className="bw-field">
                    <div className="bw-field-label">反方观点 <span className="bw-req">必填</span><span>最有力的反对意见</span></div>
                    <textarea className="bw-textarea" spellCheck={false} value={decision.counterView ?? ''} placeholder="如果你是多头最怕的那篇报告，会怎么写？" onChange={(event) => setField('counterView', event.target.value)} />
                  </div>
                </div>

                <FinalChecks decision={decision} onToggle={runtime.toggleFinalCheck} />

                <div className="bw-gate-foot">
                  只记录决策，不会连接券商下单。百问不构成投资建议。
                  <span className="bw-links">
                    <a href="#" onClick={(event) => { event.preventDefault(); runtime.openModal('bank') }}>查看 100 问底稿</a>
                    <a href="#" onClick={(event) => { event.preventDefault(); runtime.exportSubject() }}>导出决策卡</a>
                  </span>
                </div>
              </>
            )}
          </main>
          <GateRail runtime={runtime} subject={subject} gate={gate} />
        </div>
      </div>
    </>
  )
}

function RecordedView({ runtime, state, subject, gate }) {
  const decision = subject.decision ?? {}
  const recorded = subject.decision?.status === 'recorded'
  const flags = redFlagsOf(subject)
  const sells = Array.isArray(decision.sellRules) ? decision.sellRules : []
  return (
    <>
      <StockHeader runtime={runtime} subject={subject} view="gate" progress={progressOf(subject)} />
      <div className="bw-panel-body">
        <div className="bw-gate">
          <main className="bw-gate-main">
            <div className="bw-gate-kicker">{recorded ? '决策已记录' : '这次放弃'} · {formatDate(decision.recordedAt ?? subject.updatedAt)}</div>
            <h2 className="bw-gate-title">{recorded ? '这张卡写完了' : '你没有下手'}</h2>
            <div className="bw-gate-sub">
              {recorded ? '它只在本机。下次复盘时，回来对照这张卡。' : '放弃也是一次决策。底稿还在，想重新看的时候随时回来。'}
            </div>
            <div className="bw-record">
              <h4>{subject.name} <span className="bw-code">{subject.code}</span></h4>
              <div className="bw-cp-line"><span>一句话逻辑</span><b>{decision.thesis || '—'}</b></div>
              <div className="bw-cp-line"><span>买入价上限</span><b>{decision.maxPrice ? `¥ ${decision.maxPrice}` : '—'}</b></div>
              <div className="bw-cp-line"><span>仓位</span><b>{decision.positionPct || 0}%</b></div>
              <div className="bw-cp-line"><span>最坏情况</span><b>{decision.worstCase || '—'}</b></div>
              <div className="bw-cp-line"><span>反方观点</span><b>{decision.counterView || '—'}</b></div>
            </div>
            <div className="bw-form" style={{ marginTop: 12 }}>
              <div className="bw-field">
                <div className="bw-field-label">卖出条件</div>
                {sells.map((rule, index) => (
                  <div className="bw-sell-row" key={index}><span className="bw-n">{index + 1}</span><div className="bw-record" style={{ flex: 1, marginTop: 0, padding: '7px 10px' }}><p style={{ margin: 0 }}>{rule || '—'}</p></div></div>
                ))}
              </div>
            </div>
            {flags.length > 0 ? (
              <div className="bw-flag-block" style={{ marginTop: 12 }}>
                <div className="bw-flag-block-head"><Icon name="alert" size={13} />红标解释<span>复盘时对照</span></div>
                {flags.map((flag) => (
                  <div className="bw-flag-block-row" key={flag.question.id}>
                    <span className="bw-q"><b>{flag.question.id.toUpperCase()}</b> {flag.question.text}</span>
                    <span className="bw-act">{flag.explanation || '未解释'}</span>
                  </div>
                ))}
              </div>
            ) : null}
            <div className="bw-gate-foot">
              只记录决策，不会连接券商下单。百问不构成投资建议。
              <span className="bw-links">
                <a href="#" onClick={(event) => { event.preventDefault(); runtime.exportSubject() }}>导出决策卡</a>
                <a href="#" onClick={(event) => { event.preventDefault(); runtime.reopen() }}>重新研究</a>
              </span>
            </div>
          </main>
          <aside className="bw-gate-rail">
            <div className="bw-gate-card">
              <div className="bw-gate-card-title">{recorded ? '决策卡' : '已放弃'} <span>{recorded ? '已记录' : '底稿保留'}</span></div>
              <GateChecklist gate={gate} />
              <div className="bw-gate-divider" />
              <div className="bw-card-preview">
                <div className="bw-cp-name">{subject.name} <span className="bw-code">{subject.code}</span></div>
                <div className="bw-stamp">{recorded ? '已记录' : '已放弃'}</div>
                <div className="bw-cp-line"><span>买入价上限</span><b>{decision.maxPrice ? `¥ ${decision.maxPrice}` : '—'}</b></div>
                <div className="bw-cp-line"><span>仓位</span><b>{decision.positionPct || 0}%</b></div>
                <div className="bw-cp-line"><span>记录时间</span><b>{decision.recordedAt ? formatDate(decision.recordedAt) : '—'}</b></div>
              </div>
              <button type="button" className="bw-btn bw-btn-line bw-gate-cta" onClick={() => runtime.setView('library')}>返回工作台</button>
              <button type="button" className="bw-gate-abandon" onClick={() => runtime.reopen()}>重新研究这只股票</button>
            </div>
            <div className="bw-flag-explain">
              <b>复盘时看什么</b>
              <p>先看红标有没有真的发生，再看卖出条件有没有被触发。不要只看股价。</p>
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* quick card + desk + modals                                          */
/* ------------------------------------------------------------------ */

export function Popover({ runtime, state }) {
  const subject = runtime.activeSubject()
  const qid = state.questionId && QUESTION_BY_ID[state.questionId] ? state.questionId : subject ? currentQuestionId(subject, null) : null
  const question = qid ? QUESTION_BY_ID[qid] : null
  const answer = subject && qid ? subject.answers?.[qid] : null
  const progress = subject ? progressOf(subject) : null
  const section = question ? SECTIONS[question.section] : null
  const today = subject ? countToday(subject) : 0
  const [note, setNote] = useState(answer?.note ?? '')
  useEffect(() => {
    setNote(answer?.note ?? '')
  }, [qid])
  const anchor = state.anchor
  const [viewport, setViewport] = useState(() => ({
    width: typeof window === 'undefined' ? 1280 : window.innerWidth,
    height: typeof window === 'undefined' ? 800 : window.innerHeight,
  }))
  useEffect(() => {
    const onResize = () => setViewport({ width: window.innerWidth, height: window.innerHeight })
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  const width = Math.min(408, viewport.width - 24)
  const left = clamp(anchor ? anchor.left - 60 : (viewport.width - width) / 2, 12, Math.max(12, viewport.width - width - 12))
  const bottom = anchor ? Math.max(12, viewport.height - anchor.top + 8) : 90
  const caret = anchor ? clamp(anchor.left + anchor.width / 2 - left, 18, width - 18) : 52
  const style = { left, bottom, '--bw-caret': `${caret}px` }

  const advance = () => {
    if (!subject) return
    const next = nextUnanswered(subject, qid)
    if (next) {
      runtime.setQuestion(next)
      return
    }
    if (progress?.isFull) runtime.openDesk('gate', subject.id)
    else runtime.toast('还有题只选了判断、没写依据。展开研究台补完。', 'info')
  }
  const changeNote = (value) => {
    setNote(value)
    if (qid) runtime.setAnswer(qid, { note: value })
  }

  return (
    <>
      <div className="bw-pop-backdrop" onClick={() => runtime.closePopover()} />
      <div className="bw-popover" style={style} role="dialog" aria-label="百问快捷答题">
        {!subject ? (
          <>
            <div className="bw-pop-head">
              <div className="bw-brand-mark">百</div>
              <div><div className="bw-pop-name">百问</div><div className="bw-pop-sub">还没有研究对象</div></div>
              <button type="button" className="bw-pop-close" aria-label="关闭" onClick={() => runtime.closePopover()}><Icon name="close" size={13} /></button>
            </div>
            <p style={{ margin: '12px 0 0', fontSize: 11.5, lineHeight: 1.65, color: 'var(--muted)' }}>先添加一只你真正想买的股票。100 问可以慢慢答，但买之前要答完。</p>
            <div className="bw-pop-foot">
              <span className="bw-pop-today">从一只股票开始</span>
              <span className="spacer" />
              <button type="button" className="bw-pop-open" onClick={() => { runtime.closePopover(); runtime.openDesk('library'); runtime.openModal('add') }}>打开研究台 ↗</button>
            </div>
          </>
        ) : (
          <>
            <div className="bw-pop-head">
              <Ring value={progress.answered} size={38} full={progress.isFull} />
              <div>
                <div className="bw-pop-name">{subject.name}</div>
                <div className="bw-pop-sub"><span className="bw-code">{subject.code}</span><span style={{ fontSize: 9, color: 'var(--faint)' }}>今天 +{today}</span></div>
              </div>
              <button type="button" className="bw-pop-close" aria-label="关闭" onClick={() => runtime.closePopover()}><Icon name="close" size={13} /></button>
            </div>
            {question ? (
              <>
                <div className="bw-pop-kicker">{section.name} · 第 {question.index} 问
                  {question.badAnswer ? <span className="bw-chip red" style={{ height: 17, fontSize: 8 }}>红标</span> : null}
                  {question.requiresNote ? <span className="bw-chip amber" style={{ height: 17, fontSize: 8 }}>需写依据</span> : null}
                </div>
                <div className="bw-pop-q">{question.text}</div>
                <div className="bw-pop-verdicts">
                  {VERDICTS.map((verdict) => (
                    <button type="button" key={verdict.id} className={cx('bw-pop-verdict', answer?.verdict === verdict.id && 'on')} onClick={() => runtime.setAnswer(question.id, { verdict: verdict.id })}>{verdict.label}</button>
                  ))}
                </div>
                <input
                  className="bw-pop-note"
                  value={note}
                  placeholder="一句话记下依据…"
                  onChange={(event) => changeNote(event.target.value)}
                  onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); advance() } }}
                />
                <div className="bw-pop-foot">
                  <span className="bw-pop-today">今日 {Math.min(10, today)}/10<Dots on={today} total={10} /></span>
                  <span className="spacer" />
                  <button type="button" className="bw-pop-skip" onClick={advance}>跳过</button>
                  <button type="button" className="bw-pop-open" onClick={advance}>下一题</button>
                  <button type="button" className="bw-pop-open" onClick={() => { runtime.closePopover(); runtime.openDesk('question', subject.id) }}>展开研究台 ↗</button>
                </div>
              </>
            ) : (
              <p style={{ margin: '12px 0 0', fontSize: 11.5, color: 'var(--muted)' }}>100 问已经答完，去处理红标和决策卡。</p>
            )}
          </>
        )}
      </div>
    </>
  )
}

export function Desk({ runtime, state }) {
  const subject = runtime.activeSubject()
  const view = subject ? state.view : 'library'
  const progress = subject ? progressOf(subject) : null
  const gate = subject ? gateOf(subject, state.store.settings) : null
  useEffect(() => {
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      if (state.modal) {
        runtime.closeModal()
        return
      }
      runtime.closeDesk()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [state.modal])

  return (
    <div className="bw-scrim" onMouseDown={(event) => { if (event.target === event.currentTarget) runtime.closeDesk() }}>
      <div className="bw-panel" role="dialog" aria-modal="true" aria-label="百问研究台" tabIndex={-1}>
        <Topbar runtime={runtime} state={state} subject={subject} view={view} />
        {subject?.demo && view !== 'gate' ? <DemoBanner runtime={runtime} subject={subject} progress={progress} gate={gate} /> : null}
        {!subject ? (
          <EmptyState
            title="还没有研究对象"
            text="从一只你真正想买的股票开始。先问 100 个问题，再决定要不要下手。"
            action="添加第一个标的"
            onAction={() => runtime.openModal('add')}
          />
        ) : view === 'question' ? (
          <QuestionView runtime={runtime} state={state} subject={subject} />
        ) : view === 'gate' ? (
          <GateView runtime={runtime} state={state} subject={subject} />
        ) : (
          <Library runtime={runtime} state={state} subject={subject} progress={progress} />
        )}
      </div>
    </div>
  )
}

function ModalShell({ title, sub, wide = false, onClose, children }) {
  return (
    <div className="bw-modal-scrim" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <div className={cx('bw-modal', wide && 'wide')} role="dialog" aria-modal="true" aria-label={title}>
        <div className="bw-modal-title">{title}{sub ? <span className="sub">{sub}</span> : null}
          <button type="button" className="bw-modal-close" aria-label="关闭" onClick={onClose}><Icon name="close" size={14} /></button>
        </div>
        <div className="bw-modal-body">{children}</div>
      </div>
    </div>
  )
}

function AddModal({ runtime }) {
  const [code, setCode] = useState('')
  const [name, setName] = useState('')
  const [tags, setTags] = useState('')
  const submit = () => {
    const target = runtime.addSubject({ code, name, tags: tags.split(/[,，\s]+/).filter(Boolean) })
    if (target) runtime.closeModal()
  }
  return (
    <ModalShell title="添加研究对象" sub="先有标的，再开始 100 问" onClose={() => runtime.closeModal()}>
      <div className="bw-field">
        <div className="bw-field-label">股票代码 <span className="bw-req">必填</span></div>
        <input className="bw-input" value={code} inputMode="numeric" maxLength={6} placeholder="6 位 A 股代码，如 601899" onChange={(event) => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))} />
      </div>
      <div className="bw-field">
        <div className="bw-field-label">名称 <span className="bw-req">必填</span></div>
        <input className="bw-input" value={name} placeholder="如 紫金矿业" onChange={(event) => setName(event.target.value)} />
      </div>
      <div className="bw-field">
        <div className="bw-field-label">标签 <span>可选，用逗号分隔</span></div>
        <input className="bw-input" value={tags} placeholder="黄金, 铜, 有色" onChange={(event) => setTags(event.target.value)} />
      </div>
      <div className="bw-modal-actions">
        <span className="spacer" />
        <button type="button" className="bw-btn bw-btn-line" onClick={() => runtime.closeModal()}>取消</button>
        <button type="button" className="bw-btn bw-btn-primary" onClick={submit}>创建并从第 1 问开始</button>
      </div>
    </ModalShell>
  )
}

function SettingsModal({ runtime, state }) {
  const subject = runtime.activeSubject()
  const demo = state.store.subjects.find((item) => item.demo)
  return (
    <ModalShell title="百问设置" sub="本地优先" onClose={() => runtime.closeModal()}>
      <div className="bw-field">
        <div className="bw-field-label">冷静期 <span>满百后，隔多久才能记录决策</span></div>
        <select className="bw-input" value={state.store.settings.cooldownHours} onChange={(event) => runtime.setCooldown(Number(event.target.value))}>
          <option value={0}>0 小时 · 满百即可决策</option>
          <option value={12}>12 小时</option>
          <option value={24}>24 小时 · 隔一晚</option>
        </select>
      </div>
      <div className="bw-modal-actions" style={{ marginTop: 14 }}>
        <button type="button" className="bw-btn bw-btn-line" onClick={() => runtime.exportAll()}>导出全部 JSON</button>
        <button type="button" className="bw-btn bw-btn-line" onClick={() => runtime.exportSubject()} disabled={!subject}>导出当前决策卡</button>
      </div>
      <div className="bw-modal-actions">
        <button type="button" className="bw-btn bw-btn-line" onClick={() => runtime.reloadFromHost()}>从宿主档案重新载入</button>
        {demo ? <button type="button" className="bw-btn bw-btn-line" style={{ color: 'var(--red)' }} onClick={() => runtime.openModal('delete', { id: demo.id })}>删除示例档案</button> : null}
      </div>
      <div className="bw-storage">
        <b>存储</b><br />
        数据只在本机。宿主档案：{state.storagePath ?? '未连接（浏览器缓存）'}<br />
        浏览器缓存：localStorage · dsh-baiwen:store<br />
        插件不会下单，也不会上传任何内容。
      </div>
      <div className="bw-modal-actions"><span className="spacer" /><button type="button" className="bw-btn bw-btn-primary" onClick={() => runtime.closeModal()}>完成</button></div>
    </ModalShell>
  )
}

function BankModal({ runtime, state }) {
  const [query, setQuery] = useState('')
  const subject = runtime.activeSubject()
  const matches = query.trim() === ''
    ? QUESTIONS
    : QUESTIONS.filter((item) => item.text.includes(query.trim()) || item.why.includes(query.trim()) || SECTIONS[item.section].name.includes(query.trim()))
  return (
    <ModalShell title="100 问题库" sub={`${matches.length} / ${TOTAL} 题 · 10 个维度`} wide onClose={() => runtime.closeModal()}>
      <div className="bw-search-wide">
        <Icon name="search" size={13} />
        <input value={query} placeholder="搜问题、关键词或维度" onChange={(event) => setQuery(event.target.value)} />
      </div>
      <div style={{ maxHeight: '52vh', overflow: 'auto', marginTop: 10 }}>
        {SECTIONS.map((section, index) => {
          const items = matches.filter((item) => item.section === index)
          if (items.length === 0) return null
          return (
            <div key={section.id}>
              <div className="bw-bank-head"><b>{String(index + 1).padStart(2, '0')} {section.name}</b><span style={{ fontSize: 9, color: 'var(--faint)' }}>{section.description}</span></div>
              {items.map((item) => (
                <div className="bw-bank-row" key={item.id} onClick={() => { if (!subject) { runtime.toast('先选一个研究对象。', 'info'); return } runtime.openQuestion(item.id); runtime.closeModal() }}>
                  <span className="bw-idx">{String(item.index).padStart(3, '0')}</span>
                  <span style={{ flex: 1, minWidth: 0 }}>{item.text}<span className="bw-why">{item.why}</span></span>
                  {item.badAnswer ? <span className="bw-chip red bw-badge">红标</span> : item.requiresNote ? <span className="bw-chip amber bw-badge">需写依据</span> : null}
                </div>
              ))}
            </div>
          )
        })}
      </div>
      <div className="bw-modal-actions"><span className="spacer" /><button type="button" className="bw-btn bw-btn-primary" onClick={() => runtime.closeModal()}>关闭</button></div>
    </ModalShell>
  )
}

function DecisionsModal({ runtime, state }) {
  const decisions = state.store.subjects.filter((item) => item.decision?.status === 'recorded' || item.decision?.status === 'abandoned')
  return (
    <ModalShell title="决策记录" sub={`${decisions.length} 份`} onClose={() => runtime.closeModal()}>
      {decisions.length === 0 ? (
        <p style={{ margin: '4px 0 0', fontSize: 11, lineHeight: 1.6, color: 'var(--muted)' }}>还没有决策记录。满百后记录的第一张卡，会出现在这里。</p>
      ) : (
        <div style={{ marginTop: 4 }}>
          {decisions.map((item) => (
            <div className="bw-bank-row" key={item.id} onClick={() => { runtime.openDesk('gate', item.id); runtime.closeModal() }}>
              <span className="bw-idx">{item.code}</span>
              <span style={{ flex: 1 }}>{item.name}<span className="bw-why">{item.decision?.status === 'recorded' ? '已记录' : '已放弃'} · {formatDate(item.decision?.recordedAt ?? item.updatedAt)} · ¥{item.decision?.maxPrice || '—'} · {item.decision?.positionPct || 0}%</span></span>
              <Icon name="right" size={12} />
            </div>
          ))}
        </div>
      )}
      <div className="bw-modal-actions"><span className="spacer" /><button type="button" className="bw-btn bw-btn-primary" onClick={() => runtime.closeModal()}>关闭</button></div>
    </ModalShell>
  )
}

function FlagModal({ runtime, state }) {
  const qid = state.modal?.payload?.qid
  const subject = runtime.activeSubject()
  const question = qid ? QUESTION_BY_ID[qid] : null
  const answer = qid ? subject?.answers?.[qid] : null
  const [text, setText] = useState(answer?.flagNote ?? '')
  if (!question || !subject) return null
  return (
    <ModalShell title="解释这个红标" sub={question.id.toUpperCase()} onClose={() => runtime.closeModal()}>
      <div className="bw-field">
        <div className="bw-field-label">问题</div>
        <div style={{ fontSize: 12, lineHeight: 1.6, color: 'var(--ink)' }}>{question.text}</div>
      </div>
      <div className="bw-field">
        <div className="bw-field-label">你的回答</div>
        <div style={{ fontSize: 11, lineHeight: 1.6, color: 'var(--red)' }}>「{verdictLabel(answer?.verdict)}」</div>
        {answer?.note ? <div style={{ marginTop: 4, fontSize: 10.5, lineHeight: 1.55, color: 'var(--muted)' }}>{answer.note}</div> : null}
      </div>
      <div className="bw-field">
        <div className="bw-field-label">为什么仍然可以继续？<span>会写进决策卡</span></div>
        <textarea className="bw-textarea" value={text} placeholder="例如：应收增速来自并表的贸易业务，剔除后与营收匹配；已核对现金流。或者：我无法解释，选择放弃。" onChange={(event) => setText(event.target.value)} />
      </div>
      <div className="bw-modal-actions">
        <span className="spacer" />
        <button type="button" className="bw-btn bw-btn-line" onClick={() => runtime.closeModal()}>取消</button>
        <button type="button" className="bw-btn bw-btn-primary" onClick={() => { runtime.setFlagNote(qid, text); runtime.closeModal() }}>保存解释</button>
      </div>
    </ModalShell>
  )
}

function DeleteModal({ runtime, state }) {
  const id = state.modal?.payload?.id
  const subject = state.store.subjects.find((item) => item.id === id)
  if (!subject) return null
  return (
    <ModalShell title="删除这个标的？" sub="不可恢复" onClose={() => runtime.closeModal()}>
      <p style={{ margin: 0, fontSize: 11.5, lineHeight: 1.65, color: 'var(--muted)' }}>
        会删除 <b style={{ color: 'var(--ink)' }}>{subject.name}（{subject.code}）</b> 的全部答案、红标解释和决策卡。底稿不会保留。
      </p>
      <div className="bw-modal-actions">
        <span className="spacer" />
        <button type="button" className="bw-btn bw-btn-line" onClick={() => runtime.closeModal()}>取消</button>
        <button type="button" className="bw-btn bw-btn-primary" style={{ background: 'var(--red)' }} onClick={() => { runtime.deleteSubject(subject.id); runtime.closeModal() }}>确认删除</button>
      </div>
    </ModalShell>
  )
}

export function ModalHost({ runtime, state }) {
  const modal = state.modal
  if (!modal) return null
  if (modal.name === 'add') return <AddModal runtime={runtime} />
  if (modal.name === 'settings') return <SettingsModal runtime={runtime} state={state} />
  if (modal.name === 'bank') return <BankModal runtime={runtime} state={state} />
  if (modal.name === 'decisions') return <DecisionsModal runtime={runtime} state={state} />
  if (modal.name === 'flag') return <FlagModal runtime={runtime} state={state} />
  if (modal.name === 'delete') return <DeleteModal runtime={runtime} state={state} />
  return null
}

export function Toast({ toast }) {
  if (!toast) return null
  return <div className={cx('bw-toast', toast.tone)}>{toast.message}</div>
}
