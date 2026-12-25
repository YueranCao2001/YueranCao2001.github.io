import {stack,mountStack} from './stack.js?v=prism-7';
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
      "我将资料、会话与任务状态分别管理，用异步队列调度耗时操作，通过事件流同步进度。工作区在重连后恢复上下文，使用者可以核对引用、版本和执行历史。",
      "I manage source material, conversations and job state separately. A queue schedules long tasks, server-sent events carry progress, and the workspace restores context on reconnect so users can review sources and revisions."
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
      "技术写作需要能追溯的引文，结构化抽取要区分缺失与误填，代码生成需要可重放的测试用例。我根据错误类型选择上下文示例、指令微调或输出约束，并用相同样本复核改进。",
      "I check technical drafts against their sources, score missing and invented fields separately, and test generated code on repeatable cases. The failure pattern guides my choice of examples, instruction tuning or output constraints."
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
      "将版面解析、OCR、关键词与语义检索、重排串成可追溯的流程。以 BM25 为基线，分别评估召回、路由和证据不足时的拒答，在同一批样本上比较基座模型和微调版本。",
      "I preserve source locations from OCR and layout parsing through search and reranking. With BM25 as a baseline, I evaluate recall, routing and abstention separately and compare base and tuned models on matched samples."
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
      "从原始采样记录重建每个预测时刻可用的输入，结合时滞、滚动窗口和运行约束建模。按时间或独立试验拆分数据，分预测跨度与工况检查表现。",
      "I reconstruct the inputs available at each prediction point and build features from process lags and rolling windows. I split data by time or trial, then compare forecasts across horizons and operating regimes."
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
      "将业务目标转化为可计算的目标函数与运行约束。在历史回放、仿真和只读评估中比较候选策略和现行做法，检查可行性、失效边界与人工介入条件。",
      "I express operational goals as objectives and constraints. Replay, simulation and read-only evaluation let me compare a candidate strategy with current practice and test when to withhold a recommendation."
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
      "以事件为单位对齐视频与传感时序，将检测、跟踪和状态变化关联起来。评估融合方案时，重点检查遮挡、信号延迟和缺失对推断的影响，并考虑现场算力与响应时间。",
      "I align video and sensor streams around events and relate object tracks to changes in operating state. I assess how occlusion, delays and missing signals affect a design within the available latency and computing budget."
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
      "用参数化几何与交互式预览表达尺寸、装配和空间关系。在仿真方案中，结合数字孪生和合成数据设计少见工况的测试，检查模型对输入变化的响应。",
      "I use parametric geometry and interactive previews to inspect dimensions, assembly fit and clearances. For simulation studies, I design tests with digital twins and synthetic inputs to explore conditions rarely seen in recorded data."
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
      "对照视觉语言模型在领域适配前后的检索排名，按样本类型复查误匹配。比较量化、剪枝、蒸馏和向量压缩时，分别记录任务指标、参数规模、存储占用与推理延迟。",
      "I compare retrieval rankings before and after domain adaptation and inspect errors by example type. I benchmark quantization, pruning, distillation and vector compression against separate measures of quality, size, storage and latency."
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
      "开发 Web 与桌面应用、后端服务和推理接口。用权限管理、幂等处理和状态恢复保证跨组件协作，结合接口与浏览器回归测试、离线打包和回滚检查完成交付。",
      "I build web and desktop applications, backend services and inference APIs. Access controls, idempotent requests and state recovery keep components in sync. I test the release through API checks, browser regression tests and rollback drills."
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
    "React · Vue · Electron · FastAPI · PostgreSQL · MySQL · Redis · Docker · Linux · pytest · Playwright · GitHub Actions",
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
  return `<section id="skills" class="home-section atlas" translate="no" aria-labelledby="stack-title">
   ${stack(t)}
   <div class="section-heading method-head"><h2 id="atlas-title">${t('技术方向','Engineering practice')}</h2><span class="folio-index">${t('方法与工具','Methods & tools')}</span></div>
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
    </section>`;
}

let selectedTrack=0;
export function mountAtlas(scope,t){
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
  return mountStack(scope.querySelector(".stack-map"),t);
}
