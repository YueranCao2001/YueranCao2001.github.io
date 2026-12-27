// [Repository, titles in Chinese and English, summaries in Chinese and English]
const groups=[
  [
    [
      "预测、优化与数据分析",
      "Forecasting, optimization & analytics"
    ],
    [
      [
        "time-series-process-forecast-optimization",
        "多步预测与约束优化",
        "Multi-step forecasting and constrained optimization",
        "用未来六步的预测比较调节方案。171 组试验中，136 组用于训练，35 组完整留作验证。岭回归预测趋势，ExtraTrees 估计响应，差分进化在参数范围和单步变化幅度的限制内搜索方案。评估仅在离线环境中进行。",
        "Compared adjustments over a six-step forecast horizon using 136 trials for training and 35 complete trials for validation. Ridge regression modeled the trend and ExtraTrees estimated the response. Differential evolution searched within parameter and rate limits. All tests were offline."
      ],
      [
        "employee-attrition-prediction",
        "员工离职预测",
        "Employee attrition prediction",
        "比较多种模型预测员工离职的效果，用随机森林分析特征重要性。通过五折交叉验证和网格搜索为 Extra Trees 选择参数。",
        "Compared employee attrition models and used a random forest to rank features. Tuned Extra Trees with grid search and five-fold cross-validation."
      ],
      [
        "election-integrity-analytics",
        "异常模式分析",
        "Anomaly analysis",
        "在模拟选举数据中用孤立森林标记异常选区，再通过 Streamlit 逐个检查评分及相关指标。",
        "Flagged unusual districts in simulated election data with Isolation Forest. A Streamlit dashboard lets reviewers inspect each score alongside the underlying indicators."
      ],
      [
        "DP_Final_Project",
        "隐私保护与频率估计",
        "Private frequency estimation",
        "通过重复抽样比较 SFP 和 TrieHH 识别高频项的能力。用 F1 分数衡量识别效果，用置信区间观察结果的稳定性。",
        "Compared SFP and TrieHH on repeated samples. F1 measured how well each method recovered frequent items, and confidence intervals showed how much the results varied."
      ]
    ]
  ],
  [
    [
      "计算机视觉与生成模型",
      "Computer vision & generative models"
    ],
    [
      [
        "COSC-5455-Group-Project-Team7",
        "个性化图像生成",
        "Personalized image generation",
        "作为团队代表协调 DreamBooth 个性化图像生成实验，参与文献调研、扩散模型微调和成果汇报。",
        "Coordinated a team study of personalized image generation with DreamBooth. Reviewed prior work, helped fine-tune a diffusion model and presented the findings."
      ],
      [
        "cnn-approx-compression",
        "卷积网络压缩",
        "CNN compression",
        "比较 ResNet-18 和 MobileNetV2 剪枝前后的准确率、模型大小和延迟。另对剪枝后的 ResNet-18 做动态 INT8 量化，单独测量这一步的影响。",
        "Measured accuracy, model size and latency before and after pruning ResNet-18 and MobileNetV2. A separate test isolated the effect of dynamic INT8 quantization on the pruned ResNet-18."
      ],
      [
        "cnn-model-design-tradeoffs",
        "网络架构与参数效率",
        "Network architecture and parameter efficiency",
        "在 MNIST 上比较四种卷积网络的参数量和准确率。瓶颈网络用 2,350 万个参数达到 99.40%，VGG 风格网络用 1.288 亿个参数达到 99.54%。",
        "Compared four CNNs on MNIST. A bottleneck network reached 99.40% accuracy with 23.5 million parameters. A VGG-style network reached 99.54% with 128.8 million."
      ],
      [
        "hybrid-3d-human-reconstruction",
        "动态人体重建 · 毕业设计",
        "Dynamic human reconstruction · Undergraduate thesis",
        "研究如何从单台 RGB-D 相机的画面重建运动中的人体。结合图神经网络、时序编码和非刚性融合，估计被遮挡部位的运动。公开仓库收录研究方案。",
        "Studied dynamic human reconstruction with a single RGB-D camera. The method combines graph neural networks, temporal encoding and nonrigid fusion to estimate motion under occlusion. The public repository contains the research proposal."
      ]
    ]
  ],
  [
    [
      "语言模型与信息处理",
      "Language models & information processing"
    ],
    [
      [
        "ENLP_Project_Group3",
        "法律文本命名实体识别",
        "Named entity recognition in legal texts",
        "团队在 InLegalNER 上比较 RoBERTa 和 LegalBERT，并分别测试回译增强的效果。加入回译的 LegalBERT 表现最好，实体级 F1 达到 0.8613。另按 14 类实体分析识别结果。",
        "Our team compared RoBERTa and LegalBERT on InLegalNER with and without back-translation. LegalBERT with augmentation scored highest at 0.8613 entity-level F1. We also examined scores for all 14 entity types."
      ],
      [
        "TripWeaverAgent",
        "多约束行程规划",
        "Travel planning under constraints",
        "分开测试行程规划、规则校验和中断恢复。30 个固定离线用例生成的行程都满足程序已实现的硬性约束。",
        "Tested itinerary planning, rule checks and recovery separately. In 30 fixed offline cases, every itinerary met the hard constraints implemented in the program."
      ],
      [
        "JobPilotAgent",
        "简历生成与经历核验",
        "Resume drafting and verification",
        "把简历中的每条陈述关联到原始材料。修改内容后重新核对数字与出处，由用户确认后导出 Word 文档。",
        "Each résumé claim links back to the original material. After an edit, the app rechecks figures and citations before the user approves the Word export."
      ],
      [
        "text-mining-tfidf-pipeline",
        "文本挖掘与稀疏表示",
        "Text mining and sparse representations",
        "将文本清洗、词干提取和特征计算整理为可复用的处理流程，输出稀疏 TF-IDF 矩阵。",
        "Built a reusable pipeline for text cleaning, stemming and feature extraction that exports sparse TF-IDF matrices."
      ]
    ]
  ],
  [
    [
      "软件系统、图形与交互",
      "Software systems, graphics & interaction"
    ],
    [
      [
        "left_file_sharing",
        "支持断点续传的文件传输",
        "Resumable file transfer",
        "用 Python 实现多线程 TCP 文件传输服务。接收端重启后可从上次保存的字节位置继续传输。在两台 Linux 虚拟机间验证大文件、批量传输和断线恢复。",
        "Built a multithreaded TCP file service in Python. The receiver resumes from its saved byte offset after a restart. Tests between two Linux virtual machines covered large files, batches and interrupted transfers."
      ],
      [
        "vr-survival-crafting-game",
        "沉浸式交互原型",
        "Immersive interaction prototype",
        "用 Unity 和 C# 开发 Quest 2 原型。在头显里逐项测试物品操作、合成和基于 NavMesh 的寻路。",
        "Built a Quest 2 prototype in Unity and C#. Tested object handling, crafting and NavMesh navigation in the headset."
      ],
      [
        "computer_graphics",
        "三维场景与视点控制",
        "3D scenes and camera control",
        "用 OpenGL 制作二维交互贺卡和三维场景。通过层级建模和纹理映射组织场景，支持旋转、缩放和多视角观察。",
        "Created an interactive 2D card and a 3D scene in OpenGL. Hierarchical models and texture mapping support a scene that viewers can rotate, zoom and inspect from different angles."
      ],
      [
        "2D_Game_Space_Fighter",
        "游戏交互与场景逻辑",
        "Gameplay and scene logic",
        "用 Unity 制作太空飞行原型，通过预制体和脚本实现飞行控制与场景反馈。",
        "Built a spaceflight prototype in Unity using prefabs and scripts for flight controls and visual feedback."
      ],
      [
        "reservation",
        "资源预约系统",
        "Resource booking system",
        "用 Java 的 MVC 架构和 DAO 模式分离界面、业务逻辑与数据访问。按第三范式设计教室预约系统的 MySQL 数据库。",
        "Separated presentation, application logic and data access with Java MVC and DAO patterns. Designed the MySQL schema for classroom bookings in third normal form."
      ],
      [
        "Java_Data_Structure",
        "数据结构实现",
        "Data structures in Java",
        "用 Java 实现常用数据结构，逐步检查每次操作前后的状态，验证实现是否符合预期。",
        "Implemented common data structures in Java and checked state changes after each operation against expected behavior."
      ]
    ],
    "archive-software"
  ]
];

