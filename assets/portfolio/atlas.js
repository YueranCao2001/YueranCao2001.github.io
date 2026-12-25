// Bilingual practice areas. Concept proposals are intentionally kept separate.
const tracks = [
  [
    [
      "时序数据工程",
      "Time-series engineering"
    ],
    [
      "工程实践",
      "Engineering"
    ],
    [
      "把来自不同系统的记录放到同一条时间轴上。对齐采样节奏，标出缺失和漂移，再沿事件与批次回查原始记录，让每个特征都能追溯到当时可用的信息。",
      "I align streams sampled at different rates, flag gaps and drift, and trace events back to their original records. Each feature can be checked against what was actually available at prediction time."
    ],
    [
      "增量接入",
      "时间对齐",
      "质量检查",
      "事件追溯"
    ],
    [
      "Ingest",
      "Align",
      "Validate",
      "Trace"
    ],
    "Python · SQL · Pandas · NumPy · SQLite · MySQL"
  ],
  [
    [
      "预测与策略评估",
      "Forecasting & decisions"
    ],
    [
      "工程实践",
      "Engineering"
    ],
    [
      "用滞后特征和滚动窗口刻画变化，按时间划分训练集与验证集。通过历史回放和只读影子评估比较基线与候选策略，检查哪些条件下误差会放大，何时需要回退。",
      "I build lagged and rolling features, then validate on later time periods. Historical replay and read-only shadow runs reveal when a candidate diverges from a baseline, where errors grow and when to fall back."
    ],
    [
      "窗口特征",
      "时序验证",
      "历史回放",
      "影子评估"
    ],
    [
      "Window",
      "Backtest",
      "Replay",
      "Shadow"
    ],
    "scikit-learn · PyTorch · Temporal validation · Simulation"
  ],
  [
    [
      "大模型与检索",
      "LLMs & retrieval"
    ],
    [
      "应用开发",
      "Applications"
    ],
    [
      "让回答可以回到原始证据。先对文档做文字识别和增量索引，按意图选择检索路径，再核对引用能否支持结论。把检索遗漏、错误引用和应当拒答的样例纳入回归测试。",
      "I build document pipelines with OCR, incremental indexing and intent routing. For each answer I check whether the cited passage supports the claim. Missed evidence, incorrect citations and questions that warrant abstention become regression cases."
    ],
    [
      "文档解析",
      "意图路由",
      "语义检索",
      "引用核验"
    ],
    [
      "Parse",
      "Route",
      "Retrieve",
      "Verify"
    ],
    "OCR · RAG · Embeddings · Intent routing · Offline inference"
  ],
  [
    [
      "全栈与桌面应用",
      "Web & desktop"
    ],
    [
      "工程实践",
      "Engineering"
    ],
    [
      "面向浏览器与桌面端设计交互、服务接口和数据模型。把长任务移到后台，通过事件流将进度、结果和错误同步到界面。为离线环境打包应用与本地推理能力。",
      "I design interfaces, APIs and data models for web and desktop applications. Background jobs stream progress, results and failures back to the interface. For offline use I package the application with local inference."
    ],
    [
      "用户界面",
      "服务接口",
      "异步任务",
      "状态回传"
    ],
    [
      "Interface",
      "API",
      "Worker",
      "Events"
    ],
    "TypeScript · React · Vue · Electron · FastAPI · SSE · PostgreSQL"
  ],
  [
    [
      "集成与可靠性",
      "Integration & reliability"
    ],
    [
      "工程实践",
      "Engineering"
    ],
    [
      "从接口约定出发，把关键路径写成接口与浏览器回归测试。用运行记录复现跨组件故障，结合快照恢复和版本回退，验证系统出现异常后如何恢复服务。",
      "I turn interface contracts and critical user journeys into API and browser tests. Event logs help reproduce faults across components. I check recovery paths with snapshots and version rollbacks."
    ],
    [
      "接口契约",
      "自动测试",
      "集成部署",
      "恢复验证"
    ],
    [
      "Contract",
      "Test",
      "Deploy",
      "Recover"
    ],
    "Docker · Linux · GitHub Actions · pytest · Playwright · REST"
  ],
  [
    [
      "多模态与模型优化",
      "Multimodal ML & efficiency"
    ],
    [
      "研究与个人实验",
      "Research & personal experiments"
    ],
    [
      "研究视觉与文本表征如何对齐，比较领域适配、低精度量化与向量压缩对检索质量和资源开销的影响。在个人实验中进一步考察参数高效微调、偏好优化与推理服务的过载恢复。",
      "I study image–text alignment and measure how adaptation, quantization and vector compression affect retrieval quality and cost. In separate experiments I test parameter-efficient tuning, preference optimization and recovery under inference load."
    ],
    [
      "表征对齐",
      "领域适配",
      "压缩对照",
      "误差分析"
    ],
    [
      "Align",
      "Adapt",
      "Compress",
      "Evaluate"
    ],
    "PyTorch · CLIP · Transformers · LoRA · SFT / DPO · INT8 · PQ"
  ]
];
const future = [
  [
    "知识与规则推理",
    "Grounded reasoning",
    "将规范检索与约束检查结合，让每项判断都能回到可复核的依据。",
    "Connect retrieval over standards with constraint checks so a reviewer can trace each decision to evidence."
  ],
  [
    "多模态事件理解",
    "Multimodal events",
    "对齐视频与传感器信号，研究事件关联如何支持风险预判与调度。",
    "Align video and sensor streams to study how linked events could inform risk forecasts and scheduling."
  ],
  [
    "生成式仿真",
    "Generative simulation",
    "用参数化数字孪生与生成模型构造稀有场景，评估合成数据的适用范围。",
    "Combine parametric digital twins and generative models to simulate rare scenarios and test the limits of synthetic data."
  ]
];

