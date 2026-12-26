import {stack,mountStack} from './stack.js?v=prism-10';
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
      "工程师在 Web 或桌面端发起任务，后台队列负责调度检索、计算和建模。工作台分别保存会话和任务状态。客户端重连后用事件序号恢复进度更新，后台则核对设计修订号，防止过期任务写回结果。",
      "Web and desktop clients submit retrieval, calculation and modeling tasks to a shared queue. Session history and job state are stored separately. Event IDs let the client resume progress updates after a disconnect. Revision checks prevent stale results from overwriting a design."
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
    "LLM orchestration · Session state · Task queues · SSE · Tool calling · Human review",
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
      "大模型解析请求、定位原文并起草内容。程序检查数值、单位、权限和工程约束，生成的代码另用测试用例验证。根据错误类型调整提示示例、微调模型或限制输出格式，再用原样本复测。",
      "The model interprets requests, locates sources and drafts content. The software checks values, units, permissions and engineering constraints. Generated code has its own tests. The same cases are rerun after changes to prompt examples, fine-tuning or output constraints."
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
      "在版面解析和 OCR 阶段保留原文位置，以 BM25 为基线评估向量检索与重排。用同一批问题对比基座模型和微调模型，逐项检查请求分派是否正确、关键段落是否召回、引文能否支持结论，以及证据不足时模型能否拒答。",
      "Each passage keeps its page reference throughout OCR, retrieval and reranking. BM25 serves as the baseline for vector search. Tests on the same questions compare the base and fine-tuned models on routing, evidence retrieval, citation accuracy and when to decline an answer."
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
    "RAG · BM25 · Vector search · OCR · Reranking · LoRA / QLoRA",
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
      "按预测时点还原可用数据，构造滞后特征和滚动统计量。用最近一次读数作为基线，比较递推岭回归和树模型在不同预测步长下的误差。验证集按完整试验或时间段留出。",
      "Backtests reconstruct the available readings and compute lagged features and rolling statistics. At each forecast horizon, tests compare ridge regression and tree models against a baseline that repeats the last reading. Entire trials or time periods are held out for validation."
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
    "Python · SQL · NumPy · SciPy · pandas · scikit-learn · PyTorch · Ridge · ExtraTrees",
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
      "把生产目标与设备限制写成优化问题，用差分进化搜索可行方案。以质量控制为例，帕累托前沿能显示降低风险需要付出多少调节代价。再通过历史回放、仿真和只读并行测试，判断哪些情况下需要人工介入。",
      "Differential evolution searches for settings that satisfy equipment limits and production requirements. A Pareto plot shows how much adjustment a given reduction in quality risk would require. Historical replay, simulation and read-only trials help identify when an operator should intervene."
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
    "Constrained optimization · Differential evolution · Pareto analysis · Simulation · Shadow evaluation",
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
      "以同一事件为参照，对齐视频、传感器读数和设备状态。分别测试遮挡、信号延迟和数据缺失对判断的影响，结合现场算力和响应时间要求选择融合方法。",
      "Video, sensor readings and equipment states are aligned around the same event. Tests isolate the effects of occlusion, signal delays and missing data. The choice of fusion method also depends on available computing power and response times."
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
      "通过参数化模型观察尺寸变化如何影响装配关系与零件间隙。对于实测记录中较少出现的工况，可用数字孪生和合成数据模拟不同扰动，比较模型的响应。",
      "Parametric models show how changes in dimensions affect fit and clearance. For operating conditions rarely seen in field data, digital twins and synthetic inputs offer a way to compare responses to simulated disturbances."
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
      "按正确描述的排名衡量视觉语言检索效果，回看错配帧，找出领域适配改善了哪些阶段。量化、剪枝和蒸馏实验分别比较准确率、文件大小与延迟，向量压缩实验单独估算存储空间。",
      "The rank of the correct description measures retrieval quality. Reviewing mismatches by phase shows where adaptation helps. Separate experiments examine accuracy, file size and latency after quantization, pruning or distillation, and estimate the storage needed for compressed vectors."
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
      "全栈开发涵盖 Web 与桌面应用、后端服务、数据库和推理接口。按角色限定操作权限，以幂等处理防止重试造成重复写入。发布前验证断线恢复、接口行为、浏览器操作流程和离线安装，检查回滚路径。",
      "Web and desktop applications share backend services, databases and inference APIs. Roles define permissions, and idempotent requests prevent duplicate writes during retries. Release tests cover recovery after a disconnect, API behavior, browser workflows, offline installation and rollback."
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
    "TypeScript · React · Vue · Electron · FastAPI · SQLite · PostgreSQL · MySQL · Redis · Docker · Linux · pytest · Playwright · GitHub Actions",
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
