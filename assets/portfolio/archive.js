import {plot,dispose} from './ink.js?v=prism-34';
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
        "围绕同一生产过程，分别建模自然趋势与参数调整后的响应。用整组试验验证六步预测，再用差分进化搜索调节方案。评估同时考虑参数上下限与单步变化幅度，所有比较均在离线环境中完成。",
        "The offline study separates a process’s underlying trend from its predicted response to an adjustment. Whole trials are reserved to evaluate six-step forecasts. Differential evolution then searches for candidate settings subject to both operating limits and maximum changes per step."
      ],
      [
        "employee-attrition-prediction",
        "员工离职预测",
        "Employee attrition prediction",
        "比较多种离职预测模型时，将特征分析与模型选择分开。随机森林用于识别影响预测的特征，Extra Trees 通过五折交叉验证和网格搜索选取参数。特征的重要程度只反映模型如何判断，不能据此推断离职原因。",
        "The attrition study separates feature analysis from model selection. A random forest identifies influential predictors, while five-fold cross-validation guides a grid search for Extra Trees settings. Feature importance describes the model’s decisions and cannot establish why employees leave."
      ],
      [
        "election-integrity-analytics",
        "异常模式分析",
        "Anomaly analysis",
        "在模拟选区数据上用孤立森林筛查异常模式，并在 Streamlit 中将异常分数与原始指标关联。复核人员可以按分数确定审查顺序，回到具体指标核对偏差，避免仅凭模型评分推断异常原因。",
        "An Isolation Forest scores unusual patterns in simulated election data. A Streamlit dashboard links each district’s score to its original indicators, letting reviewers prioritize cases and investigate the underlying measurements before drawing conclusions."
      ],
      [
        "DP_Final_Project",
        "隐私保护与频率估计",
        "Private frequency estimation",
        "在隐私保护条件下比较 SFP 与 TrieHH 对高频项的识别效果。通过重复抽样检验不同样本构成下的稳定性，用 F1 衡量误报与漏报的综合影响，再用置信区间报告估计的不确定性。",
        "The study compares how well SFP and TrieHH recover frequent items under privacy constraints. Repeated sampling tests sensitivity to the composition of the data. F1 summarizes the balance between false positives and missed items, and confidence intervals quantify the uncertainty in the estimate."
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
        "作为团队代表协调 DreamBooth 个性化图像生成实验，参与文献调研、扩散模型微调与成果汇报。研究关注模型在保留主体外观特征的同时，能否按新的构图要求改变背景和主体位置。",
        "I coordinated a team study of DreamBooth, reviewed prior work, fine-tuned a diffusion model and presented the findings. The study examined whether the model could preserve a subject’s distinctive features while following new instructions for setting and composition."
      ],
      [
        "cnn-approx-compression",
        "卷积网络压缩",
        "CNN compression",
        "针对 ResNet-18 和 MobileNetV2 分别建立压缩前的性能基线。先比较剪枝对分类准确率、模型大小和推理延迟的影响，再对已剪枝的 ResNet-18 单独量化全连接层，测量动态 INT8 量化带来的额外变化。",
        "Separate baselines for ResNet-18 and MobileNetV2 make it possible to measure how pruning affects accuracy, model size and latency in each architecture. A second comparison isolates the effect of dynamic INT8 quantization on the final layer of the pruned ResNet-18."
      ],
      [
        "cnn-model-design-tradeoffs",
        "网络架构与参数效率",
        "Network architecture and parameter efficiency",
        "在相同的 MNIST 任务上比较四种卷积网络，评估参数规模与分类准确率之间的关系。其中，瓶颈网络用 2,350 万个参数达到 99.40% 的准确率，VGG 风格网络用 1.288 亿个参数达到 99.54%。",
        "Four CNN architectures were evaluated on MNIST to compare accuracy at different parameter counts. A bottleneck network reached 99.40% accuracy with 23.5 million parameters. A VGG-style network reached 99.54% with 128.8 million."
      ],
      [
        "hybrid-3d-human-reconstruction",
        "动态人体重建 · 毕业设计",
        "Dynamic human reconstruction · Undergraduate thesis",
        "针对单台 RGB-D 相机无法直接观测被遮挡部位的问题，提出结合图神经网络、时序编码和非刚性融合的动态人体重建方案。利用关节之间的空间约束和连续帧中的运动信息，估计遮挡期间的人体姿态。公开仓库收录研究方案。",
        "My undergraduate research proposal addresses occlusion in dynamic human reconstruction from a single RGB-D camera. It combines graph neural networks, temporal encoding and nonrigid fusion to estimate hidden poses using joint relationships and motion across frames. The public repository contains the proposal."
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
        "团队在 InLegalNER 上分别测试 RoBERTa 和 LegalBERT 在原始及回译增强数据上的表现，区分模型选择与训练数据对结果的影响。回译增强的 LegalBERT 取得最高实体级 F1（0.8613）。另按 14 类实体分析识别差异。",
        "Our team evaluated RoBERTa and LegalBERT on InLegalNER with and without back-translation to distinguish the effect of augmentation from that of model choice. LegalBERT with back-translation achieved the highest entity-level F1 at 0.8613. We also examined performance across 14 entity types."
      ],
      [
        "TripWeaverAgent",
        "多约束行程规划",
        "Travel planning under constraints",
        "以行程规划为例，将计划生成、约束校验和中断恢复分成可独立验证的环节。系统逐项核对生成结果是否满足约束，在任务恢复时保留已完成的进度。30 个固定离线用例均满足程序中已实现的硬性约束。",
        "The itinerary planner separates route generation, constraint checks and recovery. Explicit rules validate proposed routes, and interrupted tasks retain completed legs. All 30 fixed offline cases met the hard constraints encoded in the planner."
      ],
      [
        "JobPilotAgent",
        "简历生成与经历核验",
        "Resume drafting and verification",
        "从简历起草到修订，保留每条陈述与原始材料的关联。改写后核对数字及其对应的经历，减少措辞调整引入的事实偏差。用户审阅确认后，系统再生成可编辑的 Word 文档。",
        "The résumé editor keeps each statement linked to its source through successive drafts. After a revision, it checks that figures still match the experience they describe. The user reviews the wording before the system exports an editable Word document."
      ],
      [
        "text-mining-tfidf-pipeline",
        "文本挖掘与稀疏表示",
        "Text mining and sparse representations",
        "将清洗、分词、词干提取和权重计算组织为可复用的文本处理流程。不同文档共用同一套词表，词形归并后计算 TF-IDF。稀疏矩阵只记录非零权重及其位置，减少词表规模较大时的存储开销。",
        "A reusable pipeline cleans and tokenizes text, applies stemming and computes TF-IDF weights against a shared vocabulary. A sparse matrix keeps documents comparable without allocating a value for every absent term."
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
        "用 Python 实现多线程 TCP 文件传输服务，以接收端实际写入的位置作为恢复依据。重连后只发送剩余内容，并校验文件完整性。两台 Linux 虚拟机间的测试涵盖 500 MB 单文件、含 50 个文件的目录和主动断线后的恢复。",
        "I built a multithreaded TCP file service in Python. The receiver’s write offset determines where to resume, and an integrity check verifies the completed file. Tests between two Linux virtual machines covered a 500 MB file, a 50-file directory and recovery from a deliberate disconnect."
      ],
      [
        "vr-survival-crafting-game",
        "沉浸式交互原型",
        "Immersive interaction prototype",
        "用 Unity 和 C# 在 Quest 2 上开发交互原型，验证手柄输入、物体状态与头显画面是否一致。抓取和合成测试覆盖物体从选中到消耗的状态变化，场景导航则用 NavMesh 检查角色能否绕开障碍到达目标。",
        "I built a Quest 2 prototype in Unity and C# to test how controller input changes object state and what the user sees in the headset. Interaction tests follow items from pickup through crafting. Navigation tests check whether a character can reach its destination around obstacles using NavMesh."
      ],
      [
        "computer_graphics",
        "三维场景与视点控制",
        "3D scenes and camera control",
        "用 OpenGL 实现二维交互贺卡与三维场景。通过层级建模管理物体之间的相对位置，用 UV 坐标控制纹理映射。将物体变换与视点控制分开，便于在旋转、缩放和切换视角时核对空间关系与表面细节。",
        "The OpenGL work includes an interactive 2D card and a 3D scene. A scene hierarchy controls relative positions, and UV coordinates place textures on surfaces. Separate object and camera controls make it possible to inspect spatial relationships and surface detail under rotation, zoom and viewpoint changes."
      ],
      [
        "2D_Game_Space_Fighter",
        "游戏交互与场景逻辑",
        "Gameplay and scene logic",
        "在 Unity 太空飞行原型中，用预制体组织场景对象，用脚本处理玩家输入、姿态变化与移动。沿同一次操控分别核对机头朝向和实际航迹，区分转向计算、位移更新与画面反馈中的问题。",
        "The Unity spaceflight prototype uses prefabs for scene objects and scripts for controls and motion. Comparing heading with the actual flight path after a turn helps distinguish errors in orientation, position updates and visual feedback."
      ],
      [
        "reservation",
        "资源预约系统",
        "Resource booking system",
        "以教室预约为例，采用 Java MVC 架构分离界面、请求处理与业务逻辑。通过数据访问对象（DAO）封装 MySQL 读写，按第三范式组织数据，使预约规则的变更与数据库操作可以分别维护。",
        "The classroom booking system uses Java MVC to separate the interface, request handling and booking rules. Data access objects encapsulate MySQL operations over a schema in third normal form, allowing booking rules and persistence logic to evolve independently."
      ],
      [
        "Java_Data_Structure",
        "数据结构实现",
        "Data structures in Java",
        "用 Java 实现常用数据结构，同时验证接口返回值与内部状态变化。以栈为例，通过连续读取、压入与弹出，检查只读操作是否改变数据，以及成对操作后元素顺序能否恢复。",
        "I implemented common data structures in Java and tested both return values and state changes across operation sequences. For a stack, the checks cover whether a read preserves the data and whether a push followed by a pop restores the original order."
      ]
    ],
    "archive-software"
  ]
];

