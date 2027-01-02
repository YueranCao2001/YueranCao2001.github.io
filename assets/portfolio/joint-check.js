// All indices are one-based. Only the middle 25 samples can change in this example.
const first = 38, last = 62, total = 100;
// A language or topic switch remounts the example in the same page.
const saved = {sample:50, offset:0, missing:false};
function trial(offset, missing) {
  const rows = [-offset, 0, offset].map((shift, unit) =>
    Array.from({length:total}, (_, i) => {
      const n = i + 1;
      if (missing && unit === 1 && n === 60) return 'gap';
      return Math.abs(n - 50 - shift) <= 2 ? 'out' : 'ok';
    })
  );
  const joint = rows[0].map((_, i) => rows.some(row => row[i] === 'out') ? 'out'
    : rows.some(row => row[i] === 'gap') ? 'gap' : 'ok');
  let longest = 0, run = 0;
  for (const state of joint) {
    run = state === 'out' ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  return {rows:[...rows, joint], longest, outside:joint.filter(s => s === 'out').length};
}

export function mountJointCheck(root, t) {
  const panel = document.createElement('div');
  panel.className = 'joint-check';
  const names = ['A','B','C',t('同步','All')];
  const labels = {ok:t('达标','In range'), out:t('越限','Out of range'), gap:t('缺测','Missing')};
  const dots = Array.from({length:last-first+1}, () => '<i></i>').join('');
  const ticks = [40,45,50,55,60];
  panel.innerHTML = `
    <div class="jc-metrics" role="status" aria-atomic="true">
      <div>${t('同时达标','All in range')}<div><b data-pass></b> / 100</div></div>
      <div>${t('最长连续越限','Longest run out of range')}<div><b data-longest></b> ${t('次','samples')}</div></div>
    </div>
    <div class="jc-key">${Object.entries(labels).map(([state, text]) => `<span><i class="${state}"></i>${text}</span>`).join('')}
      <span>${t('局部放大 · 第 38–62 次','Detail · Samples 38–62')}</span>
    </div>
    <div class="jc-plot">
      <div class="jc-axis" aria-hidden="true">${ticks.map(n => `<span>${n}</span>`).join('')}</div>
      ${names.map(name => `<div class="jc-line"><span>${name}</span><div class="jc-track" aria-hidden="true">${dots}</div><b></b></div>`).join('')}
      <div class="jc-lens">
        <input type="range" min="${first}" max="${last}" value="${saved.sample}"
          aria-label="${t('查看第 38 至 62 次采样','Inspect samples 38 through 62')}">
      </div>
    </div>
    <div class="jc-readout"><b></b><span></span><small>${t('点按图中任一列查看','Select a column')}</small></div>
    <div class="jc-offsets" role="group" aria-label="${t('越限时段分布','Timing of out-of-range intervals')}">
      <button type="button" data-shift="0">${t('完全重合','Together')}</button>
      <button type="button" data-shift="5">${t('首尾相接','Adjacent')}</button>
      <button type="button" data-shift="7">${t('间隔出现','Spaced')}</button>
    </div>
    <label class="jc-control">
      <span>${t('相邻单元越限起点间隔','Offset between starts')}</span>
      <strong></strong>
      <input type="range" min="0" max="7" value="${saved.offset}" aria-label="${t('相邻单元越限起点间隔','Offset between successive starts')}">
    </label>
    <label class="jc-missing"><input type="checkbox">${t('模拟 B 在第 60 次采样时缺测','Remove B’s reading at sample 60')}</label>
    <div class="jc-note"></div>`;
  root.replaceChildren(panel);
  const get = selector => panel.querySelector(selector);
  const cursor = get('.jc-lens input'), shift = get('.jc-control input'), gap = get('.jc-missing input');
  gap.checked = saved.missing;
  const tracks = [...panel.querySelectorAll('.jc-track')];
  const offsets=Array.from(panel.querySelectorAll('[data-shift]'));
  let rows;
  function choose(event) {
    shift.value=event.currentTarget.dataset.shift;
    update();
  }
  function inspect() {
    const n = cursor.valueAsNumber;
    saved.sample = n;
    get('.jc-lens').style.setProperty('--slot', n - first);
    const units = state => names.slice(0,3).filter((_, i) => rows[i][n-1] === state).join(t('、',', '));
    const state = rows[3][n-1];
    const caption = state === 'ok' ? t('三个单元同时达标','All three in range')
      : units(state) + ' ' + t(labels[state],labels[state].toLowerCase());
    const ordinal = t(`第 ${n} 次`,`Sample ${n}`);
    get('.jc-readout b').textContent = ordinal;
    get('.jc-readout span').textContent = caption;
    get('.jc-readout').dataset.state = state;
    cursor.setAttribute('aria-valuetext', ordinal + ' · ' + caption);
  }
  function update() {
    const d = shift.valueAsNumber;
    saved.offset = d;
    offsets.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.shift===d)));
    saved.missing = gap.checked;
    const result = trial(d, gap.checked);
    rows = result.rows;
    tracks.forEach((track, r) => {
      const series = rows[r];
      Array.from(track.children).forEach((dot, i) => {
        const state = series[first+i-1];
        if (dot.className !== state) dot.className = state;
      });
      const pass = series.filter(x => x === 'ok').length;
      track.nextElementSibling.textContent = pass + '%';
      if (r === 3) get('[data-pass]').textContent = pass;
    });
    get('[data-longest]').textContent = result.longest;
    const offset = t(`${d} 个采样间隔`, `${d} ${d === 1 ? 'interval' : 'intervals'}`);
    get('.jc-control strong').textContent = offset;
    shift.setAttribute('aria-valuetext', offset);
    const count = result.outside;
    get('.jc-note').textContent = gap.checked
      ? t(`共 ${count} 次越限，另有 1 次缺测，无法确认同时达标。分母仍为 100。`,
          `${count} samples are out of range. One more is missing and cannot confirm a joint pass. All 100 still count.`)
      : t(`有 ${count} 次采样出现越限。同一次采样中，多个单元越限只计一次。`,
          `At least one unit is out of range in ${count} samples. Each sample counts once, even when several units are out of range.`);
    inspect();
  }
  function toggle() {
    cursor.value = gap.checked ? '60' : '50';
    update();
  }
  offsets.forEach(b=>b.addEventListener('click',choose));
  cursor.addEventListener('input', inspect);
  shift.addEventListener('input', update);
  gap.addEventListener('change', toggle);
  update();
  return () => {
    offsets.forEach(b=>b.removeEventListener('click',choose));
    cursor.removeEventListener('input', inspect);
    shift.removeEventListener('input', update);
    gap.removeEventListener('change', toggle);
    panel.remove();
  };
}
