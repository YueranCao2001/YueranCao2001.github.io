import {stack,mountStack} from './stack.js?v=prism-46';
// All examples are written at the method level.
const tracks = [
  [
    [
      "大模型平台与任务编排",
      "LLM platforms and orchestration"
    ],
    [
      "平台工程",
      "Platform engineering"
    ],
    [
      "以项目和设计版本管理多轮会话、资料和工具调用。将耗时计算交给可恢复的后台任务，分别处理重复请求、执行进程失联和设计改版，确保只有当前任务能提交有效结果。",
      "I tie conversations, references and tool calls to a project and a design revision. Recoverable jobs handle long computations. Request deduplication, worker leases and revision checks address retries, failed workers and concurrent edits separately."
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
      24,
      9,
      14,
      11
    ]
  ],
  [
    [
      "大模型生成与结果验证",
      "LLM generation and validation"
    ],
    [
      "生成式 AI",
      "Generative AI"
    ],
    [
      "根据输出用途设计模型与程序的分工。模型提取带来源的参数，求解器执行计算，几何工具生成可独立复测的产物。对代码生成、结构化抽取和多模态问答，分别用执行测试、字段对照和分项评测定位误差。",
      "I decide which parts of a task call for a model and which need deterministic software. Models extract traceable inputs, solvers compute values and geometry tools produce measurable artifacts. Code execution tests, field comparisons and separate visual and reasoning scores expose different failure modes."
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
      24,
      21,
      18,
      35
    ]
  ],
  [
    [
      "知识检索与模型评测",
      "Retrieval and LLM evaluation"
    ],
    [
      "大模型工程",
      "Language model engineering"
    ],
    [
      "将扫描件识别、版面解析、混合检索和重排串联起来，保留证据在原页的位置。用固定证据检验生成结果，再用完整链路检验权限、版本适用性、引文完整性和拒答质量。",
      "I connect OCR, layout parsing, hybrid retrieval and reranking while preserving page references. Fixed evidence isolates generation errors. End-to-end tests check access scope, revision selection, citation coverage and when to abstain."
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
      25,
      2,
      17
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
      "按预测时点重建可用数据，构造滞后特征和滚动统计量。以沿用最近一次读数为基线，按预测步长比较岭回归与树模型的误差。验证集按完整试验或连续时段留出。",
      "Lagged features and rolling statistics use only readings available at prediction time. Across held-out trials or continuous periods, errors at each horizon are compared for ridge regression, tree models and a baseline that repeats the latest reading."
    ],
    [
      "多源对齐",
      "特征构建",
      "多步预测",
      "时序回测"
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
      26,
      6
    ]
  ],
  [
    [
      "约束优化与决策支持",
      "Constrained optimization"
    ],
    [
      "决策系统",
      "Decision systems"
    ],
    [
      "在水处理调度与制造质量预测的离线研究中，先筛选满足设备约束的方案，再比较成本与风险。多目标优化采用差分进化和帕累托前沿。另在现场试运行中保留原有控制方式，对照系统建议与实际操作，识别需要人工复核的情况。",
      "Offline studies of water treatment and manufacturing quality compare feasible options by cost and risk. Multi-objective optimization combines differential evolution with a Pareto frontier. Separate on-site trials retain existing controls and compare recommendations with operator decisions to identify cases for review."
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
      27,
      33,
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
      "面向视频、点云和设备信号，先解决传感器标定、坐标映射与时间同步，再评估检测、跟踪和事件判断。方案评审关注遮挡、丢帧、低置信度和边缘推理延迟，明确哪些异常需要人工复核。",
      "For video, point clouds and equipment signals, I start with calibration, coordinate mapping and timing. Design reviews cover detection, tracking and event inference under occlusion, dropped frames, low confidence and edge latency, including when to request human review."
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
      28,
      0,
      34,
      29
    ]
  ],
  [
    [
      "生成模型与数字孪生",
      "Generative models and digital twins"
    ],
    [
      "仿真与数据生成",
      "Simulation & data generation"
    ],
    [
      "以参数和约束描述部件关系，沿依赖关系评估设计变更。三维评审结合装配分解、剖面和净空测量，独立复测导出的几何。仿真与合成数据可用于补充现场样本较少的工况。",
      "I model component dependencies and use exploded assemblies, sections and clearance measurements to assess a change. Independent checks verify exported geometry. Simulation and synthetic data can supplement tests for operating conditions with few field observations."
    ],
    [
      "参数化建模",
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
      30,
      18,
      7,
      31
    ]
  ],
  [
    [
      "视觉语言模型与推理效率",
      "Vision–language model efficiency"
    ],
    [
      "研究与个人实验",
      "Research & experiments"
    ],
    [
      "用正确描述的排名衡量图文检索效果，另用阶段短名称分析容易混淆的画面。分别评估量化、剪枝和蒸馏对准确率、模型大小与推理延迟的影响，向量存储开销单独估算。",
      "Image–text retrieval is evaluated by the rank of the correct description. Short phase labels support a separate error analysis. Compression benchmarks assess accuracy, model size and inference latency. Vector storage is estimated separately."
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
      "全栈开发与系统可靠性",
      "Full-stack systems and reliability"
    ],
    [
      "工程实现与交付",
      "Software delivery"
    ],
    [
      "为 Web 与桌面应用设计后端服务、数据库和推理接口。按角色控制访问权限，通过幂等写入避免重试产生重复记录。发布前验证接口、浏览器操作流程、断线恢复、离线安装与回滚。",
      "Web and desktop clients share backend services, databases and inference APIs. Role-based permissions limit access, and idempotent writes prevent duplicates on retry. Release tests cover APIs, browser workflows, reconnects, offline installation and rollback."
    ],
    [
      "界面与服务",
      "状态管理",
      "回归验证",
      "发布回退"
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
      32,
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
   'M3 18h42M9 18V7h5v11M22 18v12h5V18M35 18V4h5v14',
   // Keep the four-step pictograms legible at 32 px. Use the same
   // visual conventions as the corresponding interactive figures.
   'M5 3h27v21H17l-7 7v-7H5zM12 10h13M12 16h8M38 10h5v20H24',
   'M4 5h7v6H4zM4 15h7v6H4zM4 25h7v6H4zM16 8h19M16 18h14M16 28h9M42 29V9l-5 5M42 9l4 5',
   'M3 30h42M6 23l6-8 6 4 6-12M24 3v24M28 9l4 4m3 3 4 5m2 1 4-3M28 9l4-2m3-1 4 3m3 2 3 1',
   'M3 6h41M3 30h41M9 4v28M39 4v28M12 25l9-13 5 5 10-7',
   'M4 13V4h10M34 4h10v9M4 23v9h10M34 32h10v-9M13 12h16v12H13zM29 18h9l-4-4m4 4-4 4',
   'M4 6h12v7H4zM16 15h14v7H16zM31 24h13v7H31zM10 14v16M24 3v9M37 3v18',
   'M5 9l14-6 14 6-14 6zM5 9v15l14 7 14-7V9M19 15v16M40 6v22m-3-18 3-4 3 4m-6 14 3 4 3-4',
   'M4 4h39v28H4zM4 18h39M17 4v28M30 4v28M7 10l3 3 4-6M20 23l3 3 4-6M33 10l3 3 4-6',
   'M7 9a5 5 0 1 0 10 0 5 5 0 1 0-10 0M30 27a5 5 0 1 0 10 0 5 5 0 1 0-10 0M18 9h17v10l-4-4m4 4 4-4M29 27H12V17l-4 4m4-4 4 4',
   'M4 31V5M4 31h40M8 8l7 8 8 5 8 3 10 2M17 6v6m-3-3h6M33 9v6m-3-3h6M41 15v6m-3-3h6',
   'M4 9h15v8H4zM29 9h15v8H29zM11 17v6h26v-6M24 23v8m-5-5 5 5 5-5',
   'M6 9h35v21H6zM13 4h21M13 17h9M13 23h6M28 20l4 4 6-9'];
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