const traces={
  "legalbert-kd-ner": [
    ["控制规模","输出蒸馏","两阶段蒸馏"],
    ["Model size","Logits","Two-stage"],
    ["将两种学生模型的参数量都固定在 6,640 万，约为 1.08 亿参数教师模型的 61.5%。这样比较蒸馏策略时，模型大小不会成为额外变量。","学生模型先只学习教师模型对各标签的原始分数（logits）。在同一法律实体识别测试集上，教师模型的 F1 为 0.7807，学生模型为 0.5122，相差 0.2685。","改用两阶段蒸馏，学生模型的 F1 从 0.5122 升至 0.6361。参数量不变，与教师模型的差距从 0.2685 缩小到 0.1446。"],
    ["Both students have 66.4 million parameters, about 61.5% of the teacher’s 108 million. Matching their size removes parameter count as a variable when comparing distillation strategies.","The baseline student learns only from the teacher’s raw label scores, or logits. On the same legal NER test, the teacher scores 0.7807 F1 and the student scores 0.5122, a gap of 0.2685.","Two-stage distillation adds 0.1239 F1 at the same student size. The score reaches 0.6361, narrowing the gap to the teacher to 0.1446."]
  ],
  "Kaggle-EV-Purchase-Prediction": [
    ["分层划分","折内编码","融合预测"],
    ["Stratify","Encode","Ensemble"],
    ["按购车意向分层，将样本划为五组，使各组中有购车意向的样本占比接近。每组轮流承担一次验证任务，降低单次划分对模型比较的影响。","以第 5 组为验证集时，只用前四组计算各类别出现的频率，再将这些频率应用于第 5 组。每轮重新拟合编码，避免验证信息进入训练。","融合多个模型预测的购车概率后，公开榜 ROC-AUC 从 CatBoost 的 0.94111 升至 0.94439。增量为 0.00328，衡量的是样本排序能力，不能直接解读为购车概率更准确。"],
    ["Stratification keeps the proportion of prospective buyers similar across five folds. Each fold serves once as the validation set, reducing reliance on a single split.","When fold 5 is held out, category frequencies come from folds 1–4. Fitting the encoder anew in each round keeps validation data out of the training features.","Blending purchase probabilities raises public leaderboard ROC-AUC from 0.94111 for CatBoost to 0.94439. The gain of 0.00328 reflects ranking performance. Assessing the probabilities themselves would require a calibration check."]
  ],
  "chart-vlm": [
    ["读取刻度","基准测试","分组分析"],
    ["Read axis","Base score","By chart"],
    ["第三根柱子没有标出数值，柱顶与纵轴刻度 30 对齐。把这类直接读数题与需要计算的题目分开，可以区分模型读错图表和算错结果两类问题。","先用固定的回答格式测试基础模型，减少输出形式对判分的影响。48 道独立合成题中答对 35 道，作为后续微调的对照。","LoRA 微调后，同一组题中答对 44 道。按有无数值标注分组后发现，净增的 9 道全部来自需要根据图形和刻度读数的图表。"],
    ["The unlabeled third bar lines up with 30 on the vertical axis. Separating direct readings like this from arithmetic questions helps distinguish visual errors from calculation errors.","A fixed answer format limits the influence of formatting on scoring. The base model answered 35 of 48 held-out synthetic questions correctly, establishing the comparison for fine-tuning.","After LoRA tuning, the score rose to 44 of 48. Breaking the results down by chart type shows that all nine additional correct answers came from charts without printed values."]
  ],
  "intent-routing": [
    ["划分范围","评估意图","误接分析"],
    ["Scope","Intent F1","Misroutes"],
    ["把请求分成两组评估。330 条域内请求用于检验能否分配到正确的服务意图，200 条域外请求用于检验系统会不会接下超出能力范围的任务。","域内意图分类采用宏平均 F1，各意图类别权重相同。QLoRA 微调后，得分从 95.60% 升至 98.34%，提高 2.74 个百分点。","在 200 条域外请求中，误接数从 2 条增至 4 条，误接率从 1% 升至 2%。选择路由模型还要权衡误接请求与转交人工处理的成本。"],
    ["The evaluation separates two routing decisions. The 330 supported requests test intent classification. The 200 unsupported requests test whether the system accepts tasks outside its scope.","Macro F1 gives each supported intent equal weight. QLoRA tuning raises the score from 95.60% to 98.34%, a gain of 2.74 percentage points.","False accepts rise from 2 to 4 out of 200 unsupported requests, or from 1% to 2%. Choosing a router also depends on the cost of an incorrect assignment relative to a handoff."]
  ],
  "sft-extraction": [
    ["定义字段","整条匹配","验证留空"],
    ["Fields","Full match","Blanks"],
    ["一条通知对应三个目标字段。逐项核对标注，只有三项全部匹配，整条记录才通过。这个标准能反映有多少记录可以直接进入下一步处理。","在同一批 64 条合成通知上，DPO 模型有 40 条的三个字段全部正确。继续监督微调（SFT）后，完全匹配的记录增至 59 条，需要修正的记录从 24 条降至 5 条。","单独检查没有原文依据的字段，28 个应留空的位置均正确留空。这项检查可以发现总体匹配率容易掩盖的无依据填值问题。"],
    ["Each notice has three target fields. A record passes only when all three match the annotations. That strict criterion measures how many records are ready for the next processing step.","The DPO model produced 40 exact matches on 64 synthetic notices. Further supervised fine-tuning raised the count to 59, leaving 19 fewer records in need of correction.","All 28 fields without a corresponding value in the source stayed blank. Scoring these cases separately checks for unsupported entries that an aggregate match rate can obscure."]
  ],
  "industrial-maintenance": [
    ["区分状态","核实出处","工单复测"],
    ["Status","Evidence","Retest"],
    ["“计划检查”和“已检查”涉及同一项操作，执行状态却不同。标注时明确区分两者，避免模型把后续计划误写成已完成的工作。","将抽取出的部件名称和告警码逐项与原文核对。工单没有提供的信息应当留空，避免系统把根据上下文推测的内容写入正式记录。","保持模型权重不变，只增加字段校验。64 条工单中，五项全部匹配的记录从 38 条增至 41 条。这 3 条记录都修正了同一类错误，模型填入了原文未提及的部件或告警码。"],
    ["A planned inspection and a completed inspection refer to the same action at different stages. Separate labels prevent a proposed action from being recorded as completed work.","Each extracted part name and alarm code needs support in the work order. Missing values stay blank so a plausible inference does not become a recorded fact.","With weights unchanged, field checks raised exact five-field matches from 38 to 41 of 64 work orders. All three corrections removed a part or an alarm code absent from the source."]
  ],
  "rag-baseline": [
    ["配对提问","核查引文","结构化回答"],
    ["Rephrase","Free form","Structure"],
    ["围绕虚构政策设计 12 对问题，每对保留相同的信息需求，只改变提问措辞。配对测试可以观察等义改写是否影响回答的完整性和引用质量。","先评估自由生成的答案。每条回答都要覆盖问题要求，且引文能支持对应结论。24 条中有 13 条同时满足这两项条件。","使用结构化回答流程复测相同的 24 条提问，所有回答都通过两项核查。对这 12 个问题，换一种问法后，回答仍然完整且有引文支持。"],
    ["The test pairs twelve questions about fictional policies with equivalent rephrasings. Keeping the information need fixed makes it easier to detect changes in coverage or citation quality caused by wording.","A free-form answer passes only if it covers the full question and its citations support the claims. Thirteen of 24 answers meet both requirements.","The structured workflow passed both checks on all 24 prompts. For these twelve questions, both phrasings produced complete answers supported by citations."]
  ],
  "local-inference": [
    ["均匀负载","突发负载","排队时延"],
    ["Steady load","Bursts","P90 wait"],
    ["等间隔发出 80 次请求，平均速率为每秒 1.25 次。先记录这种稳定负载下的排队时间，作为比较不同流量模式的基线。","保持请求总数和平均速率不变，改为 20 批发送，每批同时发出 4 次。竖向排列的点代表同时到达的请求，用来观察短时并发对排队的影响。","排队时间的第 90 百分位从 7.24 毫秒升至 1,482.70 毫秒。平均请求速率相同，尾部等待时间却相差逾 200 倍，容量评估需要覆盖突发流量。"],
    ["The first run sends 80 evenly spaced requests at 1.25 requests per second. Queue times under this steady load establish a baseline for comparing traffic patterns.","The second run keeps the total and average rate fixed but sends 20 groups of four simultaneous requests. Each vertical group represents a short burst of concurrency.","The 90th percentile of queue time rises from 7.24 ms to 1,482.70 ms. With the same average rate, bursts produce a wait over 200 times as long at P90. Capacity tests need to include both patterns."]
  ],
  "industrial-data-analyst": [
    ["直接生成","限定区间","改用周视图"],
    ["Direct SQL","Clip times","Weekly view"],
    ["Qwen3-4B 直接查询合成停机记录。16 道开发题中，12 条 SQL 能执行，只有 3 条结果正确。图中每列对应一道题，结果错误和查询未完成分开统计。","把区间公式写进提示，要求跨周事件只计算落在本周内的时长。答对的题目增至 8/16，但能执行的查询从 12 条减至 10 条。","SQLite 先算出周内有效时长，模型根据字段说明编写查询，答对 12/16。对比第 12 列，公式方案能识别上周延续至本周的事件，周视图方案反而漏算。"],
    ["Qwen3-4B queried synthetic downtime records. Twelve of 16 SQL statements ran, but only three returned the right answer. Each column tracks one development question across the three conditions.","The prompt supplied a formula for counting only the part of an outage inside the reporting week. Correct answers rose to 8/16 even as the number of executable queries fell from 12 to 10.","A SQLite view precomputed minutes within the week. With the view and a field guide, the model answered 12/16 correctly. D12 regressed. The formula caught an outage that carried over from the previous week, but the view-based query missed it."]
  ],
  "time-series-process-forecast-optimization": [
    ["整组留出","趋势与响应","筛选方案"],
    ["Holdout","Forecast","Limits"],
    ["171 组试验中，136 组用于训练，35 组完整留作验证。同一次试验的读数具有时间相关性，按组切分可避免相邻观测同时出现在训练集和验证集中。","岭回归预测未来六步的基础趋势，Extra Trees 估计调节后的响应。将两者分开建模，便于在比较方案时区分过程本身的变化和模型预计的调节效果。","差分进化搜索得到的方案还要通过约束校验。上方方案越过参数边界，中间方案单步变化过大，只有下方方案可以进入后续离线比较。"],
    ["Of 171 trials, 136 are used for training and 35 for validation. Keeping each trial intact prevents adjacent observations from the same time series from appearing on both sides of the split.","Ridge regression projects the underlying trend six steps ahead. Extra Trees estimates the response to an adjustment. Separate forecasts help distinguish expected process drift from the modeled effect of each candidate action.","Candidates from differential evolution must meet both constraints. The first exceeds the operating range, and the second changes too abruptly. Only the third qualifies for further offline comparison."]
  ],
  "employee-attrition-prediction": [
    ["特征排序","交叉验证","参数选择"],
    ["Rank inputs","Five folds","Grid search"],
    ["随机森林用于估计各项特征对预测的重要性。F1 至 F5 示意排序结果。排名靠前的特征值得复查，但不能直接解释员工为什么离职。","对每组候选参数，轮流用四折训练、一折验证，直至每折都参与过一次验证。使用相同的划分，可以降低样本差异对参数比较的干扰。","网格中的每格对应一组 Extra Trees 参数。根据五折验证的综合表现选取配置，减少单次高分对决策的影响。估计模型最终的泛化表现还需要独立测试。"],
    ["A random forest estimates the importance of each predictor. The illustrative ranking of F1–F5 can guide further investigation. It cannot establish why employees leave.","Each candidate trains on four folds and is validated on the fifth, rotating until every fold has been held out. Reusing the splits makes the settings directly comparable.","Each grid cell represents one Extra Trees configuration. The best overall five-fold score guides selection. Since those same folds informed the choice, that score is distinct from an independent test result."]
  ],
  "election-integrity-analytics": [
    ["观察分布","随机切分","复核指标"],
    ["Distribution","Isolate","Inspect"],
    ["每个点对应一个模拟选区。右上角的样本远离主要分布，提示其指标组合与多数选区不同。下一步用随机切分衡量这种偏离。","图中一次切分就把右上角的点单独分离。孤立森林综合多棵树的切分结果，平均隔离路径越短，样本通常越异常。","结合原始指标检查异常分数较高的选区，找出需要进一步核实的数据。分数用于安排复核优先级，无法单独判断异常性质或成因。"],
    ["Each point represents a simulated district. The upper-right district has an unusual combination of indicators compared with the main cluster. Random partitions provide a way to quantify that difference.","A single split isolates the upper-right point in this illustration. Isolation Forest averages path lengths across many trees. Observations isolated in fewer splits tend to be more unusual.","Reviewing the underlying indicators shows which measurements warrant investigation. The score prioritizes cases for review but cannot establish the nature or cause of an anomaly."]
  ],
  "DP_Final_Project": [
    ["重复抽样","比对命中","估计区间"],
    ["Resample","Detections","Intervals"],
    ["每行代表从同一总体重新抽取的一批样本。重复识别高频项，可以检验方法对样本构成变化的敏感程度，减少单次抽样带来的偶然性。","按列对照 SFP 与 TrieHH 对同一候选项的判断。示例中只有 TrieHH 选中了第四项。要判断这是多找出一个高频项还是一次误报，需要对照真实集合。","将每轮识别结果与真实高频项对照，计算 F1。示意图用圆点表示平均值，横线表示置信区间，便于同时比较识别效果与估计的不确定性。"],
    ["Each row is a fresh draw from the same population. Repeating the search for frequent items reveals how sensitive the results are to changes in sample composition.","Only TrieHH flags the fourth candidate in this example. Comparing the detections against the reference set distinguishes an additional correct recovery from a false positive.","F1 compares each run’s detections with the true frequent items. The illustrated means and confidence intervals show both the estimated performance and the uncertainty around it."]
  ],
  "COSC-5455-Group-Project-Team7": [
    ["界定主体","模型微调","换景验证"],
    ["Subject","Fine-tune","New scene"],
    ["先确定生成时需要保留的主体特征。以参考图中的相机为例，机身配色、镜头结构和取景器可用于辨认主体，背景与位置则允许改变。","用 DreamBooth 在参考图上微调扩散模型，使模型能在新场景中生成同一主体。微调要兼顾外观一致性和对新构图要求的响应。","示意图把相机移到右下方，并换成山景。检查背景和位置是否按要求改变，再对照机身、镜头与取景器，判断主体特征是否得到保留。"],
    ["The reference camera’s body color, lens assembly and viewfinder define the features to preserve. Its position and surroundings can change independently.","DreamBooth fine-tunes the diffusion model on reference images. A successful adaptation preserves the subject’s appearance while allowing new prompts to change the composition.","The illustration moves the camera to the lower right against a mountain backdrop. Check the requested changes to the scene independently of the consistency of the camera body, lens and viewfinder."]
  ],
  "cnn-approx-compression": [
    ["记录基线","剪枝复测","单层量化"],
    ["Baseline","Prune","Quantize"],
    ["为 ResNet-18 和 MobileNetV2 分别测量准确率、模型大小与推理延迟。每种架构与自身的原始版本对照，避免将架构差异误算成压缩收益。","剪枝会减少非零权重，但文件大小和执行时间还受存储格式与算子实现影响。复测三项指标，才能判断稀疏化是否带来实际收益。","只对已剪枝 ResNet-18 的全连接层做动态 INT8 量化。在这台 CPU 上，准确率保持 81.6%，单次推理却多用 0.167 毫秒。量化范围和目标硬件都影响最终收益。"],
    ["Record accuracy, model size and latency separately for ResNet-18 and MobileNetV2. Each architecture has its own baseline so that design differences do not distort the compression comparison.","Pruning removes nonzero weights. File size and execution time also depend on how weights are stored and how operators run. Measuring all three metrics reveals whether sparsity translates into practical savings.","Dynamic INT8 quantization of the pruned ResNet-18’s final layer held accuracy at 81.6% but added 0.167 ms per inference on this CPU. The layers selected and the target hardware both matter."]
  ],
  "cnn-model-design-tradeoffs": [
    ["统计参数","对照精度","衡量代价"],
    ["Parameters","Accuracy","Trade-off"],
    ["在四种网络中选取规模差异显著的两种。瓶颈网络有 2,350 万个参数，VGG 风格网络有 1.288 亿个，后者的参数量约为前者的 5.5 倍。","用同一项 MNIST 手写数字识别任务比较两种架构。瓶颈网络准确率为 99.40%，VGG 风格网络为 99.54%。参数量相差数倍，两者的准确率却很接近。","VGG 风格网络多用约 1.053 亿个参数，准确率高出 0.14 个百分点。参数预算有限时，这组结果支持优先评估瓶颈网络，推理延迟仍需在目标设备上实测。"],
    ["Two of the four architectures illustrate the scale difference. The VGG-style network has 128.8 million parameters, about 5.5 times the bottleneck network’s 23.5 million.","On the same MNIST digit classification task, the bottleneck network reaches 99.40% accuracy and the VGG-style network reaches 99.54%. Their scores are close despite the difference in size.","The VGG-style network uses 105.3 million more parameters for a gain of 0.14 percentage points in accuracy. Under a tight parameter budget, the bottleneck network merits testing first. Latency still requires a hardware benchmark."]
  ],
  "hybrid-3d-human-reconstruction": [
    ["采集深度","定位遮挡","估计轨迹"],
    ["Depth","Occlusion","Trajectory"],
    ["单台 RGB-D 相机同步记录彩色图像与深度。点云只覆盖当前视角下的可见表面，被遮挡关节的位置需要借助其他信息估计。","连续三帧中，手腕在前后两帧可见，中间一帧因遮挡缺少直接观测。保留遮挡前后的运动信息，可为缺失时刻提供时间约束。","研究方案用关节图描述手臂的空间关系，结合时序编码估计缺失的手腕位置，再为非刚性融合提供姿态信息。虚线表示估计轨迹，区别于直接观测。"],
    ["A single RGB-D camera captures color and depth together. The point cloud covers surfaces visible from its viewpoint, leaving occluded joints without direct depth measurements.","The wrist is visible in the first and last frames but hidden in the middle. Motion on either side of the gap constrains the range of plausible positions during occlusion.","The proposal combines a joint graph with temporal encoding to estimate the hidden wrist position and inform nonrigid fusion. The dashed line distinguishes the inferred trajectory from measured positions."]
  ],
  "ENLP_Project_Group3": [
    ["划定边界","标注类别","分项评估"],
    ["Find spans","Label types","By type"],
    ["实体识别先要确定文本边界。以示例案名为例，A、B 和年份应分别划出，连接词 v. 不属于任何一段。多选或漏选字符都会影响实体级匹配。","在边界确定后核对类别。A 和 B 对应当事人，2025 对应日期。将边界偏差和类别混淆分开分析，有助于定位识别错误。","在 InLegalNER 的对照实验中，回译增强的 LegalBERT 取得最高实体级 F1（0.8613）。再按 14 类实体分别评估，检查整体得分掩盖了哪些类别差异。"],
    ["Exact entity matching starts with span boundaries. In the example case title, A, B and the year form distinct spans. Including “v.” in either name would create a boundary error.","A and B are parties, and 2025 is a date. Separating incorrect span boundaries from type errors helps identify where recognition failed.","LegalBERT with back-translation led the team’s comparison on InLegalNER at 0.8613 entity-level F1. A breakdown by 14 entity types reveals performance differences that an aggregate score can hide."]
  ],
  "TripWeaverAgent": [
    ["生成行程","校验约束","断点恢复"],
    ["Plan route","Check rules","Resume"],
    ["将访问需求转成有序的站点和路段。示例中的五站构成四段行程，每段都有明确的起点和终点，便于后续逐段校验并记录进度。","由独立规则逐项验证生成的行程。30 个固定离线用例均满足程序已实现的硬性约束。测试验证了这些方案的可行性，是否达到最优仍需另行评估。","假设任务在第 3 站中断。恢复时保留已完成的两段，从第 3 站接续后面的两段。复核重点是已完成的路段是否重复、未完成的路段是否遗漏。"],
    ["The planner turns requested stops into an ordered route. Five stops define four legs, each with a clear start and end that can be checked and tracked independently.","Independent rules validate the plan. All 30 fixed offline cases met the implemented hard constraints. Passing those checks establishes feasibility under the rules, leaving route optimality as a separate question.","An interruption at stop 3 leaves two completed legs and two outstanding ones. Resuming there should preserve progress without repeating a completed leg or skipping a pending one."]
  ],
  "JobPilotAgent": [
    ["关联原文","复核数字","确认导出"],
    ["Link sources","Check facts","Approve"],
    ["起草时将每条经历描述关联到原始材料。文稿经过多轮改写，审核人仍可按陈述回查出处，定位可能在改写中发生变化的事实。","沿连线核对百分比及其原始出处。数值相同只是第一步，还要确认它仍然对应同一项经历和指标，避免把正确的数字用在错误的语境中。","事实核验完成后，由用户审阅并确认最终措辞。系统只导出已确认的版本，生成可编辑的 Word 文档。"],
    ["Each claim in the draft résumé is linked to supporting material. A reviewer can trace individual statements back to their sources after several rounds of editing.","The highlighted percentage needs to match both the original figure and the metric it describes. A number can survive an edit unchanged while the wording assigns it to the wrong experience.","The user reviews the verified draft before the system exports an editable Word document. The final wording remains a human decision even when the source checks are automated."]
  ],
  "text-mining-tfidf-pipeline": [
    ["清洗分词","归并词形","稀疏存储"],
    ["Tokenize","Stem","Store TF-IDF"],
    ["统一大小写、剔除标点并分词后，例句仍包含 play、playing 和 played 三个不同词项。此时直接统计词频，会把同一词干的多种形式分开计算。","提取词干后，三种词形均映射到 play，词表中只需保留一个对应特征。这种归并有助于匹配不同词形，也会舍弃部分语法信息。","在统一词表上计算 TF-IDF，首列对应 play，每行代表一篇文档。稀疏矩阵只保存非零权重与位置，文档之间仍能逐列比较。"],
    ["After case normalization and punctuation removal, the tokenizer still distinguishes play, playing and played. Counting at this stage would spread occurrences of a single stem across three features.","Stemming maps all three forms to play. A shared feature lets documents match across word forms at the cost of some grammatical distinctions.","Each row stores a document’s TF-IDF weights, with play in the first column. Storing only nonzero values and their positions preserves a shared feature space while reducing storage."]
  ],
  "left_file_sharing": [
    ["跟踪写入","记录偏移","断点续传"],
    ["Write data","Save offset","Reconnect"],
    ["将 12 KiB 示例文件按每格 1 KiB 展示。接收端已写入 5 KiB。续传进度以接收端完成的写入为准，发送端发出的字节数可能更多。","断线时，接收端记录下一次写入的字节偏移量 5,120。这个位置恰好接在已有的 5 KiB 数据之后，重连时双方可以据此对齐进度。","发送端从该偏移量补发剩余 7 KiB，接收端保留已有数据。传输结束后再校验完整性，检查断点前后的数据能否正确拼接。"],
    ["The example file contains twelve 1 KiB blocks. Five have been written at the destination. Progress depends on the receiver’s completed writes, since the sender may already have sent more bytes.","When the connection drops, the receiver records offset 5,120 for the next write. This places the restart immediately after the 5 KiB already saved.","The sender resumes with the remaining 7 KiB while the receiver keeps its first five blocks. A final integrity check verifies that the resumed data joins the saved portion correctly."]
  ],
  "vr-survival-crafting-game": [
    ["抓取材料","合成物品","绕障寻路"],
    ["Grab item","Craft","Find path"],
    ["材料 A 被手柄选中后，检查它是否进入已拾取状态，再通过头显确认物体随手柄移动。分别核对状态和画面，可以区分抓取失败与位置跟踪异常。","将材料 A 和 B 投入合成区后，检查成品是否符合配方、两件原料是否各消耗一次。只检查成品是否出现，容易漏掉原料重复使用的问题。","场景中的角色通过 NavMesh 寻路。沿计算出的路线检查转折点和终点，验证角色能否在可通行区域内绕开障碍并抵达目的地。"],
    ["Selecting item A should put it in the held state. Its motion in the headset should then follow the controller. Checking both helps distinguish a failed grab from a tracking problem.","When A and B are combined, the recipe should produce the expected item and consume each input once. Both conditions matter for keeping the scene state consistent.","A navigation mesh defines where the character can move. Inspecting the turns and endpoint of the computed path verifies whether it can reach the goal without crossing the obstacle."]
  ],
  "computer_graphics": [
    ["组织层级","映射纹理","移动视点"],
    ["Group meshes","Map UVs","Move camera"],
    ["几何体 A 和 B 共用一个父节点。移动父节点时，两者应保持相对位置。只调整 A 的局部变换时，B 应保持不动。这两项检查可验证变换的作用范围。","用 UV 坐标把网格纹理映射到指定表面。网格的方向和间距提供了参照，便于定位坐标翻转、方向错误或局部拉伸。","移动视点后，带网格的面出现在画面右侧。纹理的投影随透视关系改变，网格仍应固定在同一表面。若网格相对表面滑动，就需要复查纹理坐标。"],
    ["Meshes A and B share a parent. Moving that parent should preserve their relative positions. Changing only A’s local transform should leave B untouched. Together these checks test how transforms propagate.","UV coordinates place a grid on one face. The regular spacing and orientation make flipped coordinates, incorrect alignment and local stretching easier to spot.","The textured face appears on the right after the camera moves. Perspective changes its projection, but the grid should stay anchored to the same surface throughout the movement."]
  ],
  "2D_Game_Space_Fighter": [
    ["接收指令","更新朝向","核对航迹"],
    ["Turn input","Rotate","Trace flight"],
    ["飞行器初始航向水平向右。以此为基准，左转对应画面中的逆时针旋转。先明确输入与方向的对应关系，后续才能分别检查姿态与位移。","对照水平与斜向虚线，检查脚本是否按左转指令更新了机头朝向。确认旋转结果后，还需要独立核对位移所沿的方向。","转向后，实际航迹应指向右上方。若机头已经转向，位移仍沿原方向，就需要检查移动逻辑是否使用了更新后的朝向。"],
    ["The ship initially points right. A left turn should rotate it counterclockwise on screen. This reference makes it possible to check orientation and motion separately.","The horizontal and diagonal guides show the change in orientation after the turn input. The next check is whether the movement code uses that new heading.","The trail should run toward the upper right. If the ship turns but keeps moving horizontally, the movement logic may still be using the previous heading."]
  ],
  "reservation": [
    ["选取时段","应用规则","读写预约"],
    ["Pick a slot","Apply rules","Save booking"],
    ["选择课表中 B 教室与 10:00 的交点。界面将行列位置转换成教室与时段两个业务字段，后续处理无需依赖课表的显示顺序。","控制器接收教室与时段信息，再交给业务层处理预约规则。将规则集中在业务层，便于在更换界面时保持判断标准一致。","业务层通过数据访问对象（DAO）读写 MySQL 中的预约记录。数据访问逻辑与预约规则分离后，调整查询或表结构时可以缩小代码改动范围。"],
    ["The selected timetable cell represents room B at 10:00. The interface converts its coordinates into a room and a time so downstream logic is independent of the display order.","The controller passes the room and time to the service layer. Keeping booking rules there preserves the same decision criteria when the interface changes.","A data access object handles MySQL reads and writes for the service. Encapsulating persistence limits how much booking code needs to change when a query or table changes."]
  ],
  "Java_Data_Structure": [
    ["读取栈顶","验证压栈","检查出栈"],
    ["Peek","Push D","Pop D"],
    ["初始顺序自底向上为 A、B、C。读取栈顶应返回 C，同时保持元素数量和顺序不变。这样可以验证读取操作没有意外修改内部状态。","压入 D 后，栈顶应变为 D，元素总数增加一，原来的 A、B、C 保持原序。一次操作同时核对栈顶、规模与已有元素。","弹出操作应返回 D，并把整个栈恢复到 A、B、C。对照操作前后的完整状态，既能检验后进先出规则，也能发现下层元素被意外改写的问题。"],
    ["The stack starts with A, B and C from bottom to top. Peeking should return C without changing either the size or the order. This checks that a read has no side effects.","Pushing D should change the top to D, increase the size by one and preserve the original order of A, B and C. All three conditions should hold after the same operation.","Popping should return D and restore A, B and C in order. Comparing the complete state with the starting point checks both last-in, first-out behavior and preservation of the earlier elements."]
  ]
};