const traces={
  "legalbert-kd-ner": [["模型规模","蒸馏","对照"],["Size","Distill","Compare"],["两种学生模型的参数量相同，约为教师的 61.5%。","只用教师的输出分数进行蒸馏，学生模型的测试 F1 为 0.5122。","两阶段蒸馏将 F1 提高到 0.6361，与教师仍相差 0.1446。"],["Both students have about 61.5% as many parameters as the teacher.","With logits alone, the student scores 0.5122 on test F1.","Two-stage distillation lifts F1 to 0.6361, still 0.1446 below the teacher."]],
  "Kaggle-EV-Purchase-Prediction": [["划分","编码","集成"],["Split","Encode","Blend"],["分层划分五折，轮流保留一折做验证。","每轮只用训练折统计频率，再对验证折应用同一编码。","在公开榜上，集成后的 ROC-AUC 比 CatBoost 高 0.00328。"],["Each of the five stratified folds takes a turn as the validation set.","Learn category frequencies from the training folds only, then encode the held-out fold.","The ensemble gains 0.00328 ROC-AUC over CatBoost on the public leaderboard."]],
  "chart-vlm": [["读图","微调前","微调后"],["Read","Baseline","LoRA"],["图中没有直接标数，需要根据刻度读出数值。","固定回答格式，基线在 48 道合成题中答对 35 道。","LoRA 微调后答对 44 道，净增的 9 道都来自未标数的图表。"],["An unlabeled chart requires reading the values from the axis.","With the answer format fixed, the baseline gets 35 of 48 synthetic questions right.","After LoRA, the model gets 44 right. All nine additional correct answers come from unlabeled charts."]],
  "intent-routing": [["请求分组","域内识别","域外误接"],["Requests","In scope","False accepts"],["分别评估 330 条域内请求和 200 条域外请求。","域内宏平均 F1 提升了 2.74 个百分点。","域外请求中，模型误接的数量从 2 条增加到 4 条。"],["Evaluate 330 in-scope and 200 out-of-scope requests separately.","In-scope macro F1 rises by 2.74 percentage points.","The tuned model accepts four out-of-scope requests in error, up from two."]],
  "sft-extraction": [["抽取","字段全对","空值检查"],["Extract","Exact match","Blanks"],["从每条合成通知中提取三个字段。","追加监督微调后，三个字段全部正确的通知从 40 条增至 59 条。","逐项检查原文未给出的信息。应当为空的 28 个字段全部留空。"],["Extract three fields from each synthetic notice.","Additional supervised fine-tuning raises exact matches from 40 to 59 of 64 notices.","All 28 fields missing from the source stay blank."]],
  "industrial-maintenance": [["标注","字段校验","复核"],["Annotate","Validate","Review"],["分别标注待执行与已完成的操作。","逐项核对原文依据，删除没有出处的部件或告警码。","固定模型权重，五个字段全部正确的工单增加了 3 条。"],["Label planned and completed actions separately.","Remove part names and alarm codes that lack support in the source.","With the same model weights, three more records match on all five fields."]],
  "rag-baseline": [["改写","自由生成","结构化"],["Rephrase","Free form","Structured"],["同一问题写成两种问法，共 12 对。","检查回答是否完整、引文是否支持结论。自由生成时有 13 条同时通过。","结构化回答的 24 条结果全部通过两项检查。"],["Twelve questions each have two equivalent phrasings.","Check completeness and citation support together. Thirteen free-form answers pass both.","All 24 structured responses pass both checks."]],
  "local-inference": [["均匀到达","突发到达","排队耗时"],["Steady","Bursts","Queue"],["以每秒 1.25 次的平均速率均匀发送请求，共 80 次。","改为每批同时发送 4 个请求。总数和平均速率保持不变。","相同平均速率下，突发请求的 P90 排队时间超过均匀发送时的 200 倍。"],["Space 80 requests evenly at an average rate of 1.25 per second.","Send four requests together per burst, keeping the same total count and mean rate.","At the same mean rate, P90 queue time is more than 200 times as long under bursts."]],

  "time-series-process-forecast-optimization": [
    ["试验划分","预测","寻优"],
    ["Split","Forecast","Optimize"],
    ["按完整试验划分，136 组用于训练，35 组留作验证。","预测未来六步的趋势和调节响应。","离线筛去越界或步幅过大的调节方案。"],
    ["Keep 136 trials for training and reserve 35 complete trials.","Forecast six steps of trend and response.","Exclude moves beyond the allowed range or step size."]
  ],
  "employee-attrition-prediction": [
    ["特征","交叉验证","选参"],
    ["Features","Folds","Tuning"],
    ["比较随机森林给出的特征重要性。","五折轮换，每轮留出一折做验证。","比较不同参数组合的验证表现。"],
    ["Inspect feature importance from a random forest.","Rotate the validation fold across five runs.","Compare validation scores across the parameter grid."]
  ],
  "election-integrity-analytics": [
    ["样本","孤立","复查"],
    ["Sample","Isolate","Inspect"],
    ["每个点代表一个模拟选区。","随机切分可较早分离偏离密集区的点。","结合原始指标复核被标记的选区。"],
    ["Each dot represents a simulated district.","Random splits can separate a distant point early.","Inspect the flagged district alongside its indicators."]
  ],
  "DP_Final_Project": [
    ["抽样","频繁项","区间"],
    ["Sample","Recover","Interval"],
    ["从同一分布反复抽样。","比较 SFP 与 TrieHH 找到的高频项。","用置信区间呈现多次评估的不确定性。"],
    ["Draw repeated samples from the same distribution.","Compare the frequent items recovered by SFP and TrieHH.","Use confidence intervals to express uncertainty across runs."]
  ],
  "COSC-5455-Group-Project-Team7": [
    ["参考图","微调","生成"],
    ["Reference","Tune","Generate"],
    ["选定参考图里的主体。","用 DreamBooth 微调扩散模型。","在新构图中观察主体特征是否保留。"],
    ["Identify the subject in the reference images.","Fine-tune the diffusion model with DreamBooth.","Check whether the subject stays recognizable in a new scene."]
  ],
  "cnn-approx-compression": [
    ["基线","剪枝","量化"],
    ["Baseline","Prune","Quantize"],
    ["先测量原始网络的精度、大小和延迟。","删减部分权重，再测量同一组指标。","单独测量剪枝后的 ResNet-18 加入动态量化的影响。"],
    ["Measure accuracy, size and latency before compression.","Prune weights and repeat the measurements.","Isolate dynamic quantization on the pruned ResNet-18."]
  ],
  "cnn-model-design-tradeoffs": [
    ["参数量","准确率","对比"],
    ["Weights","Accuracy","Compare"],
    ["两种网络的参数量相差约 5.5 倍。","两者在 MNIST 上的准确率都超过 99%。","约 1.05 亿个额外参数对应 0.14 个百分点的准确率差距。"],
    ["The larger model has about 5.5 times as many parameters.","Both classifiers exceed 99% accuracy on MNIST.","About 105 million additional parameters separate models just 0.14 percentage points apart."]
  ],
  "hybrid-3d-human-reconstruction": [
    ["深度","遮挡","估计"],
    ["Depth","Occlusion","Estimate"],
    ["单台 RGB-D 相机提供可见表面的观测。","遮挡造成局部观测缺失。","研究方案结合关节关系和时序信息估计缺失运动。"],
    ["One RGB-D camera observes visible surfaces.","An obstruction leaves part of the motion unobserved.","The proposal uses spatial and temporal context to estimate the missing motion."]
  ],
  "ENLP_Project_Group3": [
    ["原文","实体","评估"],
    ["Text","Entities","Evaluate"],
    ["将法律文本划分为可标注的片段。","按实体边界和类别对照片段。","加入回译的 LegalBERT 在 InLegalNER 上取得最高实体级 F1。"],
    ["Segment the legal text for annotation.","Compare the predicted spans and their entity types.","LegalBERT with back-translation achieved the highest entity-level F1 on InLegalNER."]
  ],
  "TripWeaverAgent": [
    ["规划","规则","恢复"],
    ["Plan","Rules","Resume"],
    ["先为各个站点安排访问顺序。","根据已实现的硬性约束检查行程。","从中断的位置继续，单独验证恢复逻辑。"],
    ["Plan the order of visits.","Check the itinerary against the implemented hard constraints.","Resume at the interruption to test recovery separately."]
  ],
  "JobPilotAgent": [
    ["材料","核对","导出"],
    ["Source","Verify","Export"],
    ["每条经历都对应一份原始材料。","改写后，重新核对数字及其出处。","用户确认后导出 Word 文档。"],
    ["Link each claim to source material.","Recheck numbers and citations after editing.","Export the Word document after user approval."]
  ],
  "text-mining-tfidf-pipeline": [
    ["清洗","词干","矩阵"],
    ["Clean","Stem","Matrix"],
    ["清洗文本并拆分词项。","词干提取合并部分形态变化。","按文档和词项组织权重，仅存储非零项。"],
    ["Clean the text and separate terms.","Map inflected forms to shared stems.","Store nonzero TF-IDF weights by document and term."]
  ],
  "left_file_sharing": [
    ["传输","中断","续传"],
    ["Send","Interrupt","Resume"],
    ["接收方按字节记录传输进度。","在第 5 KiB 处中断，保存下一次写入的字节偏移量。","恢复连接后只传输余下的字节。"],
    ["Track the received byte offset.","After 5 KiB, preserve the next write offset through a disconnect.","Send only the remaining bytes after reconnecting."]
  ],
  "vr-survival-crafting-game": [
    ["拾取","合成","寻路"],
    ["Pick up","Craft","Navigate"],
    ["在头显中检查拿取物品的反馈。","将材料组合成新物品。","检查 NavMesh 路径能否绕过障碍。"],
    ["Check pickup feedback in the headset.","Combine materials to craft an item.","Inspect a NavMesh path around an obstacle."]
  ],
  "computer_graphics": [
    ["建模","纹理","视点"],
    ["Model","Texture","Camera"],
    ["用层级关系组织几何体。","将纹理坐标映射到表面。","切换观察角度，检查不同朝向的表面。"],
    ["Organize geometry into a hierarchy.","Map texture coordinates onto the surface.","Change the camera angle to inspect a different face."]
  ],
  "2D_Game_Space_Fighter": [
    ["输入","转向","反馈"],
    ["Input","Turn","Feedback"],
    ["接收飞行控制输入。","脚本更新飞行器的方向。","观察位置变化与场景反馈是否一致。"],
    ["Read the flight control input.","Update the craft’s heading in the script.","Compare the resulting motion with the scene feedback."]
  ],
  "reservation": [
    ["选择","处理","存取"],
    ["Select","Process","Storage"],
    ["在界面选择教室和时间。","控制器将预约请求交给业务层。","通过 DAO 访问 MySQL 中的预约记录。"],
    ["Choose a room and time in the view.","Pass the booking request from the controller to the application layer.","Access MySQL booking records through the DAO."]
  ],
  "Java_Data_Structure": [
    ["初始","插入","移除"],
    ["Start","Insert","Remove"],
    ["以栈为例，先标记当前栈顶。","插入元素后，栈顶移到新元素。","移除最后插入的元素，复核原栈顶是否恢复。"],
    ["Use a stack to inspect the current top element.","Push an item to move the top of the stack.","Pop the last item and check that the previous top is restored."]
  ]
};