function glyph(id){
  // Small visual motifs represent flow, selection, comparison and recovery.
  const paths=[
   'M3 6h12l12 12H45M3 18h42M3 30h12l12-12M38 12l7 6-7 6',
   'M8 6h32M4 18h40M8 30h32M17 3v30M31 3v30',
   'M4 17a14 14 0 1 0 28 0 14 14 0 1 0-28 0M28 27l13 7M11 16l5 5 9-10',
   'M5 26h9v-9h10V8h16M7 26a2 2 0 1 0-4 0 2 2 0 0 0 4 0M40 5v6M16 27h22',
   'M4 5h26v19H4zM12 11h26v19H12zM20 17h24v16H20z',
   'M3 31h42M4 23l6-9 8 6 6-11 6 13 5-9 9-7M4 28l8-5 6 2 6-10 6 12 6-6 7 2',
   'M10 15a14 14 0 1 1 3 12M3 10l7 6 7-7M23 10v9l7 4',
   'M4 23l8-6 7 4 8-16 8 11 9-3M4 29l8-6 7 4 8-16 8 11 9-3',
   'M11 3h20l7 7v23H11zM29 4v8h8M17 16h15M17 22h13M17 28h9',
   'M3 18h13l12-12h15M16 18l12 12h15M37 1l6 5-6 5M37 25l6 5-6 5',
   'M3 18l10-13 12 13-12 13zM20 18 30 5l12 13-12 13zM13 18h19',
   'M6 18l11 10L41 6M6 30h5M26 30h16',
   'M3 5h42v27H3zM3 12h42M15 13v18M20 18h18M20 23h11',
   'M14 9 4 18l10 9M33 9l10 9-10 9M27 4l-7 28',
   'M5 10h20M5 18h15M5 26h20M25 18a9 9 0 1 0 18 0 9 9 0 1 0-18 0M34 12v6l4 3',
   'M3 18h9l6-14 9 28 7-14h11',
   'M6 4h12v28H6zM30 4h12v28H30zM10 12h27M10 24h27',
   'M5 7l4 4 7-8M5 19l4 4 7-8M5 29l4 4 7-8M22 9h20M22 21h20M22 31h20',
   'M5 11 24 2l19 9-19 9zM5 18l19 9 19-9M5 25l19 9 19-9',
   'M9 13a15 15 0 1 1 1 13M2 6l7 8 9-7M17 18l5 5 9-11',
   'M2 8h20v20H2zM3 24l7-8 5 6 3-3 4 4M26 11h19M26 18h16M26 25h12',
   'M5 6h38M5 18h38M5 30h38M13 2v8M31 14v8M21 26v8',
   'M3 11l8 7-8 7M45 11l-8 7 8 7M16 5h16v26H16zM21 10v16M27 10v16',
   'M3 18h42M9 18V7h5v11M22 18v12h5V18M35 18V4h5v14'];
  return `<svg width="48" height="36" viewBox="0 0 48 36" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id]}"/></svg>`;
}