function plate(repo,s,t) {
  // Each open project owns its paints. Replacing a step keeps the same IDs.
  const key='study-'+repo+'-';
  const ink='var(--text)',accent='var(--accent)',muted='var(--muted)',soft='var(--surface-soft)',line='var(--line)',paper='var(--bg)',surface='var(--surface)';
  const tint='var(--accent-soft)',sea='var(--trace-teal,light-dark(#06796e,#77e1d0))',warn='var(--trace-amber,light-dark(#a84a13,#ffac6c))';
  const loop=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const p=(d,c=ink,w=1.6,f='none',dash='none')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+f+'" stroke-dasharray="'+dash+'"/>';
  const rect=(x,y,w,h,f=soft,c=line,r=3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+c+'"/>';
  const dot=(x,y,r=3,c=accent)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const txt=(x,y,label,c=ink,size=13,pos='middle',bold=500)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+pos+'" font-size="'+size+'" font-weight="'+bold+'" fill="'+c+'">'+label+'</text>';
  const mix=(a,b,pct)=>'color-mix(in srgb,'+a+' '+pct+'%,'+b+')';
  const paint=name=>'url(#'+key+name+')';
  const paints={
    blue:['#589ffc','#255ca9','#163c76'],
    jade:['#42c4bb','#148881','#06635e'],
    gold:['#f3ba63','#d96c2c','#a74614'],
    metal:[surface,tint,mix(muted,paper,22)],
    graphite:[mix(muted,ink,56),muted,mix(ink,muted,65)],
    glass:[surface,mix(surface,tint,36),mix(tint,accent,17)],
    face:[mix(surface,tint,63),tint,mix(tint,accent,72)],
    edge:[mix(muted,paper,43),mix(muted,paper,65),muted],
    beam:[mix(tint,surface,28),tint,mix(tint,surface,24)]
  };
  const defs=art=>Object.entries(paints).map(([id,colors])=>art.includes(paint(id))?
    '<linearGradient id="'+key+id+'" x1="0" y1="0" x2="1" y2="1">'+
    colors.map((c,i)=>'<stop offset="'+i/2+'" stop-color="'+c+'"/>').join('')+'</linearGradient>':'').join('');
  const blue=paint('blue'),jade=paint('jade'),gold=paint('gold'),metal=paint('metal'),glass=paint('glass'),face=paint('face'),edge=paint('edge'),slate=paint('graphite');
  const rim=mix(accent,surface,30),fine=mix(line,surface,58);
  const page=(x,y)=>rect(x-6,y+4,73,79,metal,line,5)+rect(x,y,72,78,surface,rim,5)+
    p('M'+(x+10)+' '+(y+11)+'h25',accent,3)+
    loop(5,i=>p('M'+(x+10)+' '+(y+22+11*i)+'h'+[45,36,51,43,28][i],i===1||i===3?accent:line,2));
  const tag=(x,y,w,text,active=false)=>rect(x,y+1.5,w,26,fine,'none',5)+rect(x,y,w,26,active?face:metal,active?rim:line,5)+txt(x+w/2,y+18,text,active?accent:ink);
  const arrow=(x,y,len,c=accent)=>p('M'+x+' '+y+'h'+len+'l-5-5m5 5-5 5',c,1.8);
  const check=(x,y,c=sea)=>p('M'+x+' '+y+'l4 4 9-11',c,2.4);
  const ring=(x,y,r,c=accent)=>dot(x,y,r+3,mix(c,surface,15))+dot(x,y,r+1,c)+dot(x,y,r-0.5,surface)+dot(x,y,r-3,c);
  const block=(x,y,w,h,z,active=false)=>{
    const f=active?blue:face,c=active?'#245da5':rim;
    return p('M'+x+' '+(y+h+2)+'h'+w+'l'+z+' -'+z/2+'H'+(x+z)+'Z','none',0,fine)+
      p('M'+x+' '+y+'l'+z+' -'+z/2+'h'+w+'l-'+z+' '+z/2+'z',c,.9,active?glass:metal)+
      p('M'+(x+w)+' '+y+'l'+z+' -'+z/2+'v'+h+'l-'+z+' '+z/2+'z',c,.9,active?'#193f7a':edge)+
      rect(x,y,w,h,f,c,1)+p('M'+(x+1)+' '+(y+1)+'h'+(w-2),'#ffffff77',1);
  };
  const strip=(x,y,w,h,value,fill=blue)=>rect(x,y,w,h,mix(tint,surface,64),'none',h/3)+
    rect(x,y,w*value,h,fill,'none',h/3);
  // Keep comparisons on a common, zero-based scale and print exact values.
  function bars(rows,max){
    return rows.map(([name,n,suffix=''],i)=>{
      const y=rows.length===3?16+38*i:25+54*i,latest=i===rows.length-1;
      return txt(15,y,name,ink,13,'start')+txt(285,y,n+suffix,latest?accent:ink,14,'end',630)+
        strip(15,y+7,270,10,Number(n)/max,latest?blue:i===1?jade:slate);
    }).join('');
  }
  const cells=(total,correct,columns)=>loop(total,i=>rect(12+i%columns*20,8+Math.floor(i/columns)*17,16,13,i<correct?blue:soft,i<correct?'none':line))+
    txt(238,54,correct+' / '+total,accent,22,'middle',630)+txt(238,81,t('回答正确','Correct'),muted);
  let g='';
  switch(repo){
    case 'legalbert-kd-ner':
      g=s===0?bars([[t('教师模型','Teacher'),108,'M'],[t('输出蒸馏','Logits'),66.4,'M'],[t('两阶段蒸馏','Two-stage'),66.4,'M']],108):
        bars([[t('教师模型','Teacher'),0.7807],[t('输出蒸馏','Logits'),0.5122],...(s===2?[[t('两阶段蒸馏','Two-stage'),0.6361]]:[])],1);
      break;
    case 'Kaggle-EV-Purchase-Prediction':
      if(!s)g=loop(5,i=>txt(26,22+i*18,i+1,muted)+
        loop(5,j=>rect(50+j*48,10+i*18,42,14,i===j?blue:metal,'none',3)))+
        txt(162,112,t('蓝色为当轮验证组','Blue marks the validation group'),muted);
      if(s===1)g=loop(5,i=>rect(15+i*56,12,48,30,i===4?blue:metal,'none',5)+txt(39+i*56,32,i+1,i===4?'#fff':ink))+
        p('M39 48V59H207V48M95 48V59M151 48V59M123 59V77H263V49l-5 6m5 -6l5 6',accent,1.7)+
        dot(123,59,3,sea)+txt(152,105,t('仅用前四组计算频率','Frequencies from groups 1–4'));
      if(s===2)g=bars([['CatBoost',0.94111],[t('模型集成','Ensemble'),0.94439]],1);
      break;
    case 'chart-vlm':
      g=s?cells(48,s===1?35:44,8):
        loop(4,i=>p('M39 '+(99-i*24)+'H277',i===3?accent:line,1,'none',i?'3 4':'none')+txt(23,103-i*24,i*10,i===3?accent:ink))+
        loop(4,i=>rect(54+i*57,99-[48,36,72,60][i],35,[48,36,72,60][i],i===2?blue:metal,i===2?'none':rim))+
        txt(185,19,'?',accent,17,'middle',700);
      break;
    case 'intent-routing':
      g=s===0?bars([[t('可处理','Supported'),330],[t('超出范围','Out of scope'),200]],330):s===1?bars([[t('微调前','Baseline'),'95.60','%'],['QLoRA','98.34','%']],100):
        loop(2,i=>txt(11,34+54*i,i?'QLoRA':t('微调前','Baseline'),ink,13,'start')+
          loop(4,j=>dot(113+j*28,29+54*i,9,i||j<2?gold:soft))+
          txt(288,34+54*i,(i?4:2)+' / 200',warn,14,'end',600));
      break;
    case 'sft-extraction':
      g=s===0?page(28,19)+loop(3,i=>p('M104 58H130L165 '+(25+i*33),i===1?accent:rim)+tag(165,12+i*33,110,t('字段 ','Field ')+(i+1),i===1)):
        s===1?bars([['DPO',40,' / 64'],['+ SFT',59,' / 64']],64):
          loop(28,i=>rect(19+(i%7)*26,13+Math.floor(i/7)*24,21,18,surface,rim))+
          ring(246,33,9,sea)+txt(246,71,'28 / 28',accent,16)+txt(246,93,t('正确留空','Blank'),muted);
      break;
    case 'industrial-maintenance':
      if(s===0)g=page(29,19)+p('M101 59H139V32H168M139 59V85H168',accent)+tag(168,19,112,t('待执行','Planned'))+tag(168,72,112,t('已完成','Done'),true);
      if(s===1)g=txt(150,17,t('原文未提及','Absent from the source'))+
        loop(2,i=>tag(15,29+i*37,96,i?t('告警码','Alarm code'):t('部件','Part'))+
          arrow(121,42+i*37,55)+tag(187,29+i*37,96,t('留空','Blank'),true));
      if(s===2)g=bars([[t('仅模型','Model only'),38,' / 64'],[t('增加校验','With checks'),41,' / 64']],64);
      break;
    case 'rag-baseline':
      if(s===0)g=loop(12,i=>{const x=65+(i%6)*40,y=15+Math.floor(i/6)*59;return p('M'+x+' '+y+'v27',line,2)+dot(x,y,7,blue)+dot(x,y+27,7,jade)})+
        loop(2,i=>txt(25,20+i*59,'A',accent)+txt(25,47+i*59,'B',sea));
      else g=txt(150,16,t('内容完整且引文有效','Complete and supported by citations'))+
        loop(24,i=>rect(33+(i%8)*30,25+Math.floor(i/8)*23,23,18,i<13||s===2?blue:soft,'none'))+txt(150,111,(s===1?13:24)+' / 24',accent,16,'middle',650);
      break;
    case 'local-inference':
      g=s===2?bars([[t('均匀发送 · P90','Steady · P90'),7.24,' ms'],[t('成批发送 · P90','Bursts · P90'),'1482.70',' ms']],1500):
        txt(150,16,t('80 次请求 · 平均 1.25 次/秒','80 requests · 1.25 req/s'))+
        loop(4,i=>p('M20 '+(40+i*18)+'H280',line,1)+loop(20,j=>dot(s?44+Math.floor(j/4)*52:26+j*13,s?39+i*18-4.2*(j%4):37+i*18,s?1.9:2.5,s?sea:accent)))+
        txt(150,113,t('每行 20 次，按时间从左至右','20 per row · time →'),muted);
      break;
    case 'industrial-data-analyst': {
      // D01–D16, in order, from results/2026-12-27/scores.json.
      // Symbols encode correct values, wrong values, and SQL errors/truncation.
      const scores=["vcvvvv--vvcv--vc","ccvc-c--c-cc-v-c","cccccccccccvv-vc"];
      const labels=t(['直接查询','区间公式','周视图'],['Direct','Formula','View']);
      const x=i=>65+11.7*i;
      const mark=(x,y,status)=>status==='c'?dot(x,y,4.2,sea):status==='v'?
        p('M'+(x-3)+' '+(y-3)+'l6 6m-6 0 6-6',warn,1.9):p('M'+(x-3)+' '+y+'h6',muted,1.7);
      g=[0,3,7,11,15].map(i=>txt(x(i),14,'D'+String(i+1).padStart(2,'0'),muted,12)).join('')+
        loop(3,j=>{
          const y=32+j*24,c=j===s?accent:muted;
          return txt(3,y+4.5,labels[j],c,13,'start',j===s?650:500)+
            loop(16,i=>j>s?dot(x(i),y,1.4,line):mark(x(i),y,scores[j][i]))+
            (j>s?'':txt(294,y+5,scores[j].split('c').length-1+'/16',c,14,'end',600));
        })+p('M3 93H297',line,1)+
        mark(10,106,'c')+txt(20,111,t('结果正确','Correct'),ink,12,'start')+
        mark(87,106,'v')+txt(97,111,t('结果有误','Wrong value'),ink,12,'start')+
        mark(198,106,'-')+txt(208,111,t('未执行成功','Did not run'),ink,12,'start');
      break;
    }
    case 'time-series-process-forecast-optimization':
      if(s===0)g=txt(150,18,t('171 组完整试验','171 complete trials'))+
        loop(171,i=>rect(9+i%57*5,32+Math.floor(i/57)*13,4,11,i<136?blue:jade,'none',1))+
        dot(33,93,5,blue)+txt(88,98,t('训练 136','Train 136'))+dot(182,93,5,jade)+txt(236,98,t('验证 35','Valid. 35'));
      if(s===1)g=txt(52,23,t('趋势','Trend'),accent)+txt(52,70,t('响应','Response'),sea)+txt(52,105,t('示意','Example'),muted)+
        loop(6,i=>p('M'+(116+i*31)+' 8v77',line,1,'none','3 4')+txt(116+31*i,105,'+'+(i+1),muted))+
        loop(2,j=>{const v=j?[70,60,64,51,72,65]:[17,27,11,21,31,28],c=j?sea:accent;
          const line=v.map((y,i)=>(i?'L':'M')+(116+31*i)+' '+y).join('');
          return p(line+'V'+(j?84:39)+'H116Z','none',0,mix(c,surface,10))+p(line,c,2)+loop(6,i=>dot(116+31*i,v[i],3.5,c));
        });
      if(s===2)g=loop(3,i=>{const y=10+i*36;return txt(52,y+17,[t('超出范围','Out of range'),t('步幅过大','Step too big'),t('可行','Feasible')][i])+rect(111,y,145,23,metal,fine)+
          p(['M117 25L142 19L167 10L193 5L220 14L248 12','M117 64L142 62L167 64L193 48L220 50L248 50','M117 100L142 97L167 94L193 92L220 94L248 88'][i],i===2?sea:warn,2)+
          (i===2?check(269,95):txt(275,y+17,'×',warn,18))});
      break;
    case 'employee-attrition-prediction':
      g=s===0?txt(150,15,t('重要性排序示意','Example ranking'))+loop(5,i=>txt(30,36+i*18,'F'+(i+1))+strip(56,26+i*18,226,11,1-i*.18,i===0?blue:slate)):s===1?
        loop(5,i=>txt(35,22+i*18,i+1)+loop(5,j=>rect(62+j*41,10+i*18,37,14,i===j?blue:metal,'none')))+txt(150,113,t('蓝色为当轮验证组','Highlighted validation group'),muted):
        txt(150,16,t('Extra Trees · 参数组合示意','Extra Trees · sample grid'))+loop(4,i=>loop(6,j=>rect(57+j*32,25+i*22,27,17,i===1&&j===3?blue:metal,'none')))+check(160,55,'#fff');
      break;
    case 'election-integrity-analytics':
      g=loop(5,i=>p('M16 '+(15+i*21)+'H286',fine,1))+
        loop(31,i=>dot(104+Math.cos(i*2.4)*(12+i*1.8),54+Math.sin(i*2.4)*(7+i*.8),3.4,slate))+
        (s?ring(238,19,8,warn):dot(238,19,3.4,slate))+
        (s?p('M186 10V99',accent,1.6,'none','4 4'):'')+
        (s===1?txt(237,62,t('孤立点','Isolated'),warn):'')+
        (s===2?p('M238 32v6',warn,1.4)+txt(238,54,t('指标复查','Indicators'))+loop(3,i=>strip(206,63+12*i,65,7,[.78,.52,.92][i],blue)):'');
      break;
    case 'DP_Final_Project':
      if(s===0)g=loop(3,i=>txt(35,31+i*33,'#'+(i+1))+loop(9,j=>dot(75+j*24,26+i*33,7,[blue,jade,slate][['010201022','101001202','002101020'][i][j]])));
      if(s===1)g=loop(2,i=>txt(49,38+i*45,i?'TrieHH':'SFP')+loop(6,j=>rect(94+j*30,19+i*45,23,26,[[0,1,4],[0,1,3,4]][i].includes(j)?blue:metal,'none')))+
          txt(150,113,t('蓝色代表识别出的高频项（示意）','Example · recovered items in blue'),muted);
      if(s===2)g=txt(184,16,t('F1 · 区间示意','F1 · illustrative intervals'))+
          loop(2,i=>txt(49,47+i*43,i?'TrieHH':'SFP')+p(['M107 42H255M107 35V49M255 35V49','M131 85H243M131 78V92M243 78V92'][i],muted,1.8)+ring(i?187:181,42+i*43,7,i?sea:accent));
      break;
    case 'COSC-5455-Group-Project-Team7':{
      // A camera with the same viewfinder, lens rings and cobalt housing in both scenes.
      const camera=(x,y)=>rect(x-15,y-15,11,7,slate,muted,2)+rect(x+10,y-14,8,5,metal,muted,2)+
        rect(x-22,y-11,44,27,blue,'#214576',5)+rect(x-21,y-10,42,6,metal,'none',2)+
        rect(x-18,y-8,7,3,ink,'none',1)+dot(x+15,y-7,1.8,warn)+rect(x-19,y-2,6,15,slate,'none',2)+
        dot(x+3,y+4,11,'#183154')+dot(x+3,y+4,9,metal)+dot(x+3,y+4,7,'#0d213e')+dot(x+3,y+4,5,'#235386')+
        dot(x+5,y+2,2,'#c0ecff')+dot(x+1,y+6,1.2,'#84dfef');
      const frame=(x,y,scene)=>rect(x,y,104,72,scene?face:metal,rim,6)+
        (scene?p('M'+(x+5)+' '+(y+60)+'l27-34 21 16 21-23 24 41Z',line,1.2,glass)+dot(x+17,y+14,6,gold):
          p('M'+(x+5)+' '+(y+55)+'h94',line))+
        p('M'+(x+10)+' '+(y+18)+'v-9h10m64 0h10v9m0 36v9h-10m-64 0h-10v-9',muted,1.2)+camera(x+(scene?70:52),y+(scene?46:39));
      if(s===0)g=frame(18,12,false)+p('M131 31L179 26M131 67L179 72',rim,1.2,'none','3 4')+
        ring(229,47,35,accent)+dot(229,47,32,surface)+camera(229,47)+txt(70,106,t('参考图','Reference'))+txt(229,106,t('主体','Subject'),accent);
      if(s===1)g=camera(38,50)+arrow(67,51,26)+tag(101,38,101,'DreamBooth',true)+arrow(210,51,20)+
          loop(3,i=>loop(3,j=>dot(244+j*17,34+i*17,5,i===j?blue:slate)))+txt(150,100,t('微调扩散模型','Fine-tune the diffusion model'));
      if(s===2)g=frame(14,10,false)+arrow(130,46,38)+frame(181,10,true)+txt(66,105,t('参考图','Reference'))+txt(233,105,t('新构图','New scene'),accent);
      break;
    }
    case 'cnn-approx-compression':
      if(s<2){
        g=txt(150,16,'ResNet-18  /  MobileNetV2')+
          loop(3,i=>loop(6,j=>s&&(i+j)%2?dot(35+j*19,39+i*19,2,rim):block(28+j*19,34+i*19,11,11,5,!!s)))+
          arrow(152,57,21)+loop(3,i=>txt(233,42+i*21,[t('准确率','Accuracy'),t('模型大小','Model size'),t('推理延迟','Latency')][i],ink))+
          txt(86,104,s?t('剪枝后','Pruned'):t('原始权重','Weights'),accent);
      }else{
        g=txt(150,18,t('剪枝后的 ResNet-18','Pruned ResNet-18'))+
          loop(2,i=>loop(4,j=>strip(20+166*i,30+j*10,92,7,i?.25:1,i?blue:slate)))+
          arrow(128,48,40)+txt(66,83,'FC · FP32')+txt(232,83,'FC · INT8',accent)+
          txt(150,109,t('仅量化全连接层','Quantize the final layer only'),muted);
      }
      break;
    case 'cnn-model-design-tradeoffs':
      if(s<2)g=s===0?bars([['Bottleneck',23.5,'M'],['VGG',128.8,'M']],128.8):bars([['Bottleneck','99.40','%'],['VGG','99.54','%']],100);
      else g=txt(150,20,'Bottleneck → VGG')+p('M150 35v64',line,1)+
        txt(76,61,'+105.3M',ink,21,'middle',650)+txt(225,61,'+0.14 pp',accent,21,'middle',650)+
        txt(76,81,t('参数量','Parameters'),muted)+txt(225,81,t('准确率','Accuracy'),muted)+
        strip(20,90,112,6,23.5/128.8,slate)+strip(20,100,112,6,1,blue)+
        strip(169,90,112,6,.994,slate)+strip(169,100,112,6,.9954,blue);
      break;
    case 'hybrid-3d-human-reconstruction':{
      const pose=(x,i)=>{
        const hand=[57,37,18][i],elbow=[51,41,31][i];
        return dot(x,19,8,slate)+p('M'+x+' 30v26',muted,14)+
          p('M'+(x-5)+' 32l-10 9-7 13M'+(x-3)+' 57l-7 17-7 12M'+(x+3)+' 57l7 12 5 17M'+(x+5)+' 32L'+(x+17)+' '+elbow+'L'+(x+28)+' '+hand,muted,6)+
          p('M'+x+' 26v29M'+(x-6)+' 33h12L'+(x+17)+' '+elbow+'L'+(x+28)+' '+hand,surface,1.1)+
          [[0,32],[0,56],[17,elbow],[28,hand],[-15,41],[10,69],[-10,74]].map(([dx,dy])=>dot(x+dx,dy,2.8,accent)).join('');
      };
      if(!s){
        g=p('M81 42L191 6V93L81 64Z',rim,1,paint('beam'))+block(15,38,59,26,8,true)+
          dot(31,51,9,metal)+dot(31,51,6,slate)+dot(32,50,2,'#bafaff')+dot(55,51,6,slate)+dot(55,51,3,'#41dfdf')+
          txt(48,85,'RGB-D',accent)+pose(218,1)+loop(24,i=>dot(187+Math.sin(2.5*i)*10,12+i*3,1.4,sea))+
          txt(218,109,t('可见表面','Visible surface'),muted);
      }else{
        g=loop(3,i=>pose(46+94*i,i)+txt(46+94*i,109,['t − 1','t','t + 1'][i],muted))+
          rect(149,9,43,56,surface,rim,4)+loop(9,i=>p('M152 '+(13+i*6)+'h37',fine,1));
        if(s===1)g+=txt(171,43,'?',muted,18);
        if(s===2)g+=p('M145 32L157 41 168 37',accent,3)+p('M74 57L168 37L262 18',sea,1.6,'none','4 4')+ring(168,37,6,sea);
      }
      break;
    }
    case 'ENLP_Project_Group3':
      if(s===2)g=txt(150,18,t('LegalBERT + 回译','LegalBERT + back-translation'))+
        txt(150,48,t('实体级 F1  0.8613','Entity F1  0.8613'),accent,18,'middle',640)+
        loop(14,i=>rect(19+19*i,61,14,17,blue,'none'))+txt(150,105,t('14 类实体','14 entity types'),muted);
      else {
        const tokens=['A','v.','B','2025'];
        g=loop(4,i=>{
          const x=[45,111,176,254][i],typed=s&&i!==1;
          return tag(x-([38,15,30,31][i]),21,[76,30,60,62][i],tokens[i],typed)+
            (typed?p('M'+x+' 47v18',accent)+dot(x,65,2.5,sea)+txt(x,88,i===3?t('日期','Date'):t('当事人','Party'),accent):'');
        });
        if(!s)g+=txt(150,83,t('示例文本 · 划分片段','Example text · token spans'),muted);
      }
      break;
    case 'TripWeaverAgent':{
      const X=[28,89,148,206,271],Y=[70,30,61,23,68];
      g=loop(5,i=>p('M'+(9+61*i)+' 7l33 72',fine,1))+loop(4,i=>p('M15 '+(25+i*19)+'l270-19',fine,1))+
        p('M28 70L89 30L148 61L206 23L271 68',s===2?line:accent,2.4)+
        (s===2?p('M148 61L206 23L271 68',sea,2.6):'')+
        loop(5,i=>dot(X[i],Y[i],15,surface)+dot(X[i],Y[i],12,s===2&&i<2?slate:s===2?jade:blue)+txt(X[i],Y[i]+5,i+1,'#fff',13,'middle',650));
      if(s===0)g+=txt(150,108,t('访问顺序示意','Example route'),muted);
      if(s===1)g+=check(68,101)+txt(164,105,t('30 / 30 离线用例','30 / 30 offline cases'),sea);
      if(s===2)g+=p('M148 77v11',sea)+txt(150,107,t('从第 3 站继续','Resume at stop 3'),sea);
      break;
    }
    case 'JobPilotAgent':
      if(s===2)g=page(194,14)+tag(19,47,107,t('用户确认','Approved'),true)+check(66,32)+arrow(137,60,34)+
        rect(198,57,65,25,blue,'none')+txt(230,75,'DOCX','#fff',14,'middle',630);
      else {
        g=txt(61,17,t('原始材料','Source'))+txt(238,17,t('简历','Résumé'))+loop(3,i=>{
          const y=27+29*i,focal=s&&i===1,label=focal?'n%':String.fromCharCode(65+i);
          return tag(21,y,78,label,focal)+p('M99 '+(y+13)+'h102',focal?sea:line,focal?2:1)+tag(201,y,78,label,focal);
        });
        if(s===1)g+=dot(150,69,12,surface)+check(144,70)+txt(150,94,t('核对数值','Match figure'),sea);
      }
      break;
    case 'text-mining-tfidf-pipeline':
      if(s===0)g=txt(150,21,'“Play, playing… PLAYED!”')+p('M150 31v16l-5-5m5 5 5-5',accent)+
        ['play','playing','played'].map((w,i)=>tag(16+i*92,59,84,w,true)).join('');
      if(s===1)g=['play','playing','played'].map((w,i)=>tag(30,14+i*31,78,w)+p('M109 '+(27+i*31)+'L186 58',accent)).join('')+tag(186,45,78,'play',true);
      if(s===2)g=txt(86,17,'play',accent)+txt(203,17,t('其他词项','Other terms'))+loop(4,i=>txt(44,42+i*21,'D'+(i+1))+loop(9,j=>rect(78+j*22,30+i*21,17,15,(i*11+j*3)%7===0?blue:metal,'none')));
      break;
    case 'left_file_sharing':
      g=loop(12,i=>block(12+i*23,42,15,30,6,i<5||s===2)+
          (i<5?rect(12+i*23,42,15,30,slate,'none',1):'')+
          (i<5||s===2?p('M'+(15+i*23)+' 49h9m-9 6h9m-9 6h6','#ffffff99',1):''))+
        (s?p('M124 34V84',accent,1.8,'none','3 3')+txt(150,105,t('续传位置 · 5,120 字节','Resume at byte 5,120')):arrow(13,25,105)+txt(150,105,t('示例文件 · 每格 1 KiB','Example file · 1 KiB per block')))+
        (s===1?p('M117 14L131 28M131 14L117 28',warn,2.5):s===2?arrow(129,25,148):'');
      break;
    case 'vr-survival-crafting-game':{
      const gem=(x,y)=>p('M'+x+' '+y+'l18-11 18 11v22l-18 11-18-11Z',sea,1,jade)+
        p('M'+x+' '+y+'l18 11 18-11m-18 11v22','#c1fff9',1.5);
      if(s===2){
        g=loop(5,i=>p('M'+(12+i*50)+' 90l31-75 19 75M'+(12+i*50)+' 90l25-38 25 38',line,.85))+
          p('M12 90L43 15H243L262 90ZM27 52H252',rim,1)+
          block(115,49,62,35,20,false)+txt(146,72,t('障碍','Block'))+
          p('M28 76L93 25H210L252 77',accent,3)+ring(28,76,6)+ring(252,77,6,sea)+txt(150,110,'NavMesh',muted);
      }else if(s===1){
        g=block(20,32,32,32,14,true)+txt(89,48,'+',ink,18)+gem(109,33)+arrow(160,44,32)+
          p('M216 34L231 17H261L278 34L246 74Z',accent,1.4,blue)+p('M216 34H278M231 17L237 34L246 74L257 34L261 17M237 34L246 17L257 34','#c4e6ff',1.2)+
          txt(43,97,'A',accent)+txt(127,97,'B',sea)+txt(246,97,t('合成物','Crafted'),accent);
      }else{
        g=block(30,35,32,32,14,true)+arrow(90,48,37)+
          p('M158 29Q148 42 163 53L165 76Q169 84 179 77L176 53Q192 43 180 29Z',muted,1.1,metal)+
          dot(169,40,8,slate)+dot(169,40,4,metal)+p('M182 39H226',accent,1.6,'none','3 4')+
          block(225,31,32,32,14,true)+p('M215 27v-9h12m46 0h8v10m0 35v10h-8m-46 0h-12V63',sea,1.8)+
          txt(53,100,t('材料 A','Item A'))+txt(246,100,t('已拾取','Held'),sea);
      }
      break;
    }
    case 'computer_graphics':
      if(s===0)g=tag(108,6,84,t('场景','Scene'))+p('M150 32V44H68V59M150 44H224V59',accent)+
        block(45,62,37,22,14,true)+block(201,62,37,22,14)+txt(70,106,t('几何体 A','Mesh A'))+txt(227,106,t('几何体 B','Mesh B'));
      else {
        // The texture stays on the same face while the viewpoint moves.
        const x=s===1?65:153,y=s===1?27:46,w=s===1?95:40,h=s===1?19:-19;
        g=p(s===1?'M66 83L160 104L219 83L124 62Z':'M44 83L153 104L193 83L84 62Z','none',0,fine)+
          p(s===1?'M65 27L124 8L219 27L160 46Z':'M44 27L84 8L193 27L153 46Z',rim,1.2,metal)+
          p(s===1?'M160 46L219 27V79L160 98Z':'M44 27L153 46V98L44 79Z',rim,1.2,s===1?edge:face)+
          p('M'+x+' '+y+'l'+w+' '+h+'v52l-'+w+' '+(-h)+'Z','#1d559a',1.2,blue)+
          loop(3,i=>p('M'+x+' '+(y+(i+1)*13)+'l'+w+' '+h,'#d2eaff',1))+
          loop(3,i=>p('M'+(x+w*(i+1)/4)+' '+(y+h*(i+1)/4)+'v52','#d2eaff',1));
        if(s===1)g+=txt(257,59,'UV',accent);
        if(s===2)g+=block(239,52,37,22,8)+p('M239 58l-14-7v25l14-7Z',muted,1.3,slate)+
          p('M223 52L201 40M223 75L201 85',rim)+txt(255,100,t('视点','Camera'),accent);
      }
      break;
    case '2D_Game_Space_Fighter':
      g=loop(35,i=>dot(10+i*8,8+(i*37)%99,i%5===0?1.6:.85,i%4===0?rim:line))+
        (s===0?tag(172,22,104,t('左转 ↶','Turn left'),true)+arrow(139,72,62):
         s===1?p('M119 73H221',muted,1.5,'none','4 5')+p('M187 72Q186 49 173 41l8 2m-8-2 2 9',accent,2)+p('M142 57L221 20',rim,1,'none','4 4'):'')+
        (s===2?p('M44 111L185 45',rim,2)+dot(76,96,2,sea)+dot(102,84,3,sea)+dot(128,72,4,sea):'')+
        '<g transform="translate('+(s===2?'210 33':'100 73')+') rotate('+(s?-25:0)+')">'+
        p('M-30-8L-61 0L-30 8Z','none',0,glass)+p('M-27-5L-48 0L-27 5Z','none',0,jade)+
        p('M-25-24L26-3L35 0L26 3L-25 24L-16 0Z',accent,1.4,blue)+
        p('M-26-8L12-6L35 0L12 6L-26 8L-22 0Z',rim,1.2,metal)+p('M-13-4L16 0L-13 4Z',muted,1,slate)+
        p('M-20-17L1-9M-20 17L1 9','#d2ebff',1.5)+'</g>';
      break;
    case 'reservation':
      if(s===0)g=txt(31,17,t('教室','Room'))+loop(4,i=>txt(87+57*i,17,('0'+(8+i)).slice(-2)+':00'))+
        loop(3,i=>txt(31,44+i*28,'ABC'[i])+loop(4,j=>rect(65+j*57,28+i*28,44,21,i===1&&j===2?blue:metal,'none')))+
        check(194,66,'#fff');
      else{
        g=txt(150,21,t('教室 B  ·  10:00','Room B  ·  10:00'),accent,15,'middle',620);
        if(s===1)g+=tag(8,47,60,t('界面','View'))+arrow(74,60,21)+tag(101,47,90,t('控制器','Controller'),true)+arrow(197,60,20)+tag(223,47,71,t('业务层','Service'),true);
        else g+=tag(19,47,72,t('业务层','Service'))+arrow(98,60,21)+tag(126,47,56,'DAO',true)+arrow(189,60,21)+
          loop(3,i=>p('M218 '+(76-i*17)+'q31-16 62 0v14q-31 16-62 0ZM218 '+(76-i*17)+'q31 16 62 0',rim,1.2,i===2?face:metal))+
          txt(249,73,'MySQL',ink);
      }
      break;
    case 'Java_Data_Structure':
      g=p('M103 10V109H197V10',muted)+
        loop(s===1?4:3,i=>rect(108,85-i*23,84,19,i===(s===1?3:2)?blue:metal,'none')+txt(150,99-i*23,'ABCD'[i],i===(s===1?3:2)?'#fff':ink))+
        p('M213 '+(s===1?25:48)+'h42m-42 0l7-6m-7 6 7 6',accent)+txt(235,s===1?47:70,t('栈顶','Top'))+
        (s===0?'':s===1?txt(34,30,t('压入 D','Push D'),accent)+arrow(66,25,31):txt(34,30,t('弹出 D','Pop D'),accent)+p('M99 25H66l6-5m-6 5 6 5',accent,1.8));
      break;
  }
  return '<svg viewBox="0 0 300 118" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round"><defs>'+defs(g)+'</defs>'+g+'</svg>';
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
    ${groups.map(([[zh,en],rows,id])=>`<details${id?' id="'+id+'"':''}>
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
    const plateRoot=viz.querySelector('.trace-plate');
    plot(plateRoot,plate(repo,n,t),repo,n);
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
    if(button.hasAttribute('data-trace')){
      if(button.getAttribute('aria-pressed')!=='true')step(item,Number(button.dataset.trace));
    }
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
  const release=scope=>scope.querySelectorAll('.trace-plate').forEach(dispose);
  return {restore,release,destroy(){release(root);root.removeEventListener('click',activate);root.removeEventListener('keydown',navigate)}};
}
