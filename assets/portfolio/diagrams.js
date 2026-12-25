let selected=0;
const modes=[0,0,0,0];

function studies(t) {
  return [
    {
      name:t('大模型平台','LLM workspace'),
      title:t('从资料检索到版本复核','Reviewing a generated draft'),
      body:t('工程师选好参考资料后，可以在工作区跟踪生成进度。草稿、原文和修改记录并排呈现，方便逐项核对出处，决定保留哪些修改。','Engineers select references and follow the draft as it takes shape. They can compare the draft with the source text and earlier versions, check each citation and decide which edits to keep.'),
      modes:t(['选取资料','生成草稿','复核修改'],['Sources','Draft','Review']),
      caption:t(['选取与当前任务相关的段落，保留来源。','生成内容随任务进度显示，原稿始终保留。','逐处对照修改与引文，再确认新版本。'],['The selected passages retain their source references.','The draft streams in alongside the original.','Check the changes and citations before accepting a revision.']),
      note:t('工作流程示意','Workflow illustration')
    },
    {
      name:t('时序预测','Forecasting'),
      title:t('回放一次多步预测','Forecasting without hindsight'),
      body:t('我按完整试验划分训练集和验证集，避免同一条轨迹出现在两边。回放时先只看预测时刻之前的数据，再叠加后续实测值，找出误差开始扩大的位置。','I reserve entire trials for validation so that no trajectory also appears in training. During replay, I show only what was known at forecast time, then reveal the measurements to see where the curves diverge.'),
      modes:t(['查看预测','叠加实测'],['Forecast','Reveal observations']),
      caption:t(['虚线为多步预测，竖线右侧的数据暂时隐藏。','对照后续观测，可以看出模型对转折的响应偏晚。'],['The dashed line forecasts several steps from the cutoff.','The observed turn comes earlier than the forecast suggests.']),
      note:t('模拟曲线，仅演示回放方法','Illustrative curves · simulated data'),
      href:'https://github.com/YueranCao2001/time-series-process-forecast-optimization',link:t('查看公开实验','View the experiment')
    },
    {
      name:t('视觉语言检索','Vision–language retrieval'),
      title:t('从候选描述中找到正确匹配','Ranking candidate captions'),
      body:t('我用同一批视频帧比较 CLIP 适配前后的检索效果。Top-1 统计正确描述排在第一位的帧占比，Top-5 则统计它进入前五位的帧占比。','I compared CLIP before and after adaptation on the same frames. Top-1 measures how often the correct description ranks first. Top-5 measures how often it ranks in the first five.'),
      modes:['Top-1','Top-5'],
      caption:t(['首位命中率提高 33.78 个百分点。','前五位命中率提高 12.22 个百分点。'],['First-rank accuracy rose by 33.78 percentage points.','Top-five accuracy rose by 12.22 percentage points.']),
      note:t('184,578 帧与 7 个候选文本，包含训练数据。','184,578 frames including training data · 7 candidate captions.'),
      href:'#surgclip',link:t('查看论文与评估范围','Paper and evaluation protocol')
    },
    {
      name:t('推理效率','Inference efficiency'),
      title:t('量化之后，再测一次延迟','Measuring the cost of quantization'),
      body:t('我在 CIFAR-10 上测试剪枝 50% 的 ResNet-18，再只对全连接层做动态 INT8 量化并复测。分类准确率保持不变，CPU 推理耗时略有上升。','I tested a 50% pruned ResNet-18 on CIFAR-10, then repeated the test after applying dynamic INT8 quantization only to the fully connected layer. Accuracy held steady while CPU latency rose slightly.'),
      modes:t(['推理延迟','分类准确率'],['CPU latency','Accuracy']),
      caption:t(['量化后，单次推理耗时增加 0.167 毫秒。','两种模型的分类准确率均为 81.6%。'],['Quantization added 0.167 ms per inference.','Both models reached 81.6% accuracy.']),
      note:t('公开实验结果，耗时与测试环境有关。','Public benchmark · latency depends on the test system.'),
      href:'https://github.com/YueranCao2001/cnn-approx-compression',link:t('查看压缩实验','View the benchmark')
    }
  ]
}

export function diagrams(t){
  return `<section class="home-section exhibit study-section" id="project-studies" aria-labelledby="study-head" translate="no">
   <div class="section-heading"><h2 id="study-head">${t('交互图解','Interactive studies')}</h2></div>
   <div class="study-tabs" role="tablist" aria-labelledby="study-head">${studies(t).map((s,i)=>`<button type="button" role="tab" id="figure-tab-${i}" aria-controls="study-detail" data-diagram="${i}" aria-selected="${i===selected}" tabindex="${i===selected?0:-1}"><span>0${i+1}</span>${s.name}</button>`).join('')}</div>
   <div id="study-detail" role="tabpanel" tabindex="0" aria-labelledby="figure-tab-${selected}"></div>
  </section>`
}