// The small illustrations describe the operation; only labeled measurements are results.
function plate(repo,s,t) {
  const ink='var(--text)',accent='var(--accent)',soft='var(--surface-soft)',line='var(--line)',paper='var(--bg)';
  const loop=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const p=(d,c=ink,w=1.6,f='none',dash='none')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+f+'" stroke-dasharray="'+dash+'"/>';
  const rect=(x,y,w,h,f=soft,c=line)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+f+'" stroke="'+c+'"/>';
  const dot=(x,y,r=3,c=accent)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const txt=(x,y,label,c=ink)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'">'+label+'</text>';
  const page=(x,y)=>rect(x,y,72,78,paper,ink)+loop(5,i=>p('M'+(x+10)+' '+(y+14+12*i)+'h'+[45,36,51,43,28][i],line,3));
  const base=p('M24 94H276',line);
  const tag=(x,y,width,word,highlight=false)=>rect(x,y,width,26,highlight?'var(--accent-soft)':soft,highlight?accent:line)+txt(x+width/2,y+18,word,highlight?accent:ink);
  const arrow=(x,y,len)=>p('M'+x+' '+y+'h'+len+'l-5-5m5 5-5 5',accent,1.8);
  const check=(x,y)=>p('M'+x+' '+y+'l4 4 9-11',accent,2.4);
  const muted='var(--muted)';
  let g='';
  // Quantitative comparisons share a zero baseline. Keep full values in the labels.
  function bars(rows,max){
    return rows.map(([name,n,suffix=''],i)=>{
      const y=rows.length===3?17+38*i:25+54*i;
      return txt(54,y,name)+txt(231,y,n+suffix)+rect(15,y+7,270,9)+rect(15,y+7,270*Number(n)/max,9,i===rows.length-1?accent:ink);
    }).join('');
  }
  const cells=(total,correct,columns)=>loop(total,i=>rect(150-columns*10+(i%columns)*20,7+Math.floor(i/columns)*13,15,10,i<correct?accent:soft))+txt(150,113,correct+' / '+total);
  switch(repo){
    case 'legalbert-kd-ner':
      g=s===0?bars([[t('教师','Teacher'),108,'M'],[t('输出蒸馏','Logits'),66.4,'M'],[t('两阶段','Two-stage'),66.4,'M']],108):
        bars([[t('教师','Teacher'),0.7807],[t('输出蒸馏','Logits'),0.5122],...(s===2?[[t('两阶段','Two-stage'),0.6361]]:[])],1);
      break;
    case 'Kaggle-EV-Purchase-Prediction':
      g=s===2?bars([['CatBoost',0.94111],[t('集成','Ensemble'),0.94439]],1):
        loop(5,i=>rect(24+i*52,18,43,30,i===4?accent:soft)+txt(46+i*52,38,i+1,i===4?paper:ink))+
        (s===0?loop(4,i=>loop(5,j=>rect(24+j*52,57+i*13,43,9,i===j?accent:soft))):
          p('M45 54V64H201V54M97 54V64M149 54V64M123 64V86H253V54l-5 6m5 -6l5 6',accent,2)+txt(152,107,t('按训练折统计频率 → 编码验证折','Train frequencies → held-out fold')));
      break;
    case 'chart-vlm':
      g=s?cells(48,s===1?35:44,8):p('M43 14V95H266')+loop(4,i=>p('M39 '+(95-i*24)+'H265',line)+txt(24,99-i*24,i*10))+loop(4,i=>rect(60+i*53,95-[48,36,72,60][i],28,[48,36,72,60][i],i===2?accent:soft))+txt(180,16,'?');
      break;
    case 'intent-routing':
      g=s===0?bars([[t('域内','In scope'),330],[t('域外','Out of scope'),200]],330):s===1?bars([[t('基线','Baseline'),'95.60','%'],['QLoRA','98.34','%']],100):
        loop(2,i=>txt(51,36+55*i,i?'QLoRA':t('基线','Baseline'))+loop(4,j=>dot(128+j*41,31+55*i,10,i||j<2?accent:line))+txt(273,36+55*i,i?4:2));
      break;
    case 'sft-extraction':
      g=s===0?page(32,19)+loop(3,i=>p('M108 58H132L167 '+(26+i*31),accent)+rect(167,14+i*31,99,24)+txt(215,31+i*31,t('字段 ','Field ')+(i+1))):
        s===1?bars([['DPO',40,' / 64'],['+ SFT',59,' / 64']],64):
          loop(28,i=>rect(40+(i%7)*32,9+Math.floor(i/7)*21,26,16,paper,accent))+txt(150,111,t('28 / 28 正确留空','28 / 28 correctly blank'));
      break;
    case 'industrial-maintenance':
      if(s===0)g=page(35,20)+p('M107 59H139V32H168M139 59V85H168',accent)+rect(168,18,96,29)+txt(216,37,t('待执行','Planned'))+rect(168,70,96,29)+txt(216,89,t('已完成','Done'));
      if(s===1)g=txt(150,17,t('原文中未提及','Absent from the source'))+
        loop(2,i=>tag(15,29+i*35,96,i?t('告警码','Alarm code'):t('部件','Part'))+
          arrow(121,42+i*35,55)+tag(187,29+i*35,96,t('留空','Blank'),true));
      if(s===2)g=bars([[t('模型','Model'),38,' / 64'],[t('加校验','+ Checks'),41,' / 64']],64);
      break;
    case 'rag-baseline':
      if(s===0)g=loop(12,i=>{const x=68+(i%6)*40,y=15+Math.floor(i/6)*59;return p('M'+x+' '+y+'v24',line)+dot(x,y,6)+dot(x,y+24,6,ink)})+
        loop(2,i=>txt(28,20+i*59,'A',accent)+txt(28,44+i*59,'B'));
      else g=txt(150,15,t('同时通过完整性与引用检查','Complete and supported by citations'))+
        loop(24,i=>rect(35+(i%8)*30,25+Math.floor(i/8)*23,20,17,i<13||s===2?accent:soft))+txt(150,111,(s===1?13:24)+' / 24');
      break;
    case 'local-inference':
      g=s===2?bars([[t('均匀','Steady'),7.24,' ms'],[t('突发','Bursts'),'1482.70',' ms']],1500):
        txt(150,17,t('80 次请求 · 平均 1.25 次/秒','80 requests · 1.25 req/s'))+
        loop(4,i=>p('M20 '+(40+i*18)+'H280',line)+loop(20,j=>dot(s?44+Math.floor(j/4)*52:26+j*13,s?39+i*18-4.2*(j%4):37+i*18,s?1.9:2.4)))+
        txt(150,113,t('每行 20 次，按时间从左至右','20 per row · time →'),muted);
      break;
    case 'time-series-process-forecast-optimization':
      if(s===0){
        g=txt(150,21,t('171 组完整试验','171 complete trials'))+rect(23,39,202,24,accent)+rect(225,39,52,24)+
          txt(124,88,t('训练 136','Train 136'))+txt(251,88,t('验证 35','Valid. 35'));
      }else if(s===1){
        g=txt(52,20,t('趋势','Trend'))+txt(52,69,t('响应','Response'))+txt(52,102,t('示意','Example'),muted)+
          p('M116 19L146 24L176 15L206 21L236 26L266 28M116 69L146 61L176 65L206 57L236 70L266 67',accent,2)+
          loop(6,i=>dot(116+30*i,[19,24,15,21,26,28][i])+dot(116+30*i,[69,61,65,57,70,67][i])+txt(116+30*i,102,'+'+(i+1),muted));
      }else{
        g=loop(3,i=>{const y=10+i*36;return txt(52,y+17,[t('越界','Out of range'),t('步幅过大','Step too big'),t('可行','Feasible')][i])+rect(111,y,145,23)+
          p(['M117 25L142 19L167 10L193 5L220 14L248 12','M117 64L142 62L167 64L193 48L220 50L248 50','M117 100L142 97L167 94L193 92L220 94L248 88'][i],i===2?accent:ink,2)+
          (i===2?check(269,95):txt(275,y+17,'×'))});
      }
      break;
    case 'employee-attrition-prediction':
      g=s===0?txt(150,15,t('重要性排序示意','Example ranking'))+loop(5,i=>txt(40,35+i*18,'F'+(i+1))+rect(66,25+i*18,203-i*40,10,i===0?accent:muted)):s===1?
        loop(5,i=>txt(35,22+i*18,i+1)+loop(5,j=>rect(62+j*41,10+i*18,37,14,i===j?accent:soft)))+txt(150,113,t('着色部分为验证折','Highlighted fold held out'),muted):
        txt(150,16,t('Extra Trees · 参数组合示意','Extra Trees · sample grid'))+loop(4,i=>loop(6,j=>rect(57+j*32,25+i*22,27,17,i===1&&j===3?accent:soft)))+p('M159 56l4 4 9-11',paper,2);
      break;
    case 'election-integrity-analytics':
      g=base+loop(31,i=>dot(104+Math.cos(i*2.4)*(12+i*1.8),54+Math.sin(i*2.4)*(7+i*.8),2.7,ink))+dot(238,19,4,s?accent:ink)+
        (s?p('M186 10V94',muted,1.5):'')+
        (s===1?txt(237,62,t('孤立点','Isolated'),accent):'')+
        (s===2?p('M238 26v12',accent,2)+txt(238,53,t('指标复查','Indicators'))+p('M211 62H259M211 71H245M211 80H270',accent,3):'');
      break;
    case 'DP_Final_Project':
      if(s===0){
        g=loop(3,i=>txt(35,31+i*33,'#'+(i+1))+loop(9,j=>dot(75+j*24,26+i*33,6,[accent,ink,muted][['010201022','101001202','002101020'][i][j]])));
      }else if(s===1){
        g=loop(2,i=>txt(49,38+i*45,i?'TrieHH':'SFP')+loop(6,j=>rect(94+j*30,19+i*45,23,26,[[0,1,4],[0,1,3,4]][i].includes(j)?accent:soft)))+
          txt(150,113,t('示意 · 着色项为各自识别的高频项','Example · recovered items in blue'),muted);
      }else{
        g=txt(184,16,t('F1 · 区间示意','F1 · illustrative intervals'))+
          loop(2,i=>txt(49,47+i*43,i?'TrieHH':'SFP')+p(['M107 42H255M107 35V49M255 35V49','M131 85H243M131 78V92M243 78V92'][i])+dot(i?187:181,42+i*43,5));
      }
      break;
    case 'COSC-5455-Group-Project-Team7':
      {
        // The same two-tone subject appears against different backgrounds.
        const subject=(x,y)=>rect(x-17,y-15,34,31,soft,accent)+p('M'+(x-16)+' '+(y-6)+'h32v11h-32Z',accent,1,accent)+dot(x,y,3,paper);
        const frame=(x,y,scene)=>rect(x,y,94,69,paper,muted)+
          (scene?p('M'+(x+5)+' '+(y+59)+'l26-33 20 18 17-21 20 36Z',line,1.6,soft)+dot(x+17,y+14,6,line):p('M'+(x+5)+' '+(y+55)+'h84',line))+
          subject(x+(scene?61:47),y+(scene?45:39));
        if(s===0)g=frame(26,12,false)+p('M129 30h38M129 58h38',line)+subject(219,45)+txt(72,106,t('参考图','Reference'))+txt(219,106,t('主体','Subject'),accent);
        if(s===1)g=subject(38,56)+arrow(64,56,32)+tag(104,43,101,'DreamBooth',true)+arrow(213,56,22)+
          loop(3,i=>loop(3,j=>dot(246+j*16,40+i*16,4,i===j?accent:muted)))+txt(150,98,t('微调扩散模型','Fine-tune the diffusion model'));
        if(s===2)g=frame(25,10,false)+arrow(130,45,38)+frame(180,10,true)+txt(72,105,t('参考图','Reference'))+txt(227,105,t('新构图','New scene'),accent);
      }
      break;
    case 'cnn-approx-compression':
      if(s<2){
        g=txt(150,16,'ResNet-18  /  MobileNetV2')+
          loop(3,i=>loop(6,j=>s&&(i+j)%2?dot(32+j*19,38+i*19,2,line):rect(26+j*19,32+i*19,12,12,s?accent:ink)))+
          arrow(146,56,27)+loop(3,i=>txt(231,42+i*20,[t('准确率','Accuracy'),t('模型大小','Model size'),t('推理延迟','Latency')][i],ink))+
          txt(82,104,s?t('剪枝后','Pruned'):t('原始权重','Weights'),accent);
      }else{
        g=txt(150,22,t('剪枝后的 ResNet-18','Pruned ResNet-18'))+
          tag(22,44,105,'FC · FP32')+arrow(134,57,31)+tag(173,44,105,'FC · INT8',true)+
          txt(150,98,t('仅量化全连接层','Quantize the final layer only'));
      }
      break;
    case 'cnn-model-design-tradeoffs':
      if(s<2)g=loop(2,i=>{
        const y=26+i*49,m=[23.5,128.8][i],acc=[99.40,99.54][i];
        return txt(60,y,i?'VGG':'Bottleneck')+txt(235,y,s?acc.toFixed(2)+'%':m+'M')+
          rect(25,y+8,250,10)+rect(25,y+8,250*(s?acc/100:m/128.8),10,i?accent:ink);
      });
      else g=txt(150,19,'Bottleneck → VGG')+
        tag(15,34,125,'+105.3M')+tag(160,34,125,'+0.14 pp',true)+
        txt(77,90,t('参数量','Parameters'))+txt(222,90,t('准确率','Accuracy'));
      break;
    case 'hybrid-3d-human-reconstruction':
      {
        const pose=(x,y)=>dot(x,22,7,ink)+p('M'+x+' 31v32l-14 23m14-23 14 23M'+(x-20)+' 55l20-16 22 '+y,ink,2.5);
        if(s===0){
          g=tag(18,37,75,'RGB-D',true)+p('M93 37L193 11M93 63L193 90',line)+pose(217,0)+
            loop(6,i=>dot(195+((i+1)%3)*9,38+i*7,2,accent));
        }else{
          g=loop(3,i=>pose(49+95*i,17-17*i)+txt(49+95*i,108,['t − 1','t','t + 1'][i],muted))+
            rect(153,12,37,54,soft,muted);
          if(s===1)g+=txt(171,44,'?',muted);
          if(s===2)g+=p('M144 39H166',accent,3)+dot(166,39,4)+p('M71 56L166 39L261 22',accent,1,'none','4 4');
        }
      }
      break;
    case 'ENLP_Project_Group3':
      if(s===2)g=txt(150,23,t('LegalBERT + 回译','LegalBERT + back-translation'))+txt(150,51,t('实体级 F1  0.8613','Entity F1  0.8613'),accent)+
        loop(14,i=>rect(40+16*i,70,10,10,soft,ink))+txt(150,106,t('14 类实体','14 entity types'),muted);
      else {
        const tokens=['A','v.','B','2025'];
        g=loop(4,i=>{
          const x=[45,111,176,254][i],typed=s&&i!==1;
          return tag(x-([38,15,30,31][i]),21,[76,30,60,62][i],tokens[i],typed)+
            (typed?p('M'+x+' 47v20',accent)+txt(x,86,i===3?t('日期','Date'):t('当事人','Party'),accent):'');
        });
        if(!s)g+=txt(150,83,t('示例文本 · 划分片段','Example text · token spans'),muted);
      }
      break;
    case 'TripWeaverAgent':
      {
        const X=[28,89,148,206,271],Y=[70,30,61,23,68];
        g=p('M28 70L89 30L148 61L206 23L271 68',s===2?line:accent,2)+
          (s===2?p('M148 61L206 23L271 68',accent,3):'')+
          loop(5,i=>dot(X[i],Y[i],12,s===2&&i<2?muted:ink)+txt(X[i],Y[i]+5,i+1,paper));
        if(s===0)g+=txt(150,108,t('访问顺序示意','Example route'),muted);
        if(s===1)g+=check(82,101)+txt(166,105,t('30 / 30 离线用例','30 / 30 offline cases'),accent);
        if(s===2)g+=p('M149 76v9',accent)+txt(150,105,t('从此处继续','Resume here'),accent);
      }
      break;
    case 'JobPilotAgent':
      if(s===2)g=tag(18,41,111,t('用户确认','Approved'),true)+check(67,31)+arrow(139,54,38)+tag(188,41,92,'DOCX',true);
      else {
        g=txt(61,17,t('原始材料','Source'))+txt(238,17,t('简历','Résumé'))+loop(3,i=>{
          const y=27+29*i,focal=s&&i===1,label=focal?'n%':String.fromCharCode(65+i);
          return tag(21,y,78,label,focal)+p('M99 '+(y+13)+'h102',focal?accent:line,focal?2:1)+tag(201,y,78,label,focal);
        });
        if(s===1)g+=check(144,61)+txt(150,88,t('核对数值','Match figure'),accent);
      }
      break;
    case 'text-mining-tfidf-pipeline':
      if(s===0)g=txt(150,21,'“Play, playing… PLAYED!”')+p('M150 31v16l-5-5m5 5 5-5',accent)+
        ['play','playing','played'].map((w,i)=>tag(16+i*92,59,84,w,true)).join('');
      if(s===1)g=['play','playing','played'].map((w,i)=>tag(30,14+i*31,78,w)+p('M109 '+(27+i*31)+'L186 58',accent)).join('')+tag(186,45,78,'play',true);
      if(s===2)g=txt(181,17,t('词项','Terms'))+loop(4,i=>txt(44,42+i*21,'D'+(i+1))+loop(9,j=>rect(78+j*22,30+i*21,17,15,(i*11+j*3)%7===0?accent:soft)));
      break;
    case 'left_file_sharing':
      g=loop(12,i=>rect(24+i*21,44,16,26,i<5?ink:s===2?accent:soft))+
        (s?p('M126 36V84',accent,2)+txt(150,104,t('续传位置 · 5,120 字节','Resume at byte 5,120')):arrow(26,27,94)+txt(150,104,t('示例文件 · 每格 1 KiB','Example file · 1 KiB per block')))+
        (s===1?p('M117 15L135 30M135 15L117 30',accent,2.5):s===2?arrow(133,26,137):'');
      break;
    case 'vr-survival-crafting-game':
      if(s===2)g=rect(120,32,65,55)+p('M29 72L106 19H205L272 66',accent,3)+dot(29,72,5)+dot(272,66,5)+txt(152,65,t('障碍','Block'))+txt(150,110,'NavMesh',muted);
      else if(s===1)g=rect(19,43,30,30,soft,ink)+txt(71,63,'+')+dot(106,58,16,ink)+arrow(139,58,43)+p('M227 28l32 30-32 30-32-30Z',accent,2,soft);
      else g=rect(44,57,32,32,soft,ink)+arrow(98,59,64)+p('M180 36v-8h50v8M180 65v8h50v-8',accent,2)+
        rect(189,34,32,32,soft,accent)+txt(60,109,t('物品','Item'))+txt(205,109,t('已拾取','Held'),accent);
      break;
    case 'computer_graphics':
      if(s===0)g=tag(108,4,84,t('场景','Scene'))+p('M150 30V47H75V64M150 47H225V64',accent)+
        tag(29,64,92,t('几何体 A','Mesh A'),true)+tag(179,64,92,t('几何体 B','Mesh B'),true);
      else {
        // Keep the same texture attached to its surface as the camera moves.
        const x=s===1?65:153,y=s===1?27:46,w=s===1?95:40,h=s===1?19:-19;
        g=p(s===1?'M65 27L124 8L219 27L160 46Z':'M44 27L84 8L193 27L153 46Z',ink,1.5,soft)+
          p(s===1?'M160 46L219 27V79L160 98Z':'M44 27L153 46V98L44 79Z',ink,1.6,soft)+
          p('M'+x+' '+y+'l'+w+' '+h+'v52l-'+w+' '+(-h)+'Z',accent,1.6,'var(--accent-soft)')+
          loop(3,i=>p('M'+x+' '+(y+(i+1)*13)+'l'+w+' '+h,accent,1))+
          loop(3,i=>p('M'+(x+w*(i+1)/4)+' '+(y+h*(i+1)/4)+'v52',accent,1));
        if(s===1)g+=txt(257,59,'UV',accent);
        if(s===2)g+=rect(241,51,38,25,soft,accent)+p('M241 58l-14-7v25l14-7Z',accent,1.6,soft)+
          p('M223 52L201 40M223 75L201 85',line)+txt(255,99,t('视点','Camera'),accent);
      }
      break;
    case '2D_Game_Space_Fighter':
      g=loop(18,i=>dot(16+i*16,11+(i*31)%95,1.7,line))+
        (s===0?tag(169,24,96,t('转向 ↶','Turn ↶'),true):s===1?p('M158 69Q160 50 148 39l8 2m-8-2 1 8',accent,2):'')+
        (s===2?p('M87 84L183 39',line,3)+dot(107,75,2,muted)+dot(130,64,3,muted)+dot(153,53,4,muted):'')+
        '<g transform="translate('+(s===2?'209 31':'110 77')+') rotate('+(s?-25:0)+')">'+p('M-22-18L26 0L-22 18L-12 0Z',accent,2,soft)+
        (s===2?p('M-19-7L-47 0L-19 7',accent,2):'')+'</g>';
      break;
    case 'reservation':
      if(s===0)g=txt(31,17,t('教室','Room'))+loop(4,i=>txt(87+57*i,17,('0'+(8+i)).slice(-2)+':00'))+
        loop(3,i=>txt(31,44+i*28,'ABC'[i])+loop(4,j=>rect(65+j*57,28+i*28,44,21,i===1&&j===2?accent:soft)))+
        p('M194 66l4 4 8-10',paper,2);
      else if(s===1)g=tag(8,43,60,t('界面','View'))+arrow(74,56,21)+tag(101,43,90,t('控制器','Controller'),true)+arrow(197,56,20)+tag(223,43,71,t('业务层','Service'),true);
      else g=tag(19,43,72,t('业务层','Service'))+arrow(98,56,21)+tag(126,43,56,'DAO',true)+arrow(189,56,21)+
        p('M218 36Q249 14 280 36V80Q249 100 218 80ZM218 36Q249 52 280 36',accent,1.5,soft)+txt(249,65,'MySQL',accent);
      break;
    case 'Java_Data_Structure':
      g=p('M103 10V109H197V10')+
        loop(s===1?4:3,i=>rect(108,85-i*23,84,19,i===(s===1?3:2)?accent:soft)+txt(150,99-i*23,'ABCD'[i],i===(s===1?3:2)?paper:ink))+
        p('M213 '+(s===1?25:48)+'h42m-42 0l7-6m-7 6 7 6')+txt(235,s===1?47:70,t('栈顶','Top'))+
        (s===0?'':s===1?txt(38,30,t('压入 D','Push D'),accent)+arrow(69,25,29):txt(38,30,t('弹出 D','Pop D'),accent)+p('M99 25H69l6-5m-6 5 6 5',accent,1.8));
      break;
  }
  return '<svg viewBox="0 0 300 118" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">'+g+'</svg>';
}

