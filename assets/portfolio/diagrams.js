let selected=0;
const modes=[0,0,0,0,0];

function studies(t) {
  return [
    {
      name:t('版本校验','Revision checks'),
      title:t('防止旧模型覆盖新设计','Keeping late results from overwriting a design'),
      body:t('工程师把孔径从 24 毫米改为 30 毫米时，第一次建模还没结束。两次任务都可以继续运行。保存结果前，系统会核对设计修订号，并确认执行节点的任务租约仍然有效。','An engineer changes a bore diameter from 24 to 30 mm while the first modeling job is still running. Both jobs can finish, but the service accepts a result only if it matches the current design revision and the worker’s lease is valid.'),
      modes:t(['更改尺寸','新版完成','旧版返回'],['Change','New result','Late result']),
      caption:t(['旧任务仍在运行。新任务按 30 毫米的孔径开始建模。','新任务先完成，修订号匹配、租约有效，模型可供审阅。','旧任务随后完成。修订号不匹配，系统保留 30 毫米版本。'],['The 24 mm job is still running when the 30 mm job starts.','The 30 mm result arrives first. Both checks pass and the model is ready for review.','The 24 mm result arrives late. Its revision is out of date, so the 30 mm model stays in place.']),
      note:t('示例尺寸与任务时序','Illustrative dimensions and timing')
    },
    {
      name:t('文稿生成','Drafting'),
      title:t('从选择资料到审阅草稿','From source selection to draft review'),
      body:t('工程师选定参考资料后，可以跟踪草稿的生成过程。工作台并排显示草稿、原文与修改记录，便于逐条核对引文，决定保留哪些修改。','Engineers select reference material and follow the draft as it takes shape. A side-by-side view of the draft, sources and revision history lets them check citations and decide which changes to keep.'),
      modes:t(['选取资料','生成草稿','复核修改'],['Sources','Draft','Review']),
      caption:t(['选取与当前任务相关的段落，保留来源。','生成内容随任务进度显示，原稿始终保留。','逐处对照修改与引文，再确认新版本。'],['The selected passages retain their source references.','The draft streams in alongside the original.','Check the changes and citations before accepting a revision.']),
      note:t('工作流程示意','Workflow illustration')
    },
    {
      name:t('时序预测','Forecasting'),
      title:t('多步预测与实测对照','Forecasts and actual readings'),
      body:t('将每次完整试验分配到训练集或验证集，避免同一段轨迹同时出现在两组数据中。回放时先看当时的预测，再叠加后续实测值，找出误差从何时开始扩大。','Each trial belongs to either training or validation. The replay first shows the forecast as it stood at the cutoff. Adding later readings reveals when the prediction began to drift.'),
      modes:t(['查看预测','叠加实测'],['Forecast','Reveal observations']),
      caption:t(['虚线为多步预测，竖线右侧的实测值暂时隐藏。','对照后续观测，可以看出模型对转折的响应偏晚。'],['The dashed line forecasts several steps from the cutoff.','The observed turn comes earlier than the forecast suggests.']),
      note:t('模拟曲线，仅演示回放方法','Illustrative curves · simulated data'),
      href:'https://github.com/YueranCao2001/time-series-process-forecast-optimization',link:t('查看公开实验','View the experiment')
    },
    {
      name:t('视觉语言检索','Retrieval'),
      title:t('手术阶段描述排序','Ranking surgical phase descriptions'),
      body:t('两个模型对同一批视频帧的候选描述进行排序。Top-1 表示正确描述排在首位的帧占比，Top-5 表示正确描述进入前五位的帧占比。','Both models rank descriptions for the same video frames. Top-1 measures how often the correct phase ranks first. Top-5 measures how often it ranks among the first five.'),
      modes:['Top-1','Top-5'],
      caption:t(['首位命中率提高 33.78 个百分点。','前五位命中率提高 12.22 个百分点。'],['First-rank accuracy rose by 33.78 percentage points.','Top-five accuracy rose by 12.22 percentage points.']),
      note:t('共 184,578 帧，包含训练帧。每帧有 7 条候选描述。','184,578 frames including training data · 7 descriptions per frame.'),
      href:'#surgclip',link:t('查看论文与评估范围','Paper and evaluation protocol')
    },
    {
      name:t('推理效率','Inference'),
      title:t('量化对推理延迟的影响','How quantization affected latency'),
      body:t('以剪枝 50% 的 ResNet-18 为基线，只对全连接层做动态 INT8 量化。CIFAR-10 分类准确率持平，CPU 推理耗时略有增加。','The baseline is a ResNet-18 with 50% pruning. Dynamic INT8 quantization of the fully connected layer left CIFAR-10 accuracy unchanged and slightly increased CPU latency.'),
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
    const x=[235,297,366][n],older=n===2,latest=n>=1;
    const run=t('建模中','Running'),states=[older?t('已拦截','Rejected'):run,latest?t('待审阅','In review'):run];
    return `<svg viewBox="0 0 520 198" aria-hidden="true">
      <g font-size="20" fill="var(--muted)">
        <text x="112" y="23">${t('时间','Time')}</text>
        <text x="508" y="23" text-anchor="end">${t('结果','Result')}</text>
      </g>
      <path d="M112 37H366m-6-5 6 5-6 5" fill="none" stroke="var(--muted)" stroke-width="1.5"/>
      <path d="M${x} 49V188" stroke="var(--muted)" stroke-dasharray="4 6" opacity=".6"/>
      ${[0,1].map(i=>{
        const start=i?198:112,end=i?Math.min(297,x):x,done=i?latest:older;
        const color=i?'var(--accent)':'var(--muted)';
        return `<g transform="translate(0 ${i?152:81})" fill="${color}">
          <text x="4" y="7" font-size="21" fill="var(--text)">Ø${i?30:24} mm</text>
          <path d="M${start} 0H${end}" stroke="${color}" stroke-width="4" stroke-linecap="round"/>
          <circle cx="${start}" r="6"/><circle cx="${end}" r="13" stroke="${color}" stroke-width="2" fill="var(--bg)"/>
          <path d="${done?(i?'M-6 0l4 5 9-10':'M-5-5L5 5M5-5L-5 5'):'M0-7V0l5 3'}" transform="translate(${end} 0)" fill="none" stroke="${color}" stroke-linecap="round" stroke-width="3"/>
          <text x="508" y="7" text-anchor="end" font-size="22">${states[i]}</text>
        </g>`
      }).join('')}</svg>`;
  }
  if(index===1){
    const nodes=[
      '<path d="M-21-21h29l12 12v34h-41zM7-21v13h13M-12-1h22M-12 7h22M-12 15h13M-28 17v-45H2"/>',
      '<rect x="-22" y="-22" width="44" height="44" rx="7"/><path d="M-12-22v-8M0-22v-8M12-22v-8M-12 22v8M0 22v8M12 22v8M-22-12h-8M-22 0h-8M-22 12h-8M22-12h8M22 0h8M22 12h8M-10-10h20v20h-20z"/>',
      '<path d="M-11 23h-14v-46h39v17M-15-11H4M-15-3H0M-15 5h5"/><circle cx="13" cy="12" r="17"/><path d="m5 12 5 5 10-11"/>'];
    const labels=t(['参考资料','模型生成','版本复核'],['References','Generation','Review']);
    return `<svg viewBox="0 0 510 175" aria-hidden="true"><g fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    ${[0,1].map(i=>`<path transform="translate(${143+i*170} 72)" stroke="var(--${i<n?'accent':'line'})" stroke-dasharray="4 5" d="M0 0h54"/><path stroke="var(--${i<n?'accent':'line'})" transform="translate(${194+i*170} 72)" d="m-5-5 6 5-6 5"/>`).join('')}
    ${nodes.map((shape,i)=>`<g transform="translate(${85+i*170} 72)" stroke="var(--${n===i?'accent':'muted'})"><circle r="47" stroke="${i===n?'var(--accent)':'var(--line)'}" fill="var(--${i===n?'accent-soft':'bg'})"/>${shape}<text y="81" fill="var(--${n===i?'accent':'text'})" text-anchor="middle" font-size="20" stroke="none">${labels[i]}</text></g>`).join('')}</g></svg>`;
  }
  if(index===2){
    return `<svg viewBox="0 0 510 188" aria-hidden="true"><g stroke="var(--line)" fill="none">${[20,62,104,146].map(y=>`<path d="M14 ${y}H496"/>`).join('')}<path d="M239 8v142" stroke="var(--faint)" stroke-dasharray="3 5"/></g>
    <g stroke-width="3.4" fill="none" stroke-linejoin="round" stroke-linecap="round">
    <path stroke="var(--text)" d="M14 128 36 104 58 117 82 92 105 93 128 75 151 88 174 67 196 80 218 62 239 68"/>
    <path stroke="var(--accent)" stroke-dasharray="7 8" d="M239 68 262 57 285 60 308 50 331 39 354 37 377 41 400 56 423 58 446 72 469 69 495 88"/>
    ${n?'<path stroke="var(--text)" d="M239 68 262 56 285 63 308 49 331 72 354 83 377 80 400 92 423 113 446 101 469 107 495 124"/>':''}</g>
    <circle cx="239" cy="68" r="5" fill="var(--accent)"/><g font-size="19" fill="var(--muted)"><text x="14" y="179">${t('历史','History')}</text><text x="240" y="179" text-anchor="middle">${t('预测起点','Cutoff')}</text><text x="496" y="179" text-anchor="end" fill="var(--accent)">${t('预测','Forecast')}</text></g></svg>`;
  }
  const labels=index===3?['CLIP',t('适配后','Adapted CLIP')]:[t('仅剪枝','Pruned'),t('剪枝 + INT8','Pruned + INT8')];
  const values=index===3?(n?[83.96,96.18]:[17.77,51.55]):(n?[81.6,81.6]:[2.438,2.605]);
  const latency=index===4&&!n;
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
