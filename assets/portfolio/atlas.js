import {stack,mountStack} from './stack.js?v=prism-108';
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
      "设计智能体的工具权限和审批流程，将自然语言请求转为可复核的查询与试算。互不依赖的查询并行执行，工程参数由求解器计算。以任务租约和设计版本约束结果写入，防止重试和并发修改覆盖当前方案。",
      "I define agent permissions and approval rules, run independent tool calls in parallel and ground engineering values in solver output. Job leases and revision checks keep retries and concurrent edits from overwriting the current design."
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
    "LangGraph · Read-only tools · Session state · Task queues · SSE · Human review",
    [
      24,
      9,
      14,
      11
    ]
  ],
  [
    [
      "大模型训练与微调",
      "LLM training and fine-tuning"
    ],
    [
      "模型训练",
      "Model training"
    ],
    [
      "用 LoRA 和 QLoRA 微调模型，比较监督微调与偏好优化。信息抽取只对目标答案计算损失，并检查模型是否补写了原文没有的值。意图识别分别统计应当受理却被拒绝的请求，以及超出能力范围却被接收的请求。",
      "I fine-tune models with LoRA and QLoRA and compare supervised fine-tuning with preference optimization. For extraction, I compute loss only on the target answer and check for invented values. Routing tests separate false rejections of valid requests from acceptance of unsupported ones."
    ],
    [
      "构造样本",
      "训练适配器",
      "对照评测",
      "分析误差"
    ],
    [
      "Examples",
      "Train",
      "Compare",
      "Review"
    ],
    "PyTorch · Transformers · PEFT · SFT · LoRA · QLoRA · DPO",
    [
      24,
      21,
      18,
      35
    ]
  ],
  [
    [
      "工程知识库与检索增强生成",
      "Knowledge bases and RAG"
    ],
    [
      "大模型工程",
      "Language model engineering"
    ],
    [
      "从工程规范和技术手册搭建知识库。解析跨页表格，按条款建立索引，让检索结果能直接定位到原页。将权限和生效版本作为检索条件，分别测试条款召回、引文准确性、证据不足时的拒答和服务降级。",
      "I build knowledge bases from specifications and technical manuals. I reconstruct split tables and index clauses with page references. Search respects permissions and effective revisions. I test retrieval, citation accuracy, abstention and service fallback separately."
    ],
    [
      "解析入库",
      "混合检索",
      "证据定位",
      "离线评测"
    ],
    [
      "Index",
      "Retrieve",
      "Cite",
      "Evaluate"
    ],
    "RAG · OCR · Tantivy · BM25 · pgvector · Reranking · Citation checks",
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
      "按预测时刻重建特征窗口，将最新可用读数作为比较基线。在完整留出试验或连续时段上，分工况、分步长测量幅度误差和转折滞后，判断预测是否留出足够的操作时间。",
      "I reconstruct features at each forecast cutoff, using the latest reading as a baseline. On held-out trials or time periods, I compare forecast errors and peak timing by operating condition and forecast horizon."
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
      "结合机理建模、线性规划和多目标搜索，比较调参、用水与设备调度方案。细化仿真步长，识别短时越限。现场联调逐回路验证，联合验收方案则检查各单元在同一采样时刻能否同时达标。",
      "I combine process models, linear programming and multi-objective search to compare settings, water use and equipment schedules. Finer simulation steps expose brief violations. I commission individual loops and design acceptance tests for simultaneous compliance across units."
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
    "ARX · Process modeling · Linear programming · Pareto analysis · Rolling-horizon scheduling · SCADA · PI control",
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
      "对视频、点云和设备信号，先检验标定、坐标映射与时间同步，再分析检测和跟踪误差。评审方案时考虑遮挡、丢帧、低置信度与边缘推理延迟，明确哪些事件需要人工复核。",
      "I verify calibration, coordinate mapping and timing across video, point clouds and equipment signals. Occlusion, dropped frames, low confidence and inference latency all affect which events need human review."
    ],
    [
      "感知跟踪",
      "信号融合",
      "事件推理",
      "事件复核"
    ],
    [
      "Track",
      "Fuse",
      "Infer",
      "Review"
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
      "参数化建模与数字孪生",
      "Parametric modeling and digital twins"
    ],
    [
      "仿真与数据生成",
      "Simulation & data generation"
    ],
    [
      "追踪参数变更对零件、装配与图纸的影响。独立测量导出件的间隙，在原生 CAD 中核对部件引用、回读质量并复算自重。大型场景在后台解析几何、合并网格，仍可逐件定位和剖切。",
      "I trace parameter changes through parts, assemblies and drawings. I measure exported geometry independently, verify part references in native CAD and recalculate self-weight from assembly mass. Background mesh processing keeps individual parts selectable in large scenes."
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
    "Digital twins · Parametric CAD · STEP · Mesh batching · Web Workers · Three.js · WebGL · OpenGL · Unity · VR",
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
      "性能评测",
      "Performance evaluation"
    ],
    [
      "图文检索比较正确描述的排名，图表问答分别统计读数和计算错误。评估模型优化方案时，在目标硬件上比较精度、存储和延迟。服务压测进一步区分排队时间与模型执行时间。",
      "I compare retrieval ranks and separate chart-reading errors from arithmetic errors. For model optimization, I measure accuracy, storage and latency on the target hardware. Load tests distinguish queue time from model execution."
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
      "为 Web 与桌面端设计服务接口和数据模型，合并并发读取，对写入实施版本与权限校验。离线升级支持中断恢复，发布前复测接口、浏览器交互与故障回退。",
      "I design APIs and data models for web and desktop software, coalesce concurrent reads and enforce revision and permission checks on writes. I test API behavior, browser interactions and recovery from interrupted offline upgrades."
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
      if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
      const idx={ArrowLeft:i-1,ArrowUp:i-1,ArrowRight:i+1,ArrowDown:i+1,Home:0,End:tabs.length-1}[e.key];
      if(idx===undefined)return;
      e.preventDefault();
      const next=(idx+tabs.length)%tabs.length;
      activate(next);tabs[next].focus();
    };
  });
  return mountStack(scope.querySelector(".stack-map"),t);
}
