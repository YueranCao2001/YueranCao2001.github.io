import {stack,mountStack} from './stack.js?v=prism-34';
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
      "从用户请求中提取参数，编排资料检索、工程计算和三维建模，记录工具调用的输入与结果。会话中断不影响后台任务，恢复连接后继续推送进度。计算完成时先核对设计版本，再决定结果能否写入。",
      "The workspace extracts parameters and coordinates retrieval, calculation and 3D modeling. Each tool call records its inputs and outputs. Jobs continue across disconnects, and a revision check prevents outdated results from entering the design."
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
      "按输出用途设计验证方法。技术文稿逐项核对引文，抽取字段回查原文，生成代码运行测试。根据错误来源调整示例、约束输出或微调模型，再用相同样本复测。",
      "Technical claims are checked against citations, fields against source text and code against tests. The failure mode determines whether to revise examples, constrain the output or fine-tune the model. Each change is evaluated on the same inputs."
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
      "在 OCR 和版面解析阶段保留原文位置，以 BM25 为基线评估语义检索与重排。用同一组问题比较基座模型与微调模型，分别检查请求路由、关键段落召回和引文准确性。",
      "OCR and layout parsing preserve source locations. BM25 serves as a baseline for retrieval and reranking. A common question set compares routing, passage recall and citation accuracy before and after fine-tuning."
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
      "按预测时点重建可用数据，构造滞后特征和滚动统计量。以沿用最近一次读数为基线，按预测步长比较岭回归与树模型的误差。验证集按完整试验或连续时段留出。",
      "Lagged features and rolling statistics use only readings available at prediction time. Across held-out trials or continuous periods, errors at each horizon are compared for ridge regression, tree models and a baseline that repeats the latest reading."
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
      "以同一事件为时间基准，对齐视频、传感器读数和设备状态。分别测试遮挡、信号延迟和数据缺失对结果的影响，在现场算力与响应时间限制下选择融合方法。",
      "Shared events anchor video, sensor readings and equipment states on one timeline. Tests isolate the effects of occlusion, delayed signals and missing data. Available computing capacity and latency requirements guide the choice of fusion method."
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
      "通过参数化模型追踪尺寸变更对零件位置和装配间隙的影响。针对现场记录较少的工况，可用数字孪生和合成数据补充测试，检验模型对扰动的响应。",
      "Parametric models show how dimension changes affect part positions and assembly clearances. Where field observations are scarce, digital twins and synthetic data can extend testing to a wider range of disturbances."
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
      "全栈开发与可靠性",
      "Full-stack systems"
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
