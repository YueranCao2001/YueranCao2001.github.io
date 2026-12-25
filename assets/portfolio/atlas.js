// All examples are written at the method level.
const tracks = [
  [
    [
      "大模型平台与编排",
      "LLM platforms"
    ],
    [
      "平台工程",
      "Platform engineering"
    ],
    [
      "搭建跨浏览器和桌面端的大模型工作台。以项目和会话组织上下文，用异步队列调度长任务，持续回传执行状态。使用者可以比对结果与历史快照，核对每次修改。",
      "I built an LLM workspace for web and desktop. Project context and conversation history travel with each task. A job queue streams progress back to the interface. Reviewers can compare outputs with earlier snapshots."
    ],
    [
      "组织上下文",
      "编排执行",
      "跟踪状态",
      "人工复核"
    ],
    [
      "Context",
      "Orchestrate",
      "Track",
      "Review"
    ],
    "LLM orchestration · Session state · Task queues · SSE · Human-in-the-loop",
    [
      8,
      9,
      14,
      11
    ]
  ],
  [
    [
      "大模型生成与验证",
      "LLM generation & validation"
    ],
    [
      "生成式 AI",
      "Generative AI"
    ],
    [
      "根据用途选择生成方式。技术写作重视引文与事实一致，结构化抽取需要明确字段类型和缺失值，代码生成则需要能复现的测试用例。结合上下文示例、指令微调与约束输出，比较不同方法下的错误类型。",
      "I match generation to the task. Technical writing needs verifiable citations, extraction needs explicit field types and missing values, and code needs reproducible tests. I compare how examples, instruction tuning and constrained output affect the errors a model makes."
    ],
    [
      "上下文设计",
      "指令微调",
      "约束生成",
      "结果验证"
    ],
    [
      "Context",
      "Tune",
      "Generate",
      "Validate"
    ],
    "LLMs · Multimodal generation · SFT · LoRA · Structured outputs · Code generation",
    [
      8,
      9,
      18,
      23
    ]
  ],
  [
    [
      "知识检索与模型评测",
      "Retrieval & LLM evaluation"
    ],
    [
      "大模型工程",
      "Language model engineering"
    ],
    [
      "衔接版面解析、OCR、语义检索与重排，保留引文到原始片段的对应关系。以 BM25 为检索基线，在固定样本上分别评估召回、路由和拒答，并对照基座模型与微调适配器。",
      "I connect layout parsing, OCR, semantic search and reranking while keeping citations traceable. Using BM25 as a retrieval baseline, I test recall, routing and abstention separately and compare base models with adapters on the same examples."
    ],
    [
      "文档解析",
      "召回重排",
      "证据定位",
      "离线评测"
    ],
    [
      "Parse",
      "Rerank",
      "Cite",
      "Evaluate"
    ],
    "RAG · BM25 · Embeddings · OCR · Reranking · LoRA / QLoRA",
    [
      8,
      10,
      2,
      23
    ]
  ],
  [
    [
      "时序建模与预测",
      "Time-series forecasting"
    ],
    [
      "数据与机器学习",
      "Data & machine learning"
    ],
    [
      "处理采样频率、时间基准和记录质量不一致的多源数据。结合机理约束、滞后特征与滚动窗口建立多步预测模型。按时间和工况拆分验证集，检查不同预测跨度下的误差。",
      "I align sources with different sampling rates and timestamps. I combine physical constraints with lagged features and rolling windows, then test forecasts across horizons and operating conditions."
    ],
    [
      "多源对齐",
      "特征构建",
      "多步预测",
      "时序验证"
    ],
    [
      "Align",
      "Features",
      "Predict",
      "Backtest"
    ],
    "Python · SQL · NumPy · SciPy · pandas · scikit-learn · PyTorch",
    [
      1,
      4,
      5,
      23
    ]
  ],
  [
    [
      "约束优化与决策",
      "Optimization & decisions"
    ],
    [
      "决策系统",
      "Decision systems"
    ],
    [
      "把目标、可行域与运行约束转化为可比较的策略。通过历史回放、仿真和只读影子评估对照基线，检查候选方案的适用边界，设计异常回退和人工介入条件。",
      "I turn objectives and operating limits into constraints on candidate strategies. Replay, simulation and read-only shadow runs show where they differ from a baseline and where fallback or human review is warranted."
    ],
    [
      "定义约束",
      "策略对照",
      "回放验证",
      "回退检查"
    ],
    [
      "Constrain",
      "Compare",
      "Replay",
      "Recover"
    ],
    "Constrained optimization · Simulation · Shadow evaluation · Fallback",
    [
      16,
      7,
      6,
      19
    ]
  ],
  [
    [
      "多模态感知与融合",
      "Multimodal perception"
    ],
    [
      "感知与推理",
      "Perception & inference"
    ],
    [
      "将视觉检测、目标跟踪与传感时序放在统一时间轴上，结合事件关联、意图识别与规则约束进行多模态推理。按实时性与资源预算选择轻量化方法，支持风险判断与调度优化。",
      "I combine visual detection and tracking with time-aligned sensor streams. Event association, intent recognition and rule constraints support multimodal reasoning. Latency and memory budgets inform model selection for risk assessment and scheduling."
    ],
    [
      "感知跟踪",
      "信号融合",
      "事件推理",
      "规划调度"
    ],
    [
      "Track",
      "Fuse",
      "Infer",
      "Schedule"
    ],
    "Computer vision · Sensor fusion · Tracking · Event inference · Scheduling",
    [
      20,
      0,
      10,
      9
    ]
  ],
  [
    [
      "生成模型与数字孪生",
      "Generative AI & simulation"
    ],
    [
      "仿真与数据生成",
      "Simulation & data generation"
    ],
    [
      "用参数化建模表达几何、尺寸和装配关系，通过三维预览检查空间约束。结合数字孪生、仿真与合成数据，测试实际样本中较少出现的工况。",
      "I use parametric models and interactive previews to check geometry, clearances and assembly relationships. Digital twins, simulation and synthetic data help test operating conditions that are rare in recorded samples."
    ],
    [
      "参数建模",
      "场景生成",
      "仿真对照",
      "覆盖评估"
    ],
    [
      "Model",
      "Generate",
      "Simulate",
      "Assess"
    ],
    "Digital twins · Parametric 3D · Generative modeling · Synthetic data · Three.js · WebGL · OpenGL · Unity · VR",
    [
      21,
      18,
      7,
      17
    ]
  ],
  [
    [
      "视觉语言与模型效率",
      "Vision, language & efficiency"
    ],
    [
      "研究与个人实验",
      "Research & experiments"
    ],
    [
      "研究图像与文本表征如何迁移到专业领域。对照轻量适配、量化与向量压缩前后的检索效果、索引体积和推理开销。在独立实验中进一步比较蒸馏、微调与偏好优化方法。",
      "I study how image and text representations transfer across domains. I measure retrieval quality, index size and inference cost after adaptation, quantization and compression. Separate experiments cover distillation, fine-tuning and preference optimization."
    ],
    [
      "表征对齐",
      "领域适配",
      "压缩实验",
      "误差分析"
    ],
    [
      "Align",
      "Adapt",
      "Compress",
      "Analyze"
    ],
    "CLIP · Transformers · ONNX Runtime · INT8 · PQ · Pruning · Distillation · SFT / DPO · LoRA · PEFT",
    [
      20,
      21,
      22,
      23
    ]
  ],
  [
    [
      "全栈开发与可靠性",
      "Full-stack systems"
    ],
    [
      "工程实现与交付",
      "Software delivery"
    ],
    [
      "贯通前端交互、后端服务、数据存储与离线推理。通过接口契约、幂等处理和断线恢复管理跨组件状态，用接口及浏览器回归测试、版本追溯和回滚检查支持发布与交接。",
      "I build interfaces, services, storage and offline inference across web and desktop. API contracts, idempotent operations and reconnection logic keep state consistent. Browser tests, version tracking and rollback checks support release and handover."
    ],
    [
      "界面与服务",
      "状态管理",
      "回归验证",
      "发布恢复"
    ],
    [
      "Build",
      "Integrate",
      "Test",
      "Release"
    ],
    "React · Vue · Electron · FastAPI · PostgreSQL · MySQL · Docker · Linux · pytest · Playwright · GitHub Actions",
    [
      12,
      13,
      17,
      19
    ]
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
   <div class="section-heading"><h2 id="atlas-title">${t('技术图谱','Technical practice')}</h2><span class="folio-index">${t('方法与工具','Methods & tools')}</span></div>
   <div class="atlas-body">
    <div class="track-nav" role="tablist" aria-label="${t('技术方向','Practice areas')}">
    ${tracks.map(([name],i)=>`<button role="tab" type="button" id="topic-${i}" aria-selected="${i===0}" aria-controls="track-${i}" tabindex="${i===0?0:-1}"><small>0${i+1}</small>${choose(name)}<span aria-hidden="true">↗</span></button>`).join('')}
    </div>
    <div class="track-display">${tracks.map(([name,kind,copy,zh,en,stack,icons],i)=>`<article role="tabpanel" aria-labelledby="topic-${i}" tabindex="0" id="track-${i}" ${i?'hidden':''}>
      <div class="track-category">${choose(kind)}</div>
      <h3>${choose(name)}</h3>
      <ol class="sequence">${t(zh,en).map((step,j)=>`<li>${glyph(icons[j])}${step}</li>`).join('')}</ol>
      <p>${choose(copy)}</p><div class="toolchain">${stack}</div></article>`).join('')}</div>
    </div>
    <div class="tech-stack">
      <h3>${t('技术栈','Technology stack')}</h3>
      <dl>${[
       ['大模型与视觉','Language & vision','PyTorch · Transformers · OpenCLIP · LoRA · ONNX Runtime'],
       ['预测与优化','Forecasting & optimization','NumPy · pandas · SciPy · scikit-learn · XGBoost · LightGBM · CatBoost'],
       ['应用与服务','Applications & services','React · Vue · Electron · FastAPI · REST · SSE'],
       ['数据与存储','Data & storage','SQL · PostgreSQL · MySQL · SQLite'],
       ['图形与交互','Graphics & interaction','Three.js · WebGL · OpenGL · Unity · VR'],
       ['测试与部署','Testing & deployment','pytest · Playwright · Docker · Linux · GitHub Actions'],
       ['开发语言','Languages','Python · TypeScript · JavaScript · C++ · C# · Java']
      ].map(([zh,en,tools])=>`<div><dt>${t(zh,en)}</dt><dd>${tools}</dd></div>`).join('')}</dl>
    </div>
    </section>`;
}

let selectedTrack=0;
export function mountAtlas(scope){
  const tabs=[...scope.querySelectorAll('[role=tab]')];
  function activate(n){
    selectedTrack=n;
    tabs.forEach((el,i)=>{
      el.setAttribute('aria-selected',String(n===i));el.tabIndex=n===i?0:-1;
      document.getElementById('track-'+i).hidden=n!==i;
    });
  }
  activate(selectedTrack);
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

