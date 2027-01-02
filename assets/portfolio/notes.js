import {controlIcon} from './control-icons.js?v=prism-99';

const REPO = 'YueranCao2001/learning-record';
const RAW = 'https://raw.githubusercontent.com/' + REPO + '/main/';
const GIT = 'https://github.com/' + REPO + '/blob/main/';
const CACHE_KEY = 'evren-notes-index-v6';
const PREF_KEY = 'evren-notes-view-v1';
const TTL = 30 * 60 * 1000;
export const topics = [
  {id:'transformer-foundations',zh:'Transformer 架构与文本生成',en:'Transformer architecture and text generation',description:{zh:'追踪每一层的张量变化，分析位置编码与注意力如何影响下一个词元的概率分布。',en:'Trace tensors through a prediction step to see how positional encoding and attention shape the distribution over the next token.'}},
  {id:'training-engineering',zh:'训练与数据工程',en:'Training and data engineering',description:{zh:'根据训练日志区分收敛问题与吞吐瓶颈，分析优化算法、并行策略和数据加载各自的影响。',en:'Use training logs to distinguish slow convergence from low throughput and trace the effects of optimization, parallelism and data loading.'}},
  {id:'post-training',zh:'后训练与偏好优化',en:'Post-training and preference optimization',description:{zh:'比较监督微调、偏好学习和强化学习的训练目标，明确每种方法需要用什么证据验证效果。',en:'Compare what supervised fine-tuning, preference learning and reinforcement learning optimize and how to evaluate each objective.'}},
  {id:'evaluation-experiments',zh:'评估与实验设计',en:'Evaluation and experimental design',description:{zh:'固定对照条件，按样本类型拆解指标变化，定位哪些错误减少了、哪些仍然存在。',en:'Hold test conditions constant and break down results by example type to see which errors declined and which persisted.'}},
  {id:'inference-tools',zh:'推理系统与工具调用',en:'Inference systems and tool use',description:{zh:'拆解请求调度、解码和工具调用的耗时，沿执行顺序定位延迟与任务失败的原因。',en:'Measure time spent on scheduling, decoding and tool calls to pinpoint delays and trace failures to a specific step.'}},
  {id:'rag',zh:'检索增强生成（RAG）',en:'Retrieval-augmented generation',description:{zh:'逐条核对回答与原文，区分检索遗漏、引用错误和证据不足，检验模型何时应当拒答。',en:'Trace each claim to its source. Distinguish missing passages from incorrect citations and test whether the model abstains when evidence is insufficient.'}}
];

