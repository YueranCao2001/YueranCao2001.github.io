// One pending request and one field. Only the intervening operator action changes.
let lastChoice = 1, instance = 0;

export function mountRecordCheck(root, t) {
  const group = 'record-action-' + (++instance);
  const choices = [
    [t('保持空白','Leave blank'), t('字段仍为空','Still blank'),
      t('写入读数','Reading saved'), '68',
      t('返回时字段 A 仍为空，系统写入设备读数 68。','Field A is still blank when the reading arrives. The system saves 68.')],
    [t('录入 86','Enter 86'), t('人工录入 86','86 entered'),
      t('保留人工值','Entry kept'), '86',
      t('返回时字段 A 已有人工录入的 86，系统跳过这次自动填入。','The operator has already entered 86 in field A. The system skips the automatic update.')],
    [t('录入 86 并签字','Enter 86 and sign'), t('录入 86 并签字','86 entered and signed'),
      t('拒绝写入','Write rejected'), '86',
      t('读数返回前，操作员已签字确认 86。系统拒绝写入 68，原值和签字保持不变。','The operator signed off on 86 before the reading arrived. The system rejects 68 and preserves the signed entry.')]
  ];
  const panel = document.createElement('div');
  panel.className = 'record-check';
  const label = t('等待读数时的操作','While the request is pending');
  panel.innerHTML = `
    <div class="rc-switch" role="radiogroup" aria-label="${label}">
      ${choices.map(([name], i) => `<label>
        <input type="radio" name="${group}" value="${i}" ${i === lastChoice ? 'checked' : ''}>
        <span>${name}</span>
      </label>`).join('')}
    </div>
    <div class="rc-chart" role="img">
      <div class="rc-head"><span>${t('字段 A','Field A')}</span><span>${t('设备','Device')}</span></div>
      <div class="rc-lanes">
        <div class="rc-wire rc-send"><span>${t('请求读数','Request reading')}</span><i></i></div>
        <div class="rc-event">
          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path/></svg>
          <span></span>
        </div>
        <div class="rc-wire rc-return"><span>${t('返回读数','Reading returned')} <b>68</b></span><i></i></div>
      </div>
    </div>
    <div class="rc-result" role="status" aria-atomic="true">
      <div><span>${t('字段 A 最终值','Final value in A')}</span><b></b><strong></strong></div>
      <div class="rc-note"></div>
    </div>`;
  root.replaceChildren(panel);
  const get = sel => panel.querySelector(sel);
  const icons = [
    'M3 3H17V17H3Z M7 10H13',
    'M4 12L14 2L18 6L8 16L3 17Z M11 5L15 9',
    'M4 8H16V18H4Z M6 8V6A4 4 0 0 1 14 6V8 M10 12V14'
  ];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let flights = [];
  function stop() {
    flights.forEach(a => a.cancel());
    flights = [];
  }
  function render(i) {
    const [, event, decision, value, note] = choices[i];
    panel.dataset.mode = ['empty','filled','signed'][i];
    get('.rc-chart').setAttribute('aria-label',
      t(`请求采集时字段 A 为空。等待读数时，${event}。设备随后返回 68。`,
        `Field A is blank when the reading is requested. ${event}. The device then returns 68.`));
    get('.rc-event span').textContent = event;
    get('.rc-event path').setAttribute('d', icons[i]);
    get('.rc-result b').textContent = value;
    get('.rc-result strong').textContent = decision;
    get('.rc-note').textContent = note;
  }
  function change(e) {
    lastChoice = Number(e.target.value);
    render(lastChoice);
    stop();
    if (motion.matches || !panel.animate) return;
    // A finite pulse travels along each message. The result is always visible.
    flights = [...panel.querySelectorAll('.rc-wire i')].map((dot, i) =>
      dot.animate([{left:'0%',opacity:0},{opacity:1,offset:.15},{opacity:1,offset:.85},{left:'100%',opacity:0}],
        {duration:440,delay:i*630,easing:'ease-in-out'}));
  }
  render(lastChoice);
  panel.addEventListener('change', change);
  motion.addEventListener('change', stop);
  return () => {
    stop();
    motion.removeEventListener('change', stop);
    panel.removeEventListener('change', change);
    panel.remove();
  };
}
