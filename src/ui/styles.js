export const STYLES = `
/* 百问 · plugin styles. Scoped under .bw-scope (desk/popover) and
   .bw-chip-scope (composer entry). Host theme tokens are preferred; the
   literals are fallbacks for the standalone demo. */

.bw-scope,
.bw-chip-scope {
  --ink: var(--dsw-alias-label-primary, #1b2029);
  --ink-2: color-mix(in srgb, var(--ink) 84%, transparent);
  --muted: var(--dsw-alias-label-secondary, #6f7683);
  --faint: color-mix(in srgb, var(--ink) 52%, transparent);
  --line: var(--dsw-alias-border-l1, #e9ecf1);
  --line-2: color-mix(in srgb, var(--line) 72%, transparent);
  --soft: color-mix(in srgb, var(--ink) 5%, transparent);
  --soft-2: color-mix(in srgb, var(--ink) 3%, transparent);
  --accent: var(--dsw-static-deepseek-450, #3566e8);
  --accent-2: color-mix(in srgb, var(--accent) 82%, var(--ink));
  --accent-soft: color-mix(in srgb, var(--accent) 11%, transparent);
  --accent-line: color-mix(in srgb, var(--accent) 30%, transparent);
  --green: var(--dsw-alias-state-success-primary, #23795b);
  --green-soft: color-mix(in srgb, var(--green) 11%, transparent);
  --red: var(--dsw-alias-state-error-primary, #bd4136);
  --red-soft: color-mix(in srgb, var(--red) 10%, transparent);
  --amber: var(--dsw-alias-state-warn-primary, #8f610c);
  --amber-soft: color-mix(in srgb, var(--amber) 12%, transparent);
  --violet: #6555c8;
  --violet-soft: color-mix(in srgb, var(--violet) 10%, transparent);
  --surface: var(--dsw-alias-bg-layer-1, #fff);
  --surface-2: color-mix(in srgb, var(--ink) 4%, var(--surface));
  --surface-3: color-mix(in srgb, var(--ink) 7%, var(--surface));
  --mono: ui-monospace, "SFMono-Regular", "SF Mono", Menlo, Consolas, monospace;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC",
    "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  color: var(--ink);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
.bw-scope *,
.bw-chip-scope * { box-sizing: border-box; }
.bw-scope { position: fixed; inset: 0; z-index: 60; }
.bw-scrim {
  position: fixed;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(10, 14, 20, 0.44);
  animation: bw-fade 160ms ease-out;
}
@keyframes bw-fade { from { opacity: 0 } to { opacity: 1 } }
.bw-panel {
  width: min(1240px, calc(100vw - 40px));
  height: min(880px, calc(100vh - 40px));
  max-height: calc(100vh - 40px);
  background: var(--surface);
  color: var(--ink);
}
@media (prefers-reduced-motion: reduce) {
  .bw-scrim { animation: none; }
}
/* ---------- panel shell ---------- */
.bw-panel {
  position: relative;
  width: 1240px;
  height: 880px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 22px;
  background: #fff;
  box-shadow:
    0 60px 130px -60px rgba(16, 26, 44, 0.62),
    0 18px 40px -26px rgba(16, 26, 44, 0.28),
    0 0 0 1px rgba(16, 26, 44, 0.07),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
}
.bw-panel-body {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
}

/* ---------- top bar ---------- */
.bw-topbar {
  flex: 0 0 58px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 18px;
  border-bottom: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.92);
}
.bw-brand {
  display: flex;
  align-items: center;
  gap: 9px;
  flex: 0 0 auto;
}
.bw-brand-mark {
  position: relative;
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  border-radius: 9px;
  background: #1b2029;
  color: #fff;
  font-size: 14px;
  font-weight: 650;
  letter-spacing: 0;
}
.bw-brand-mark::after {
  content: "";
  position: absolute;
  top: -2.5px;
  right: -2.5px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #d95a43;
  box-shadow: 0 0 0 2px #fff;
}
.bw-brand-name {
  font-size: 15px;
  font-weight: 650;
  letter-spacing: 0.01em;
}
.bw-brand-sep {
  width: 1px;
  height: 18px;
  background: var(--line);
  margin: 0 2px;
}
.bw-crumbs {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12.5px;
  color: #99a0ac;
  min-width: 0;
}
.bw-crumbs .bw-here { color: #4d5563; }
.bw-crumbs .bw-slash { color: #c4c9d2; }
.bw-topbar-spacer { flex: 1 1 auto; }
.bw-topbar-right {
  display: flex;
  align-items: center;
  gap: 6px;
}
.bw-today-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 9px;
  border: 1px solid var(--accent-line);
  border-radius: 999px;
  background: #f5f8ff;
  color: #3157c8;
  font-size: 11px;
  font-weight: 550;
  white-space: nowrap;
}
.bw-today-chip .bw-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
}
.bw-today-chip.green {
  border-color: #cfe8dd;
  background: #f2faf6;
  color: #23795b;
}
.bw-today-chip.green .bw-dot { background: #2f8a68; }
.bw-icon-btn {
  width: 30px;
  height: 30px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #7d8491;
  cursor: pointer;
}
.bw-icon-btn:hover { background: var(--soft); color: var(--ink); }
.bw-icon-btn svg { width: 16px; height: 16px; }
.bw-btn-add {
  height: 30px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 0 11px;
  border: 1px solid #dfe3ea;
  border-radius: 8px;
  background: #fff;
  color: #333a46;
  font: inherit;
  font-size: 11.5px;
  font-weight: 550;
  cursor: pointer;
}
.bw-btn-add svg { width: 13px; height: 13px; }
.bw-btn-add:hover { border-color: #cfd5df; background: #fbfcfe; }

/* ---------- left nav (library) ---------- */
.bw-nav {
  flex: 0 0 200px;
  display: flex;
  flex-direction: column;
  padding: 14px 10px 12px;
  border-right: 1px solid var(--line);
  background: #fafbfc;
}
.bw-nav-label {
  padding: 0 10px 7px;
  font-size: 9.5px;
  font-weight: 650;
  letter-spacing: 0.13em;
  color: #a6acb7;
}
.bw-nav-item {
  position: relative;
  height: 35px;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 0 10px;
  border-radius: 9px;
  color: #5d6572;
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
}
.bw-nav-item svg { width: 15px; height: 15px; color: #8b93a0; }
.bw-nav-item .bw-n {
  margin-left: auto;
  font-size: 10.5px;
  color: #a2a8b3;
  font-variant-numeric: tabular-nums;
}
.bw-nav-item:hover { background: #f2f4f8; }
.bw-nav-item.active {
  background: var(--accent-soft);
  color: #2a4fae;
  font-weight: 600;
}
.bw-nav-item.active::before {
  content: "";
  position: absolute;
  left: -10px;
  top: 9px;
  bottom: 9px;
  width: 3px;
  border-radius: 0 2px 2px 0;
  background: var(--accent);
}
.bw-nav-item.active svg { color: #3e63c9; }
.bw-nav-item.active .bw-n { color: #4d6cc0; }
.bw-nav-gap { flex: 1 1 auto; }
.bw-nav-card {
  margin: 12px 2px 0;
  padding: 11px 11px 12px;
  border: 1px solid var(--line);
  border-radius: 11px;
  background: #fff;
}
.bw-nav-card-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11.5px;
  font-weight: 650;
  color: #3d4552;
}
.bw-nav-card-title span {
  font-size: 9.5px;
  font-weight: 500;
  color: #9aa1ad;
}
.bw-nav-card p {
  margin: 4px 0 9px;
  font-size: 10px;
  line-height: 1.45;
  color: #8b93a0;
}
.bw-mini-grid {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  gap: 2px;
  margin-bottom: 9px;
}
.bw-mini-grid i {
  display: block;
  aspect-ratio: 1;
  border-radius: 1.5px;
  background: #e3e7ee;
}
.bw-mini-grid i.on { background: #aebff4; }
.bw-mini-grid i.deep { background: #3566e8; }
.bw-mini-grid i.warm { background: #d7a64b; }
.bw-nav-card a {
  color: #3157c8;
  font-size: 10.5px;
  text-decoration: none;
  font-weight: 550;
}
.bw-nav-foot {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 10px 0;
  font-size: 9.5px;
  color: #a0a6b1;
}
.bw-nav-foot .bw-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #3b9a74;
}

/* ---------- library main ---------- */
.bw-lib {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
}
.bw-lib-main {
  flex: 1 1 auto;
  min-width: 0;
  padding: 25px 28px 20px;
  display: flex;
  flex-direction: column;
}
.bw-lib-head {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}
.bw-h1 {
  margin: 0;
  font-size: 22px;
  line-height: 1.2;
  font-weight: 680;
  letter-spacing: -0.025em;
  color: #1a1f28;
}
.bw-sub {
  margin-top: 6px;
  font-size: 11.5px;
  color: #8a919d;
}
.bw-lib-head-right {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 2px;
}
.bw-tabs {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: 9px;
  background: #f5f6f9;
}
.bw-tab {
  height: 26px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 0 9px;
  border-radius: 7px;
  color: #7c8390;
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
}
.bw-tab b {
  font-size: 9.5px;
  font-weight: 600;
  color: #a4aab5;
}
.bw-tab.active {
  background: #fff;
  color: #2b3340;
  box-shadow: 0 1px 2px rgba(20, 30, 50, 0.06);
}
.bw-tab.active b { color: #5a6270; }
.bw-sort {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: #8b929e;
}
.bw-sort svg { width: 12px; height: 12px; }

/* sprint */
.bw-sprint {
  margin-top: 18px;
  flex: 0 0 100px;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 0 18px;
  border: 1px solid #dfe7fb;
  border-radius: 14px;
  background:
    radial-gradient(420px 130px at 82% 20%, rgba(77, 115, 230, 0.1), transparent 70%),
    linear-gradient(102deg, #f4f7ff 0%, #fbfcff 62%, #fff 100%);
  overflow: hidden;
}
.bw-sprint-copy { min-width: 0; }
.bw-kicker {
  font-size: 9.5px;
  font-weight: 650;
  letter-spacing: 0.12em;
  color: #6d86c8;
}
.bw-sprint-title {
  margin-top: 4px;
  font-size: 14.5px;
  font-weight: 650;
  color: #202b45;
  letter-spacing: -0.01em;
}
.bw-sprint-title span { color: #8d96a7; font-weight: 500; }
.bw-sprint-sub {
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 10.5px;
  color: #7f8a9c;
}
.bw-dots {
  display: flex;
  align-items: center;
  gap: 4px;
}
.bw-dots i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #dbe2f4;
}
.bw-dots i.on { background: #4d73e6; }
.bw-dots.large { gap: 5px; }
.bw-dots.large i { width: 6px; height: 6px; }
.bw-sprint-right {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 8px;
}
.bw-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  border: 1px solid transparent;
  border-radius: 9px;
  font: inherit;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.bw-btn svg { width: 13px; height: 13px; }
.bw-btn-primary {
  height: 34px;
  padding: 0 13px;
  background: var(--accent);
  color: #fff;
  box-shadow: 0 6px 16px -8px rgba(53, 102, 232, 0.7);
}
.bw-btn-primary:hover { background: var(--accent-2); }
.bw-btn-ghost {
  height: 34px;
  padding: 0 10px;
  border-color: transparent;
  background: transparent;
  color: #6f7683;
}
.bw-btn-ghost:hover { background: rgba(255, 255, 255, 0.7); }
.bw-btn-soft {
  height: 30px;
  padding: 0 10px;
  border-color: var(--accent-line);
  background: #f5f8ff;
  color: #3157c8;
}
.bw-btn-line {
  height: 30px;
  padding: 0 10px;
  border-color: #e1e5ec;
  background: #fff;
  color: #535b68;
}
.bw-btn-line:hover { border-color: #cdd4df; background: #fbfcfe; }

/* list */
.bw-list-head {
  margin-top: 19px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.bw-list-title {
  font-size: 11.5px;
  font-weight: 650;
  color: #4a5260;
}
.bw-list-count {
  font-size: 10.5px;
  color: #a0a6b1;
}
.bw-list-head .bw-sort { margin-left: auto; }
.bw-rows { margin-top: 9px; display: flex; flex-direction: column; gap: 9px; }
.bw-row {
  flex: 0 0 82px;
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 0 13px;
  border: 1px solid #eaedf2;
  border-radius: 13px;
  background: #fff;
  box-shadow: 0 1px 2px rgba(20, 30, 50, 0.02);
}
.bw-row.current {
  border-color: #d9e4ff;
  box-shadow: inset 0 0 0 0.5px rgba(53, 102, 232, 0.18);
}
.bw-row-id { min-width: 0; flex: 0 0 174px; }
.bw-row-name {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 14px;
  font-weight: 650;
  color: #232935;
  letter-spacing: -0.01em;
}
.bw-code {
  display: inline-flex;
  align-items: center;
  height: 17px;
  padding: 0 5px;
  border-radius: 4px;
  background: #f4f5f8;
  color: #7c8492;
  font-family: var(--mono);
  font-size: 9.5px;
  font-weight: 500;
  letter-spacing: 0.01em;
}
.bw-tags { display: flex; gap: 4px; margin-top: 6px; flex-wrap: wrap; }
.bw-tag {
  display: inline-flex;
  align-items: center;
  height: 17px;
  padding: 0 5px;
  border-radius: 4px;
  background: #f6f7f9;
  color: #7b8290;
  font-size: 9.5px;
  white-space: nowrap;
}
.bw-row-mid {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.bw-row-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 10.5px;
  color: #8e96a2;
}
.bw-row-meta b { font-weight: 550; color: #667082; }
.bw-strip {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  height: 20px;
}
.bw-strip i {
  display: block;
  width: 4px;
  height: 100%;
  border-radius: 2px;
  background: #edf0f5;
  position: relative;
  overflow: hidden;
}
.bw-strip i::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: var(--h, 0%);
  border-radius: 2px;
  background: #a9bcf3;
}
.bw-row.current .bw-strip i::after { background: #5e82e9; }
.bw-row.full .bw-strip i::after { background: #5aa88a; }
.bw-row-right {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 9px;
}
.bw-when { font-size: 9.5px; color: #a3a9b4; text-align: right; line-height: 1.5; }
.bw-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 19px;
  padding: 0 6px;
  border-radius: 5px;
  font-size: 9.5px;
  font-weight: 550;
  white-space: nowrap;
}
.bw-chip.blue { background: #eef3ff; color: #3557b7; }
.bw-chip.green { background: #eaf5f0; color: #23795b; }
.bw-chip.ink { background: #1b2029; color: #fff; }
.bw-chip.gray { background: #f3f4f7; color: #7b8290; }
.bw-chip.red { background: var(--red-soft); color: var(--red); }
.bw-chip.amber { background: var(--amber-soft); color: var(--amber); }
.bw-chip.violet { background: var(--violet-soft); color: var(--violet); }

/* right rail */
.bw-rail {
  flex: 0 0 264px;
  border-left: 1px solid var(--line);
  padding: 22px 20px 16px;
  display: flex;
  flex-direction: column;
  gap: 11px;
  background: #fcfcfd;
}
.bw-rail-card {
  border: 1px solid #eceff4;
  border-radius: 12px;
  background: #fff;
  padding: 13px;
}
.bw-rail-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  font-weight: 650;
  color: #4c5461;
}
.bw-rail-title span { font-size: 9.5px; font-weight: 500; color: #a0a6b1; }
.bw-metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  margin-top: 11px;
}
.bw-metric b {
  display: block;
  font-size: 19px;
  line-height: 1.1;
  font-weight: 650;
  letter-spacing: -0.03em;
  color: #222935;
  font-variant-numeric: tabular-nums;
}
.bw-metric span {
  display: block;
  margin-top: 3px;
  font-size: 9px;
  color: #9aa1ad;
}
.bw-week {
  display: flex;
  align-items: flex-end;
  gap: 5px;
  height: 44px;
  margin-top: 12px;
}
.bw-week i {
  flex: 1 1 0;
  height: var(--h, 20%);
  border-radius: 3px 3px 2px 2px;
  background: #e9eefb;
}
.bw-week i.on { background: #aebff3; }
.bw-week i.today { background: #4d73e6; }
.bw-week-labels {
  display: flex;
  justify-content: space-between;
  margin-top: 4px;
  font-size: 8.5px;
  color: #9aa1ad;
}
.bw-decision-mini {
  margin-top: 9px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.bw-decision-mini .bw-av {
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
  border-radius: 7px;
  background: #eef3ff;
  color: #3157c8;
  font-size: 10px;
  font-weight: 650;
}
.bw-decision-mini b {
  display: block;
  font-size: 11.5px;
  font-weight: 600;
  color: #343b47;
}
.bw-decision-mini span {
  display: block;
  margin-top: 1px;
  font-size: 9.5px;
  color: #9aa1ad;
}
.bw-decision-lines { margin-top: 9px; display: flex; flex-direction: column; gap: 4px; }
.bw-decision-line {
  display: flex;
  justify-content: space-between;
  font-size: 9.5px;
  color: #8b929e;
}
.bw-decision-line b { font-weight: 550; color: #4f5865; font-variant-numeric: tabular-nums; }
.bw-rail-link {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  margin-top: 9px;
  color: #3157c8;
  font-size: 10px;
  font-weight: 550;
  text-decoration: none;
}
.bw-rail-link svg { width: 10px; height: 10px; }
.bw-rail-foot {
  margin-top: auto;
  display: flex;
  align-items: center;
  gap: 6px;
  padding-top: 6px;
  font-size: 9px;
  color: #a3a9b4;
}
.bw-rail-foot .bw-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #3b9a74;
}
.bw-rail-foot span:last-child { margin-left: auto; }

/* ---------- rings ---------- */
.bw-ring {
  --p: 0;
  --size: 46px;
  --stroke: 4px;
  --ring: #3566e8;
  position: relative;
  flex: 0 0 auto;
  width: var(--size);
  height: var(--size);
  border-radius: 50%;
  background: conic-gradient(from -90deg, var(--ring) calc(var(--p) * 1%), #edf0f5 0);
  display: grid;
  place-items: center;
}
.bw-ring::before {
  content: "";
  position: absolute;
  inset: var(--stroke);
  border-radius: 50%;
  background: #fff;
}
.bw-ring > span {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: baseline;
  gap: 1px;
  font-size: calc(var(--size) * 0.29);
  font-weight: 650;
  color: #2a313d;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
}
.bw-ring > span i {
  font-style: normal;
  font-size: calc(var(--size) * 0.19);
  font-weight: 500;
  color: #9aa1ad;
}
.bw-ring.full { --ring: #2f8a68; }
.bw-ring.full > span { color: #23795b; }

/* ---------- stock header (question/gate) ---------- */
.bw-stock-head {
  flex: 0 0 96px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 26px;
  border-bottom: 1px solid var(--line);
}
.bw-back {
  width: 30px;
  height: 30px;
  display: grid;
  place-items: center;
  border: 1px solid #e6e9ef;
  border-radius: 8px;
  background: #fff;
  color: #737b88;
  cursor: pointer;
}
.bw-back svg { width: 15px; height: 15px; }
.bw-stock-name {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 21px;
  font-weight: 680;
  letter-spacing: -0.025em;
  color: #1b2029;
}
.bw-stock-sub {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 5px;
}
.bw-stock-head-right {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 16px;
}
.bw-answered {
  text-align: right;
}
.bw-answered b {
  display: block;
  font-size: 10.5px;
  font-weight: 600;
  color: #4f5865;
  font-variant-numeric: tabular-nums;
}
.bw-answered span {
  display: block;
  margin-top: 2px;
  font-size: 9px;
  color: #a0a6b1;
}
.bw-gate-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 22px;
  padding: 0 8px;
  border: 1px solid #cfe8dd;
  border-radius: 6px;
  background: #f0faf5;
  color: #23795b;
  font-size: 10px;
  font-weight: 600;
}
.bw-gate-badge svg { width: 12px; height: 12px; }

/* ---------- sections nav ---------- */
.bw-sections {
  flex: 0 0 244px;
  display: flex;
  flex-direction: column;
  padding: 14px 12px 12px;
  border-right: 1px solid var(--line);
  background: #fafbfc;
  min-height: 0;
}
.bw-search {
  flex: 0 0 32px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 9px;
  border: 1px solid #e8ebf0;
  border-radius: 8px;
  background: #fff;
  color: #a0a6b1;
  font-size: 10.5px;
}
.bw-search svg { width: 13px; height: 13px; }
.bw-search span { color: #a4aab5; }
.bw-sections-label {
  margin: 13px 8px 6px;
  font-size: 9.5px;
  font-weight: 650;
  letter-spacing: 0.12em;
  color: #a6acb7;
}
.bw-sec-list { display: flex; flex-direction: column; gap: 2px; }
.bw-sec {
  position: relative;
  display: grid;
  grid-template-columns: 20px 1fr auto;
  align-items: center;
  gap: 7px;
  padding: 7px 9px 8px;
  border-radius: 9px;
  cursor: pointer;
}
.bw-sec .bw-num {
  font-size: 9px;
  color: #a5abb6;
  font-variant-numeric: tabular-nums;
}
.bw-sec .bw-nm {
  font-size: 12px;
  font-weight: 550;
  color: #525a67;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.bw-sec .bw-ct {
  font-size: 9.5px;
  color: #9ba2ae;
  font-variant-numeric: tabular-nums;
}
.bw-sec .bw-bar {
  grid-column: 1 / -1;
  height: 2px;
  margin-top: 2px;
  border-radius: 2px;
  background: #e9edf3;
  overflow: hidden;
}
.bw-sec .bw-bar i {
  display: block;
  height: 100%;
  width: var(--w, 0%);
  border-radius: 2px;
  background: #b3c3ef;
}
.bw-sec.active {
  background: var(--accent-soft);
}
.bw-sec.active::before {
  content: "";
  position: absolute;
  left: -12px;
  top: 9px;
  bottom: 9px;
  width: 3px;
  border-radius: 0 2px 2px 0;
  background: var(--accent);
}
.bw-sec.active .bw-num { color: #4d6cc0; }
.bw-sec.active .bw-nm { color: #28479f; font-weight: 650; }
.bw-sec.active .bw-ct { color: #4d6cc0; }
.bw-sec.active .bw-bar i { background: #5e82e9; }
.bw-sec .bw-flag {
  position: absolute;
  right: 7px;
  top: 5px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #d05a4e;
}
.bw-sec.active .bw-flag { top: 7px; }
.bw-sec-filters {
  margin-top: 10px;
  padding: 9px 8px 0;
  border-top: 1px solid #eef0f4;
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.bw-sec-filters .bw-chip { height: 20px; font-size: 9px; }
.bw-sec-filters .bw-toggle {
  display: flex;
  align-items: center;
  gap: 5px;
  width: 100%;
  margin-top: 4px;
  font-size: 9.5px;
  color: #8e96a2;
}
.bw-toggle-dot {
  width: 18px;
  height: 10px;
  border-radius: 999px;
  background: #e4e8ef;
  position: relative;
}
.bw-toggle-dot::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 0 1px #d3d8e1;
}

/* ---------- question pane ---------- */
.bw-qpane {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  padding: 22px 30px 16px;
}
.bw-qtop {
  display: flex;
  align-items: center;
  gap: 7px;
}
.bw-qkicker {
  font-size: 10px;
  font-weight: 650;
  letter-spacing: 0.1em;
  color: #3566e8;
}
.bw-qtop .bw-chip { height: 19px; }
.bw-qnav {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 10.5px;
  color: #9aa1ad;
  font-variant-numeric: tabular-nums;
}
.bw-qnav button {
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
  border: 1px solid #e8ebf0;
  border-radius: 6px;
  background: #fff;
  color: #8a919d;
  cursor: pointer;
}
.bw-qnav button svg { width: 12px; height: 12px; }
.bw-qtext {
  margin: 12px 0 0;
  max-width: 600px;
  font-size: 22px;
  line-height: 1.5;
  font-weight: 650;
  letter-spacing: -0.022em;
  color: #1c222c;
}
.bw-why {
  margin-top: 12px;
  max-width: 600px;
  padding: 9px 12px 10px;
  border-left: 2px solid #c8d5f0;
  border-radius: 0 8px 8px 0;
  background: #f7f8fb;
}
.bw-why b {
  display: block;
  font-size: 9.5px;
  font-weight: 650;
  letter-spacing: 0.08em;
  color: #7f8ca8;
}
.bw-why p {
  margin: 4px 0 0;
  font-size: 11.5px;
  line-height: 1.65;
  color: #6d7686;
}
.bw-answer-label {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 16px;
  font-size: 10px;
  font-weight: 650;
  letter-spacing: 0.06em;
  color: #6c7481;
}
.bw-answer-label span {
  margin-left: auto;
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 0;
  color: #a5abb6;
}
.bw-verdicts {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 7px;
  margin-top: 7px;
  max-width: 600px;
}
.bw-verdict {
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 1px solid #e4e8ef;
  border-radius: 9px;
  background: #fff;
  color: #5c6471;
  font-size: 12px;
  font-weight: 550;
  cursor: pointer;
}
.bw-verdict kbd {
  font: inherit;
  font-size: 8.5px;
  color: #b1b7c1;
  padding: 1px 4px;
  border-radius: 3px;
  background: #f5f6f8;
}
.bw-verdict.on {
  border-color: #1b2029;
  background: #1b2029;
  color: #fff;
  box-shadow: 0 4px 12px -8px rgba(0, 0, 0, 0.5);
}
.bw-verdict.on kbd { color: rgba(255, 255, 255, 0.62); background: rgba(255, 255, 255, 0.12); }
.bw-note-wrap {
  position: relative;
  margin-top: 9px;
  max-width: 600px;
}
.bw-note {
  min-height: 150px;
  width: 100%;
  padding: 10px 12px 24px;
  border: 1px solid #edf0f4;
  border-radius: 9px;
  background: #f7f8fa;
  color: #343b47;
  font: inherit;
  font-size: 12.5px;
  line-height: 1.75;
  resize: none;
}
.bw-note::placeholder { color: #a7adb8; }
.bw-note-meta {
  position: absolute;
  right: 10px;
  bottom: 7px;
  font-size: 8.5px;
  color: #a8aeb8;
}
.bw-evidence {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 10px;
  max-width: 600px;
  font-size: 10.5px;
  color: #77808e;
  flex-wrap: wrap;
}
.bw-evidence svg { width: 12px; height: 12px; color: #6f8ed6; flex: 0 0 auto; }
.bw-evidence .bw-ev-text { color: #5f6876; }
.bw-evidence .bw-add {
  color: #3566e8;
  font-weight: 550;
  cursor: pointer;
}
.bw-evidence .bw-conf {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 4px;
  color: #9aa1ad;
  font-size: 9.5px;
}
.bw-conf-chip {
  height: 19px;
  display: inline-flex;
  align-items: center;
  padding: 0 6px;
  border: 1px solid #e6e9ef;
  border-radius: 5px;
  background: #fff;
  color: #8b929e;
  font-size: 9px;
  font-weight: 550;
}
.bw-conf-chip.on {
  border-color: var(--accent-line);
  background: var(--accent-soft);
  color: #3157c8;
}
.bw-ai-line {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 11px;
  font-size: 10.5px;
  color: #3566e8;
  font-weight: 550;
}
.bw-ai-line svg { width: 12px; height: 12px; }
.bw-ai-line span {
  color: #a2a8b3;
  font-weight: 400;
}
.bw-qfoot {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid #eef0f4;
  display: flex;
  align-items: center;
  gap: 8px;
}
.bw-saved {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 9.5px;
  color: #9aa1ad;
}
.bw-saved .bw-dot { width: 5px; height: 5px; border-radius: 50%; background: #3b9a74; }
.bw-qfoot .bw-spacer { flex: 1 1 auto; }
.bw-btn-skip {
  height: 34px;
  padding: 0 10px;
  border: 0;
  background: transparent;
  color: #8b929e;
  font-size: 11px;
  font-weight: 550;
  cursor: pointer;
}
.bw-btn-next {
  height: 36px;
  padding: 0 13px;
  gap: 7px;
}
.bw-btn-next kbd {
  font: inherit;
  font-size: 8.5px;
  padding: 1px 4px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.16);
  color: rgba(255, 255, 255, 0.78);
}

/* ---------- map rail ---------- */
.bw-maprail {
  flex: 0 0 306px;
  border-left: 1px solid var(--line);
  padding: 17px 18px 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: #fcfcfd;
  min-height: 0;
}
.bw-map-card {
  border: 1px solid #eceff4;
  border-radius: 12px;
  background: #fff;
  padding: 12px 13px 11px;
}
.bw-map-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 10px;
}
.bw-map-head b { font-size: 11.5px; font-weight: 650; color: #454d5a; }
.bw-map-head span {
  font-size: 10.5px;
  font-weight: 600;
  color: #3566e8;
  font-variant-numeric: tabular-nums;
}
.bw-map {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.bw-map-row {
  display: grid;
  grid-template-columns: 18px 30px repeat(10, 15px);
  gap: 3px;
  align-items: center;
}
.bw-map-row .bw-idx {
  font-size: 8px;
  color: #b0b6c0;
  font-variant-numeric: tabular-nums;
}
.bw-map-row .bw-nm {
  font-size: 9px;
  color: #7e8694;
  white-space: nowrap;
}
.bw-map-row.current .bw-idx { color: #3566e8; font-weight: 650; }
.bw-map-row.current .bw-nm { color: #3157c8; font-weight: 600; }
.bw-cell {
  width: 15px;
  height: 15px;
  border-radius: 3px;
  background: #e9ecf2;
}
.bw-cell.ev { background: #3f9271; }
.bw-cell.ans { background: #8aa2ec; }
.bw-cell.na { background: #d9b463; }
.bw-cell.flag { background: #cf5a4e; }
.bw-cell.now {
  box-shadow: 0 0 0 2px #fff, 0 0 0 3.5px #3566e8;
  position: relative;
  z-index: 1;
}
.bw-legend {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px 8px;
  margin-top: 9px;
  padding-top: 8px;
  border-top: 1px solid #f0f2f6;
}
.bw-legend span {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 8.5px;
  color: #8b929e;
}
.bw-legend i { width: 7px; height: 7px; border-radius: 2px; }
.bw-map-progress {
  margin-top: 9px;
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 9px;
  color: #8f96a2;
}
.bw-map-progress .bw-track {
  flex: 1 1 auto;
  height: 3px;
  border-radius: 2px;
  background: #edf0f5;
  overflow: hidden;
}
.bw-map-progress .bw-track i {
  display: block;
  height: 100%;
  width: 48%;
  border-radius: 2px;
  background: #6e8ce4;
}
.bw-flag-card {
  border: 1px solid #f3d9d4;
  border-radius: 12px;
  background: #fff8f6;
  padding: 11px 12px;
}
.bw-flag-head {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 10.5px;
  font-weight: 650;
  color: #b4453a;
}
.bw-flag-head svg { width: 12px; height: 12px; }
.bw-flag-head span {
  margin-left: auto;
  font-size: 8.5px;
  font-weight: 500;
  color: #ad7a72;
}
.bw-flag-row {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  margin-top: 8px;
  padding-top: 7px;
  border-top: 1px dashed #f0d7d2;
  font-size: 9.5px;
  line-height: 1.45;
  color: #77534d;
}
.bw-flag-row b { color: #b4453a; font-weight: 600; }
.bw-flag-row .bw-go {
  margin-left: auto;
  flex: 0 0 auto;
  color: #b4453a;
  font-weight: 600;
  cursor: pointer;
}
.bw-tip-card {
  border: 1px solid #e2e8fa;
  border-radius: 12px;
  background: #f5f8ff;
  padding: 11px 12px;
}
.bw-tip-card b { display: block; font-size: 10.5px; font-weight: 650; color: #42578f; }
.bw-tip-card p { margin: 4px 0 0; font-size: 9.5px; line-height: 1.5; color: #7c89a5; }
.bw-tip-card .bw-dots { margin-top: 7px; }

/* ---------- next steps ---------- */
.bw-next { margin-top: 18px; }
.bw-next-list {
  margin-top: 9px;
  padding: 0 13px;
  border: 1px solid #eaedf2;
  border-radius: 12px;
  background: #fff;
}
.bw-next-row {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 44px;
  border-top: 1px solid #f0f2f6;
}
.bw-next-row:first-child { border-top: 0; }
.bw-when-mini {
  flex: 0 0 38px;
  font-size: 9px;
  color: #a0a6b1;
}
.bw-next-copy { flex: 1 1 auto; min-width: 0; display: flex; align-items: baseline; gap: 7px; }
.bw-next-copy b { font-size: 11.5px; font-weight: 600; color: #3a424f; }
.bw-next-copy span { font-size: 10px; color: #8e96a2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.bw-next-row .bw-btn { flex: 0 0 auto; height: 27px; font-size: 10px; }

.bw-rules { margin-top: 9px; display: flex; flex-direction: column; gap: 7px; }
.bw-rule {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  font-size: 9.5px;
  line-height: 1.5;
  color: #6d7480;
}
.bw-rule i {
  flex: 0 0 15px;
  width: 15px;
  height: 15px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #f1f4fa;
  color: #6b7fae;
  font-size: 8px;
  font-style: normal;
  font-weight: 650;
}

/* ---------- quote ---------- */
.bw-quote-card {
  margin-top: auto;
  padding: 13px 14px 12px;
  border: 1px solid #eceff4;
  border-radius: 12px;
  background: #f8f9fc;
}
.bw-quote-card .bw-qm {
  font-family: Georgia, "Songti SC", serif;
  font-size: 24px;
  line-height: 1;
  color: #c7d1e4;
}
.bw-quote-card p {
  margin: 5px 0 0;
  font-size: 10.5px;
  line-height: 1.65;
  color: #6f7683;
}
.bw-quote-card span {
  display: block;
  margin-top: 7px;
  font-size: 8.5px;
  color: #a0a6b1;
}

/* ---------- gate ---------- */
.bw-gate {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  padding: 22px 26px 18px;
  gap: 24px;
}
.bw-gate-main {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.bw-gate-kicker {
  font-size: 9.5px;
  font-weight: 650;
  letter-spacing: 0.1em;
  color: #6d86c8;
}
.bw-gate-title {
  margin: 5px 0 0;
  font-size: 24px;
  line-height: 1.2;
  font-weight: 680;
  letter-spacing: -0.025em;
  color: #1b2029;
}
.bw-gate-sub {
  margin-top: 6px;
  font-size: 11px;
  line-height: 1.55;
  color: #8a919d;
}
.bw-flag-block {
  margin-top: 13px;
  padding: 11px 13px;
  border: 1px solid #f2d6d1;
  border-radius: 11px;
  background: #fff8f6;
}
.bw-flag-block-head {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 650;
  color: #b4453a;
}
.bw-flag-block-head svg { width: 13px; height: 13px; }
.bw-flag-block-head span {
  margin-left: auto;
  font-size: 9px;
  font-weight: 500;
  color: #ad7a72;
}
.bw-flag-block-row {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 7px;
  font-size: 10px;
  color: #71514b;
}
.bw-flag-block-row b { font-weight: 600; color: #b4453a; }
.bw-flag-block-row .bw-q { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.bw-flag-block-row .bw-act {
  margin-left: auto;
  flex: 0 0 auto;
  color: #b4453a;
  font-size: 9.5px;
  font-weight: 600;
  cursor: pointer;
}
.bw-form { margin-top: 13px; display: flex; flex-direction: column; gap: 11px; }
.bw-field { display: flex; flex-direction: column; gap: 5px; }
.bw-field-label {
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-size: 10px;
  font-weight: 650;
  letter-spacing: 0.05em;
  color: #6b7380;
}
.bw-field-label span { font-size: 9px; font-weight: 400; color: #a2a8b3; letter-spacing: 0; }
.bw-field-label .bw-req { color: #b4453a; font-size: 9px; }
.bw-input {
  height: 36px;
  width: 100%;
  padding: 0 10px;
  border: 1px solid #e3e7ee;
  border-radius: 8px;
  background: #fff;
  color: #333a46;
  font: inherit;
  font-size: 12px;
}
.bw-input::placeholder { color: #adb3bd; }
.bw-textarea {
  width: 100%;
  min-height: 58px;
  padding: 8px 10px;
  border: 1px solid #e3e7ee;
  border-radius: 8px;
  background: #fff;
  color: #333a46;
  font: inherit;
  font-size: 11.5px;
  line-height: 1.65;
  resize: none;
}
.bw-textarea::placeholder { color: #adb3bd; }
.bw-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.bw-affix {
  display: flex;
  align-items: center;
  height: 36px;
  border: 1px solid #e3e7ee;
  border-radius: 8px;
  background: #fff;
  overflow: hidden;
}
.bw-affix .bw-pre {
  height: 100%;
  display: flex;
  align-items: center;
  padding: 0 9px;
  border-right: 1px solid #eef0f4;
  background: #f8f9fb;
  color: #8b929e;
  font-size: 11px;
}
.bw-affix .bw-input { height: 100%; border: 0; border-radius: 0; }
.bw-affix .bw-post {
  padding: 0 9px;
  color: #8b929e;
  font-size: 10.5px;
}
.bw-helper {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 9px;
  color: #9ba2ad;
}
.bw-helper b { color: #6f7683; font-weight: 550; }
.bw-slider {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 36px;
}
.bw-slider .bw-track {
  flex: 1 1 auto;
  height: 4px;
  border-radius: 2px;
  background: linear-gradient(90deg, #3566e8 0 33%, #edf0f5 33% 100%);
  position: relative;
}
.bw-slider .bw-track::after {
  content: "";
  position: absolute;
  top: -4px;
  left: calc(33% - 6px);
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #fff;
  border: 2px solid #3566e8;
  box-shadow: 0 1px 3px rgba(20, 30, 50, 0.18);
}
.bw-slider .bw-val {
  flex: 0 0 auto;
  width: 46px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e3e7ee;
  border-radius: 8px;
  background: #fff;
  font-size: 13px;
  font-weight: 650;
  color: #2b3340;
  font-variant-numeric: tabular-nums;
}
.bw-sell-row {
  display: flex;
  align-items: center;
  gap: 7px;
}
.bw-sell-row .bw-n {
  flex: 0 0 18px;
  width: 18px;
  height: 18px;
  display: grid;
  place-items: center;
  border-radius: 5px;
  background: #f2f4f8;
  color: #7e8694;
  font-size: 9px;
  font-weight: 600;
}
.bw-sell-row .bw-input { height: 32px; font-size: 10.5px; }
.bw-gate-rail {
  flex: 0 0 292px;
  display: flex;
  flex-direction: column;
  gap: 11px;
}
.bw-gate-card {
  border: 1px solid #e8ebf0;
  border-radius: 13px;
  background: #fff;
  padding: 14px;
  box-shadow: 0 8px 26px -22px rgba(20, 30, 50, 0.45);
}
.bw-gate-card-title {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 650;
  color: #3f4754;
}
.bw-gate-card-title span { font-size: 9px; font-weight: 500; color: #9aa1ad; }
.bw-checklist { margin-top: 11px; display: flex; flex-direction: column; gap: 9px; }
.bw-check {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 10.5px;
  color: #5f6876;
}
.bw-check .bw-ic {
  width: 17px;
  height: 17px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  flex: 0 0 auto;
}
.bw-check .bw-ic svg { width: 10px; height: 10px; }
.bw-check.ok .bw-ic { background: #e8f5ee; color: #23795b; }
.bw-check.warn .bw-ic { background: #fff3dd; color: #a06a00; }
.bw-check.wait .bw-ic { background: #f1f3f7; color: #8e96a2; }
.bw-check b { font-weight: 550; }
.bw-check .bw-v { margin-left: auto; font-size: 9.5px; color: #9aa1ad; font-variant-numeric: tabular-nums; }
.bw-check.warn .bw-v { color: #a06a00; font-weight: 600; }
.bw-gate-divider { height: 1px; background: #eef0f4; margin: 12px 0 11px; }
.bw-card-preview {
  position: relative;
  padding: 11px 12px 12px;
  border: 1px dashed #d8dee8;
  border-radius: 10px;
  background: #fcfcfd;
  overflow: hidden;
}
.bw-card-preview .bw-cp-name {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  font-weight: 650;
  color: #343b47;
}
.bw-card-preview .bw-cp-line {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  margin-top: 6px;
  font-size: 9.5px;
  color: #8b929e;
}
.bw-card-preview .bw-cp-line b { color: #4f5865; font-weight: 550; text-align: right; }
.bw-stamp {
  position: absolute;
  right: 9px;
  top: 9px;
  padding: 2px 5px;
  border: 1px solid #d7a29b;
  border-radius: 3px;
  color: #b4453a;
  font-size: 8px;
  font-weight: 650;
  letter-spacing: 0.08em;
  transform: rotate(-6deg);
  opacity: 0.8;
}
.bw-gate-cta {
  margin-top: 12px;
  width: 100%;
  height: 38px;
  font-size: 11.5px;
}
.bw-gate-cta[disabled] {
  background: #f1f3f7;
  color: #a5abb6;
  box-shadow: none;
  cursor: not-allowed;
}
.bw-gate-hint {
  margin-top: 7px;
  text-align: center;
  font-size: 9px;
  color: #b4453a;
}
.bw-gate-abandon {
  margin-top: 10px;
  text-align: center;
  font-size: 10px;
  color: #8b929e;
  cursor: pointer;
}
.bw-gate-note {
  margin-top: auto;
  font-size: 8.5px;
  line-height: 1.5;
  color: #a6acb7;
}
.bw-last-checks {
  margin-top: 13px;
  padding: 10px 12px 11px;
  border: 1px solid #e8ebf0;
  border-radius: 10px;
  background: #fbfcfd;
}
.bw-lc-head {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 10px;
  font-weight: 650;
  color: #4a5260;
}
.bw-lc-head span {
  margin-left: auto;
  font-size: 8.5px;
  font-weight: 400;
  color: #a0a6b1;
}
.bw-lc-row {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 6px;
  font-size: 10px;
  color: #5f6876;
}
.bw-lc-box {
  width: 13px;
  height: 13px;
  display: grid;
  place-items: center;
  border-radius: 3px;
  background: #23795b;
  color: #fff;
  font-size: 8px;
  flex: 0 0 auto;
}
.bw-gate-foot {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid #eef0f4;
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 8.5px;
  color: #a3a9b4;
}
.bw-gate-foot .bw-links { margin-left: auto; display: flex; gap: 10px; }
.bw-gate-foot .bw-links a { color: #6d7fa8; text-decoration: none; font-size: 9px; }
.bw-cool-card {
  margin-top: auto;
  border: 1px solid #e6ebf6;
  border-radius: 12px;
  background: #f8faff;
  padding: 12px 13px;
}
.bw-cool-card .bw-rail-title { color: #4a5a7d; }
.bw-cool-time {
  margin-top: 7px;
  font-size: 10.5px;
  font-weight: 600;
  color: #3f5a92;
}
.bw-cool-track {
  height: 3px;
  margin-top: 7px;
  border-radius: 2px;
  background: #e4eafa;
  overflow: hidden;
}
.bw-cool-track i { display: block; height: 100%; border-radius: 2px; background: #6d8ce4; }
.bw-cool-card p {
  margin: 7px 0 0;
  font-size: 9px;
  line-height: 1.55;
  color: #7d89a1;
}
.bw-flag-explain {
  border: 1px solid #f3ded9;
  border-radius: 12px;
  background: #fffaf8;
  padding: 11px 12px;
}
.bw-flag-explain b { display: block; font-size: 10px; font-weight: 650; color: #9a4a40; }
.bw-flag-explain p { margin: 4px 0 0; font-size: 9px; line-height: 1.55; color: #8d6a64; }
.bw-gate-seal {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 6px;
  font-size: 10px;
  color: #23795b;
}
.bw-gate-seal .bw-seal {
  width: 26px;
  height: 26px;
  display: grid;
  place-items: center;
  border: 1px solid #bcdccf;
  border-radius: 6px;
  background: #f3faf6;
  color: #23795b;
  font-size: 8px;
  font-weight: 650;
  line-height: 1.05;
  text-align: center;
  letter-spacing: 0.02em;
}

/* ---------- composer entry chip ---------- */
.bw-chip-scope {
  display: inline-flex;
  align-items: center;
  min-width: 0;
  height: 24px;
}
.bw-entry {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  padding: 0 9px 0 7px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: color-mix(in srgb, var(--surface) 88%, transparent);
  color: var(--muted);
  font: inherit;
  font-size: 11px;
  line-height: 1;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 120ms ease, background 120ms ease, color 120ms ease;
}
.bw-entry:hover,
.bw-entry.open {
  border-color: var(--accent-line);
  background: var(--accent-soft);
  color: var(--accent);
}
.bw-entry:focus-visible { outline: 2px solid var(--accent-line); outline-offset: 2px; }
.bw-entry-ring {
  --p: 0;
  position: relative;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: conic-gradient(from -90deg, var(--accent) calc(var(--p) * 1%), var(--surface-3) 0);
  flex: 0 0 auto;
}
.bw-entry-ring::before {
  content: "";
  position: absolute;
  inset: 2px;
  border-radius: 50%;
  background: var(--surface);
}
.bw-entry b { font-weight: 600; color: inherit; }
.bw-entry .n { font-size: 9px; color: var(--faint); font-variant-numeric: tabular-nums; }

/* ---------- anchored quick card ---------- */
.bw-popover {
  position: fixed;
  z-index: 61;
  width: 408px;
  max-width: calc(100vw - 24px);
  padding: 13px 14px 12px;
  border: 1px solid var(--line);
  border-radius: 15px;
  background: var(--surface);
  color: var(--ink);
  box-shadow: 0 26px 70px -24px rgba(8, 14, 26, 0.55), 0 2px 8px rgba(8, 14, 26, 0.08);
  animation: bw-pop-in 140ms ease-out;
}
@keyframes bw-pop-in { from { opacity: 0; transform: translateY(5px) scale(.99) } to { opacity: 1; transform: none } }
@media (prefers-reduced-motion: reduce) { .bw-popover { animation: none; } }
.bw-popover::after {
  content: "";
  position: absolute;
  left: var(--bw-caret, 52px);
  bottom: -6px;
  width: 10px;
  height: 10px;
  transform: rotate(45deg);
  background: var(--surface);
  border-right: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}
.bw-pop-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: transparent;
}
.bw-pop-head { display: flex; align-items: center; gap: 9px; }
.bw-pop-name { font-size: 13px; font-weight: 650; color: var(--ink); letter-spacing: -0.01em; }
.bw-pop-sub { margin-top: 3px; display: flex; align-items: center; gap: 5px; }
.bw-pop-close {
  margin-left: auto;
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--faint);
  cursor: pointer;
}
.bw-pop-close:hover { background: var(--soft); color: var(--ink); }
.bw-pop-kicker {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 12px;
  font-size: 9px;
  font-weight: 650;
  letter-spacing: 0.08em;
  color: var(--accent);
}
.bw-pop-q {
  margin: 7px 0 0;
  font-size: 13.5px;
  line-height: 1.55;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--ink);
}
.bw-pop-verdicts {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 5px;
  margin-top: 10px;
}
.bw-pop-verdict {
  height: 29px;
  display: grid;
  place-items: center;
  border: 1px solid var(--line);
  border-radius: 7px;
  background: var(--surface-2);
  color: var(--muted);
  font: inherit;
  font-size: 10.5px;
  font-weight: 550;
  cursor: pointer;
}
.bw-pop-verdict:hover { border-color: var(--accent-line); color: var(--accent); }
.bw-pop-verdict.on {
  border-color: var(--accent);
  background: var(--accent);
  color: #fff;
}
.bw-pop-note {
  width: 100%;
  height: 32px;
  margin-top: 7px;
  padding: 0 9px;
  border: 1px solid var(--line);
  border-radius: 7px;
  background: var(--surface-2);
  color: var(--ink);
  font: inherit;
  font-size: 10.5px;
  outline: none;
}
.bw-pop-note::placeholder { color: var(--faint); }
.bw-pop-note:focus { border-color: var(--accent-line); box-shadow: 0 0 0 3px var(--accent-soft); }
.bw-pop-foot {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid var(--line-2);
}
.bw-pop-today { display: flex; align-items: center; gap: 5px; font-size: 8.5px; color: var(--faint); }
.bw-pop-today .bw-dots i { width: 4px; height: 4px; }
.bw-pop-foot .spacer { flex: 1 1 auto; }
.bw-pop-skip { border: 0; background: transparent; color: var(--muted); font: inherit; font-size: 9.5px; cursor: pointer; }
.bw-pop-open { border: 0; background: transparent; color: var(--accent); font: inherit; font-size: 9.5px; font-weight: 600; cursor: pointer; }

/* ---------- modal / toast / empty ---------- */
.bw-modal-scrim {
  position: fixed;
  inset: 0;
  z-index: 70;
  display: grid;
  place-items: center;
  padding: 18px;
  background: rgba(10, 14, 20, 0.46);
}
.bw-modal {
  width: min(560px, calc(100vw - 36px));
  max-height: min(78vh, 720px);
  overflow: auto;
  padding: 18px 20px 16px;
  border: 1px solid var(--line);
  border-radius: 15px;
  background: var(--surface);
  color: var(--ink);
  box-shadow: 0 30px 80px -26px rgba(8, 14, 26, 0.55);
}
.bw-modal.wide { width: min(760px, calc(100vw - 36px)); }
.bw-modal-title { display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 650; color: var(--ink); }
.bw-modal-title .sub { font-size: 10px; font-weight: 400; color: var(--faint); }
.bw-modal-close {
  margin-left: auto; width: 26px; height: 26px; display: grid; place-items: center;
  border: 0; border-radius: 6px; background: transparent; color: var(--faint); cursor: pointer;
}
.bw-modal-close:hover { background: var(--soft); color: var(--ink); }
.bw-modal-body { margin-top: 12px; }
.bw-modal-actions { display: flex; align-items: center; gap: 8px; margin-top: 16px; }
.bw-modal-actions .spacer { flex: 1 1 auto; }
.bw-modal .bw-field { margin-top: 10px; }
.bw-modal .bw-input, .bw-modal .bw-textarea {
  width: 100%;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--surface-2);
  color: var(--ink);
  font: inherit;
  font-size: 12px;
  outline: none;
}
.bw-modal .bw-input { height: 36px; padding: 0 10px; }
.bw-modal .bw-textarea { min-height: 78px; padding: 9px 10px; line-height: 1.6; resize: vertical; }
.bw-modal .bw-input:focus, .bw-modal .bw-textarea:focus { border-color: var(--accent-line); box-shadow: 0 0 0 3px var(--accent-soft); }
.bw-toast {
  position: fixed;
  left: 50%;
  bottom: 28px;
  z-index: 80;
  transform: translateX(-50%);
  max-width: min(560px, calc(100vw - 40px));
  padding: 9px 13px;
  border-radius: 9px;
  background: var(--ink);
  color: var(--surface);
  font-size: 11px;
  line-height: 1.45;
  box-shadow: 0 12px 30px -12px rgba(0, 0, 0, 0.5);
  animation: bw-toast-in 160ms ease-out;
}
.bw-toast.error { background: var(--red); color: #fff; }
.bw-toast.info { background: color-mix(in srgb, var(--ink) 88%, var(--accent)); color: var(--surface); }
@keyframes bw-toast-in { from { opacity: 0; transform: translate(-50%, 6px) } to { opacity: 1; transform: translate(-50%, 0) } }
.bw-empty {
  flex: 1 1 auto;
  display: grid;
  place-items: center;
  padding: 40px;
  text-align: center;
}
.bw-empty .mark {
  width: 54px; height: 54px; display: grid; place-items: center;
  margin: 0 auto 14px; border-radius: 16px;
  background: var(--surface-2); color: var(--accent);
}
.bw-empty h3 { margin: 0; font-size: 16px; font-weight: 650; color: var(--ink); }
.bw-empty p { margin: 7px 0 0; font-size: 11.5px; line-height: 1.6; color: var(--muted); }
.bw-empty .bw-btn { margin-top: 15px; }
.bw-sync {
  display: flex; align-items: center; gap: 6px; padding: 7px 10px;
  border: 1px solid var(--line); border-radius: 8px; background: var(--surface-2);
  font-size: 9.5px; line-height: 1.4; color: var(--muted);
}
.bw-sync.error { border-color: color-mix(in srgb, var(--red) 35%, transparent); background: var(--red-soft); color: var(--red); }
.bw-sync .act { margin-left: auto; color: var(--accent); font-weight: 600; cursor: pointer; white-space: nowrap; }
.bw-demo-note {
  display: flex; align-items: center; gap: 7px; margin: 0 26px;
  padding: 8px 10px; border: 1px solid var(--amber-soft); border-radius: 8px;
  background: var(--amber-soft); color: var(--amber); font-size: 9.5px; line-height: 1.4;
}
.bw-demo-note b { font-weight: 650; }
.bw-demo-note .act { margin-left: auto; color: var(--accent); font-weight: 600; cursor: pointer; }

/* menu */
.bw-menu-wrap { position: relative; }
.bw-menu {
  position: absolute; right: 0; top: calc(100% + 4px); z-index: 5;
  min-width: 150px; padding: 4px; border: 1px solid var(--line); border-radius: 9px;
  background: var(--surface); box-shadow: 0 12px 30px -14px rgba(0, 0, 0, 0.45);
}
.bw-menu button {
  display: flex; align-items: center; width: 100%; height: 28px; padding: 0 8px;
  border: 0; border-radius: 6px; background: transparent; color: var(--ink);
  font: inherit; font-size: 11px; text-align: left; cursor: pointer;
}
.bw-menu button:hover { background: var(--soft); }
.bw-menu button.danger { color: var(--red); }

/* question bank list */
.bw-bank-row {
  display: flex; align-items: flex-start; gap: 8px; padding: 8px 6px;
  border-top: 1px solid var(--line-2); font-size: 11px; line-height: 1.5; color: var(--ink);
  cursor: pointer;
}
.bw-bank-row:hover { background: var(--soft); }
.bw-bank-row .idx { flex: 0 0 26px; font-size: 9px; color: var(--faint); font-variant-numeric: tabular-nums; }
.bw-bank-row .why { display: block; margin-top: 2px; font-size: 9.5px; color: var(--muted); }
.bw-bank-row .badge { margin-left: auto; flex: 0 0 auto; }
.bw-bank-head { display: flex; align-items: center; gap: 8px; margin-top: 10px; }
.bw-bank-head b { font-size: 10px; color: var(--muted); letter-spacing: 0.06em; }
.bw-search-wide {
  display: flex; align-items: center; gap: 6px; height: 32px; padding: 0 9px;
  border: 1px solid var(--line); border-radius: 8px; background: var(--surface-2);
}
.bw-search-wide input {
  flex: 1 1 auto; border: 0; background: transparent; color: var(--ink);
  font: inherit; font-size: 11px; outline: none;
}
.bw-search-wide input::placeholder { color: var(--faint); }

/* read-only recorded card */
.bw-record {
  margin-top: 12px; padding: 14px; border: 1px dashed color-mix(in srgb, var(--green) 45%, var(--line));
  border-radius: 12px; background: var(--green-soft);
}
.bw-record h4 { margin: 0 0 7px; font-size: 12px; color: var(--green); }
.bw-record p { margin: 5px 0 0; font-size: 11px; line-height: 1.6; color: var(--ink); }


/* ---------- token overrides over the shell ---------- */
.bw-scope .bw-panel { background: var(--surface); }
.bw-scope .bw-topbar { background: var(--surface); }
.bw-scope .bw-rail,
.bw-scope .bw-sections,
.bw-scope .bw-maprail { background: var(--surface-2); }
.bw-scope .bw-row,
.bw-scope .bw-rail-card,
.bw-scope .bw-map-card,
.bw-scope .bw-nav-card,
.bw-scope .bw-gate-card,
.bw-scope .bw-card-preview,
.bw-scope .bw-last-checks,
.bw-scope .bw-quote-card,
.bw-scope .bw-flag-explain,
.bw-scope .bw-cool-card,
.bw-scope .bw-next-list,
.bw-scope .bw-flag-block { background: var(--surface); }
.bw-scope .bw-rail-card,
.bw-scope .bw-map-card,
.bw-scope .bw-nav-card,
.bw-scope .bw-gate-card,
.bw-scope .bw-card-preview,
.bw-scope .bw-last-checks,
.bw-scope .bw-quote-card,
.bw-scope .bw-flag-explain,
.bw-scope .bw-cool-card,
.bw-scope .bw-next-list,
.bw-scope .bw-flag-block { border-color: var(--line); }
.bw-scope .bw-h1,
.bw-scope .bw-stock-name,
.bw-scope .bw-qtext,
.bw-scope .bw-gate-title,
.bw-scope .bw-row-name,
.bw-scope .bw-rail-title,
.bw-scope .bw-list-title,
.bw-scope .bw-qkicker,
.bw-scope .bw-map-head b,
.bw-scope .bw-nav-card-title,
.bw-scope .bw-gate-card-title,
.bw-scope .bw-card-preview .bw-cp-name { color: var(--ink); }
.bw-scope .bw-sub,
.bw-scope .bw-muted,
.bw-scope .bw-row-meta,
.bw-scope .bw-why p,
.bw-scope .bw-note-meta,
.bw-scope .bw-saved,
.bw-scope .bw-map-row .bw-nm,
.bw-scope .bw-legend span,
.bw-scope .bw-field-label { color: var(--muted); }
.bw-scope .bw-code,
.bw-scope .bw-tag { background: var(--surface-2); color: var(--muted); }
.bw-scope .bw-chip.blue { background: var(--accent-soft); color: var(--accent); }
.bw-scope .bw-chip.green { background: var(--green-soft); color: var(--green); }
.bw-scope .bw-chip.red { background: var(--red-soft); color: var(--red); }
.bw-scope .bw-chip.amber { background: var(--amber-soft); color: var(--amber); }
.bw-scope .bw-chip.violet { background: var(--violet-soft); color: var(--violet); }
.bw-scope .bw-chip.gray { background: var(--surface-2); color: var(--muted); }
.bw-scope .bw-chip.ink { background: var(--ink); color: var(--surface); }
.bw-scope .bw-verdict { background: var(--surface); color: var(--muted); border-color: var(--line); }
.bw-scope .bw-verdict.on { background: var(--ink); border-color: var(--ink); color: var(--surface); }
.bw-scope .bw-note { background: var(--surface-2); border-color: var(--line-2); color: var(--ink); }
.bw-scope .bw-evidence .bw-conf-chip { background: var(--surface); border-color: var(--line); }
.bw-scope .bw-conf-chip.on { background: var(--accent-soft); color: var(--accent); border-color: var(--accent-line); }
.bw-scope .bw-ring::before { background: var(--surface); }
.bw-scope .bw-ring { background: conic-gradient(from -90deg, var(--ring, var(--accent)) calc(var(--p) * 1%), var(--surface-3) 0); }
.bw-scope .bw-ring.full { --ring: var(--green); }
.bw-scope .bw-ring.full > span { color: var(--green); }
.bw-scope .bw-ring > span { color: var(--ink); }
.bw-scope .bw-cell { background: var(--surface-3); }
.bw-scope .bw-cell.ev { background: var(--green); }
.bw-scope .bw-cell.ans { background: color-mix(in srgb, var(--accent) 55%, var(--surface)); }
.bw-scope .bw-cell.na { background: var(--amber); }
.bw-scope .bw-cell.flag { background: var(--red); }
.bw-scope .bw-sprint {
  background:
    radial-gradient(420px 130px at 82% 20%, var(--accent-soft), transparent 70%),
    linear-gradient(102deg, var(--accent-soft) 0%, var(--surface) 62%, var(--surface) 100%);
  border-color: var(--accent-line);
}
.bw-scope .bw-topbar,
.bw-scope .bw-stock-head,
.bw-scope .bw-qfoot,
.bw-scope .bw-sections,
.bw-scope .bw-maprail,
.bw-scope .bw-rail,
.bw-scope .bw-nav { border-color: var(--line); }
.bw-scope .bw-row { border-color: var(--line); }
.bw-scope .bw-row.current { border-color: var(--accent-line); }
.bw-scope .bw-gate-cta[disabled] { background: var(--surface-2); color: var(--faint); }
.bw-scope .bw-input,
.bw-scope .bw-textarea { background: var(--surface); border-color: var(--line); color: var(--ink); }
.bw-scope .bw-input::placeholder,
.bw-scope .bw-textarea::placeholder { color: var(--faint); }
.bw-scope .bw-affix { background: var(--surface); border-color: var(--line); }
.bw-scope .bw-affix .bw-pre { background: var(--surface-2); border-color: var(--line); color: var(--muted); }
.bw-scope .bw-slider .bw-track { background: linear-gradient(90deg, var(--accent) 0 33%, var(--surface-3) 33% 100%); }
.bw-scope .bw-slider .bw-val { background: var(--surface); border-color: var(--line); color: var(--ink); }
.bw-scope .bw-sell-row .bw-n { background: var(--surface-2); color: var(--muted); }
.bw-scope .bw-stamp { color: var(--red); border-color: color-mix(in srgb, var(--red) 45%, transparent); }
.bw-scope .bw-flag-block,
.bw-scope .bw-flag-card { background: var(--red-soft); border-color: color-mix(in srgb, var(--red) 26%, transparent); }
.bw-scope .bw-flag-block-head,
.bw-scope .bw-flag-head,
.bw-scope .bw-flag-block-row b,
.bw-scope .bw-flag-row b { color: var(--red); }
.bw-scope .bw-flag-block-row,
.bw-scope .bw-flag-row { color: var(--muted); }
.bw-scope .bw-tip-card { background: var(--accent-soft); border-color: var(--accent-line); }
.bw-scope .bw-tip-card b { color: var(--accent); }
.bw-scope .bw-tip-card p { color: var(--muted); }
.bw-scope .bw-quote-card { background: var(--surface-2); }
.bw-scope .bw-quote-card p { color: var(--muted); }
.bw-scope .bw-cool-card { background: var(--surface-2); }
.bw-scope .bw-cool-card .bw-cool-track { background: var(--surface-3); }
.bw-scope .bw-gate-badge { background: var(--green-soft); border-color: color-mix(in srgb, var(--green) 30%, transparent); color: var(--green); }
.bw-scope .bw-next-list .bw-next-row { border-color: var(--line-2); }
.bw-scope .bw-nav-item.active { background: var(--accent-soft); color: var(--accent); }
.bw-scope .bw-sec.active { background: var(--accent-soft); }
.bw-scope .bw-sec.active .bw-nm { color: var(--accent); }
.bw-scope .bw-tab.active { background: var(--surface); color: var(--ink); }

.bw-scope .bw-panel {
  width: min(1240px, calc(100vw - 40px));
  height: min(880px, calc(100vh - 40px));
  max-height: calc(100vh - 40px);
}
.bw-scope .bw-nav { background: var(--surface-2); border-color: var(--line); }
.bw-scope .bw-nav-item { color: var(--muted); }
.bw-scope .bw-nav-item .bw-n { color: var(--faint); }
.bw-scope .bw-sec .bw-nm { color: var(--ink-2); }
.bw-scope .bw-sec .bw-num,
.bw-scope .bw-sec .bw-ct { color: var(--faint); }
.bw-scope .bw-why { background: var(--surface-2); border-left-color: var(--accent-line); }
.bw-scope .bw-why b { color: var(--muted); }
.bw-scope .bw-qkicker { color: var(--accent); }
.bw-scope .bw-row-name,
.bw-scope .bw-stock-name,
.bw-scope .bw-h1 { color: var(--ink); }
.bw-scope .bw-sub,
.bw-scope .bw-row-meta,
.bw-scope .bw-when,
.bw-scope .bw-list-count { color: var(--muted); }
.bw-scope .bw-gate-card-title span,
.bw-scope .bw-rail-title span { color: var(--faint); }
.bw-scope .bw-gate-badge { background: var(--green-soft); color: var(--green); }
.bw-scope .bw-field-label span,
.bw-scope .bw-helper { color: var(--faint); }
.bw-scope .bw-gate-foot { border-color: var(--line-2); color: var(--faint); }
.bw-scope .bw-gate-note { color: var(--faint); }
.bw-scope .bw-nav-foot { color: var(--faint); }
.bw-scope .bw-row .bw-strip i { background: var(--surface-3); }
.bw-scope .bw-row .bw-strip i::after { background: color-mix(in srgb, var(--accent) 45%, var(--surface)); }
.bw-scope .bw-row.full .bw-strip i::after { background: color-mix(in srgb, var(--green) 65%, var(--surface)); }
.bw-scope .bw-sec .bw-bar { background: var(--surface-3); }
.bw-scope .bw-sec .bw-bar i { background: color-mix(in srgb, var(--accent) 48%, var(--surface)); }
.bw-scope .bw-sec.active .bw-bar i { background: var(--accent); }
.bw-scope .bw-map-progress .bw-track { background: var(--surface-3); }
.bw-scope .bw-week i { background: var(--surface-3); }
.bw-scope .bw-week i.on { background: color-mix(in srgb, var(--accent) 38%, var(--surface)); }
.bw-scope .bw-week i.today { background: var(--accent); }
.bw-scope .bw-decision-mini .bw-av { background: var(--accent-soft); color: var(--accent); }
.bw-scope .bw-today-chip { border-color: var(--accent-line); background: var(--accent-soft); color: var(--accent); }
.bw-scope .bw-today-chip.green { border-color: color-mix(in srgb, var(--green) 28%, transparent); background: var(--green-soft); color: var(--green); }
.bw-scope .bw-today-chip .bw-dot { background: currentColor; }
.bw-scope .bw-brand-mark { background: var(--ink); color: var(--surface); }
.bw-scope .bw-btn-primary { background: var(--accent); color: #fff; }
.bw-scope .bw-btn-primary:hover { background: var(--accent-2); }
.bw-scope .bw-btn-soft { background: var(--accent-soft); color: var(--accent); border-color: var(--accent-line); }
.bw-scope .bw-btn-line { background: var(--surface); color: var(--muted); border-color: var(--line); }
.bw-scope .bw-btn-ghost { color: var(--muted); }
.bw-scope .bw-icon-btn { color: var(--muted); }
.bw-scope .bw-icon-btn:hover { background: var(--soft); color: var(--ink); }
.bw-scope .bw-back { background: var(--surface); border-color: var(--line); color: var(--muted); }
.bw-scope .bw-search { background: var(--surface); border-color: var(--line); color: var(--faint); }
.bw-scope .bw-search span { color: var(--faint); }
.bw-scope .bw-toggle-dot { background: var(--surface-3); }
.bw-scope .bw-toggle-dot::after { background: var(--surface); }
.bw-scope .bw-stamp { background: transparent; }
.bw-scope .bw-gate-abandon { color: var(--muted); }
.bw-scope .bw-gate-hint { color: var(--red); }
.bw-scope .bw-gate-cta[disabled] { background: var(--surface-2); color: var(--faint); }
.bw-scope .bw-gate-cta[disabled] .bw-lock { color: var(--faint); }
export const STYLES = 
.bw-scope .bw-panel {
  width: min(1240px, calc(100vw - 40px));
  height: min(880px, calc(100vh - 40px));
  max-height: calc(100vh - 40px);
}
.bw-scope .bw-nav { background: var(--surface-2); border-color: var(--line); }
.bw-scope .bw-nav-item { color: var(--muted); }
.bw-scope .bw-nav-item .bw-n { color: var(--faint); }
.bw-scope .bw-sec .bw-nm { color: var(--ink-2); }
.bw-scope .bw-sec .bw-num,
.bw-scope .bw-sec .bw-ct { color: var(--faint); }
.bw-scope .bw-why { background: var(--surface-2); border-left-color: var(--accent-line); }
.bw-scope .bw-why b { color: var(--muted); }
.bw-scope .bw-qkicker { color: var(--accent); }
.bw-scope .bw-row-name,
.bw-scope .bw-stock-name,
.bw-scope .bw-h1 { color: var(--ink); }
.bw-scope .bw-sub,
.bw-scope .bw-row-meta,
.bw-scope .bw-when,
.bw-scope .bw-list-count { color: var(--muted); }
.bw-scope .bw-gate-card-title span,
.bw-scope .bw-rail-title span { color: var(--faint); }
.bw-scope .bw-gate-badge { background: var(--green-soft); color: var(--green); }
.bw-scope .bw-field-label span,
.bw-scope .bw-helper { color: var(--faint); }
.bw-scope .bw-gate-foot { border-color: var(--line-2); color: var(--faint); }
.bw-scope .bw-gate-note { color: var(--faint); }
.bw-scope .bw-nav-foot { color: var(--faint); }
.bw-scope .bw-row .bw-strip i { background: var(--surface-3); }
.bw-scope .bw-row .bw-strip i::after { background: color-mix(in srgb, var(--accent) 45%, var(--surface)); }
.bw-scope .bw-row.full .bw-strip i::after { background: color-mix(in srgb, var(--green) 65%, var(--surface)); }
.bw-scope .bw-sec .bw-bar { background: var(--surface-3); }
.bw-scope .bw-sec .bw-bar i { background: color-mix(in srgb, var(--accent) 48%, var(--surface)); }
.bw-scope .bw-sec.active .bw-bar i { background: var(--accent); }
.bw-scope .bw-map-progress .bw-track { background: var(--surface-3); }
.bw-scope .bw-week i { background: var(--surface-3); }
.bw-scope .bw-week i.on { background: color-mix(in srgb, var(--accent) 38%, var(--surface)); }
.bw-scope .bw-week i.today { background: var(--accent); }
.bw-scope .bw-decision-mini .bw-av { background: var(--accent-soft); color: var(--accent); }
.bw-scope .bw-today-chip { border-color: var(--accent-line); background: var(--accent-soft); color: var(--accent); }
.bw-scope .bw-today-chip.green { border-color: color-mix(in srgb, var(--green) 28%, transparent); background: var(--green-soft); color: var(--green); }
.bw-scope .bw-today-chip .bw-dot { background: currentColor; }
.bw-scope .bw-brand-mark { background: var(--ink); color: var(--surface); }
.bw-scope .bw-btn-primary { background: var(--accent); color: #fff; }
.bw-scope .bw-btn-primary:hover { background: var(--accent-2); }
.bw-scope .bw-btn-soft { background: var(--accent-soft); color: var(--accent); border-color: var(--accent-line); }
.bw-scope .bw-btn-line { background: var(--surface); color: var(--muted); border-color: var(--line); }
.bw-scope .bw-btn-ghost { color: var(--muted); }
.bw-scope .bw-icon-btn { color: var(--muted); }
.bw-scope .bw-icon-btn:hover { background: var(--soft); color: var(--ink); }
.bw-scope .bw-back { background: var(--surface); border-color: var(--line); color: var(--muted); }
.bw-scope .bw-search { background: var(--surface); border-color: var(--line); color: var(--faint); }
.bw-scope .bw-search span { color: var(--faint); }
.bw-scope .bw-toggle-dot { background: var(--surface-3); }
.bw-scope .bw-toggle-dot::after { background: var(--surface); }
.bw-scope .bw-stamp { background: transparent; }
.bw-scope .bw-gate-abandon { color: var(--muted); }
.bw-scope .bw-gate-hint { color: var(--red); }
.bw-scope .bw-gate-cta[disabled] { background: var(--surface-2); color: var(--faint); }
.bw-scope .bw-gate-cta[disabled] .bw-lock { color: var(--faint); }

/* ---------- functional bits ---------- */
.bw-scope { pointer-events: none; }
.bw-scrim, .bw-popover, .bw-pop-backdrop, .bw-modal-scrim { pointer-events: auto; }
.bw-toast { pointer-events: none; }
.bw-panel { outline: none; }
.bw-scope button { font: inherit; }
.bw-scope .bw-nav-item,
.bw-scope .bw-tab,
.bw-scope .bw-sec,
.bw-scope .bw-row,
.bw-scope .bw-flag-row,
.bw-scope .bw-map-row .bw-cell { cursor: pointer; }
.bw-scope .bw-nav-item { border: 0; background: transparent; width: 100%; text-align: left; }
.bw-scope .bw-tab { border: 0; background: transparent; }
.bw-scope .bw-sec { border: 0; background: transparent; width: 100%; text-align: left; }
.bw-scope .bw-sec.active { background: var(--accent-soft); }
.bw-scope .bw-sec:hover:not(.active) { background: var(--soft); }
.bw-scope .bw-row { cursor: pointer; }
.bw-scope .bw-row:hover { border-color: color-mix(in srgb, var(--ink) 18%, var(--line)); }
.bw-scope .bw-row .bw-btn { cursor: pointer; }
.bw-scope .bw-map-row .bw-cell { border: 0; padding: 0; }
.bw-scope .bw-cell.draft {
  background: color-mix(in srgb, var(--accent) 26%, var(--surface));
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--accent) 58%, transparent);
}
.bw-scope .bw-evidence-input {
  min-width: 120px;
  flex: 1 1 180px;
  height: 24px;
  padding: 0 4px;
  border: 1px solid transparent;
  border-radius: 5px;
  background: transparent;
  color: var(--ink);
  font: inherit;
  font-size: 10.5px;
  outline: none;
}
.bw-scope .bw-evidence-input::placeholder { color: var(--faint); }
.bw-scope .bw-evidence-input:focus { border-color: var(--accent-line); background: var(--surface); box-shadow: 0 0 0 3px var(--accent-soft); }
.bw-scope .bw-gate-locked {
  margin-top: 16px; padding: 16px; border: 1px solid var(--line); border-radius: 12px;
  background: var(--surface-2);
}
.bw-scope .bw-gate-locked h3 { margin: 0; font-size: 13px; color: var(--ink); }
.bw-scope .bw-gate-locked p { margin: 6px 0 0; font-size: 10.5px; line-height: 1.6; color: var(--muted); }
.bw-scope .bw-gate-locked .bw-lock-list { margin-top: 10px; display: flex; flex-direction: column; gap: 6px; }
.bw-scope .bw-lock-row { display: flex; align-items: center; gap: 7px; font-size: 10.5px; color: var(--muted); }
.bw-scope .bw-lock-row .ic { width: 16px; height: 16px; border-radius: 50%; display: grid; place-items: center; background: var(--surface-3); color: var(--faint); }
.bw-scope .bw-lock-row.done .ic { background: var(--green-soft); color: var(--green); }
.bw-scope .bw-lock-row.warn .ic { background: var(--amber-soft); color: var(--amber); }
.bw-scope .bw-lock-row .v { margin-left: auto; color: var(--faint); font-size: 9.5px; }
.bw-scope .bw-check-row {
  display: flex; align-items: flex-start; gap: 8px; margin-top: 7px;
  font-size: 10.5px; line-height: 1.5; color: var(--ink); cursor: pointer;
}
.bw-scope .bw-check-box {
  flex: 0 0 15px; width: 15px; height: 15px; margin-top: 1px;
  display: grid; place-items: center; border: 1px solid var(--line); border-radius: 4px;
  background: var(--surface); color: transparent; font-size: 9px;
}
.bw-scope .bw-check-row.on .bw-check-box { background: var(--green); border-color: var(--green); color: #fff; }
.bw-scope .bw-check-row.on .bw-check-text { color: var(--muted); }
.bw-scope .bw-range { width: 100%; accent-color: var(--accent); }
.bw-scope .bw-storage {
  margin-top: 10px; padding: 9px 10px; border: 1px solid var(--line); border-radius: 8px;
  background: var(--surface-2); color: var(--muted); font-size: 9.5px; line-height: 1.5;
  word-break: break-all;
}
.bw-scope .bw-menu-wrap .bw-menu { pointer-events: auto; }
.bw-scope .bw-demo-note + .bw-panel-body { min-height: 0; }
.bw-scope .bw-sprint .bw-btn-ghost { color: var(--muted); }
.bw-scope .bw-sec-filters .bw-chip { cursor: pointer; }
.bw-scope .bw-flag-row .bw-go { cursor: pointer; }
.bw-scope .bw-flag-block-row .bw-act { cursor: pointer; }
.bw-scope .bw-bank-row:hover { background: var(--soft); }
.bw-scope .bw-bank-row .bw-idx { color: var(--faint); }
.bw-scope .bw-modal .bw-bank-row { color: var(--ink); }
.bw-scope .bw-field-label { color: var(--muted); }
.bw-scope .bw-modal .bw-field-label { color: var(--muted); }
.bw-scope .bw-search-wide { border-color: var(--line); background: var(--surface-2); }
.bw-scope .bw-search-wide input { color: var(--ink); }
.bw-scope .bw-search-wide input::placeholder { color: var(--faint); }
.bw-scope .bw-record { background: var(--green-soft); border-color: color-mix(in srgb, var(--green) 38%, var(--line)); }
.bw-scope .bw-record h4 { color: var(--green); }
.bw-scope .bw-record p { color: var(--ink); }

/* ---------- first-run onboarding ---------- */
.bw-onboard {
  display: grid;
  grid-template-columns: 1fr 260px;
  gap: 12px;
  margin-top: 18px;
}
.bw-onboard-card {
  padding: 14px 15px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface);
}
.bw-onboard-title {
  font-size: 10px;
  font-weight: 650;
  letter-spacing: 0.08em;
  color: var(--muted);
}
.bw-onboard-steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-top: 12px;
}
.bw-onboard-steps > div {
  display: grid;
  grid-template-columns: 18px 1fr;
  grid-template-rows: auto auto;
  gap: 2px 7px;
  align-items: center;
}
.bw-onboard-steps b {
  grid-row: 1 / 3;
  width: 18px;
  height: 18px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 8px;
  font-weight: 650;
}
.bw-onboard-steps span { font-size: 10.5px; font-weight: 600; color: var(--ink); }
.bw-onboard-steps em { font-style: normal; font-size: 8.5px; color: var(--faint); }
.bw-onboard-quote {
  padding: 14px 15px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface-2);
}
.bw-onboard-quote p { margin: 0; font-size: 10.5px; line-height: 1.65; color: var(--muted); }
.bw-onboard-quote span { display: block; margin-top: 8px; font-size: 8.5px; color: var(--faint); }
@media (max-width: 1100px) {
  .bw-onboard { grid-template-columns: 1fr; }
  .bw-onboard-quote { display: none; }
}

/* ---------- button resets for text actions ---------- */
.bw-scope .bw-ai-line { border: 0; background: transparent; padding: 0; cursor: pointer; }
.bw-scope .bw-sec-filters .bw-chip { border: 0; font: inherit; cursor: pointer; }
.bw-scope .bw-gate-abandon { border: 0; background: transparent; padding: 0; font: inherit; cursor: pointer; }
.bw-scope .bw-check-row { border: 0; background: transparent; padding: 0; width: 100%; text-align: left; font: inherit; }
.bw-scope .bw-conf-chip { font: inherit; cursor: pointer; }
.bw-scope .bw-btn-skip { font: inherit; }
.bw-scope .bw-gate-main { overflow-y: auto; min-height: 0; padding-right: 6px; }
.bw-scope .bw-gate-rail { overflow-y: auto; min-height: 0; }
.bw-scope .bw-gate-main::-webkit-scrollbar,
.bw-scope .bw-gate-rail::-webkit-scrollbar,
.bw-scope .bw-lib-main::-webkit-scrollbar,
.bw-scope .bw-qpane::-webkit-scrollbar { width: 6px; height: 6px; }
.bw-scope .bw-gate-main::-webkit-scrollbar-thumb,
.bw-scope .bw-gate-rail::-webkit-scrollbar-thumb,
.bw-scope .bw-lib-main::-webkit-scrollbar-thumb,
.bw-scope .bw-qpane::-webkit-scrollbar-thumb { background: var(--surface-3); border-radius: 3px; }

.bw-scope .bw-record .bw-cp-line { display: block; margin-top: 7px; }
.bw-scope .bw-record .bw-cp-line span { display: block; font-size: 8.5px; color: var(--muted); }
.bw-scope .bw-record .bw-cp-line b {
  display: block;
  margin-top: 2px;
  text-align: left;
  font-size: 11px;
  line-height: 1.6;
  font-weight: 500;
  color: var(--ink);
}

/* The demo banner costs ~30px; compact the gate so the final checks still
   land above the fold on an 880px desk. */
.bw-scope .bw-gate { padding: 15px 26px 13px; }
.bw-scope .bw-gate-title { font-size: 22px; }
.bw-scope .bw-gate-sub { margin-top: 4px; }
.bw-scope .bw-form { gap: 8px; margin-top: 10px; }
.bw-scope .bw-field { gap: 4px; }
.bw-scope .bw-textarea { min-height: 46px; }
.bw-scope .bw-sell-row .bw-input { height: 29px; }
.bw-scope .bw-last-checks { margin-top: 10px; padding: 8px 12px 9px; }
.bw-scope .bw-lc-row, .bw-scope .bw-check-row { margin-top: 5px; }
.bw-scope .bw-gate-foot { padding-top: 9px; }
.bw-scope .bw-gate-locked { margin-top: 12px; }

/* dark-mode contrast fixes for the literal mock surfaces */
.bw-scope .bw-sprint-title { color: var(--ink); }
.bw-scope .bw-sprint-title span { color: var(--muted); }
.bw-scope .bw-sprint-sub { color: var(--muted); }
.bw-scope .bw-kicker { color: var(--accent); }
.bw-scope .bw-mini-grid i { background: var(--surface-3); }
.bw-scope .bw-mini-grid i.on { background: color-mix(in srgb, var(--accent) 45%, var(--surface)); }
.bw-scope .bw-mini-grid i.deep { background: var(--accent); }
.bw-scope .bw-mini-grid i.warm { background: var(--amber); }
.bw-scope .bw-today-chip { background: var(--accent-soft); color: var(--accent); border-color: var(--accent-line); }
.bw-scope .bw-today-chip .bw-dot { background: currentColor; }
.bw-scope .bw-btn-add { background: var(--surface-2); border-color: var(--line); color: var(--ink); }
.bw-scope .bw-btn-add:hover { background: var(--soft); }
.bw-scope .bw-qnav button { background: var(--surface); border-color: var(--line); color: var(--muted); }
.bw-scope .bw-tabs .bw-tab.active { background: var(--surface-2); color: var(--ink); box-shadow: 0 1px 2px rgba(0,0,0,.25); }
.bw-scope .bw-tabs .bw-tab.active b { color: var(--muted); }
.bw-scope .bw-nav-card a,
.bw-scope .bw-rail-link { color: var(--accent); }
.bw-scope .bw-sort { color: var(--muted); }
.bw-scope .bw-metric b { color: var(--ink); }
.bw-scope .bw-metric span { color: var(--faint); }
.bw-scope .bw-week-labels { color: var(--faint); }
.bw-scope .bw-nav-card p,
.bw-scope .bw-rail-card p { color: var(--muted); }

.bw-scope .bw-tabs { background: var(--surface-2); }
.bw-scope .bw-tab { color: var(--muted); }
.bw-scope .bw-tabs .bw-tab.active { background: var(--surface-3); color: var(--ink); }
.bw-scope .bw-tabs .bw-tab.active b { color: var(--muted); }
.bw-scope .bw-search-input {
  flex: 1 1 auto;
  min-width: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--ink);
  font: inherit;
  font-size: 10.5px;
}
.bw-scope .bw-search-input::placeholder { color: var(--faint); }
`

export function installStyles(doc = typeof document === 'undefined' ? null : document) {
  if (!doc) return () => {}
  const existing = doc.getElementById('dsh-baiwen-styles')
  if (existing) return () => {}
  const style = doc.createElement('style')
  style.id = 'dsh-baiwen-styles'
  style.textContent = STYLES
  doc.head.appendChild(style)
  return () => style.remove()
}