function diagramArt(index,n,t){
  if(index===0){
    const nodes=[
      '<path d="M-21-21h29l12 12v34h-41zM7-21v13h13M-12-1h22M-12 7h22M-12 15h13M-28 17v-45H2"/>',
      '<rect x="-22" y="-22" width="44" height="44" rx="7"/><path d="M-12-22v-8M0-22v-8M12-22v-8M-12 22v8M0 22v8M12 22v8M-22-12h-8M-22 0h-8M-22 12h-8M22-12h8M22 0h8M22 12h8M-10-10h20v20h-20z"/>',
      '<path d="M-11 23h-14v-46h39v17M-15-11H4M-15-3H0M-15 5h5"/><circle cx="13" cy="12" r="17"/><path d="m5 12 5 5 10-11"/>'];
    const labels=t(['参考资料','模型生成','版本复核'],['References','Generation','Review']);
    return `<svg viewBox="0 0 510 175" aria-hidden="true"><g fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    ${[0,1].map(i=>`<path transform="translate(${143+i*170} 72)" stroke="var(--${i<n?'accent':'line'})" stroke-dasharray="4 5" d="M0 0h54"/><path stroke="var(--${i<n?'accent':'line'})" transform="translate(${194+i*170} 72)" d="m-5-5 6 5-6 5"/>`).join('')}
    ${nodes.map((shape,i)=>`<g transform="translate(${85+i*170} 72)" stroke="var(--${n===i?'accent':'muted'})"><circle r="47" stroke="${i===n?'var(--accent)':'var(--line)'}" fill="var(--${i===n?'accent-soft':'bg'})"/>${shape}<text y="81" fill="var(--${n===i?'accent':'text'})" text-anchor="middle" font-size="20" stroke="none">${labels[i]}</text></g>`).join('')}</g></svg>`;
  }
  if(index===1){
    return `<svg viewBox="0 0 510 188" aria-hidden="true"><g stroke="var(--line)" fill="none">${[20,62,104,146].map(y=>`<path d="M14 ${y}H496"/>`).join('')}<path d="M239 8v142" stroke="var(--faint)" stroke-dasharray="3 5"/></g>
    <g stroke-width="3.4" fill="none" stroke-linejoin="round" stroke-linecap="round">
    <path stroke="var(--text)" d="M14 128 36 104 58 117 82 92 105 93 128 75 151 88 174 67 196 80 218 62 239 68"/>
    <path stroke="var(--accent)" stroke-dasharray="7 8" d="M239 68 262 57 285 60 308 50 331 39 354 37 377 41 400 56 423 58 446 72 469 69 495 88"/>
    ${n?'<path stroke="var(--text)" d="M239 68 262 56 285 63 308 49 331 72 354 83 377 80 400 92 423 113 446 101 469 107 495 124"/>':''}</g>
    <circle cx="239" cy="68" r="5" fill="var(--accent)"/><g font-size="19" fill="var(--muted)"><text x="14" y="179">${t('历史','History')}</text><text x="240" y="179" text-anchor="middle">${t('预测起点','Cutoff')}</text><text x="496" y="179" text-anchor="end" fill="var(--accent)">${t('预测','Forecast')}</text></g></svg>`;
  }
  const labels=index===2?['CLIP',t('适配后','Adapted CLIP')]:[t('仅剪枝','Pruned'),t('剪枝 + INT8','Pruned + INT8')];
  const values=index===2?(n?[83.96,96.18]:[17.77,51.55]):(n?[81.6,81.6]:[2.438,2.605]);
  const latency=index===3&&!n;
  return `<div class="study-bars">${values.map((v,i)=>`<div><div><span>${labels[i]}</span><b>${v}${latency?' ms':'%'}</b></div><div class="study-gauge"><i style="width:${v/(latency?3:100)*100}%"></i></div></div>`).join('')}<div class="study-axis"><span>0</span><span>${latency?'1.5 ms':'50%'}</span><span>${latency?'3 ms':'100%'}</span></div></div>`
}

export function mountDiagrams(root,t){
  const cases=studies(t),tabs=[...root.querySelectorAll('[data-diagram]')],panel=root.querySelector('#study-detail');
  function update(){
    const s=cases[selected],n=modes[selected];
    panel.querySelectorAll('[data-mode]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
    panel.querySelector('.study-illustration').innerHTML=diagramArt(selected,n,t);
    panel.querySelector('.study-caption').textContent=s.caption[n];
  }
  function show(index){
    selected=index;
    const s=cases[index];
    tabs.forEach((b,i)=>{b.setAttribute('aria-selected',String(i===index));b.tabIndex=(i===index?0:-1)});
    panel.setAttribute('aria-labelledby',tabs[index].id);
    panel.innerHTML=`<div class="study-description"><h3>${s.title}</h3><p>${s.body}</p>${s.href?`<a class="text-link" href="${s.href}" ${s.href.startsWith('https')?'target="_blank" rel="noopener noreferrer"':''}>${s.link} ↗</a>`:''}</div>
    <div class="study-figure"><div class="study-modes" role="group" aria-label="${s.name}">${s.modes.map((v,i)=>`<button type="button" data-mode="${i}">${v}</button>`).join('')}</div>
    <div class="study-illustration"></div><p class="study-caption" aria-live="polite"></p><small>${s.note}</small></div>`;
    panel.querySelectorAll('[data-mode]').forEach((b,i)=>b.onclick=()=>{modes[index]=i;update()});
    update();
  }
  tabs.forEach((b,i)=>{
    b.onclick=()=>show(i);
    b.onkeydown=e=>{
      const j={ArrowRight:i+1,ArrowLeft:i-1,ArrowDown:i+1,ArrowUp:i-1,Home:0,End:tabs.length-1}[e.key];
      if(j===undefined)return;
      e.preventDefault();show((j+tabs.length)%tabs.length);tabs[selected].focus()
    }
  });
  show(selected)
}