// Build each diagram only when the reader opens that project.
const expanded=new Map();
function row([repo,z,e,desc,enDesc],t){
  const label=t(z,e),id='trace-'+repo;
  return `<li class="index-work" data-repo="${repo}">
    <div class="index-heading"><button type="button" class="index-toggle" aria-expanded="false" aria-controls="${id}"><strong>${label}</strong><small>${t('图解','Explore')}</small></button>
    <a target="_blank" rel="noopener noreferrer" href="https://github.com/YueranCao2001/${repo}" aria-label="${label} · GitHub">${t('源码','Code')} ↗</a></div>
    <div class="index-body" id="${id}" hidden><span>${t(desc,enDesc)}</span></div>
   </li>`;
}

export function archive(t){
  const total=groups.reduce((a,g)=>a+g[1].length,0);
  return `<section class="home-section archive" id="project-archive" translate="no" aria-labelledby="project-index">
    <div class="section-heading"><h2 id="project-index">${t('项目索引','Project index')}</h2>
    <span class="folio-index">${total} ${t('个补充项目','additional projects')}</span></div>
    ${groups.map(([[zh,en],rows,id],i)=>`<details${id?' id="'+id+'"':''} ${i===0?'open':''}>
      <summary><span>${t(zh,en)}</span><small>${String(rows.length).padStart(2,'0')}</small></summary>
      <ul>${rows.map(item=>row(item,t)).join('')}</ul>
    </details>`).join('')}
  </section>`;
}

