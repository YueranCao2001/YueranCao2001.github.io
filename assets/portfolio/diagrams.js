// The first two views use abstract diagrams and synthetic series only.
export function diagrams(t){
  return `<figure class="exhibit" translate="no" aria-label="${t('工程交互图','Interactive engineering diagrams')}">
    <div class="demo-menu" role="group" aria-label="${t('切换技术主题','Select a diagram')}">
      ${[t('大模型平台','LLM platform'),t('时序决策','Forecasts'),'SurgClip'].map((item,i)=>`<button type="button" data-diagram="${i}" aria-pressed="${i===0}">${item}</button>`).join('')}
    </div>
    <div class="demo-paper">
      <div class="plot-heading"><span></span><small></small></div>
      <div class="plot" aria-hidden="true"></div>
      <div class="plot-key"></div>
    </div>
    <figcaption><p role="status" aria-live="polite"></p><button type="button" class="demo-switch"></button></figcaption>
  </figure>`;
}

function drawPlatform(detail){
  const row=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const wire=(path,color='currentColor',width=1,alpha=.6)=>`<path d="${path}" stroke="${color}" opacity="${alpha}" stroke-width="${width}" fill="none"/>`;
  const knot=(x,y,r=5,color='var(--phosphor)')=>`<circle cx="${x}" cy="${y}" r="${r+5}" fill="#0e292d" stroke="${color}" stroke-opacity=".37"/><circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const thread=(start,end,x1,x2,slope,tint,num,space)=>row(num,i=>{
    const w=(i-(num-1)/2)*space,k=i/(num-1);
    return wire(`M${x1} ${start+w*.32} C${x1+103} ${start+slope+w*1.6} ${x2-97} ${end-slope*.85+w} ${x2} ${end+w*.36}`,tint,i%4===0?1.35:.85,.15+Math.sin(k*Math.PI)*.48);
  });
  const lines=[49,135,221],copper='var(--ember)',green='var(--phosphor)';
  let art='';
  art+=row(3,i=>thread(lines[i],135,43,264,(i-1)*27,detail&&i===1?copper:green,14,3));
  art+=row(3,i=>thread(135,lines[i],316,537,(1-i)*23,detail&&i!==1?'#498882':copper,14,3));
  art+=row(3,i=>knot(43,lines[i],4,detail&&i===1?copper:green)+knot(537,lines[i],4,detail&&i!==1?'#679d98':copper));
  art+=`<g transform="translate(290 135)">`;
  for(let i=0;i<30;i++){
    const phase=i*Math.PI/30;
    art+=`<ellipse rx="68" ry="${(16+Math.sin(phase)*27).toFixed(1)}" transform="rotate(${i*6})" fill="none" stroke="${i%6===0?copper:green}" stroke-width=".9" opacity=".58"/>`;
  }
  art+=`<circle r="83" stroke="#c4fff1" stroke-dasharray="1 6" fill="none" opacity=".68"/>`;
  art+=`<circle r="27" fill="#0e292d" stroke="${green}"/><path d="M-13 0 0-13 13 0 0 13Z" fill="none" stroke="${copper}" stroke-width="2"/><circle r="5" fill="${copper}"/></g>`;
  art+=`<path class="flowline" d="M45 135H204M376 135H535" stroke="${detail?copper:green}" stroke-width="2.8" stroke-dasharray="9 20" fill="none"/>`;
  if(detail){
    art+=wire('M536 151 C534 275 305 288 293 223',copper,1.8,1);
    art+=`<path fill="${copper}" d="M286 233 293 220 301 232Z"/>`;
  }
  return art;
}

function drawForecast(replay){
  const xy=(x,y)=>`${x.toFixed(1)} ${y.toFixed(1)}`;
  const samples=Array.from({length:97},(_,i)=>{
    const x=22+i*5.55;
    const mean=133+Math.sin(i/6.7)*44+Math.cos(i/3.5)*17+Math.sin(i/13)*22;
    const actual=mean+Math.sin(i*.93)*6+Math.sin(i/1.72)*7+(i>58?Math.sin((i-58)/9)*34:0);
    return {x,mean,actual,band:6+Math.max(0,i-58)*.88};
  });
  const at=samples[58],after=samples.slice(58);
  after[0].mean=at.actual;
  const path=(list,get)=>'M'+list.map(p=>xy(p.x,get(p))).join(' L');
  const fill=path(after,p=>p.mean-p.band)+' L'+after.slice().reverse().map(p=>xy(p.x,p.mean+p.band)).join(' L')+' Z';
  const series=(list,get,color,extra='')=>`<path d="${path(list,get)}" stroke="${color}" stroke-width="3.2" stroke-linejoin="round" fill="none" ${extra}/>`;
  return `<g stroke="#b6eae5" stroke-opacity=".19">${[44,90,136,182,228].map(y=>`<path d="M22 ${y}H556"/>`).join('')}</g>
    <path d="${fill}" fill="#ffbe81" opacity=".13"/><path d="M${at.x} 18V251" stroke="#e7e5d3" stroke-dasharray="4 6" opacity=".75"/>
    ${series(samples.slice(0,59),p=>p.actual,'var(--phosphor)')}
    ${series(after,p=>p.mean,'var(--ember)','stroke-dasharray="8 5"')}
    ${replay?series(after,p=>p.actual,'var(--phosphor)'):''}
    <circle cx="${at.x}" cy="${at.actual}" r="6" stroke="#fff" stroke-width="2" fill="var(--ember)"/>
    ${replay?after.filter((_,i)=>i%5===2).map(p=>`<path stroke="#ffeace" d="M${p.x} ${p.actual}V${p.mean}" stroke-dasharray="3 3"/>`).join(''):''}`;
}

function drawStudy(top5){
  const scores=top5?[83.96,96.18]:[17.77,51.55];
  return scores.map((score,i)=>{
    const offset=148+i*282,colour=i?'var(--ember)':'var(--phosphor)';
    return `<g transform="translate(${offset} 125)">
      <circle r="92" stroke="#486166" stroke-width="11" fill="none"/>
      <circle r="92" pathLength="100" stroke-dasharray="${score} 100" stroke="${colour}" stroke-width="11" fill="none" transform="rotate(-90)"/>
      ${Array.from({length:50},(_,j)=>`<path d="M0-104v${j%5===0?-9:-4}" stroke="${colour}" opacity=".63" transform="rotate(${j*7.2})"/>`).join('')}
      <text fill="#f8f4e7" font-size="34" font-weight="600" y="2" text-anchor="middle">${score.toFixed(2)}%</text>
      <text fill="${colour}" font-size="22" text-anchor="middle" y="36">${i?'SurgClip':'CLIP'}</text>
    </g>`;
  }).join('');
}

let lastDiagram=0;
const expanded=[false,false,false];
export function mountDiagrams(root,t){
  const menu=[...root.querySelectorAll('[data-diagram]')],toggle=root.querySelector('.demo-switch');
  function display(i){
    lastDiagram=i;
    const on=expanded[i];
    const specs=[
      [t('大模型工作平台','LLM workspace'),t('机制示意','Concept diagram'),
       [t('多源上下文','Context'),t('推理与执行','Inference'),t('结果验证','Validation')],
       on?t('对照历史快照，核实结果的来源，再决定下一步。','Compare snapshots and check the evidence before deciding what to do next.'):t('工作区保留会话上下文，后台任务持续回传执行进度。','The workspace keeps conversation context while background jobs stream progress.'),
       on?t('查看主流程','Main flow'):t('查看反馈','Feedback loop')],
      [t('多步预测与历史回放','Multi-step forecasting'),t('模拟数据','Synthetic data'),
       [t('观测值','Observed'),t('预测起点','Cutoff'),t('预测值','Forecast')],
       on?t('回放后续观测，定位预测误差开始扩大的区间。','Reveal later observations to see when forecast errors begin to grow.'):t('每次预测只使用截止时刻之前已知的信息。','Each forecast uses only information available at the cutoff.'),
       on?t('隐藏实测','Hide actuals'):t('回放对照','Replay')],
      [t('视觉语言检索','Vision–language retrieval'),t('公开研究','Published study'),
       [t('通用模型','Baseline'),on?'Top-5':'Top-1',t('领域适配','Adapted')],
       t(`全量评估含训练数据。Top-${on?5:1} 提升 ${on?'12.22':'33.78'} 个百分点。`,`Top-${on?5:1} improved by ${on?'12.22':'33.78'} points on the full index, which includes training data.`),
       on?'Top-1':'Top-5']
    ];
    const [heading,label,key,note,action]=specs[i];
    for(const [j,b] of menu.entries())b.setAttribute('aria-pressed',String(i===j));
    root.querySelector('.plot-heading span').textContent=heading;
    root.querySelector('.plot-heading small').textContent=label;
    root.querySelector('.plot').innerHTML=`<svg viewBox="0 0 580 270" xmlns="http://www.w3.org/2000/svg" focusable="false">${[drawPlatform,drawForecast,drawStudy][i](on)}</svg>`;
    root.querySelector('.plot-key').innerHTML=key.map(item=>`<span>${item}</span>`).join('');
    root.querySelector('figcaption p').textContent=note;
    toggle.innerHTML=action+' <span aria-hidden="true">↻</span>';
  }
  menu.forEach((el,i)=>{
    el.onclick=()=>display(i);
    el.onkeydown=e=>{
      if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
      e.preventDefault();
      const idx=(i+(e.key==='ArrowRight'?1:2))%3;
      menu[idx].focus();display(idx);
    };
  });
  toggle.onclick=()=>{expanded[lastDiagram]=!expanded[lastDiagram];display(lastDiagram);};
  display(lastDiagram);
}