const foundationChapters=['模型结构','训练系统','后训练','评估方法','推理与工具','检索与问答'];
const studies=[
  {
    "id": "chart-vlm",
    "zh": "中文图表问答",
    "en": "Chinese chart question answering",
    "description": {
      "zh": "按图中有无数值标签比较微调收益。对答错的计算题单独测试读数，区分刻度读取偏差与算术错误。",
      "en": "Score chart reading and arithmetic separately. Compare tuning gains with and without printed values, then trace errors to the step that failed."
    }
  },
  {
    "id": "intent-routing",
    "zh": "英语客服意图识别与路由",
    "en": "Intent routing for English customer support",
    "description": {
      "zh": "分别评估系统能否识别受理范围、选对服务。比较误接与误拒的成本，判断分类得分提高后总体损失如何变化。",
      "en": "Evaluate whether to accept a request and where to route it. Weigh classification gains against the costs of accepting unsupported requests and rejecting valid ones."
    }
  },
  {
    "id": "sft-extraction",
    "zh": "中文通知信息抽取",
    "en": "Information extraction from Chinese notices",
    "description": {
      "zh": "逐项核对活动名称、时间和地点，统计因字段错误需要复核的记录数，单独检查原文缺失的信息能否正确留空。",
      "en": "Check each event name, time and location against the source. Measure how many records need correction and whether missing values stay blank."
    }
  },
  {
    "id": "industrial-maintenance",
    "zh": "设备维护工单解析",
    "en": "Maintenance work order parsing",
    "description": {
      "zh": "按设备划分训练和测试工单，检验模型能否区分待办与已完成的操作，再核对部件名与告警码是否有原文依据。",
      "en": "Test extraction on work orders from unseen equipment. Distinguish planned and completed work and verify part names and alarm codes against the source."
    }
  },
  {
    "id": "rag-baseline",
    "zh": "售后政策检索与引文核验",
    "en": "After-sales policy retrieval and citation checks",
    "description": {
      "zh": "固定订单和购买日期，改变提问方式，核对适用条款、有效期与引文是否一致，并检查证据不足时的拒答表现。",
      "en": "Rephrase questions about the same purchase and check whether the rule, dates and citations still agree. Test how the system handles gaps in the evidence."
    }
  },
  {
    "id": "local-inference",
    "zh": "本地推理服务压力测试",
    "en": "Local inference load testing",
    "description": {
      "zh": "保持平均请求速率不变，比较平稳与突发流量下的客户端排队时间，分别记录首段正文到达和请求完成的时间。",
      "en": "Compare client queue times under steady and bursty traffic at the same average request rate. Record when the first text chunk arrives and when each request completes."
    }
  },
  {
    "id": "industrial-data-analyst",
    "zh": "工业数据分析助手",
    "en": "Industrial data analysis assistant",
    "overviewFile": "README.md",
    "description": {
      "zh": "用跨周停机记录检验时长、次数和排序。六轮验收分别考察查询结果、条件不明时的追问、数据不足时的拒答和写入拦截。",
      "en": "Check durations, counts and rankings for events that span two weeks. Six rounds test query accuracy, clarification, abstention when data is missing and protection against writes."
    }
  }
];
topics.push(...studies);
const sources=['topics/foundations.md',...studies.map(p=>'practice/'+p.id+'/engineering.md')];
const topicPage=t=>{
  const pos=topics.indexOf(t);
  return pos<foundationChapters.length?'topics/foundations.md#'+foundationChapters[pos]:primary(t);
};
const reportTitles={
  "practice/industrial-data-analyst/trials.md": [
    "工业数据分析助手 · 六轮验收",
    "Industrial data analysis · Six evaluation rounds"
  ],
  "practice/industrial-data-analyst/acceptance.md": [
    "工业数据分析助手 · 独立验收",
    "Industrial data analysis · Holdout evaluation"
  ],
  "practice/industrial-data-analyst/dashboard.md": [
    "工业数据分析助手 · 报表与回放",
    "Industrial data analysis · Reports and replay"
  ],
  "practice/industrial-data-analyst/tools.md": [
    "工业数据分析助手 · 工具调用",
    "Industrial data analysis · Tool calls"
  ],
  "topics/reports.md": [
    "工程报告与实验资料",
    "Engineering reports and experiments"
  ]
};
const validStudy=new Set(['practice/README.md',...Object.keys(reportTitles),...studies.flatMap(p=>[p.overviewFile||'overview.md','engineering.md'].map(k=>'practice/'+p.id+'/'+k))]);
function guideTitle(file,lang){
  const names={'topics/README.md':['学习地图','Reading guide'],'topics/foundations.md':['基础与方法','Foundations and methods'],'practice/README.md':['项目总览','Project overview']};
  if(Object.hasOwn(reportTitles,file))return reportTitles[file][lang==='en'?1:0];
  if(names[file])return names[file][lang==='en'?1:0];
  const item=studies.find(p=>file.startsWith('practice/'+p.id+'/'));
  if(item){
    if(file.endsWith('engineering.md'))return item[lang]+(lang==='en'?' · Engineering notes':' · 工程文档');
    if(file.endsWith('overview.md')||file.endsWith('/README.md'))return item[lang]+(lang==='en'?' · Overview':' · 项目图解');
    return item[lang];
  }
}
const defaultStudies=studies.slice();
const baseTopics=topics.slice(0,6);
const coreChapters=foundationChapters.slice();
const practicePath=/^practice\/([a-zA-Z0-9][a-zA-Z0-9_-]*)\/(engineering|overview|README)\.md$/;
const primary=study=>'practice/'+study.id+'/'+(study.main||'engineering.md');
function overviewPage(study){
  const file=study.overviewFile||(study.overview===false?null:'overview.md');
  return file&&file!==study.main?'practice/'+study.id+'/'+file:'';
}
export function projectIndex(){return studies.map(p=>({...p,page:primary(p),overviewPage:overviewPage(p)}))}
function applyDirectory(list,chapters){
  if(!Array.isArray(list)||!Array.isArray(chapters))return;
  const known=new Set(baseTopics.map(t=>t.id)),next=[];
  for(const entry of list){
    if(!entry||typeof entry.id!=='string'||!/^[\w-]+$/.test(entry.id)||known.has(entry.id)||!['engineering.md','overview.md','README.md'].includes(entry.main))continue;
    if(entry.overviewFile&&!['overview.md','README.md'].includes(entry.overviewFile))continue;
    if(!['en','zh'].every(k=>typeof entry[k]==='string'&&typeof entry.description?.[k]==='string'))continue;
    known.add(entry.id);
    // Use the site's current titles and summaries for known studies, even with a cached directory.
    const label=defaultStudies.find(study=>study.id===entry.id);
    next.push(label?{...entry,zh:label.zh,en:label.en,description:label.description}:entry);
  }
  if(!next.length)return;
  studies.splice(0,studies.length,...next);
  foundationChapters.splice(0,foundationChapters.length,...coreChapters);
  const extra=[];
  for(const title of chapters){
    if(typeof title!=='string'||!title.trim()||title.length>95||foundationChapters.includes(title))continue;
    foundationChapters.push(title);extra.push({id:'section-'+title,zh:title,en:title});
  }
  topics.splice(0,topics.length,...baseTopics,...extra,...studies);
  topicMap.clear();topics.forEach(item=>topicMap.set(item.id,item));
  sources.splice(1,sources.length-1,...studies.map(primary));
  if(!topicMap.has(preferences.topic)&&preferences.topic!=='other')preferences.topic='all';
}
function catalog(paths,guide){
  const files=new Set(paths);
  const groups=new Map();
  for(const path of files){
    const m=practicePath.exec(path);if(!m)continue;
    if(!groups.has(m[1]))groups.set(m[1],new Set());
    groups.get(m[1]).add(m[2]+'.md');
  }
  const rows=new Map();
  for(const line of guide.split('\n')){
    const m=line.match(/^\|\s*\[([^\]]+)\]\((?:\.\.\/)?practice\/([\w-]+)\/[^)]+\)[^|]*\|\s*([^|]*)/);
    if(m&&groups.has(m[2]))rows.set(m[2],[m[1].trim(),m[3].trim()]);
  }
  const keys=new Set([...rows.keys(),...defaultStudies.map(p=>p.id),...groups.keys()]);
  return [...keys].filter(id=>groups.has(id)).map(id=>{
    const group=groups.get(id),known=defaultStudies.find(s=>s.id===id),row=rows.get(id);
    const name=id.split(/[-_]/).map(s=>s.charAt(0).toUpperCase()+s.slice(1)).join(' ');
    const main=group.has('engineering.md')?'engineering.md':group.has('overview.md')?'overview.md':'README.md';
    const overviewFile=group.has('overview.md')?'overview.md':group.has('README.md')?'README.md':null;
    return {id,main,overview:!!overviewFile,overviewFile,zh:known?.zh||row?.[0]||name,en:known?.en||name,
      description:known?.description||{zh:row?.[1]||'查看项目记录',en:'Read the project notes.'}};
  });
}
function guideSources(rows,answers){
  const base=answers[0].value;
  const chapters=base.split(/^##\s+/m).slice(1).filter(block=>block.includes('daily/')).map(block=>block.split('\n')[0].trim());
  for(const [i,row] of rows.entries()){
    const doc=answers[i+1].value;
    const name=doc.match(/^#\s+(.+)$/m)?.[1]?.trim();
    if(name&&row.zh===row.en&&!defaultStudies.some(p=>p.id===row.id))row.zh=name;
    row.indexed=/^##\s+实验索引\s*$/m.test(doc);
  }
  applyDirectory(rows,chapters);
}

const SEED_REVISION = 'ae94f75c699b77bf1ba2924257954a419dc6871e';
const SEED = [
  {
    "path": "daily/2026/12/2026-12-29-industrial-sql-holdout.md",
    "title": "工业数据分析助手的独立验收与发布边界",
    "date": "2026-12-29",
    "topic": "industrial-data-analyst",
    "sha": "d0cbe07ae7d60bee89d848bac33f0bebfec402cf"
  },
  {
    "path": "daily/2026/12/2026-12-28-industrial-sql-tools.md",
    "title": "工业数据分析助手的工具调用与只读查询",
    "date": "2026-12-28",
    "topic": "industrial-data-analyst",
    "sha": "bd47c4b54a9afcbf15e6e06df5116902b27a2d18"
  },
  {
    "path": "daily/2026/12/2026-12-27-industrial-sql-baseline.md",
    "title": "工业数据分析助手的 Text-to-SQL 开发集基线",
    "date": "2026-12-27",
    "topic": "industrial-data-analyst",
    "sha": "60d5dcfce979c0d298e569f9adf2e18d804635ce"
  },
  {
    "path": "daily/2026/12/2026-12-22-chart-vlm-closeout.md",
    "title": "图表 LoRA 单点移动实验与独立验收",
    "date": "2026-12-22",
    "topic": "chart-vlm",
    "sha": "723b2ff7a61a81322a57ef02280dfd51c0bea23f"
  },
  {
    "path": "daily/2026/12/2026-12-22-extraction-closeout.md",
    "title": "中文通知抽取 LoRA 的缺失字段修复与独立验收",
    "date": "2026-12-22",
    "topic": "sft-extraction",
    "sha": "1902a2e79c2ab2ff50a62c7b4d56a1bf3d14bd90"
  },
  {
    "path": "daily/2026/12/2026-12-22-rag-closeout.md",
    "title": "离线 RAG 的日期选版、引用补全与拒答验收",
    "date": "2026-12-22",
    "topic": "rag-baseline",
    "sha": "667ea1e91a596cec6eb30f1f6b8720b9d1a9e8d3"
  },
  {
    "path": "daily/2026/12/2026-12-21-chart-vlm-adjacent.md",
    "title": "图表 LoRA 小差值求差、密集刻度读数与联合训练",
    "date": "2026-12-21",
    "topic": "chart-vlm",
    "sha": "cf2fa24d08c8b55c7f3b7ea28a1096ddbe2fcecb"
  },
  {
    "path": "daily/2026/12/2026-12-18-chart-vlm-paired.md",
    "title": "图表 LoRA 无标注读数与配色一致性",
    "date": "2026-12-18",
    "topic": "chart-vlm",
    "sha": "b751efb4323ca718660968e5a8e37c96cd135d90"
  },
  {
    "path": "daily/2026/12/2026-12-17-chart-vlm-transfer.md",
    "title": "图表 LoRA 分层缩放与新数列迁移验收",
    "date": "2026-12-17",
    "topic": "chart-vlm",
    "sha": "586cb2d596036369a6731dd3061eaf3d03fa4dc3"
  },
  {
    "path": "daily/2026/12/2026-12-16-chart-vlm-development-gates.md",
    "title": "图表 LoRA 开发筛选 7/7 与相邻差值复核",
    "date": "2026-12-16",
    "topic": "chart-vlm",
    "sha": "aba4cd134a3b1efe1628032e18ca710b419f2975"
  },
  {
    "path": "daily/2026/12/2026-12-15-chart-vlm-tick-spacing.md",
    "title": "图表 LoRA 刻度密度与读数误差对照",
    "date": "2026-12-15",
    "topic": "chart-vlm",
    "sha": "936d85ca8f1318ff2a54860ff9d70023fc5ac736"
  },
  {
    "path": "daily/2026/12/2026-12-14-chart-vlm-difference-v2.md",
    "title": "图表 LoRA 差值退化复盘与独立验收",
    "date": "2026-12-14",
    "topic": "chart-vlm",
    "sha": "8bfc5587174807b759d589b88956b89b0bc022e3"
  },
  {
    "path": "daily/2026/12/2026-12-11-chart-vlm-closure.md",
    "title": "中文图表理解阶段验收与发布复验",
    "date": "2026-12-11",
    "topic": "chart-vlm",
    "sha": "3744a1e5bc40ca0613472751015a6d70b11382ec"
  },
  {
    "path": "daily/2026/12/2026-12-10-chart-vlm-offgrid-difference.md",
    "title": "刻度间读数与程序差值对照",
    "date": "2026-12-10",
    "topic": "chart-vlm",
    "sha": "80326d00b0c556cbd8408a27c36d0b59d88b1e68"
  },
  {
    "path": "daily/2026/12/2026-12-09-chart-vlm-value-label-ablation.md",
    "title": "中文图表数值标注对照与差值诊断",
    "date": "2026-12-09",
    "topic": "chart-vlm",
    "sha": "edf3c2959e2cbb842749182efc783a300056860d"
  },
  {
    "path": "daily/2026/12/2026-12-08-chart-vlm-baseline.md",
    "title": "中文柱状图与折线图问答的本地基线",
    "date": "2026-12-08",
    "topic": "chart-vlm",
    "sha": "1fa43e14792432a8d15a8343236a4ce5e1b29a32"
  },
  {
    "path": "daily/2026/12/2026-12-08-industrial-work-order-weight-release.md",
    "title": "工业维修工单 QLoRA 验收与发布",
    "date": "2026-12-08",
    "topic": "industrial-maintenance",
    "sha": "6c8506feac0353e2f5f7dddc1f2e0e22c9a94da4"
  },
  {
    "path": "daily/2026/12/2026-12-07-industrial-maintenance-manual-qa-evidence.md",
    "title": "工业设备手册问答逐项引用与现场记录拒答",
    "date": "2026-12-07",
    "topic": "industrial-maintenance",
    "sha": "9bee2c09436d97af831bc57fe72366f15578359c"
  },
  {
    "path": "daily/2026/12/2026-12-04-industrial-maintenance-manual-qa-refusal.md",
    "title": "工业设备手册问答：拒答格式与批次复现",
    "date": "2026-12-04",
    "topic": "industrial-maintenance",
    "sha": "c99b87e7924020c9fb4002ab6653b9e3c0394f49"
  },
  {
    "path": "daily/2026/12/2026-12-03-industrial-maintenance-manual-qa-baseline.md",
    "title": "工业设备手册问答：BM25 检索、引用与拒答基线",
    "date": "2026-12-03",
    "topic": "industrial-maintenance",
    "sha": "da82b5391ecca383d47de407024e7d07f520ea3c"
  },
  {
    "path": "daily/2026/12/2026-12-02-industrial-maintenance-work-order-baseline.md",
    "title": "工业设备维修工单：字段协议、设备切分与 Qwen3-4B 基线",
    "date": "2026-12-02",
    "topic": "industrial-maintenance",
    "sha": "bfc028681ed55f7c9e9d82863c74b332b64de086"
  },
  {
    "path": "daily/2026/12/2026-12-01-intent-routing-qlora-smoke-and-reload.md",
    "title": "客服意图路由微调：一步 QLoRA 与独立进程重载",
    "date": "2026-12-01",
    "topic": "intent-routing",
    "sha": "9716fb9124473749aa9c28482858547f252e5bdf"
  },
  {
    "path": "daily/2026/11/2026-11-30-intent-routing-data-and-base.md",
    "title": "客服意图路由微调：冻结数据清单与 4-bit 基座",
    "date": "2026-11-30",
    "topic": "intent-routing",
    "sha": "b4620a4444ad774ac7eab67511640f03c1981211"
  },
  {
    "path": "daily/2026/11/2026-11-28-intent-routing-judge-preflight.md",
    "title": "客服意图路由微调：严格 JSON 逐条判分预检",
    "date": "2026-11-28",
    "topic": "intent-routing",
    "sha": "254a0d0bcdfdb1eb965955990f5a7fcc6dcff2d6"
  },
  {
    "path": "daily/2026/11/2026-11-27-local-inference-stage-acceptance.md",
    "title": "本地推理实作：容量与过载恢复阶段验收",
    "date": "2026-11-27",
    "topic": "local-inference",
    "sha": "f509518103a8ed9698091668192b3a6d9262e8a0"
  },
  {
    "path": "daily/2026/11/2026-11-26-local-inference-recovery.md",
    "title": "本地推理实作：流量回落后的队列恢复",
    "date": "2026-11-26",
    "topic": "local-inference",
    "sha": "65d4d619b85a355d3babf05baee425cbb1dd373b"
  },
  {
    "path": "daily/2026/11/2026-11-25-local-inference-admission.md",
    "title": "本地推理实作：突发到达下的有限队列与放行预算",
    "date": "2026-11-25",
    "topic": "local-inference",
    "sha": "0b1d31f54ed8ea4e606d537d931d377ff287a303"
  },
  {
    "path": "daily/2026/11/2026-11-24-local-inference-capacity.md",
    "title": "本地推理实作：缩小可持续到达速率范围",
    "date": "2026-11-24",
    "topic": "local-inference",
    "sha": "010c1c2f435f8f3c7f10cd02324e7c81e5768d21"
  },
  {
    "path": "daily/2026/11/2026-11-23-local-inference-http-smoke.md",
    "title": "本地推理实作：跑通第一条 HTTP 回复",
    "date": "2026-11-23",
    "topic": "local-inference",
    "sha": "43f04be4054b11f0128ac565235f4feb9c9a0f13"
  },
  {
    "path": "daily/2026/11/2026-11-22-dpo-fixed-regression.md",
    "title": "DPO 实作：开发集与固定回归验收",
    "date": "2026-11-22",
    "topic": "sft-extraction",
    "sha": "0b0d90839e5b56ccc373d18bbd88c8f06fbfe48c"
  },
  {
    "path": "daily/2026/11/2026-11-21-dpo-short-training.md",
    "title": "DPO 实作：三步训练与 adapter 重载",
    "date": "2026-11-21",
    "topic": "sft-extraction",
    "sha": "56be6ce904aff7dbbaf7b467ac085990fff67cd6"
  },
  {
    "path": "daily/2026/11/2026-11-20-dpo-loss-preflight.md",
    "title": "DPO 实作：核对四项对数概率与初始损失",
    "date": "2026-11-20",
    "topic": "sft-extraction",
    "sha": "40b4759faa9a602528de439267eef0ada703aed1"
  },
  {
    "path": "daily/2026/11/2026-11-19-dpo-preference-pair-preflight.md",
    "title": "DPO 实作：构造并校验第一批偏好对",
    "date": "2026-11-19",
    "topic": "sft-extraction",
    "sha": "634968be48aa542388d1e30f520f0e0e1d116c3c"
  },
  {
    "path": "daily/2026/11/2026-11-18-sft-venue-cache-scope.md",
    "title": "中文信息抽取微调：KV cache 对地点漏抽的影响范围",
    "date": "2026-11-18",
    "topic": "sft-extraction",
    "sha": "45f90827bf23b6dea63ff11f2506bd53d2e23be5"
  },
  {
    "path": "daily/2026/11/2026-11-17-sft-venue-location-token-trace.md",
    "title": "中文信息抽取微调：白榆印制室漏抽的首个分歧",
    "date": "2026-11-17",
    "topic": "sft-extraction",
    "sha": "d2f8ac6f5d88e28eca63f34c4f452c08b95959bd"
  },
  {
    "path": "daily/2026/11/2026-11-16-sft-venue-clause-order.md",
    "title": "中文信息抽取微调：地点分句换序对照",
    "date": "2026-11-16",
    "topic": "sft-extraction",
    "sha": "f6e3fbf922a1a78468ac0cb0f86cc2a9bfe689f0"
  },
  {
    "path": "daily/2026/11/2026-11-13-sft-venue-time-wording.md",
    "title": "中文信息抽取微调：未定时间措辞与地点漏抽",
    "date": "2026-11-13",
    "topic": "sft-extraction",
    "sha": "b7e7c702878837f963eb690e25f06a5271c3a8b7"
  },
  {
    "path": "daily/2026/11/2026-11-12-sft-venue-title-confirmation.md",
    "title": "中文信息抽取微调：标题式通知的地点漏抽复验",
    "date": "2026-11-12",
    "topic": "sft-extraction",
    "sha": "d75f2e2f4bb59a7fc9767147335b72371fdec23e"
  },
  {
    "path": "daily/2026/11/2026-11-11-sft-venue-omission-confirmation.md",
    "title": "中文信息抽取微调：未定时间与地点漏抽的跨来源确认",
    "date": "2026-11-11",
    "topic": "sft-extraction",
    "sha": "aa62b97c09b3a82221c1ee198cf458dfef286360"
  },
  {
    "path": "daily/2026/11/2026-11-09-sft-venue-omission-diagnostic.md",
    "title": "中文信息抽取微调：地点漏抽与首个分歧 token",
    "date": "2026-11-09",
    "topic": "sft-extraction",
    "sha": "dcce4cd26d5ffcf9ed288caf3075a4c5d6cac64d"
  },
  {
    "path": "daily/2026/11/2026-11-06-sft-time-template-confirmation.md",
    "title": "中文信息抽取微调：跨模板的时间与地点确认",
    "date": "2026-11-06",
    "topic": "sft-extraction",
    "sha": "5a44233acb7d3e5fe8f9456619da939f4a2a555b"
  },
  {
    "path": "daily/2026/11/2026-11-05-sft-time-regression-diagnostic.md",
    "title": "中文信息抽取微调：时间漏抽的同源诊断",
    "date": "2026-11-05",
    "topic": "sft-extraction",
    "sha": "53045d7d87fab28642b1b38dccdcf16b4e52de8b"
  },
  {
    "path": "daily/2026/11/2026-11-04-sft-venue-cue-comparison.md",
    "title": "中文信息抽取微调：地点称谓的等步数训练对照",
    "date": "2026-11-04",
    "topic": "sft-extraction",
    "sha": "f634a931fb39085112e50d037547db81cc04702a"
  },
  {
    "path": "daily/2026/11/2026-11-03-sft-venue-pair-coverage.md",
    "title": "中文信息抽取微调：地点配对数据与边界诊断",
    "date": "2026-11-03",
    "topic": "sft-extraction",
    "sha": "ffb71416e4eab21ef5ccbcdeaf58fcc4136c7d3a"
  },
  {
    "path": "daily/2026/11/2026-11-02-sft-optimization-budget-comparison.md",
    "title": "中文信息抽取微调：训练预算对照与拟合回归",
    "date": "2026-11-02",
    "topic": "sft-extraction",
    "sha": "1c2f859b2a9a53bfc1d167b27a6ec6eaea96e288"
  },
  {
    "path": "daily/2026/11/2026-11-01-sft-training-fit-diagnostic.md",
    "title": "中文信息抽取微调：训练样例拟合与逐token诊断",
    "date": "2026-11-01",
    "topic": "sft-extraction",
    "sha": "c9fcfe5abf41adc7e4f64e1c529466f5bd973af7"
  },
  {
    "path": "daily/2026/10/2026-10-30-sft-repair-training-comparison.md",
    "title": "中文信息抽取微调：修正数据的双组训练与逐题回归",
    "date": "2026-10-30",
    "topic": "sft-extraction",
    "sha": "3379f646f95e4f9cde0f9c35e998de582e758e35"
  },
  {
    "path": "daily/2026/10/2026-10-29-sft-repair-data-and-frozen-baseline.md",
    "title": "中文信息抽取微调：修正数据分组与训练前基线",
    "date": "2026-10-29",
    "topic": "sft-extraction",
    "sha": "48ba498daf57db8af85dd381eaa53acd9f8d6344"
  },
  {
    "path": "daily/2026/10/2026-10-28-sft-missing-field-confirmation.md",
    "title": "中文信息抽取微调：新表达上的缺失字段确认",
    "date": "2026-10-28",
    "topic": "sft-extraction",
    "sha": "cfc0d672174380fcf636f3082f4807e310704d00"
  },
  {
    "path": "daily/2026/10/2026-10-27-sft-prompt-sensitivity-and-stage-review.md",
    "title": "中文信息抽取微调：字段遗漏的提示对照与阶段验收",
    "date": "2026-10-27",
    "topic": "sft-extraction",
    "sha": "2b626d8676418c67e61a3fbf5d7b615e2a81e4b7"
  },
  {
    "path": "daily/2026/10/2026-10-26-sft-exact-training-resume.md",
    "title": "中文信息抽取微调：训练中断后的精确续训对照",
    "date": "2026-10-26",
    "topic": "sft-extraction",
    "sha": "f2ce9a62832765d27d4633c9472d09140cefa66c"
  },
  {
    "path": "daily/2026/10/2026-10-25-sft-location-minimal-pairs.md",
    "title": "中文信息抽取微调：地点遗漏的最小对照",
    "date": "2026-10-25",
    "topic": "sft-extraction",
    "sha": "103fa18855c051b0bc7985ed5e98b1c85fdcbd24"
  },
  {
    "path": "daily/2026/10/2026-10-24-sft-annotation-rules-open-audit.md",
    "title": "中文信息抽取微调：冻结标注规则与开放审计",
    "date": "2026-10-24",
    "topic": "sft-extraction",
    "sha": "aa4db57d4a3992f1e4d91c0efe215a3121be9cc7"
  },
  {
    "path": "daily/2026/10/2026-10-23-sft-boundary-data-comparison.md",
    "title": "中文信息抽取微调：边界样例的固定预算对照",
    "date": "2026-10-23",
    "topic": "sft-extraction",
    "sha": "19eaf34dbda18aad2fc4f0f58332d636ae42da7f"
  },
  {
    "path": "daily/2026/10/2026-10-22-sft-extraction-contract-and-preflight.md",
    "title": "中文信息抽取微调：首个 LoRA 训练与 HF 同步",
    "date": "2026-10-22",
    "topic": "sft-extraction",
    "sha": "c09e7606427625459b866ba1225b8111afb91841"
  },
  {
    "path": "daily/2026/10/2026-10-21-repeatability-review-and-sft-handoff.md",
    "title": "日期回归重复检查与微调阶段衔接",
    "date": "2026-10-21",
    "topic": "rag-baseline",
    "sha": "e84fe5ce4cadd613f451f0d9c31f2f043f01fe6a"
  },
  {
    "path": "daily/2026/10/2026-10-20-citation-prompt-date-regression.md",
    "title": "引用候选提示的日期题退化",
    "date": "2026-10-20",
    "topic": "rag-baseline",
    "sha": "30c78155a7a9a514f4c772c7ad0d51d457331717"
  },
  {
    "path": "daily/2026/10/2026-10-19-citation-prompt-single-factor-comparison.md",
    "title": "引用充分性提示的单因素对照",
    "date": "2026-10-19",
    "topic": "rag-baseline",
    "sha": "5fad677920104ff8307b18ac66ee44897660ef65"
  },
  {
    "path": "daily/2026/10/2026-10-18-policy-version-first-pass-review.md",
    "title": "验证日期版本并冻结五题首次基线",
    "date": "2026-10-18",
    "topic": "rag-baseline",
    "sha": "a01c29f649e33dd671ed7ce0a6019e7573b688a3"
  },
  {
    "path": "daily/2026/10/2026-10-17-exceptions-and-insufficient-evidence.md",
    "title": "验证定制例外与证据不足响应",
    "date": "2026-10-17",
    "topic": "rag-baseline",
    "sha": "e26419d4e72ed3e955f21cbd98355f551e7dd058"
  },
  {
    "path": "daily/2026/10/2026-10-16-ollama-first-local-generation.md",
    "title": "使用 Ollama 完成第一道本地生成测试",
    "date": "2026-10-16",
    "topic": "rag-baseline",
    "sha": "918fa867018758db8a7209bd3f564868440710c5"
  },
  {
    "path": "daily/2026/10/2026-10-15-pilot-sources-and-scoring-rubric.md",
    "title": "补齐生成试跑来源与评分依据",
    "date": "2026-10-15",
    "topic": "rag-baseline",
    "sha": "59547dfd8c85a810c051b0418bddb143c633f6a9"
  },
  {
    "path": "daily/2026/10/2026-10-14-generation-contract-review-draft.md",
    "title": "固定生成协议与待审查问题集",
    "date": "2026-10-14",
    "topic": "rag-baseline",
    "sha": "1ff1973e30994d025a21f9054b3f687835e54319"
  },
  {
    "path": "daily/2026/10/2026-10-13-source-citation-checks.md",
    "title": "将原文引用检查接入共享检索项目",
    "date": "2026-10-13",
    "topic": "rag-baseline",
    "sha": "8354262de48706386b68678215ad025c39446208"
  },
  {
    "path": "daily/2026/10/2026-10-12-retrieval-ranking-diagnostic-cases.md",
    "title": "用诊断案例区分检索表示与排序",
    "date": "2026-10-12",
    "topic": "rag-baseline",
    "sha": "92005c55b06f1ccfafc389d2d3dd233f05a044e7"
  },
  {
    "path": "daily/2026/10/2026-10-11-reusable-retrieval-baseline.md",
    "title": "将文本检索练习整理为共享基线",
    "date": "2026-10-11",
    "topic": "rag-baseline",
    "sha": "bf584d04e2848b93cafe70cc680af4c9c791f98a"
  },
  {
    "path": "daily/2026/10/2026-10-10-chinese-tokenization-bm25-experiment.md",
    "title": "中文文本检索与 BM25 对照实验",
    "date": "2026-10-10",
    "topic": "rag-baseline",
    "sha": "1fbc21dc4294a360be8740fcc7e59327146bdb05"
  },
  {
    "path": "daily/2026/10/2026-10-09-offline-rag-retrieval-evidence-experiment.md",
    "title": "最小离线 RAG 检索与证据实验",
    "date": "2026-10-09",
    "topic": "rag-baseline",
    "sha": "870d93d83416094e24a937dc16cceddc922f19ba"
  },
  {
    "path": "daily/2026/10/2026-10-08-rag-end-to-end-acceptance-review.md",
    "title": "RAG 工程端到端复盘与统一验收",
    "date": "2026-10-08",
    "topic": "rag",
    "sha": "079838154f4d6df247c74f51e4a077d7203b3471"
  },
  {
    "path": "daily/2026/10/2026-10-07-rag-admission-overload-protection.md",
    "title": "RAG 流量控制与过载保护",
    "date": "2026-10-07",
    "topic": "rag",
    "sha": "0c9b31fd9e73ab588c4ae47d053ad19827a435f4"
  },
  {
    "path": "daily/2026/10/2026-10-06-rag-deadlines-retries-fallbacks.md",
    "title": "RAG 超时预算与降级策略",
    "date": "2026-10-06",
    "topic": "rag",
    "sha": "b51c7f54473f63a8cf16d3a7577483b060a6ab5c"
  },
  {
    "path": "daily/2026/10/2026-10-05-rag-observability-trace-diagnostics.md",
    "title": "RAG 可观测性与故障定位",
    "date": "2026-10-05",
    "topic": "rag",
    "sha": "d7fb2a4b63ee45ff82a5678ea90811b661212b5f"
  },
  {
    "path": "daily/2026/10/2026-10-04-rag-incremental-index-publication.md",
    "title": "RAG 增量索引与版本发布",
    "date": "2026-10-04",
    "topic": "rag",
    "sha": "5e40ab0e7412d795ac9404d39fef8ce912ec77c0"
  },
  {
    "path": "daily/2026/10/2026-10-03-rag-cache-invalidation.md",
    "title": "RAG 缓存与失效策略",
    "date": "2026-10-03",
    "topic": "rag",
    "sha": "2227d936d2d0604edba8c3127f3355c1bef3b375"
  },
  {
    "path": "daily/2026/10/2026-10-02-rag-prompt-injection-trust-boundaries.md",
    "title": "RAG 提示注入与信任边界",
    "date": "2026-10-02",
    "topic": "rag",
    "sha": "d8665a52ba5c15cf77eee5930f3935c86779836a"
  },
  {
    "path": "daily/2026/10/2026-10-01-long-context-evidence-compression.md",
    "title": "长上下文与上下文压缩",
    "date": "2026-10-01",
    "topic": "rag",
    "sha": "1d6eece439902a87bb95de296e3358c4c062a3fb"
  },
  {
    "path": "daily/2026/09/2026-09-30-rag-evaluation-regression-tests.md",
    "title": "RAG 端到端评估与回归测试",
    "date": "2026-09-30",
    "topic": "rag",
    "sha": "2667f1d8146603ccdfb5a1576e43be7ed5dffcaf"
  },
  {
    "path": "daily/2026/09/2026-09-29-query-rewriting-multi-hop-retrieval.md",
    "title": "查询改写与多跳检索——意图保留、证据依赖和停止条件",
    "date": "2026-09-29",
    "topic": "rag",
    "sha": "c7758e6a62eef3d23dc7ebfac7ff8b3ad4a99f25"
  },
  {
    "path": "daily/2026/09/2026-09-28-retrieval-ranking-bm25-rrf-evaluation.md",
    "title": "检索排序——BM25、向量检索、RRF 与评估",
    "date": "2026-09-28",
    "topic": "rag",
    "sha": "f5512df110ce5e66cb331668d65536f495f3729e"
  },
  {
    "path": "daily/2026/09/2026-09-27-rag-retrieval-evidence-citations.md",
    "title": "检索增强生成——检索、证据组织与引用核验",
    "date": "2026-09-27",
    "topic": "rag",
    "sha": "c3bba616e1cc2d6fca4ca4ad46289c45c56d2499"
  },
  {
    "path": "daily/2026/09/2026-09-26-reliable-tool-execution-idempotency.md",
    "title": "工具调用的可靠执行——权限、幂等键、重试与结果回传",
    "date": "2026-09-26",
    "topic": "inference-tools",
    "sha": "08d544460ef9eddb6f89a13b56cec3775864a9ce"
  },
  {
    "path": "daily/2026/09/2026-09-25-structured-output-constrained-decoding.md",
    "title": "结构化输出与约束解码——Schema、语法状态和 Token Mask",
    "date": "2026-09-25",
    "topic": "inference-tools",
    "sha": "a226a419e5c19b3fe66fca2c328d0dd55ac442ef"
  },
  {
    "path": "daily/2026/09/2026-09-24-speculative-decoding-rejection-sampling.md",
    "title": "投机解码——草稿、目标验证与拒绝采样",
    "date": "2026-09-24",
    "topic": "inference-tools",
    "sha": "76bb2ae9e4fdde5251286b7c5da52c02fe17502c"
  },
  {
    "path": "daily/2026/09/2026-09-23-inference-weight-kv-quantization.md",
    "title": "推理量化——权重、KV Cache、Scale 与质量验收",
    "date": "2026-09-23",
    "topic": "inference-tools",
    "sha": "3d2694edc8d58a7ef1f3a0c69e9c0cf899656bba"
  },
  {
    "path": "daily/2026/09/2026-09-22-paged-attention-kv-block-management.md",
    "title": "PagedAttention 与 KV 块管理——映射、共享、写时复制和释放",
    "date": "2026-09-22",
    "topic": "inference-tools",
    "sha": "3f14e7665d6be3e30d3636c84365464f57cc716a"
  },
  {
    "path": "daily/2026/09/2026-09-21-continuous-batching-request-scheduling.md",
    "title": "连续批处理与请求调度——Prefill、Decode 和 KV 容量",
    "date": "2026-09-21",
    "topic": "inference-tools",
    "sha": "d13b69dfaade30ba6d01c8b8c87e9bf2ed9a910f"
  },
  {
    "path": "daily/2026/09/2026-09-20-inference-serving-acceptance.md",
    "title": "推理部署验收——延迟、吞吐、显存与失败率",
    "date": "2026-09-20",
    "topic": "inference-tools",
    "sha": "e0bced16a34d940eab1a888371e0a5cc97dbaa90"
  },
  {
    "path": "daily/2026/09/2026-09-18-experiment-tracking-reproducible-reports.md",
    "title": "实验追踪与可复现报告——Run Manifest、内容指纹与结果重算",
    "date": "2026-09-18",
    "topic": "evaluation-experiments",
    "sha": "3721a55eae3893a21daf25b891a055e6a5057699"
  },
  {
    "path": "daily/2026/09/2026-09-17-error-analysis-ablation-experiments.md",
    "title": "错误分析与消融实验——从失败案例到可检验的改进假设",
    "date": "2026-09-17",
    "topic": "evaluation-experiments",
    "sha": "46b1e801d21c906373668ebb0cee20d3d1950a0f"
  },
  {
    "path": "daily/2026/09/2026-09-16-paired-evaluation-group-bootstrap.md",
    "title": "评估结果的统计解释——配对比较、分组 Bootstrap 与选择偏差",
    "date": "2026-09-16",
    "topic": "evaluation-experiments",
    "sha": "ea5969a0f91174674bb14b12e56827bc76e6db6e"
  },
  {
    "path": "daily/2026/09/2026-09-15-small-model-experiment-design.md",
    "title": "小模型后训练实验设计——固定 Baseline、数据切分、一步训练与恢复对照",
    "date": "2026-09-15",
    "topic": "evaluation-experiments",
    "sha": "a4de0ce03ed7238f7e011f22978cb15a9aa7489f"
  },
  {
    "path": "daily/2026/09/2026-09-14-post-training-end-to-end-review.md",
    "title": "后训练链路复盘——SFT、DPO、PPO/GRPO 的统一实验协议与验收",
    "date": "2026-09-14",
    "topic": "post-training",
    "sha": "c7e8cadd158a7a470be5580df99c72ca87995d61"
  },
  {
    "path": "daily/2026/09/2026-09-11-verifiable-rewards-evaluator.md",
    "title": "可验证奖励与评估器工程——答案抽取、容差、失败分类与 Reward Hacking",
    "date": "2026-09-11",
    "topic": "post-training",
    "sha": "5689e22c9e33c03fa17405aa126d83846148959d"
  },
  {
    "path": "daily/2026/09/2026-09-10-rl-rollout-engineering.md",
    "title": "RL Rollout 工程——权重同步、采样 Log Probability、异步队列与 Policy Staleness",
    "date": "2026-09-10",
    "topic": "post-training",
    "sha": "f48351c035b10a479d0f56af38b32e26f34d3e1e"
  },
  {
    "path": "daily/2026/09/2026-09-09-online-rl-ppo-grpo.md",
    "title": "在线强化学习后训练——Rollout、Advantage、PPO 与 GRPO",
    "date": "2026-09-09",
    "topic": "post-training",
    "sha": "136c0eb14636c81d5e3e8355cfd861dab532720b"
  },
  {
    "path": "daily/2026/09/2026-09-08-direct-preference-optimization.md",
    "title": "Direct Preference Optimization——偏好对、Reference Model、DPO Loss 与长度偏差",
    "date": "2026-09-08",
    "topic": "post-training",
    "sha": "aaccbd6175e47a9f8c43ba1cce661fe7296e70cc"
  },
  {
    "path": "daily/2026/09/2026-09-07-supervised-fine-tuning-chat-template-lora.md",
    "title": "Supervised Fine-Tuning——Chat Template、Assistant-only Loss、Packing 与 LoRA",
    "date": "2026-09-07",
    "topic": "post-training",
    "sha": "3d1b97c873b3545dd778ffa8a9d956aad605599d"
  },
  {
    "path": "daily/2026/09/2026-09-04-checkpoint-evaluation-harness.md",
    "title": "Checkpoint 评估——Validation Loss、任务指标、Calibration 与 Evaluation Harness",
    "date": "2026-09-04",
    "topic": "evaluation-experiments",
    "sha": "d5cb9d3edaf6ef1f5fa4a2f7a230bce29171da19"
  },
  {
    "path": "daily/2026/09/2026-09-03-training-instability-loss-spike-nan-recovery.md",
    "title": "训练异常诊断——Loss Spike、梯度范数、NaN/Inf 与 Checkpoint Rollback",
    "date": "2026-09-03",
    "topic": "training-engineering",
    "sha": "9650602c770c0d8b62a5c158ea0bdde6236c88eb"
  },
  {
    "path": "daily/2026/09/2026-09-02-data-quality-dedup-contamination.md",
    "title": "训练数据治理——质量过滤、去重、污染检测、Provenance 与数据混合",
    "date": "2026-09-02",
    "topic": "training-engineering",
    "sha": "6b35f71f60316346eb1b051ff935f040fa152210"
  },
  {
    "path": "daily/2026/09/2026-09-01-training-data-pipeline.md",
    "title": "训练数据流水线——Packing、Shuffling、Prefetch 与可恢复采样",
    "date": "2026-09-01",
    "topic": "training-engineering",
    "sha": "58988f55b082529eda66862bb4e2fd7408181453"
  },
  {
    "path": "daily/2026/08/2026-08-31-training-performance-roofline-mfu.md",
    "title": "训练性能诊断——FLOPs、MFU、Roofline 与 Profiling",
    "date": "2026-08-31",
    "topic": "training-engineering",
    "sha": "cea3a6c767a0791b62601f41666a4c06ed55ab3a"
  },
  {
    "path": "daily/2026/08/2026-08-28-distributed-parallelism-collectives.md",
    "title": "大模型并行全景——DP、TP、PP、SP 与 EP",
    "date": "2026-08-28",
    "topic": "training-engineering",
    "sha": "9bfc5bb23c4c10618ceba309ef998564b46e1ad0"
  },
  {
    "path": "daily/2026/08/2026-08-27-training-memory-fsdp-zero.md",
    "title": "训练显存拆解——Activation Checkpointing、ZeRO 与 FSDP",
    "date": "2026-08-27",
    "topic": "training-engineering",
    "sha": "67b0142fe4132803544958d468b44452caa25cd4"
  },
  {
    "path": "daily/2026/08/2026-08-26-backprop-adamw-training-step.md",
    "title": "稳定训练一步——反向传播、AdamW、梯度裁剪与 Warmup",
    "date": "2026-08-26",
    "topic": "training-engineering",
    "sha": "eafb7b691b2efdd92ad45f8ed403c4c76c0a1f50"
  },
  {
    "path": "daily/2026/08/2026-08-25-next-token-training.md",
    "title": "语言模型训练目标——Label Shift、Cross-Entropy 与 Perplexity",
    "date": "2026-08-25",
    "topic": "training-engineering",
    "sha": "37b6dad66a4afa35f2c06a9c7372beb0f4adae7e"
  },
  {
    "path": "daily/2026/08/2026-08-24-logits-sampling.md",
    "title": "从 Logits 到 Token——Temperature、Top-k 与 Top-p",
    "date": "2026-08-24",
    "topic": "transformer-foundations",
    "sha": "a826adc02f5a9b77a8bec04ca1dbbee12c6700e7"
  },
  {
    "path": "daily/2026/08/2026-08-18-kv-cache-mqa-gqa.md",
    "title": "KV Cache——从显存公式到 MQA 与 GQA",
    "date": "2026-08-18",
    "topic": "transformer-foundations",
    "sha": "d6aace4c8434c15a1a38eaffcdd9ea99321303fd"
  },
  {
    "path": "daily/2026/08/2026-08-12-transformer-decoder-block.md",
    "title": "Transformer 解码器块——串起完整前向传播",
    "date": "2026-08-12",
    "topic": "transformer-foundations",
    "sha": "79145d2b5338ec41f66cf0a3c10065096ca509d9"
  },
  {
    "path": "daily/2026/08/2026-08-11-rope.md",
    "title": "RoPE——用旋转编码相对位置",
    "date": "2026-08-11",
    "topic": "transformer-foundations",
    "sha": "4e976ddf23d5e0388102643c989993c09aab1745"
  },
  {
    "path": "daily/2026/08/2026-08-10-positional-encoding.md",
    "title": "位置编码——让 Attention 理解顺序",
    "date": "2026-08-10",
    "topic": "transformer-foundations",
    "sha": "e4b3b5f175dc351db548ab17f4f2239d91a7f01d"
  },
  {
    "path": "daily/2026/08/2026-08-05-multi-head-attention.md",
    "title": "Multi-Head Attention",
    "date": "2026-08-05",
    "topic": "transformer-foundations",
    "sha": "068bca97dc022c49dad851c30e303c58c62e4a69"
  },
  {
    "path": "daily/2026/08/2026-08-04-attention-implementation.md",
    "title": "Attention 从公式到最小实现",
    "date": "2026-08-04",
    "topic": "transformer-foundations",
    "sha": "a083af815e35a80cc977ec4f0f85e52e240dddc1"
  },
  {
    "path": "daily/2026/08/2026-08-03-attention.md",
    "title": "Attention（注意力机制）",
    "date": "2026-08-03",
    "topic": "transformer-foundations",
    "sha": "2f475c2480148f522ef773f3c973bd54d0859d80"
  }
];
const topicMap = new Map(topics.map(t=>[t.id,t]));
const subscribers = new Set();
const noteCache = new Map();
const libraries = new Map();
let index = SEED.map(e=>({...e}));
let loadedTree=SEED_REVISION;
let indexTime = 0, syncState = 'seed', syncPromise = null;
let preferences = {mode:'date',query:'',topic:'all'};
const enc = p=>p.split('/').map(encodeURIComponent).join('/');
const route = p=>'#learning/' + encodeURIComponent(p);
const dateOf = p=>(p.match(/(?:^|\/)(\d{4}-\d{2}-\d{2})/)||[])[1]||'';
const validPath = p=>typeof p==='string'&&practicePath.test(p)||validStudy.has(p)||typeof p==='string' && p.length<600 && /^(daily|topics)\/[\w\u0080-\uffff/ .()-]+\.md$/i.test(p) && !p.split('/').some(s=>s==='..'||s==='.'||!s);
const validDaily = p=>validPath(p)&&/^daily\/\d{4}\/\d{2}\/\d{4}-\d{2}-\d{2}[^/]*\.md$/i.test(p);
const titleOf = p=>p.split('/').pop().replace(/\.md$/i,'').replace(/^\d{4}-\d{2}-\d{2}-?/,'').replace(/-/g,' ');
const label = (id,lang)=>topicMap.get(id)?.[lang]||(lang==='en'?'Other notes':'其他记录');
const fallbackRules = [
  ['rag',/rag|retriev|bm25|rrf|multi-hop|citation|evidence|检索|引用|证据|长上下文|上下文压缩/i],
  ['inference-tools',/inference|serving|continuous-batching|paged-attention|speculative-decoding|constrained-decoding|structured-output|tool-execution|推理|投机解码|工具调用|结构化输出/i],
  ['post-training',/post-training|fine-tun|lora|preference|dpo|ppo|grpo|rollout|verifiable-reward|后训练|偏好|强化学习|奖励/i],
  ['evaluation-experiments',/evaluation|experiment|bootstrap|ablation|error-analysis|reproducib|checkpoint-evaluation|评估|实验|消融|统计解释|可复现/i],
  ['training-engineering',/train|adamw|backprop|fsdp|zero|distributed|roofline|data-quality|dedup|训练|并行|数据治理|数据流水线/i],
  ['transformer-foundations',/transformer|attention|rope|position|kv-cache|mqa|gqa|logits|sampling|位置编码|采样|解码器/i]
];
function guessTopic(entry,membership) {
  const explicit=[entry.topic,entry.category].find(v=>topicMap.has(v));
  return explicit || membership?.get(entry.path) || fallbackRules.find(([,re])=>re.test(entry.path+' '+entry.title))?.[0] || 'other';
}
function cleanEntries(entries) {
  const unique=new Map();
  for(const e of entries) {
    if(!e||!validDaily(e.path)||typeof e.title!=='string'||e.title.length>600) continue;
    unique.set(e.path,{path:e.path,title:e.title,date:dateOf(e.path),topic:topicMap.has(e.topic)?e.topic:guessTopic(e),sha:/^[a-f0-9]{40}$/.test(e.sha||'')?e.sha:''});
  }
  return [...unique.values()].sort((a,b)=>b.date.localeCompare(a.date)||a.path.localeCompare(b.path));
}
try {
  const saved=JSON.parse(localStorage.getItem(CACHE_KEY)||'null');
  if(saved?.revision===SEED_REVISION&&Array.isArray(saved.entries)&&saved.entries.length&&Number.isFinite(saved.time)) {
    applyDirectory(saved.studies,saved.chapters);
    const clean=cleanEntries(saved.entries);
    if(clean.length){
      index=clean;
      indexTime=saved.time;
      loadedTree=saved.tree||null;
      syncState='cached';
    }
  }
} catch {}
try {
  const pref=JSON.parse(localStorage.getItem(PREF_KEY)||'null');
  if(pref) preferences={mode:pref.mode==='topic'?'topic':'date',query:typeof pref.query==='string'?pref.query.slice(0,200):'',topic:topicMap.has(pref.topic)||pref.topic==='other'?pref.topic:'all'};
} catch {}
function rememberPreferences() {
  try {localStorage.setItem(PREF_KEY,JSON.stringify(preferences));} catch {}
}
function notify() {for(const fn of subscribers) fn();}
function element(tag,className,text) {
  const node=document.createElement(tag);
  if(className)node.className=className;
  if(text!==undefined)node.textContent=text;
  return node;
}
function button(text,className='button button-secondary') {
  const node=element('button',className,text);node.type='button';return node;
}
function external(text,url,className='text-link') {
  const node=element('a',className,text);node.href=url;node.target='_blank';node.rel='noopener noreferrer';return node;
}
async function request(url,json=false,signal,timeout=14000,allowApi=true) {
  const controller=new AbortController();
  const abort=()=>controller.abort();
  if(signal?.aborted)controller.abort();else signal?.addEventListener('abort',abort,{once:true});
  const timer=setTimeout(abort,timeout);
  try {
    const options={signal:controller.signal,credentials:'omit',cache:'no-cache'};
    let response;
    try {
      response=await fetch(url,options);
    } catch(error) {
      if(!allowApi||controller.signal.aborted||!url.startsWith(RAW))throw error;
    }
    if(allowApi&&url.startsWith(RAW) && (!response || response.status>=500 || response.status===429)){
      const path=url.slice(RAW.length).split('?')[0];
      response=await fetch('https://api.github.com/repos/'+REPO+'/contents/'+path+'?ref=main',{
        ...options,headers:{Accept:'application/vnd.github.raw+json'}
      });
    }
    if(!response.ok)throw Object.assign(new Error('HTTP '+response.status),{status:response.status});
    const content=await response.text();
    if(content.length>8000000)throw new Error('Response too large');
    return json?JSON.parse(content):content;
  } finally {clearTimeout(timer);signal?.removeEventListener('abort',abort);}
}
// Keep public reading copies separate from the index. Only live responses update the index.
const BODY_STORE = 'evren-public-notes-v1';
const copyKey=path=>RAW+enc(path)+(validStudy.has(path)||path.startsWith('topics/')?'?bundle='+SEED_REVISION:'');
const MAX_NOTE_LENGTH = 700000;
function readable(text) {
  return typeof text==='string' && text.length<=MAX_NOTE_LENGTH && text.trim().length>0 &&
    !/^\s*(?:<!doctype\s+html|<html\b|<head\b|<body\b|\{\s*"(?:message|error|encoding)"\s*:)/i.test(text);
}
async function saveReadingCopy(path,content) {
  if(!validPath(path)||!readable(content))return;
  try {
    const store=await caches.open(BODY_STORE);
    const key=copyKey(path);
    await store.put(key,new Response(readerText(content),{
      headers:{'Content-Type':'text/plain;charset=utf-8','X-Saved-On':new Date().toISOString().slice(0,10)}
    }));
    const keys=await store.keys();
    await Promise.all(keys.slice(0,Math.max(0,keys.length-36)).map(k=>store.delete(k)));
  }catch{} // Storage may be unavailable in private browsing.
}
async function readingCopy(path,signal) {
  try {
    const saved=await (await caches.open(BODY_STORE)).match(copyKey(path));
    if(saved){
      const content=await saved.text(),savedOn=saved.headers.get('X-Saved-On');
      if(readable(content)&&savedOn)return {content,savedOn};
    }
  }catch{}
  if(signal.aborted||!(SEED.some(n=>n.path===path&&n.topic==='industrial-data-analyst')||validStudy.has(path)||path==='topics/README.md'||path==='topics/foundations.md'))return null;
  // Bundled public guides cover a first visit when both GitHub endpoints fail.
  const bundle=await request('/assets/portfolio/reading-copies.json?v=prism-72',true,signal,4500);
  const content=bundle.docs?.[path];
  if(bundle.revision===SEED_REVISION && readable(content))return {content,savedOn:bundle.date};
  return null;
}
async function readNote(path,revision,signal) {
  const url=RAW+enc(path)+(revision?'?v='+encodeURIComponent(revision):'');
  try {
    const content=await request(url,false,signal,6000);
    if(!readable(content))throw new Error('Invalid Markdown response');
    if(!signal.aborted)void saveReadingCopy(path,content);
    return {content};
  }catch(error){
    if(signal.aborted)throw error;
    if(error.status===404||error.status===410){
      try{await (await caches.open(BODY_STORE)).delete(copyKey(path));}catch{}
      throw error;
    }
    const copy=await readingCopy(path,signal);
    if(!copy||signal.aborted)throw error;
    return copy;
  }
}
function topicMembership(markdown,file,allowed) {
  const result=[];
  let group=null;
  for(const line of markdown.replace(/\r\n?/g,'\n').split('\n')){
    if(/^##\s+/.test(line)){
      const chapter=line.replace(/^##\s+/,'').trim();
      group=file===sources[0]?topics[foundationChapters.indexOf(chapter)]:chapter==='实验索引'?studies.find(p=>file===primary(p)):null;
    }
    if(!group)continue;
    for(const match of line.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)){
      try{
        const url=new URL(match[2],'https://notes.invalid/'+file);
        if(url.origin!=='https://notes.invalid')continue;
        const path=decodeURIComponent(url.pathname.slice(1));
        if(allowed.has(path))result.push({path,topic:group.id,title:match[1]});
      }catch{}
    }
  }
  return result;
}
// Render the bundled catalog immediately. The published README is already a
// complete manifest, so checking for additions costs one static request.
// Reserve the GitHub tree API for a manual rebuild (including removals).
function markdownIndex(text) {
  const names=new Map(),pages=new Set();
  for(const [,label,href] of text.matchAll(/\[([^\]]+)\]\(([^)\s#]+\.md)(?:#[^)\s]+)?\)/g)){
    try {
      const path=decodeURIComponent(href.replace(/^\.\//,''));
      if(validDaily(path))names.set(path,label);
      if(practicePath.test(path))pages.add(path);
    }catch{}
  }
  return {names,pages};
}
function persistIndex(){
  indexTime=Date.now();
  try{localStorage.setItem(CACHE_KEY,JSON.stringify({time:indexTime,entries:index,tree:loadedTree,revision:SEED_REVISION,studies,chapters:foundationChapters}));}catch{}
}
async function syncIndex(force=false) {
  if(syncPromise){
    if(force&&syncState!=='loading'){await syncPromise;return syncIndex(true);}
    return syncPromise;
  }
  if(!force&&Date.now()-indexTime<TTL)return;
  if(force){syncState='loading';notify();}
  syncPromise=(async()=>{
    let changed=force;
    try{
      const read=path=>request(RAW+enc(path),false,undefined,6000,force);
      const previous=new Map(index.map(entry=>[entry.path,entry]));
      const tree=force?await request('https://api.github.com/repos/'+REPO+'/git/trees/main?recursive=1',true):null;
      const root=await read('README.md');
      const {names,pages}=markdownIndex(root);
      if(!names.size)throw new Error('Empty manifest');
      let files;
      if(force){
        if(!Array.isArray(tree.tree)||tree.truncated){syncState='partial';return;}
        const blobs=tree.tree.filter(e=>e.type==='blob'&&/^100(644|755)$/.test(e.mode));
        files=blobs.filter(e=>validDaily(e.path));
        if(!files.length){syncState='partial';return;}
        pages.clear();
        for(const e of blobs)if(practicePath.test(e.path))pages.add(e.path);
      }else{
        // The README can lag behind a manual refresh. Never remove an entry
        // automatically or overwrite a locally known overview with a stale link.
        // A project can gain an overview or an engineering report after its last daily note.
        // Compare the selected files so an unused README does not trigger a refresh every time.
        const known=new Set(studies.flatMap(p=>[primary(p),overviewPage(p)]).filter(Boolean));
        for(const path of known)pages.add(path);
        if(![...names].some(([path,title])=>previous.get(path)?.title!==title)&&
           !catalog(pages,'').some(p=>!known.has(primary(p))||(overviewPage(p)&&!known.has(overviewPage(p))))){
          persistIndex();return;
        }
        files=[...new Set([...previous.keys(),...names.keys()])].map(path=>({path,sha:previous.get(path)?.sha}));
      }
      const guide=await read('topics/README.md');
      void saveReadingCopy('topics/README.md',guide);
      const rows=catalog(pages,guide);
      const docs=[sources[0],...rows.map(primary)];
      const requests=[];
      for(let i=0;i<docs.length;i+=2){
        requests.push(...await Promise.allSettled(docs.slice(i,i+2).map(read)));
      }
      if(!rows.length||requests.some(r=>r.status!=='fulfilled'||!readable(r.value))){
        if(force)syncState='partial';
        return;
      }
      const allowed=new Set(files.map(e=>e.path)),membership=new Map();
      guideSources(rows,requests);
      for(const [i,file] of docs.entries()){
        const text=requests[i].value;
        void saveReadingCopy(file,text);
        for(const item of topicMembership(text,file,allowed)){
          if(!membership.has(item.path))membership.set(item.path,item.topic);
          if(!names.has(item.path))names.set(item.path,item.title);
        }
      }
      index=cleanEntries(files.map(e=>{
        const prior=previous.get(e.path);
        const entry={path:e.path,title:names.get(e.path)||prior?.title||titleOf(e.path),sha:e.sha};
        return {...entry,topic:membership.get(e.path)||prior?.topic||guessTopic(entry)};
      }));
      noteCache.clear();
      loadedTree=tree?.sha||null;
      syncState='ready';changed=true;
      persistIndex();
    }catch{if(force)syncState='error';}
    finally{syncPromise=null;if(changed)notify();}
  })();
  return syncPromise;
}
let queued=false;
function checkForUpdates(){
  if(queued||syncPromise||Date.now()-indexTime<TTL)return;
  queued=true;
  const check=()=>{queued=false;if(subscribers.size)void syncIndex();};
  if(window.requestIdleCallback)window.requestIdleCallback(check,{timeout:4800});
  else setTimeout(check,1800);
}
export function subscribeNotes(listener) {
  if(typeof listener!=='function')return ()=>{};
  subscribers.add(listener);
  listener();
  checkForUpdates();
  return ()=>subscribers.delete(listener);
}
export function getLatestNotes(limit=3) {
  return index.slice(0,Math.max(0,Math.min(20,limit))).map(e=>({...e}));
}
function loadScript(url,test) {
  if(test())return Promise.resolve();
  if(libraries.has(url))return libraries.get(url);
  const promise=new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    const timer=setTimeout(()=>{script.remove();reject(new Error('Library timeout'));},12000);
    script.src=url;script.crossOrigin='anonymous';
    script.onload=()=>{clearTimeout(timer);test()?resolve():reject(new Error('Library unavailable'));};
    script.onerror=()=>{clearTimeout(timer);script.remove();reject(new Error('Library unavailable'));};
    document.head.append(script);
  }).catch(error=>{libraries.delete(url);throw error;});
  libraries.set(url,promise);return promise;
}
async function markdown() {
  try {
    await loadScript('https://cdn.jsdelivr.net/npm/markdown-it@15.0.1/dist/browser/markdown-it.umd.min.js',()=>typeof window.markdownit==='function');
    return window.markdownit({html:false,linkify:false,typographer:false,breaks:false});
  } catch {return null;}
}
async function renderMath(body,current) {
  const text=body.textContent||'';
  if(!body.querySelector('code.language-math')&&!/\$\$|\\\(|\\\[|\$[^$\n]+\$/.test(text))return;
  try {
    if(!document.getElementById('notes-katex-style')) {
      const link=element('link');link.id='notes-katex-style';link.rel='stylesheet';
      link.href='https://cdn.jsdelivr.net/npm/katex@0.16.22/dist/katex.min.css';document.head.append(link);
    }
    await loadScript('https://cdn.jsdelivr.net/npm/katex@0.16.22/dist/katex.min.js',()=>!!window.katex);
    if(!current())return;
    for(const code of body.querySelectorAll('code.language-math')){
      const box=element('div','note-equation');
      window.katex.render(code.textContent,box,{displayMode:true,throwOnError:false,trust:false,strict:'ignore',maxExpand:1000});
      (code.closest('.code-block')||code.parentElement).replaceWith(box);
    }
    // Existing notes also use $ + inline-code + $ around inline equations.
    for(const code of body.querySelectorAll('p code,li code,td code')){
      const before=code.previousSibling,after=code.nextSibling;
      if(before?.nodeType!==3||after?.nodeType!==3||!before.nodeValue.endsWith('$')||!after.nodeValue.startsWith('$'))continue;
      const box=element('span');
      window.katex.render(code.textContent,box,{throwOnError:false,trust:false,strict:'ignore',maxExpand:1000});
      before.nodeValue=before.nodeValue.slice(0,-1);after.nodeValue=after.nodeValue.slice(1);code.replaceWith(box);
    }
    await loadScript('https://cdn.jsdelivr.net/npm/katex@0.16.22/dist/contrib/auto-render.min.js',()=>typeof window.renderMathInElement==='function');
    if(current())window.renderMathInElement(body,{delimiters:[{left:'$$',right:'$$',display:true},{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false},{left:'$',right:'$',display:false}],throwOnError:false,trust:false,strict:'ignore',maxExpand:1000,ignoredTags:['script','noscript','style','textarea','pre','code','option'],ignoredClasses:['katex','note-equation']});
  } catch {}
}
function translate(lang,zh,en){return lang==='en'?en:zh;}
function normalizedSearch(value){return value.normalize('NFKC').toLocaleLowerCase().trim();}
// Indexed by source path so future syncs and reordering cannot mislabel new notes.
const translatedSeed = [
  "Holdout evaluation and release criteria for an industrial data assistant",
  "Tool calls and read-only queries for industrial data analysis",
  "Evaluating the industrial data assistant’s text-to-SQL baseline on the development set",
  "Testing a chart LoRA by moving one data point",
  "Handling missing fields in Chinese notice extraction with LoRA and testing on held-out data",
  "Offline RAG with dated sources, citations and abstention",
  "Reading dense axes and small differences with joint training",
  "Chart LoRA on unlabeled values and color changes",
  "Testing chart transfer across scales and unseen series",
  "Seven chart checks and a closer look at adjacent values",
  "How tick density changes chart reading errors",
  "Tracing a regression in chart subtraction",
  "Retesting Chinese chart understanding before release",
  "Interpolating between ticks and checking differences in code",
  "How value labels affect chart arithmetic",
  "A local baseline for Chinese bar and line charts",
  "Evaluating and packaging a QLoRA extraction model",
  "Checking individual citations and unanswered questions",
  "Reproducing abstention behavior across batches",
  "A BM25 baseline for manual retrieval and citation checks",
  "Field definitions, grouped splits and a Qwen3-4B baseline",
  "Testing one QLoRA step and a clean reload for intent routing",
  "Freezing the routing dataset and a 4-bit baseline",
  "Checking strict JSON scoring for intent classification",
  "Capacity and overload recovery in local inference",
  "How a queue drains after traffic subsides",
  "Bounding queues and admissions during bursts",
  "Narrowing down a sustainable request rate",
  "The first HTTP response from a local model",
  "DPO on a development set and fixed regression cases",
  "Three DPO steps and an adapter reload",
  "Checking four log probabilities and the initial DPO loss",
  "Building and validating preference pairs",
  "Where KV caching affects location extraction",
  "Finding the first divergence in a missed place name",
  "Swapping clause order to test location extraction",
  "Uncertain dates and missing locations",
  "Retesting locations in headline-style notices",
  "Checking uncertain dates and missing places across sources",
  "The first divergent token in a missed location",
  "Checking times and locations across templates",
  "Diagnosing missing times in one source",
  "Comparing location names at a fixed training budget",
  "Paired examples and boundary cases for location extraction",
  "Training budgets and a regression in fit",
  "Token-level diagnostics on training examples",
  "Two training runs on corrected data",
  "Grouping corrected data and recording a baseline",
  "Checking missing fields in unfamiliar wording",
  "Testing prompt variants for omitted fields",
  "Can a training run resume exactly after interruption?",
  "A minimal contrast for missing locations",
  "Freezing annotation rules for an open audit",
  "Comparing edge cases under a fixed budget",
  "First LoRA training run and Hugging Face sync",
  "Rechecking date regressions before fine-tuning",
  "When citation hints hurt date selection",
  "Isolating the effect of a citation sufficiency prompt",
  "Verifying dated sources with a five-question baseline",
  "Testing exceptions and insufficient evidence",
  "A first local generation test with Ollama",
  "Adding sources and scoring criteria to a trial run",
  "Fixing the generation protocol and review set",
  "Adding source checks to a shared retrieval project",
  "Separating representation errors from ranking errors",
  "Turning retrieval exercises into a shared baseline",
  "Comparing Chinese text retrieval with BM25",
  "A minimal offline experiment in retrieval and evidence",
  "An end-to-end review of a RAG system",
  "Rate limits and overload protection for RAG",
  "Timeout budgets and fallbacks in RAG",
  "Observability and failure diagnosis in RAG",
  "Incremental indexing and versioned releases",
  "Caching and invalidation in RAG",
  "Prompt injection and trust boundaries in RAG",
  "Long contexts and context compression",
  "End-to-end RAG evaluation and regression testing",
  "Query rewriting and when to stop multi-hop retrieval",
  "Ranking with BM25, vectors and reciprocal rank fusion",
  "Organizing evidence and verifying citations in RAG",
  "Reliable tool calls, permissions and idempotent retries",
  "Structured outputs, grammars and token masks",
  "Draft models and verification in speculative decoding",
  "Quantizing weights and the KV cache",
  "PagedAttention and shared KV blocks",
  "Continuous batching and request scheduling",
  "Testing inference latency, throughput, memory and failures",
  "Tracking runs and reproducing experimental reports",
  "Turning error analysis into ablation experiments",
  "Paired comparisons, grouped bootstrap and selection bias",
  "Small-model experiments with a fixed baseline and restart tests",
  "Comparing SFT, DPO, PPO and GRPO under one protocol",
  "Verifiable rewards, evaluator tolerances and reward hacking",
  "RL rollout queues, weight sync and policy lag",
  "Online post-training with PPO and GRPO",
  "Preference pairs and length bias in DPO",
  "Supervised fine-tuning with packing and LoRA",
  "Checkpoint evaluation, calibration and task metrics",
  "Diagnosing loss spikes and rolling back checkpoints",
  "Filtering, deduplication and training data provenance",
  "Packing, prefetching and resumable sampling",
  "Profiling training with FLOPs, MFU and roofline analysis",
  "Data, tensor, pipeline, sequence and expert parallelism",
  "Training memory, activation checkpointing, ZeRO and FSDP",
  "One training step with AdamW, clipping and warmup",
  "Label shifts, cross-entropy and perplexity",
  "From logits to tokens with temperature, top-k and top-p",
  "KV cache memory, MQA and GQA",
  "A full forward pass through a Transformer decoder block",
  "How RoPE encodes relative position",
  "How positional encodings give attention a sense of order",
  "Multi-head attention",
  "From the attention equation to a minimal implementation",
  "An introduction to attention"
];
const englishTitles = new Map(SEED.map((note,i)=>[note.path,translatedSeed[i]]));
export function noteLabel(entry,lang){
  return lang==='en'?(englishTitles.get(entry.path)||entry.title):entry.title;
}

function languageBadge(){
  const badge=element('small','language-badge','ZH');
  badge.title='Full article in Chinese';
  return badge;
}
function renderNoteRow(entry,lang,topicVisible=true) {
  const row=element('a','note-row');row.href=route(entry.path);
  const date=element('time','note-date',entry.date);date.dateTime=entry.date;
  const title=element('span','note-title',noteLabel(entry,lang));
  if(lang==='en')title.append(' ',languageBadge());
  row.append(date,title);
  if(topicVisible)row.append(element('span','note-topic',label(entry.topic,lang)));
  const arrow=element('span','note-arrow');arrow.innerHTML=controlIcon('next',14);row.append(arrow);
  return row;
}
// Adapt machine-specific commands and links in the public reader, leaving the source intact.
function readerText(markdown){
  return markdown.replace(/&\s+['"][a-z]:[\\/][^'"\r\n]*[\\/]python(?:\d(?:\.\d+)?)?\.exe['"]/gi,'python')
    .replace(/^.*私有实验分支.*$/gm,line=>line.replace(/\[[\da-f]{7,40}\]\(https:\/\/huggingface\.co\/[^)\s]+\)/gi,'（需访问权限）'));
}
export function mountNotes({container,lang='zh',path='',readingBlock,onNavigate,onReady,resultTrace,mountArchive}) {
  lang=lang==='en'?'en':'zh';
  const t=(zh,en)=>translate(lang,zh,en);
  const navigate=typeof onNavigate==='function'?onNavigate:hash=>{location.hash=hash;};
  const controller=new AbortController();
  let disposed=false,readerVersion=0,guideView;
  const events={signal:controller.signal};
  container.replaceChildren();
  let normalizedPath=path||'';
  if(normalizedPath&&!validPath(normalizedPath)){try{normalizedPath=decodeURIComponent(normalizedPath);}catch{}}
  let [file,sectionID]=normalizedPath.split('#');
  normalizedPath=file;
  const header=element('header','page-heading');
  const sectionName=t('学习笔记','Learning notes');
  const title=element('h1','',sectionName);
  header.append(title);container.append(header);
  if(!normalizedPath){
    header.classList.add('map-heading');
    header.append(element('p','notes-language',t('按主题浏览论文笔记、代码实现和对照实验，也可以按日期查看更新。正文从 GitHub 同步。','Browse papers, implementations and experiments by topic or date. The full notes are in Chinese and sync from GitHub.')));
  }

  function cleanup(){
    disposed=true;readerVersion++;controller.abort();
    subscribers.delete(onIndexUpdate);
    guideView?.destroy();
  }
  let onIndexUpdate=()=>{};
  if(normalizedPath) {
    header.classList.add('reader-header');

    const back=element('a','reader-back text-link',t('返回笔记','Back to notes'));
    back.insertAdjacentHTML('afterbegin',controlIcon('previous',16));
    back.href='#learning';back.addEventListener('click',event=>{if(event.button===0&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){event.preventDefault();event.stopPropagation();navigate('#learning',{returnToList:true});}});
    header.prepend(back);
    const controls=element('div','notes-toolbar');
    const original=external(t('GitHub 原文 ↗','View on GitHub ↗'),GIT+enc(normalizedPath));
    const retry=button(t('重新加载','Retry'));
    controls.append(original);
    const readerStatus=element('p','notes-status');readerStatus.setAttribute('role','status');readerStatus.setAttribute('aria-live','polite');
    const toc=element('details','reader-toc');toc.hidden=true;
    const article=element('article','markdown-body');article.lang='zh-CN';article.setAttribute('aria-busy','true');
    container.append(controls,readerStatus,toc,article);
    if(!validPath(normalizedPath)){
      title.textContent=t('无法打开这篇笔记','This note cannot be opened');
      readerStatus.textContent=t('笔记地址无效，请返回列表选择。','The note address is invalid. Please choose a note from the list.');
      original.remove();article.setAttribute('aria-busy','false');return cleanup;
    }
    const entry=index.find(e=>e.path===normalizedPath);
    title.textContent=guideTitle(normalizedPath,lang)||(entry&&noteLabel(entry,lang))||topicMap.get(normalizedPath.replace(/^topics\/|\.md$/g,''))?.[lang]||titleOf(normalizedPath);
    if(lang==='en'){
      const study=studies.find(item=>normalizedPath.startsWith('practice/'+item.id+'/'));
      if(study)header.append(element('p','notes-language',study.description.en));
      original.prepend(languageBadge(),' ');
    }
    async function showNote(force=false) {
      const own=++readerVersion,current=()=>!disposed&&readerVersion===own;
      const revision=entry?.sha||loadedTree;
      const cacheId=normalizedPath+':'+(revision||'latest');
      if(force)noteCache.delete(cacheId);
      readerStatus.textContent=t('正在读取笔记…','Loading note…');
      article.setAttribute('aria-busy','true');article.replaceChildren();toc.replaceChildren();toc.hidden=true;retry.remove();
      try {
        const [{content,savedOn},md]=await Promise.all([
          !force&&noteCache.has(cacheId)?{content:noteCache.get(cacheId)}:readNote(normalizedPath,revision,controller.signal),
          markdown()
        ]);
        if(!current())return;
        if(!savedOn){
          noteCache.set(cacheId,content);
          if(noteCache.size>12)noteCache.delete(noteCache.keys().next().value);
        }
        if(!md){
          const pre=element('pre','note-raw',readerText(content));article.append(pre);
          readerStatus.textContent=t('排版组件暂不可用，已显示笔记原文。','Formatting is unavailable; the original note is shown below.');
        }else{
          const fragment=document.createElement('template');
          fragment.innerHTML=md.render(readerText(content));
          for(const image of fragment.content.querySelectorAll('img')){
            image.dataset.original=image.getAttribute('src')||'';
            image.removeAttribute('src');
          }
          article.replaceChildren(fragment.content);
          const firstHeading=article.querySelector('h1');
          if(firstHeading){
          const overview=normalizedPath.endsWith('/overview.md');
          if(overview&&lang==='en'){
            const question=element('p','lede',firstHeading.textContent);
            firstHeading.replaceWith(question);
          }else{
            if(overview||(!guideTitle(normalizedPath,lang)&&(lang!=='en'||!entry||!englishTitles.has(entry.path))))title.textContent=firstHeading.textContent;
            firstHeading.remove();
          }
        }
          readerStatus.textContent=entry?[entry.date,label(entry.topic,lang)].join(' · '):t('主题概览','Topic overview');
          prepareArticle(article,toc,normalizedPath,lang,navigate,current);
          // Only images preceding a linked heading can move its destination.
          const target=readingBlock?container.querySelector(readingBlock):sectionID&&document.getElementById('note-'+sectionID);
          if(target){
            const images=[...article.querySelectorAll('img')].filter(img=>
              !img.complete&&(img.compareDocumentPosition(target)&Node.DOCUMENT_POSITION_FOLLOWING));
            if(images.length){
              for(const img of images)img.loading='eager';
              let timer;
              await Promise.race([Promise.allSettled(images.map(img=>img.decode())),
                new Promise(resolve=>{timer=setTimeout(resolve,1600)})]);
              clearTimeout(timer);
              if(!current())return;
            }
          }
          renderMath(article,current);
        }
        if(!current())return;
        if(savedOn){
          readerStatus.textContent=t('暂时无法同步，正在显示 '+savedOn+' 的备份。','Sync unavailable. Showing a copy saved on '+savedOn+'.');
          controls.append(retry);
        }
      }catch(error){
        if(!current())return;
        readerStatus.textContent=t('暂时无法读取笔记。可以重试，或通过 GitHub 查看原文。','The note could not be loaded. Retry or read the original on GitHub.');
        controls.append(retry);
       }finally{if(current()){
        document.title=title.textContent+' · '+sectionName;
        article.setAttribute('aria-busy','false');if(typeof onReady==='function')requestAnimationFrame(()=>{if(current())onReady(sectionID?document.getElementById('note-'+sectionID):null);});}}
    }
    retry.addEventListener('click',()=>showNote(true),events);
    showNote();
    return cleanup;
  }

  // Use the same router for the reading guide, project links and note rows.
  container.addEventListener('click',event=>{
    const link=event.target.closest('a[href^="#learning/"]');
    if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();event.stopPropagation();navigate(link.getAttribute('href'));
  },events);
  const guide=element('section','study-guide');
  const paths=element('div','guide-paths');
  function openGuide(label,file,cls,mark=false){
    const link=element('a',cls,label);
    link.href=route(file);
    if(lang==='en'&&mark)link.append(' ',languageBadge());
    return link;
  }
  const head=openGuide(t('学习地图','Reading guide')+' ↗','topics/README.md','guide-lead',true);
  paths.append(head,openGuide(t('基础与方法','Foundations')+' ↗','topics/foundations.md','',true),openGuide(t('项目总览','All projects')+' ↗','practice/README.md','',true));
  const foldGuide=button(t('收起','Collapse'),'fold-section');
  foldGuide.setAttribute('aria-expanded','true');foldGuide.setAttribute('aria-controls','guide-projects');
  paths.append(foldGuide);guide.append(paths);
  const studiesGrid=element('div','reading-grid');studiesGrid.id='guide-projects';
  studiesGrid.setAttribute('role','group');
  studiesGrid.setAttribute('aria-label',t('大模型实验与评测','Applied LLM Benchmarks'));
  function renderGuide(){
    const nextGrid=document.createDocumentFragment();
    for(const [i,p] of studies.entries()){
      const row=element('article','reading-entry');
      const page=openGuide('',primary(p),'entry-lead');
      const heading=element('h2','',p[lang]);
      heading.prepend(element('small','',String(i+1).padStart(2,'0')));
      page.append(heading,element('p','',p.description[lang]));
      const related=element('div','related');
      const overview=overviewPage(p);
      if(overview)related.append(openGuide(t('项目概览','Overview')+' ↗',overview,''));
      if(p.indexed!==false)related.append(openGuide(t('实验索引','Experiment index')+' ↓',primary(p)+'#实验索引',''));
      if(p.id==='industrial-data-analyst')related.append(openGuide(t('六轮验收','Test results')+' ↗','practice/industrial-data-analyst/trials.md',''));
      if(!related.childElementCount)related.append(openGuide(t('项目笔记','Project notes')+' ↗',primary(p),''));
      if(lang==='en')related.append(languageBadge());
      row.append(page);
      if(resultTrace)row.insertAdjacentHTML('beforeend',resultTrace(p.id,t));
      (row.querySelector('.reading-controls')||row).append(related);
      row.dataset.studyKey=p.id;
      nextGrid.append(row);
    }
    if(guideView)guideView.reconcile(studiesGrid,nextGrid);
    else studiesGrid.replaceChildren(nextGrid);
  }
  renderGuide();guide.append(studiesGrid);container.append(guide);
  guideView=mountArchive?.(guide,t);
  const toolbar=element('div','notes-toolbar');
  const segmented=element('div','segmented');segmented.setAttribute('role','group');segmented.setAttribute('aria-label',t('笔记显示方式','Note view'));
  const dateButton=button(t('按日期','By date'),'');
  const topicButton=button(t('按主题','By topic'),'');
  segmented.append(dateButton,topicButton);
  const searchLabel=element('label','search-field');
  const search=element('input');search.type='search';search.placeholder=t('搜索标题和主题','Search titles and topics');search.setAttribute('aria-label',search.placeholder);search.value=preferences.query;search.maxLength=200;search.autocomplete='off';search.spellcheck=false;
  searchLabel.append(search);
  const select=element('select','topic-filter');select.setAttribute('aria-label',t('筛选主题','Filter by topic'));
  function renderTopics(){
    const available=new Set(index.map(entry=>entry.topic));
    const choices=[{id:'all',zh:'全部主题',en:'All topics'},...topics,{id:'other',zh:'其他记录',en:'Other notes'}];
    select.replaceChildren();
    for(const item of choices){
      if(item.id!=='all'&&!available.has(item.id))continue;
      const option=element('option','',item[lang]);
      option.value=item.id;
      select.append(option);
    }
    if(preferences.topic!=='all'&&!available.has(preferences.topic)){
      preferences.topic='all';
      rememberPreferences();
    }
    select.value=preferences.topic;
  }
  renderTopics();
  toolbar.append(segmented,searchLabel,select);
  const actions=element('div','notes-toolbar notes-actions');
  const refresh=button(t('同步更新','Refresh notes'));
  actions.append(external(t('GitHub 仓库 ↗','GitHub repository ↗'),'https://github.com/'+REPO),refresh);
  const status=element('p','notes-status');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
  const results=element('div','notes-results');
  const distribution=element('nav','note-map');
  distribution.setAttribute('aria-label',t('跳到月份或主题','Jump to a month or topic'));
  const access=element('div','note-access');access.append(status,actions);
  container.append(toolbar,distribution,access,results);

  function mapGroups(){
    const sections=Array.from(results.querySelectorAll('.topic-section'));
    const counts=sections.map(el=>Number(el.querySelector('.topic-count').textContent.trim()));
    const high=Math.max(1,...counts);
    distribution.classList.toggle('map-topics',preferences.mode==='topic');
    distribution.hidden=sections.length<2;
    distribution.replaceChildren();
    if(distribution.hidden)return;
    for(const [i,section] of sections.entries()){
      const value=counts[i],label=section.querySelector('h2').firstChild.textContent.trim();
      const b=button('','map-item');
      b.title=label+t('，共 '+value+' 篇',' · '+value+(value===1?' note':' notes'));
      b.setAttribute('aria-label',b.title);
      b.style.setProperty('--portion',(100*value/high)+'%');
      b.append(element('span','map-label',label),element('i','map-fill'),element('strong','map-count',String(value)));
      b.onclick=()=>{
        const h=section.querySelector('h2');h.tabIndex=-1;h.focus({preventScroll:true});
        section.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
      };
      distribution.append(b);
    }
  }

  function filteredEntries(){
    const query=normalizedSearch(preferences.query);
    return index.filter(entry=>(preferences.topic==='all'||entry.topic===preferences.topic)&&(!query||normalizedSearch(entry.title+' '+noteLabel(entry,'en')+' '+entry.path+' '+label(entry.topic,'zh')+' '+label(entry.topic,'en')).includes(query)));
  }
  function renderStatus(count) {
    refresh.disabled=syncState==='loading';
    let syncLabel='';
    if(syncState==='loading')syncLabel=t('正在同步…','Syncing…');
    else if(syncState==='error')syncLabel=t('暂时无法同步，当前显示已保存的目录','Could not refresh the index. Showing the saved version.');
    else if(syncState==='partial')syncLabel=t('本次同步的目录不完整，当前显示上次保存的版本','The new index is incomplete. Showing the saved version.');
    else if(indexTime)syncLabel=t('最近同步 ','Last synced ')+new Date(indexTime).toLocaleString(lang==='en'?'en-US':'zh-CN',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'});
    else syncLabel=t('最近更新 ','Latest entry ')+index[0].date;
    const quantity=count===index.length?t(index.length+' 篇笔记',index.length+' notes'):t(count+' / '+index.length+' 篇笔记',count+' of '+index.length+' notes');
    status.textContent=quantity+' · '+syncLabel;
  }
  function groupHeading(text,count,topic){
    const header=element('div','topic-header');
    const heading=element('h2','',text);
    heading.append(element('span','topic-count',' '+count));
    header.append(heading);
    if(topic){
      const link=element('a','text-link',t('主题概览 ↗','Topic overview ↗'));link.href=route(topicPage(topic));
      header.append(link);
    }
    return header;
  }
  function renderResults(){
    if(disposed)return;
    dateButton.setAttribute('aria-pressed',String(preferences.mode==='date'));
    topicButton.setAttribute('aria-pressed',String(preferences.mode==='topic'));
    dateButton.classList.toggle('active',preferences.mode==='date');
    topicButton.classList.toggle('active',preferences.mode==='topic');
    const entries=filteredEntries();const frag=document.createDocumentFragment();
    if(!entries.length){
      const empty=element('div','notes-empty');empty.append(element('h2','',t('没有找到匹配的笔记','No matching notes')),element('p','',t('试试其他关键词，或重置筛选。','Try another keyword or reset the filters.')));
      const clear=button(t('重置筛选','Reset filters'));
      clear.addEventListener('click',()=>{preferences.query='';preferences.topic='all';search.value='';select.value='all';rememberPreferences();renderResults();search.focus();});
      empty.append(clear);frag.append(empty);
    }else if(preferences.mode==='date'){
      const groups=new Map();
      for(const entry of entries){const month=entry.date.slice(0,7);if(!groups.has(month))groups.set(month,[]);groups.get(month).push(entry);}
      for(const [month,items]of groups){
        const section=element('section','topic-section date-section');section.dataset.month=month;
        const [year,number]=month.split('-').map(Number);
        const monthTitle=lang==='en'?new Intl.DateTimeFormat('en-US',{year:'numeric',month:'long',timeZone:'UTC'}).format(new Date(Date.UTC(year,number-1,1))):year+' 年 '+number+' 月';
        section.append(groupHeading(monthTitle,items.length));
        for(const item of items)section.append(renderNoteRow(item,lang));
        frag.append(section);
      }
    }else{
      const ordered=[...topics,{id:'other',zh:'其他记录',en:'Other notes'}];
      for(const topic of ordered){
        const items=entries.filter(e=>e.topic===topic.id);
        if(!items.length)continue;
        const section=element('section','topic-section');section.dataset.topic=topic.id;
        section.append(groupHeading(topic[lang],items.length,topic.id==='other'?null:topic));
        if(topic.description)section.append(element('p','topic-description',topic.description[lang]));
        for(const item of items)section.append(renderNoteRow(item,lang,false));
        frag.append(section);
      }
    }
    // A background sync can replace the heading a keyboard user just navigated to.
    const active=document.activeElement;
    const from=results.contains(active)&&active.matches('.topic-header h2')?active.closest('.topic-section'):null;
    results.replaceChildren(frag);renderStatus(entries.length);mapGroups();
    if(from){
      const key=from.dataset.month?'month':'topic';
      const current=Array.from(results.querySelectorAll('.topic-section')).find(section=>section.dataset[key]===from.dataset[key]);
      const heading=current?.querySelector('.topic-header h2');
      if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
    }
  }
  function setMode(mode){if(preferences.mode===mode)return;preferences.mode=mode;rememberPreferences();renderResults();}
  dateButton.addEventListener('click',()=>setMode('date'),events);
  topicButton.addEventListener('click',()=>setMode('topic'),events);
  search.addEventListener('input',()=>{preferences.query=search.value;rememberPreferences();renderResults();},events);
  select.addEventListener('change',()=>{preferences.topic=select.value;rememberPreferences();renderResults();},events);
  refresh.addEventListener('click',()=>syncIndex(true),events);
  onIndexUpdate=()=>{
    if(syncState==='ready'){
      renderGuide();
      renderTopics();
    }
    renderResults();
  };subscribers.add(onIndexUpdate);
  renderResults();
  checkForUpdates();
  return cleanup;
}
function prepareArticle(body,toc,path,lang,navigate,current){
  const t=(zh,en)=>translate(lang,zh,en);
  const used=new Map(),headingList=[];
  function chapterLink(link,slug,target){
    // A copied or modified-click link must identify both the file and section.
    link.setAttribute('href',route(path+'#'+slug));
    if(!target)return;
    link.addEventListener('click',event=>{
      if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
      event.preventDefault();event.stopPropagation();
      history.replaceState(history.state,'',link.getAttribute('href'));
      target.tabIndex=-1;target.focus({preventScroll:true});
      target.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    });
  }
  for(const h of body.querySelectorAll('h1,h2,h3,h4,h5,h6')){
    const stem=h.textContent.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu,'').trim().replace(/\s+/g,'-')||'section';
    const times=used.get(stem)||0;used.set(stem,times+1);
    h.id='note-'+stem+(times?'-'+times:'');
    if(h.matches('h2,h3'))headingList.push(h);
  }
  if(headingList.length>2){
    toc.hidden=false;toc.append(element('summary','',t('本篇目录','On this page')));
    const nav=element('nav');nav.setAttribute('aria-label',t('笔记目录','Note contents'));
    for(const h of headingList){
      const link=element('a',h.tagName==='H3'?'toc-sub':'',h.textContent);
      link.lang=body.lang;
      chapterLink(link,h.id.slice(5),h);
      nav.append(link);
    }
    toc.append(nav);
  }
  const base=RAW+enc(path);
  for(const a of body.querySelectorAll('a')){
    const value=a.getAttribute('href');if(!value)continue;
    if(value.startsWith('#')){
      try{
        const slug=decodeURIComponent(value.slice(1)).replace(/^note-/,'');
        const target=[...body.querySelectorAll('[id]')].find(node=>node.id==='note-'+slug);
        chapterLink(a,slug,target);
      }catch{a.removeAttribute('href')}
      continue;
    }
    try{
      const url=new URL(value,base);
      if(!['https:','http:','mailto:'].includes(url.protocol)){a.removeAttribute('href');continue;}
      let target='';
      if(url.origin==='https://raw.githubusercontent.com'&&url.pathname.startsWith('/'+REPO+'/main/'))target=decodeURIComponent(url.pathname.slice(('/'+REPO+'/main/').length));
      else if(url.origin==='https://github.com'&&url.pathname.startsWith('/'+REPO+'/blob/main/'))target=decodeURIComponent(url.pathname.slice(('/'+REPO+'/blob/main/').length));
      if(target&&validPath(target)){
        a.href=route(target+(url.hash?decodeURIComponent(url.hash):''));
        a.addEventListener('click',event=>{if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault();event.stopPropagation();navigate(a.getAttribute('href'));});
      }else{
        a.href=target?GIT+enc(target)+url.hash:url.href;a.target='_blank';a.rel='noopener noreferrer';
      }
    }catch{a.removeAttribute('href');}
  }
  for(const img of body.querySelectorAll('img')){
    try{
      const url=new URL(img.dataset.original,base);
      delete img.dataset.original;
      if(!['http:','https:'].includes(url.protocol)){img.removeAttribute('src');continue;}
      img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';
      const local=url.href.startsWith(RAW),file=local?url.href.slice(RAW.length).split(/[?#]/)[0]:'';
      const fallback=file?'https://cdn.jsdelivr.net/gh/'+REPO+'@main/'+file:'';
      const anchor=img.closest('a');
      if(local&&!anchor){
        const link=external('',GIT+file,'note-figure');
        link.title=t('在 GitHub 查看原图','View full size on GitHub');
        img.replaceWith(link);link.append(img);
      }
      img.addEventListener('error',()=>{
        if(!current())return;
        if(fallback&&img.src!==fallback){img.src=fallback;return}
        const text=element('span','missing-figure',img.alt||t('原图','Original image'));
        text.append(' · '+t('查看原图 ↗','Open original ↗'));
        if(img.closest('a'))img.replaceWith(text);
        else{const a=external('',url.href,'text-link');a.append(text);img.replaceWith(a)}
      });
      img.src=url.href;
    }catch{img.removeAttribute('src');}
  }
  for(const table of body.querySelectorAll('table')){
    const wrapper=element('div','table-scroll');wrapper.tabIndex=0;wrapper.setAttribute('role','region');wrapper.setAttribute('aria-label',t('可横向滚动的表格','Scrollable table'));table.replaceWith(wrapper);wrapper.append(table);
  }
  for(const pre of body.querySelectorAll('pre')){
    const code=pre.querySelector('code');
    if(!code||code.classList.contains('language-math'))continue;
    const wrapper=element('div','code-block'),copy=button(t('复制','Copy'),'copy-code');
    copy.setAttribute('aria-label',t('复制代码','Copy code'));
    pre.replaceWith(wrapper);wrapper.append(copy,pre);
    copy.addEventListener('click',async()=>{
      try{
        if(!navigator.clipboard?.writeText)throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(code.textContent);
        if(current())copy.textContent=t('已复制','Copied');
      }catch{if(current())copy.textContent=t('请选中代码复制','Select code to copy');}
    });
  }
}