export function resultTrace(id,t){
  if(!Object.hasOwn(traces,id))return '';
  return `<div class="index-work study-trace" data-repo="${id}">
    <button type="button" class="index-toggle" aria-expanded="false" aria-controls="trace-${id}"><small>${t('实验图解','Experiment steps')}</small></button>
    <div class="index-body" id="trace-${id}" hidden></div>
  </div>`;
}

export function mountArchive(root,t){
  function step(item,n){
    const {repo}=item.dataset,[zh,en,zNote,eNote]=traces[repo];
    let viz=item.querySelector('.index-viz');
    if(!viz){
      viz=document.createElement('figure');
      viz.className='index-viz';
      viz.innerHTML=`<div class="trace-options" role="group" aria-label="${t('图解步骤','Illustration steps')}">${t(zh,en).map((label,i)=>`<button type="button" data-trace="${i}">${label}</button>`).join('')}</div>
          <div class="trace-plate"></div><figcaption aria-live="polite"></figcaption>`;
      item.querySelector('.index-body').append(viz);
    }
    viz.querySelectorAll('[data-trace]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
    viz.querySelector('.trace-plate').innerHTML=plate(repo,n,t);
    viz.querySelector('figcaption').textContent=t(zNote,eNote)[n];
    expanded.set(repo,n);
  }
  function toggle(item,n){
    const panel=item.querySelector('.index-body');
    panel.hidden=!panel.hidden;
    item.querySelector('.index-toggle').setAttribute('aria-expanded',String(!panel.hidden));
    if(panel.hidden)expanded.delete(item.dataset.repo);
    else step(item,n);
  }
  function activate(event){
    const button=event.target.closest('.index-toggle,[data-trace]');
    if(!button)return;
    const item=button.closest('.index-work');
    if(button.hasAttribute('data-trace'))step(item,Number(button.dataset.trace));
    else toggle(item,0);
  }
  function navigate(event){
    const b=event.target.closest('[data-trace]');
    if(!b)return;
    const options=b.parentElement.children;
    const i=Number(b.dataset.trace);
    const pos={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:options.length-1}[event.key];
    if(pos===undefined)return;
    event.preventDefault();
    const next=options[(pos+options.length)%options.length];
    next.focus({preventScroll:true});
    next.click();
  }
  function restore(scope){
    scope.querySelectorAll('.index-work').forEach(item=>{
      if(expanded.has(item.dataset.repo)&&item.querySelector('.index-body').hidden)toggle(item,expanded.get(item.dataset.repo));
    });
  }
  restore(root);
  root.addEventListener('click',activate);
  root.addEventListener('keydown',navigate);
  return {restore,destroy(){root.removeEventListener('click',activate);root.removeEventListener('keydown',navigate)}};
}
