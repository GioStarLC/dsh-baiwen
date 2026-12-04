/* 百问 mockup helpers — icons and generated decoration. */
(function () {
  const sprite = `
  <svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <symbol id="i-search" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
      <circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>
    </symbol>
    <symbol id="i-plus" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
      <path d="M12 5v14M5 12h14"/>
    </symbol>
    <symbol id="i-sliders" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
      <path d="M4 7h10M18 7h2M4 17h2M10 17h10"/>
      <circle cx="16" cy="7" r="2.1"/><circle cx="8" cy="17" r="2.1"/>
    </symbol>
    <symbol id="i-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
      <path d="M6 6l12 12M18 6L6 18"/>
    </symbol>
    <symbol id="i-left" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M14.5 5.5L8 12l6.5 6.5"/>
    </symbol>
    <symbol id="i-right" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M9.5 5.5L16 12l-6.5 6.5"/>
    </symbol>
    <symbol id="i-down" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M6 9l6 6 6-6"/>
    </symbol>
    <symbol id="i-link" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
      <path d="M10.5 13.5a4 4 0 0 0 5.7 0l2.4-2.4a4 4 0 0 0-5.7-5.7L11.6 6.7"/>
      <path d="M13.5 10.5a4 4 0 0 0-5.7 0l-2.4 2.4a4 4 0 0 0 5.7 5.7l1.3-1.3"/>
    </symbol>
    <symbol id="i-spark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 3.5l1.5 5.2 5.2 1.5-5.2 1.5L12 17l-1.5-5.3L5.3 10.2l5.2-1.5L12 3.5z"/>
      <path d="M18.5 16.5l.7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7.7-2.3z"/>
    </symbol>
    <symbol id="i-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7"/>
    </symbol>
    <symbol id="i-alert" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round">
      <path d="M12 4l9 15.5H3L12 4z"/><path d="M12 9.5v4M12 16.5v.1"/>
    </symbol>
    <symbol id="i-lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
      <rect x="5" y="10" width="14" height="10" rx="2"/>
      <path d="M8 10V7.5a4 4 0 0 1 8 0V10"/>
    </symbol>
    <symbol id="i-more" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>
    </symbol>
    <symbol id="i-doc" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <path d="M6 3.5h8l4 4V20.5H6z"/><path d="M14 3.5v4h4M9 12h6M9 15.5h6"/>
    </symbol>
    <symbol id="i-grid" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
      <rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/>
      <rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>
    </symbol>
    <symbol id="i-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 12h13M13 6.5l5.5 5.5L13 17.5"/>
    </symbol>
    <symbol id="i-up-right" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M7 17L17 7M9 7h8v8"/>
    </symbol>
    <symbol id="i-clock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
      <circle cx="12" cy="12" r="8.2"/><path d="M12 7.5V12l3 2"/>
    </symbol>
  </svg>`;
  document.body.insertAdjacentHTML('afterbegin', sprite);

  function dots(el) {
    const [on, total] = (el.dataset.dots || '0,10').split(',').map(Number);
    let html = '';
    for (let i = 0; i < total; i += 1) html += `<i class="${i < on ? 'on' : ''}"></i>`;
    el.innerHTML = html;
  }
  document.querySelectorAll('[data-dots]').forEach(dots);

  function strip(el) {
    const values = (el.dataset.strip || '').split(',').map(Number);
    el.innerHTML = values
      .map((v) => `<i style="--h:${Math.max(0, Math.min(100, v))}%"></i>`)
      .join('');
  }
  document.querySelectorAll('[data-strip]').forEach(strip);

  function week(el) {
    const values = (el.dataset.week || '').split(',').map(Number);
    const today = Number(el.dataset.today || 4);
    el.innerHTML = values
      .map((v, i) => {
        const h = Math.max(8, (v / Math.max(...values)) * 100);
        const cls = i === today ? 'today' : v > 0 ? 'on' : '';
        return `<i class="${cls}" style="--h:${h}%"></i>`;
      })
      .join('');
  }
  document.querySelectorAll('[data-week]').forEach(week);

  function mini(el) {
    const pattern = (el.dataset.mini || '').trim();
    el.innerHTML = pattern
      .split('')
      .map((c) => {
        if (c === 'e') return '<i class="deep"></i>';
        if (c === 'a') return '<i class="on"></i>';
        if (c === 'f') return '<i class="warm"></i>';
        return '<i></i>';
      })
      .join('');
  }
  document.querySelectorAll('[data-mini]').forEach(mini);

  const LABELS = [
    ['01', '生意'],
    ['02', '行业'],
    ['03', '护城河'],
    ['04', '财务'],
    ['05', '成长'],
    ['06', '治理'],
    ['07', '估值'],
    ['08', '风险'],
    ['09', '仓位'],
    ['10', '决策'],
  ];
  const STATUS = {
    e: 'ev',
    a: 'ans',
    n: 'na',
    f: 'flag',
  };
  function map(el) {
    const pattern = (el.dataset.map || '').replace(/\s/g, '');
    const current = Number(el.dataset.current || 0);
    let html = '';
    for (let row = 0; row < 10; row += 1) {
      const cells = pattern.slice(row * 10, row * 10 + 10);
      const nowInRow = current > row * 10 && current <= row * 10 + 10;
      html += `<div class="map-row${nowInRow ? ' current' : ''}"><span class="idx">${LABELS[row][0]}</span><span class="nm">${LABELS[row][1]}</span>`;
      for (let col = 0; col < 10; col += 1) {
        const index = row * 10 + col + 1;
        const status = STATUS[cells[col]] || '';
        const now = index === current ? ' now' : '';
        html += `<i class="cell ${status}${now}"></i>`;
      }
      html += '</div>';
    }
    el.innerHTML = html;
  }
  document.querySelectorAll('[data-map]').forEach(map);

  document.querySelectorAll('[data-p]').forEach((el) => {
    el.style.setProperty('--p', el.dataset.p);
  });
})();