export function atlas(t){
  const choose=pair=>t(...pair);
  return `<section id="skills" class="home-section atlas" translate="no" aria-labelledby="atlas-title">
   <div class="section-heading"><h2 id="atlas-title">${t('技术图谱','Engineering practice')}</h2><span class="folio-index">${t('实践与研究','Methods & tools')}</span></div>
   <div class="atlas-body">
    <div class="track-nav" role="tablist" aria-label="${t('技术方向','Practice areas')}">
    ${tracks.map(([name],i)=>`<button role="tab" type="button" id="topic-${i}" aria-selected="${i===0}" aria-controls="track-${i}" tabindex="${i===0?0:-1}"><small>0${i+1}</small>${choose(name)}<span aria-hidden="true">↗</span></button>`).join('')}
    </div>
    <div class="track-display">${tracks.map(([name,kind,copy,zh,en,stack],i)=>`<article role="tabpanel" aria-labelledby="topic-${i}" tabindex="0" id="track-${i}" ${i?'hidden':''}>
      <div class="track-category">${choose(kind)}</div>
      <h3>${choose(name)}</h3>
      <ol class="sequence">${t(zh,en).map((step,j)=>`<li>${glyph(i*4+j)}${step}</li>`).join('')}</ol>
      <p>${choose(copy)}</p><div class="toolchain">${stack}</div></article>`).join('')}</div>
    </div>
    <div class="languages"><strong>${t('编程语言','Languages')}</strong><span>Python · TypeScript · JavaScript · C++ · Java · SQL</span></div>
    </section>`;
}

export function mountAtlas(scope){
  const tabs=[...scope.querySelectorAll('[role=tab]')];
  function activate(n){
    tabs.forEach((el,i)=>{
      el.setAttribute('aria-selected',String(n===i));el.tabIndex=n===i?0:-1;
      document.getElementById('track-'+i).hidden=n!==i;
    });
  }
  tabs.forEach((el,i)=>{
    el.onclick=()=>activate(i);
    el.onkeydown=e=>{
      const idx={ArrowLeft:i-1,ArrowUp:i-1,ArrowRight:i+1,ArrowDown:i+1,Home:0,End:tabs.length-1}[e.key];
      if(idx===undefined)return;
      e.preventDefault();
      const next=(idx+tabs.length)%tabs.length;
      activate(next);tabs[next].focus();
    };
  });
}

export function proposals(t){
  return `<section class="home-section horizons" translate="no">
    <div class="section-heading"><h2>${t('拟探索方向','Proposed directions')}</h2><span class="folio-index">${t('构想阶段 · 尚未实施','Concepts · Not yet implemented')}</span></div>
    <div class="future-list">${future.map(([zh,en,zc,ec],i)=>`<article>${glyph([8,15,18][i])}<h3>${t(zh,en)}</h3><p>${t(zc,ec)}</p></article>`).join('')}</div>
  </section>`;
}
