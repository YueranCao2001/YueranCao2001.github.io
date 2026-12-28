import {plot,dispose} from './ink.js?v=prism-42';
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
        "将六步趋势预测与调节响应分开建模，在整组留出的试验上评估泛化能力，再通过差分进化搜索可行的参数轨迹。离线比较同时约束每一步的取值范围与相邻两步的最大变化幅度。",
        "The offline study separates six-step trend forecasts from the predicted response to adjustments. Holding out entire trials tests generalization across runs. Differential evolution searches for trajectories subject to operating bounds and maximum changes between steps."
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
        "异常检测与指标复核",
        "Anomaly detection and review",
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
        "在 MNIST 上比较四种卷积网络。瓶颈网络以 2,350 万个参数达到 99.40% 准确率。VGG 风格网络多用约 1.053 亿个参数，准确率提高了 0.14 个百分点。",
        "A four-way comparison on MNIST examined the cost of higher accuracy. A bottleneck network reached 99.40% with 23.5 million parameters. A VGG-style network used 105.3 million additional parameters for a gain of 0.14 percentage points."
      ],
      [
        "hybrid-3d-human-reconstruction",
        "动态人体重建 · 研究方案",
        "Dynamic human reconstruction · Research proposal",
        "本科毕业设计提出一套单视角动态人体重建方案。以图神经网络建模关节约束，用时序编码估计遮挡期间的姿态，为非刚性融合提供运动信息。公开仓库收录研究方案。",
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
        "飞行控制与运动反馈",
        "Flight controls and motion feedback",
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
        "Java 数据结构与状态验证",
        "Java data structures and state validation",
        "用 Java 实现常用数据结构，同时验证接口返回值与内部状态变化。以栈为例，通过连续读取、压入与弹出，检查只读操作是否改变数据，以及成对操作后元素顺序能否恢复。",
        "I implemented common data structures in Java and tested both return values and state changes across operation sequences. For a stack, the checks cover whether a read preserves the data and whether a push followed by a pop restores the original order."
      ]
    ],
    "archive-software"
  ]
];

const traces={
  "transfer-queue": [
    ["中断时","分别续传","逐项验收"],["Disconnect","Resume","Verify"],
    ["示意数据中，A 已完成，B 只写入 3 个块，C 尚未开始。总进度无法代替各文件的独立断点。","保留 A，从 B 的第 4 块继续，C 则从头发送。蓝色块是已保存的内容，绿色块是新写入的内容。","分别校验三份文件的长度与内容。只有全部通过，整批任务才能报告成功。"],
    ["A is complete, B has three blocks on disk and C has not started. A single aggregate offset would lose this distinction.","Keep A, resume B at block four and start C at the beginning. Blue blocks were already present. Teal blocks are new.","Verify each file against its original length and contents. The batch is complete only when every entry passes."]
  ],
  "legalbert-kd-ner": [
    ["固定参数量","只蒸馏输出","两阶段蒸馏"],
    ["Model size","Logits only","Two stages"],
    ["教师模型有 1.08 亿个参数。两种蒸馏方案都使用 6,640 万参数的学生模型，规模约为教师模型的 61.5%。在同一参数预算下，才能比较两种训练方案保留了多少实体识别能力。","基线方案只拟合教师对各标签输出的原始分数。相同测试集上，教师的 F1 为 0.7807，学生为 0.5122。两者相差 0.2685，这也是评估后续改进的基准。","两阶段蒸馏将学生模型的 F1 提高到 0.6361，在不增加参数的情况下追回 0.1239。与教师的差距缩小到 0.1446，相当于弥补了原有差距的 46%。"],
    ["Both distillation runs use a 66.4M-parameter student, 61.5% the size of the 108M teacher. The two training strategies can therefore be compared at the same parameter budget on the legal entity recognition task.","The baseline student learns from the teacher’s raw label scores, or logits. On the same legal NER test, F1 falls from 0.7807 to 0.5122. The resulting gap of 0.2685 sets the benchmark for the second run.","Two-stage distillation raises F1 to 0.6361 without adding parameters. The gain of 0.1239 closes about 46% of the original gap, leaving a difference of 0.1446 from the teacher."]
  ],
  "Kaggle-EV-Purchase-Prediction": [
    ["分层五折","频率编码","融合收益"],
    ["Five folds","Frequency","ROC-AUC"],
    ["按购车意向分层，将样本划为五组，使各组中有购车意向的样本占比接近。每组轮流承担一次验证任务，降低单次划分对模型比较的影响。","以第 5 组为验证集时，只用前四组计算各类别出现的频率，再将这些频率应用于第 5 组。每轮重新拟合编码，避免验证信息进入训练。","逐折拟合收入值频率，再融合模型预测。公开榜 ROC-AUC 从基线 0.94111 升至 0.94439。收入数字的预测信号可能来自合成数据的生成方式，不能据此推断购买原因。"],
    ["Stratification keeps the proportion of prospective buyers similar across five folds. Each fold serves once as the validation set, reducing reliance on a single split.","When fold 5 is held out, category frequencies come from folds 1–4. Fitting the encoder anew in each round keeps validation data out of the training features.","Fold-local income frequencies and a probability ensemble helped lift public ROC-AUC from 0.94111 to 0.94439. Income digits may reflect how the synthetic data was generated. The score cannot establish why people buy cars."]
  ],
  "chart-vlm": [
    ["刻度读数","独立测试","增益归因"],
    ["Read values","Baseline","LoRA gain"],
    ["示例中，第三根柱子没有数值标注，柱顶与纵轴的 30 对齐。将直接读数和算术推理分开评测，能定位错误发生在图形识别还是后续计算。","先用固定的回答格式测试基础模型，减少输出形式对判分的影响。48 道独立合成题中答对 35 道，作为后续微调的对照。","LoRA 微调后，同一测试集答对 44 题，错误从 13 题降至 4 题。按图表是否标出数值分组，净增的 9 题全部来自必须通过图形和刻度读数的图表。"],
    ["The third bar carries no printed value. Its height aligns with 30 on the axis. Testing visual lookup separately from arithmetic helps locate the source of an incorrect answer.","A fixed answer format limits the influence of formatting on scoring. The base model answered 35 of 48 held-out synthetic questions correctly, establishing the comparison for fine-tuning.","LoRA tuning reduced errors from 13 to 4 on the same 48 questions. Grouping charts by whether values were printed shows that all nine additional correct answers came from charts that required reading the marks against the scale."]
  ],
  "intent-routing": [
    ["拆分请求","域内识别","域外误接"],
    ["Test sets","Intent F1","False accepts"],
    ["把请求分成两组评估。330 条域内请求用于检验能否分配到正确的服务意图，200 条域外请求用于检验系统会不会接下超出能力范围的任务。","域内意图分类采用宏平均 F1，各意图类别权重相同。QLoRA 微调后，得分从 95.60% 升至 98.34%，提高 2.74 个百分点。","域内分类改善的同时，200 条域外请求中的误接从 2 条增至 4 条，误接率由 1% 升至 2%。选择上线配置时，还需要比较误派任务的代价与转交人工的成本。"],
    ["The evaluation separates two routing decisions. The 330 supported requests test intent classification. The 200 unsupported requests test whether the system accepts tasks outside its scope.","Macro F1 gives each supported intent equal weight. QLoRA tuning raises the score from 95.60% to 98.34%, a gain of 2.74 percentage points.","The same model accepts four unsupported requests out of 200, up from two. That doubles the false acceptance rate from 1% to 2%. Deployment decisions depend on the cost of an incorrect assignment relative to a human handoff."]
  ],
  "sft-extraction": [
    ["匹配标准","整条核验","空值检查"],
    ["Scoring","Exact match","Null fields"],
    ["每条通知抽取三个字段，只有三项都与标注相符才算整条正确。按这个标准统计，可以直接估计有多少条记录无需人工修正就能交给下游处理。","同一批 64 条合成通知中，DPO 模型完整抽对 40 条。在此基础上继续监督微调（SFT）后，完全匹配数增至 59 条，待修正记录从 24 条降至 5 条。","对原文缺少依据的 28 个字段单独复核，模型将它们全部正确留空。单独统计这类字段，可以识别模型是否补写了原文没有提供的内容，防止这类错误被总体匹配率掩盖。"],
    ["Each notice has three target fields. Counting a record as correct only when every field matches the annotation measures how many records can pass to the next stage without correction.","The DPO model produced 40 exact matches across 64 synthetic notices. Further supervised fine-tuning raised that count to 59. The number of records requiring correction dropped from 24 to 5.","All 28 fields with no supporting value in the source stayed blank. This separate check catches unsupported entries that strong performance on common fields could otherwise conceal."]
  ],
  "industrial-maintenance": [
    ["执行状态","字段依据","校验收益"],
    ["Status","Evidence","Impact"],
    ["“计划检查”和“已检查”指向同一项操作，但只有后者能写入已完成记录。标注规则把操作内容与执行状态分开，保留计划和实际结果的区别。","抽取部件名称和告警码后，逐项回查原文。工单没有提供对应值时保留空值，即使上下文指向某个可能的部件，也不把推测写进正式记录。","固定模型权重，只增加字段校验。64 条工单中，五项全对的记录从 38 条增至 41 条。逐条复查发现，3 处修正都来自去除缺乏原文依据的部件名或告警码。"],
    ["An inspection can appear in a work order as a plan or a completed action. Labeling the action and its status separately prevents a planned inspection from appearing in the maintenance history as completed work.","Each part name and alarm code must be supported by the work order. If the source omits a value, the field stays blank, even when the surrounding text suggests a likely answer.","With model weights fixed, the checks raised five-field exact matches from 38 to 41 of 64 work orders. Reviewing the three corrections showed that each removed an unsupported part name or alarm code."]
  ],
  "rag-baseline": [
    ["配对改写","引文核验","结构化回答"],
    ["Prompt pairs","Free form","Structured"],
    ["围绕虚构政策设计 12 对问题，每对保留相同的信息需求，只改变提问措辞。配对测试可以观察等义改写是否影响回答的完整性和引用质量。","每条回答同时检查两项要求。问题涉及的要点必须全部覆盖，每项结论也必须有引文支持。自由生成的 24 条回答中，13 条同时满足两项要求。","改用结构化回答流程后，24 条提问全部通过核验。在这 12 对提问中，改变问法没有造成要点遗漏或引文失配。更广泛的可靠性仍需用新问题检验。"],
    ["The test pairs twelve questions about fictional policies with equivalent rephrasings. Keeping the information need fixed makes it easier to detect changes in coverage or citation quality caused by wording.","An answer must cover every part of the question and cite material that supports each conclusion. Thirteen of the 24 free-form answers pass both checks.","The structured workflow passed both checks on all 24 prompts. In these 12 pairs, rephrasing produced no missing claims or citation errors. A broader reliability estimate would need new questions."]
  ],
  "local-inference": [
    ["均匀到达","批量到达","尾部时延"],
    ["Steady","Bursts","P90 wait"],
    ["在同一台机器上，每隔 0.8 秒发出一次请求，共 80 次。图中每行对应 16 秒，四行合计 64 秒，平均速率为每秒 1.25 次。先按这一节奏测量排队时延。","保持设备、请求总数和平均速率不变，每 3.2 秒同时发出 4 次请求，共 20 批。图中每列四个点在同一时刻到达，短时间内争用相同的推理资源。","按对数刻度比较排队时延，第 90 百分位从 7.24 毫秒升到 1,482.70 毫秒，约为均匀负载下的 205 倍。只按平均速率估算容量，会低估短时并发造成的等待。"],
    ["The steady run sends one request every 0.8 seconds on a single machine. Each row spans 16 seconds. The four rows cover 80 requests in a 64-second window, or 1.25 requests per second.","The second run sends four simultaneous requests every 3.2 seconds, keeping the machine, total request count and mean rate unchanged. Each vertical group represents one of the 20 bursts.","On the logarithmic scale, P90 queue time rises from 7.24 ms to 1,482.70 ms, about 205 times the steady-load value. Sizing the service from the mean request rate alone would miss the cost of short bursts."]
  ],
  "industrial-data-analyst": [
    ["直接生成","公式提示","周视图复测"],
    ["Direct SQL","Formula","Weekly view"],
    ["Qwen3-4B 直接查询合成停机记录。16 道开发题中，12 条 SQL 能执行，只有 3 条结果正确。图中每列跟踪一道题在不同方案下的表现，区分正确、结果错误和执行失败三种情况。","把跨周区间的计算公式写入提示，要求只统计事件与本周重叠的时长。答对的题目从 3 道增至 8 道，能执行的查询却从 12 条减至 10 条。","SQLite 视图预先计算周内有效时长，模型结合字段说明生成查询，答对 12/16。但 D12 从答对变成了答错。公式方案能识别上周延续至本周的事件，视图方案生成的查询却漏算了它。"],
    ["Qwen3-4B generates SQL over synthetic downtime records. Twelve of 16 queries run, but only three return the right value. Each column tracks one development question, distinguishing incorrect answers from execution failures.","A formula in the prompt limits each outage to the portion that overlaps the reporting week. Correct results rise from 3 to 8, while executable queries fall from 12 to 10.","A SQLite view computes minutes within the reporting week. With the view and a field guide, the model answers 12 of 16 correctly. On D12, the view-based query misses a carryover from the prior week that the formula caught."]
  ],
  "time-series-process-forecast-optimization": [
    ["整组留出","六步预测","约束筛选"],
    ["Holdout","Six steps","Constraints"],
    ["171 组试验中，136 组用于训练，35 组完整留作验证。同一次试验的读数具有时间相关性，按组切分可避免相邻观测同时出现在训练集和验证集中。","用岭回归预测接下来六步的基础趋势，再用 Extra Trees 估计调整参数后的过程响应。对照两条示意曲线，可以区分过程本身的漂移和模型预计的调节效果。","差分进化提出的候选轨迹还要逐步校验。第一条越过参数上限，第二条始终处于允许范围内，却在相邻两步之间变化过大。只有第三条同时满足两类约束，进入后续离线比较。"],
    ["Of 171 trials, 136 are used for training and 35 for validation. Keeping each trial intact prevents adjacent observations from the same time series from appearing on both sides of the split.","Ridge regression forecasts the underlying trend six steps ahead. Extra Trees estimates the response to an adjustment. The two illustrative traces distinguish expected process drift from the modeled effect of a candidate action.","Each candidate from differential evolution is checked at every step. The first exceeds a limit. The second stays within range but changes too abruptly between steps. Only the third meets both constraints and advances to the offline comparison."]
  ],
  "employee-attrition-prediction": [
    ["特征重要性","五折验证","网格搜索"],
    ["Importance","Five folds","Grid search"],
    ["图中 F1 至 F5 为五个示例特征，长度表示随机森林给出的相对重要性。排序可用于选择下一步复核的特征，但无法从中推断员工离职的原因。","对每组候选参数，轮流用四折训练、一折验证，直至每折都参与过一次验证。使用相同的划分，可以降低样本差异对参数比较的干扰。","每个网格点代表一组 Extra Trees 参数。按相同五折上的综合得分选出候选配置。由于这些数据已经参与调参，最终的泛化能力仍需通过独立测试集估计。"],
    ["F1 through F5 stand for five example predictors. The ranking reflects how much the random forest relies on each one. It guides feature review without establishing why employees leave.","Each candidate trains on four folds and is validated on the fifth, rotating until every fold has been held out. Reusing the splits makes the settings directly comparable.","Each cell represents one Extra Trees configuration. The combined score across the same five folds guides selection. An independent test set is still needed to estimate how well the selected model generalizes."]
  ],
  "election-integrity-analytics": [
    ["联合分布","随机分割","指标复核"],
    ["Distribution","Isolation","Review"],
    ["每个点对应一个模拟选区，两个坐标分别代表一项指标。右上角样本偏离主要分布，下一步通过随机切分估计它与其他样本的隔离程度。","图中一次切分就把右上角的点单独分离。孤立森林综合多棵树的切分结果，平均隔离路径越短，样本通常越异常。","回到原始数据，把待核查选区的两项指标与典型水平逐项比较。图中 X2 偏离更大，复核时可先查它的取值和来源。异常分数用于确定核查顺序，原因仍要由原始证据判断。"],
    ["Each point represents a simulated district, positioned by two indicators. The upper-right district sits outside the main cluster. Random partitions quantify how readily it separates from its peers.","A single split isolates the upper-right point in this illustration. Isolation Forest averages path lengths across many trees. Observations isolated in fewer splits tend to be more unusual.","The illustrated review compares each flagged value with a typical observation. X2 shows the larger deviation, making its source the first place to check. The anomaly score sets the review order, while the underlying evidence determines the cause."]
  ],
  "DP_Final_Project": [
    ["重复抽样","候选项核验","置信区间"],
    ["Resampling","Detections","Intervals"],
    ["每行代表从同一总体重新抽取的一批样本。重复识别高频项，可以检验方法对样本构成变化的敏感程度，减少单次抽样带来的偶然性。","按列比较两种方法在同一候选集上的识别结果。示例中第四项只有 TrieHH 选中。如果它属于真实高频集合，这次识别提高了召回率，否则就多了一次误报。","每轮将识别结果与真实高频项对照，用 F1 综合衡量精确率与召回率。示意图中圆点表示多轮均值，横线表示置信区间，便于把平均表现与估计的不确定性一起比较。"],
    ["Each row is a fresh draw from the same population. Repeating the search for frequent items reveals how sensitive the results are to changes in sample composition.","Each column is a candidate considered by both methods. Only TrieHH selects the fourth. If that item belongs to the reference set, the extra detection improves recall. Otherwise it adds a false positive.","Each run compares recovered items with the true frequent set. F1 balances precision and recall. The illustrative dots show mean F1 across runs, and the horizontal intervals show uncertainty in those estimates."]
  ],
  "COSC-5455-Group-Project-Team7": [
    ["主体特征","扩散微调","构图迁移"],
    ["Reference","Fine-tuning","Composition"],
    ["以相机为例，将机身配色、镜头结构和取景器作为辨识主体的依据。背景和相机在画面中的位置可独立变化，两者不参与主体一致性的判断。","用参考图对扩散模型做 DreamBooth 微调。评估时需要区分两种结果，模型可能只记住了原来的构图，也可能真正学会了在不同场景中保留同一主体。","目标构图把相机移到右下方，并将背景改为城市轮廓。先检查两项指令是否生效，再对照机身、镜头与取景器，分别评估构图遵循度和主体一致性。"],
    ["In this example, the camera’s housing, lens assembly and viewfinder identify the subject. Its position and surroundings can change without changing its identity.","DreamBooth adapts a diffusion model to the subject in the reference images. The evaluation separates reproduction of the original composition from preservation of the subject under a new prompt.","The new composition calls for a city skyline and a camera in the lower right. Checking both changes against the prompt, then comparing the camera body, lens and viewfinder, separates instruction following from subject consistency."]
  ],
  "cnn-approx-compression": [
    ["分架构基线","稀疏化复测","全连接层"],
    ["Baselines","Pruning","FC layer"],
    ["为 ResNet-18 和 MobileNetV2 分别测量准确率、模型大小与推理延迟。每种架构与自身的原始版本对照，避免将架构差异误算成压缩收益。","图中叉号表示剪枝后归零的权重。非零参数减少后，文件体积和延迟能否同步下降，取决于存储格式与推理算子对稀疏性的支持。三项指标都要按原测试条件复测。","在已剪枝的 ResNet-18 上，只对全连接层做动态 INT8 量化。分类准确率保持 81.6%，这台 CPU 上的单次推理却多用 0.167 毫秒。仅降低权重位宽，无法保证端到端加速。"],
    ["Record accuracy, model size and latency separately for ResNet-18 and MobileNetV2. Each architecture has its own baseline so that design differences do not distort the compression comparison.","Crosses mark weights set to zero by pruning. Whether sparsity saves disk space or reduces latency depends on the storage format and the inference kernels. Remeasuring accuracy, size and latency under the baseline conditions isolates those effects.","Dynamic INT8 quantization of the pruned ResNet-18’s final layer preserved 81.6% accuracy but added 0.167 ms per inference on this CPU. The end-to-end timing captures costs that a reduction in weight precision alone cannot predict."]
  ],
  "cnn-model-design-tradeoffs": [
    ["参数规模","分类准确率","边际收益"],
    ["Parameters","Accuracy","Trade-off"],
    ["在四种网络中选取规模差异显著的两种。瓶颈网络有 2,350 万个参数，VGG 风格网络有 1.288 亿个，后者的参数量约为前者的 5.5 倍。","在同一 MNIST 手写数字识别任务上，瓶颈网络准确率为 99.40%，VGG 风格网络为 99.54%。放大 99.3% 至 99.6% 的区间后，可以读出两者相差 0.14 个百分点。","VGG 风格网络多用约 1.053 亿个参数，准确率高出 0.14 个百分点。参数预算有限时，这组结果支持优先评估瓶颈网络，推理延迟仍需在目标设备上实测。"],
    ["Two of the four architectures illustrate the scale difference. The VGG-style network has 128.8 million parameters, about 5.5 times the bottleneck network’s 23.5 million.","The bottleneck network reaches 99.40% on MNIST and the VGG-style model reaches 99.54%. A focused axis from 99.3% to 99.6% shows the difference of 0.14 percentage points.","The VGG-style network uses 105.3 million more parameters for a gain of 0.14 percentage points in accuracy. Under a tight parameter budget, the bottleneck network merits testing first. Latency still requires a hardware benchmark."]
  ],
  "hybrid-3d-human-reconstruction": [
    ["单视角采样","遮挡缺帧","时序估计"],
    ["RGB-D","Occlusion","Inference"],
    ["单台 RGB-D 相机同步记录彩色图像和深度。点云只覆盖相机可见的表面。关节被遮挡时，缺少深度观测的位置需要单独标记，以免把遮挡物的深度赋给人体。","连续三帧中，手腕在前后两帧可见，中间一帧因遮挡缺少直接观测。保留遮挡前后的运动信息，可为缺失时刻提供时间约束。","研究方案以关节图表达肩、肘、腕之间的空间约束，再结合时序编码估计中间帧的手腕位置，为非刚性融合提供姿态信息。虚线表示推断轨迹，前后两帧提供直接观测。"],
    ["The RGB-D camera records color and depth from one viewpoint. The point cloud covers visible surfaces only. Marking missing measurements prevents the depth of an occluder from being assigned to a hidden joint.","The wrist is visible in the first and last frames but hidden in the middle. Motion on either side of the gap constrains the range of plausible positions during occlusion.","The proposed joint graph constrains the shoulder, elbow and wrist. Temporal encoding uses neighboring frames to estimate the missing wrist position for nonrigid fusion. The dashed path is inferred, with direct observations at either end."]
  ],
  "ENLP_Project_Group3": [
    ["片段边界","实体类别","模型对照"],
    ["Span limits","Entity types","Model test"],
    ["示例案名中的 A、B 和年份构成三个独立片段，连接词 v. 不属于任何实体。实体级评估要求边界精确匹配，即使类别正确，把 v. 并入任一名称也会造成识别错误。","在边界确定后核对类别。A 和 B 对应当事人，2025 对应日期。将边界偏差和类别混淆分开分析，有助于定位识别错误。","把 RoBERTa 和 LegalBERT 与原始数据、回译增强数据交叉组合，共比较四种配置。回译增强的 LegalBERT 实体级 F1 最高，为 0.8613。再按 14 类实体分别评估，定位整体分数掩盖的差异。"],
    ["A, B and the year are three distinct spans in the example case title. Exact entity matching excludes “v.” from both names. Including it produces an error even if the predicted type is correct.","A and B are parties, and 2025 is a date. Separating incorrect span boundaries from type errors helps identify where recognition failed.","The team crossed two encoders with two training sets on InLegalNER. LegalBERT with back-translation reached the highest entity-level F1 at 0.8613. Separate scores for 14 types reveal errors that the aggregate can hide."]
  ],
  "TripWeaverAgent": [
    ["路径生成","硬约束验证","中断恢复"],
    ["Route plan","Validation","Recovery"],
    ["把访问需求转换成有序站点和路段。图中 5 个站点组成 4 段行程。用相邻站点标识每个路段，就能分别记录约束检查结果和任务进度。","用独立规则验证生成的行程。30 个固定离线用例都满足已实现的硬性约束。这项测试覆盖的是方案可行性，路线是否最优、外部信息是否仍然有效需要分别评估。","假设任务在第 3 站中断。恢复时保留已经完成的两段，沿虚线继续剩余两段。对照恢复前后的路段序列，可以检查已执行的任务是否重复、待执行的任务是否遗漏。"],
    ["The route turns requested stops into an ordered sequence. Five stops define four legs. Identifying each leg by its endpoints lets the planner record rule checks and progress independently.","An independent rule check confirms that all 30 fixed offline cases meet the implemented hard constraints. The result establishes feasibility for those cases. Route optimality and the freshness of external data require separate tests.","An interruption at stop 3 leaves two completed legs and two pending ones. The dashed path resumes there. Comparing the sequence before and after recovery reveals any repeated or skipped leg."]
  ],
  "JobPilotAgent": [
    ["陈述溯源","指标核验","审阅导出"],
    ["Attribution","Fact check","Approval"],
    ["原始材料中的 A、B、C 在简历中重新排序后，仍要能从每条陈述定位到对应证据。以陈述为单位建立关联，段落移动或多轮润色就不会打断复核路径。","示例中两份改写都保留了 n%，第二份却把指标 A 的数值写到了指标 B 上。复核时同时匹配数值、指标和对应经历，才能识别数字未变、语义已经改变的错误。","原始证据与改写内容核验完毕后，用户审阅最终措辞并确认待导出的版本。系统据此生成可编辑的 Word 文档，把自动核查和最终审批分开。"],
    ["The draft reorders three source statements from A, B, C to B, C, A. Linking evidence to each claim keeps the source traceable through reordering and later edits.","Both drafts retain n%, but the second assigns the figure for metric A to metric B. Checking the value, metric and experience together catches a change of meaning that a numerical comparison would miss.","The user reviews the fact-checked wording and approves a specific draft for export. That approved version supplies the editable Word document. Automated source checks support the review while the user retains control over the final wording."]
  ],
  "text-mining-tfidf-pipeline": [
    ["分词规范化","词干归并","稀疏表示"],
    ["Tokenize","Stemming","TF-IDF"],
    ["统一大小写、剔除标点并分词后，例句仍包含 play、playing 和 played 三个不同词项。此时直接统计词频，会把同一词干的多种形式分开计算。","提取词干后，三种词形均映射到 play，词表中只需保留一个对应特征。这种归并有助于匹配不同词形，也会舍弃部分语法信息。","在共享词表上计算 TF-IDF，每行是一篇文档，首列对应 play。方格表示非零权重，点表示零。只保存非零项的位置和数值，仍能沿同一列比较不同文档。"],
    ["After case normalization and punctuation removal, the tokenizer still distinguishes play, playing and played. Counting at this stage would spread occurrences of a single stem across three features.","Stemming maps all three forms to play. A shared feature lets documents match across word forms at the cost of some grammatical distinctions.","TF-IDF uses one vocabulary across documents, with play in the first column. Squares mark nonzero weights and dots mark zeros. Storing only the positions and values of nonzero entries preserves alignment across documents."]
  ],
  "left_file_sharing": [
    ["写入进度","断点偏移","增量补发"],
    ["Write offset","Disconnect","Resume"],
    ["将 12 KiB 示例文件按每格 1 KiB 展示。接收端已写入 5 KiB。续传进度以接收端完成的写入为准，发送端发出的字节数可能更多。","断线时，接收端记录下一次写入的字节偏移量 5,120。这个位置恰好接在已有的 5 KiB 数据之后，重连时双方可以据此对齐进度。","重连时从字节偏移 5,120 继续发送，接收端保留已写入的 5 KiB，只补齐剩余 7 KiB。完成后再校验文件完整性，确认断点两侧没有重复或遗漏的字节。"],
    ["The example file contains twelve 1 KiB blocks. Five have been written at the destination. Progress depends on the receiver’s completed writes, since the sender may already have sent more bytes.","When the connection drops, the receiver records offset 5,120 for the next write. This places the restart immediately after the 5 KiB already saved.","After reconnecting, the sender resumes at byte offset 5,120. The receiver keeps its first 5 KiB and receives the remaining 7 KiB. A final integrity check detects missing or duplicated bytes across the join."]
  ],
  "vr-survival-crafting-game": [
    ["手柄抓取","配方合成","网格寻路"],
    ["Pickup","Crafting","NavMesh"],
    ["材料 A 被手柄选中后，检查它是否进入已拾取状态，再通过头显确认物体随手柄移动。分别核对状态和画面，可以区分抓取失败与位置跟踪异常。","示例配方消耗 A、B 各一份并生成一件成品。合成后同时检查输出物和两种材料的剩余数量，可以发现成品正常出现、输入材料却未扣除或重复扣除的问题。","场景中的角色通过 NavMesh 寻路。沿计算出的路线检查转折点和终点，验证角色能否在可通行区域内绕开障碍并抵达目的地。"],
    ["Selecting item A should put it in the held state. Its motion in the headset should then follow the controller. Checking both helps distinguish a failed grab from a tracking problem.","The example recipe consumes one unit each of A and B and produces one item. Checking both the output and the remaining inventory catches cases where the item appears but an input was skipped or deducted twice.","A navigation mesh defines where the character can move. Inspecting the turns and endpoint of the computed path verifies whether it can reach the goal without crossing the obstacle."]
  ],
  "computer_graphics": [
    ["变换层级","纹理坐标","视点变换"],
    ["Hierarchy","UV mapping","Camera"],
    ["几何体 A 和 B 共用一个父节点。移动父节点时，两者应保持相对位置。只调整 A 的局部变换时，B 应保持不动。这两项检查可验证变换的作用范围。","用 UV 坐标把规则网格映射到选定表面，并标出一个参考顶点。比较网格方向、间距和参考点位置，可以区分坐标翻转、局部拉伸和材质映射偏移。","移动相机后，带纹理的面转到画面右侧。网格受到投影压缩，标记点仍应落在同一个顶点。若标记相对表面滑动，就要复查纹理坐标与几何顶点的绑定。"],
    ["Meshes A and B share a parent. Moving that parent should preserve their relative positions. Changing only A’s local transform should leave B untouched. Together these checks test how transforms propagate.","UV coordinates place a regular grid on the selected face. A marked corner anchors the comparison. Grid direction, spacing and corner position help distinguish flipped coordinates, local stretching and an offset texture.","After the camera moves, the textured face appears on the right. Projection narrows the grid, while the marker should stay on the same vertex. Any drift calls for checking how texture coordinates are bound to the mesh."]
  ],
  "2D_Game_Space_Fighter": [
    ["输入方向","机头旋转","位移核验"],
    ["Turn input","Heading","Movement"],
    ["把初始航向设为水平向右，左转对应画面中的逆时针旋转。先固定坐标系和输入方向，再沿同一次操控分别检查姿态与位移。","对照水平与斜向虚线，检查脚本是否按左转指令更新了机头朝向。确认旋转结果后，还需要独立核对位移所沿的方向。","实际航迹应在转向点由水平向右改为斜向右上方。如果机头已经旋转、位移却沿旧航向继续，优先检查移动脚本读取方向向量和更新姿态的先后顺序。"],
    ["With the ship initially pointing right, a left turn should rotate it counterclockwise on screen. A fixed coordinate convention makes it possible to inspect orientation and movement separately for the same input.","The horizontal and diagonal guides show the change in orientation after the turn input. The next check is whether the movement code uses that new heading.","At the turn, the path should bend from horizontal toward the upper right. If the nose rotates but the ship continues straight, check whether the movement script reads the heading before or after the rotation update."]
  ],
  "reservation": [
    ["时段映射","业务校验","持久化"],
    ["Time slot","Service","Persistence"],
    ["选择课表中 B 教室与 10:00 的交点。界面将行列位置转换成教室与时段两个业务字段，后续处理无需依赖课表的显示顺序。","控制器接收教室与时段信息，再交给业务层处理预约规则。将规则集中在业务层，便于在更换界面时保持判断标准一致。","数据访问对象（DAO）负责 MySQL 的预约查询与写入，业务层使用预约结果判断后续流程。这样可以分别修改数据库查询与预约规则，减少表结构变化对界面和控制器的影响。"],
    ["The selected timetable cell represents room B at 10:00. The interface converts its coordinates into a room and a time so downstream logic is independent of the display order.","The controller passes the room and time to the service layer. Keeping booking rules there preserves the same decision criteria when the interface changes.","A data access object handles MySQL reads and writes. The service works with booking records, keeping rule changes separate from query changes and limiting the effect of schema revisions on the controller and the view."]
  ],
  "Java_Data_Structure": [
    ["只读约束","压栈状态","出栈恢复"],
    ["Peek","Push D","Pop D"],
    ["初始状态自底向上是 A、B、C。调用 peek() 应返回 C，元素数量仍为 3。除了核对返回值，还要对照操作前后的完整序列，验证只读操作不会改变内部状态。","执行 push(D) 后，栈顶变为 D，元素数量从 3 增至 4，原有 A、B、C 的相对顺序保持不变。三项条件一起验证写入位置和计数更新是否一致。","pop() 应返回 D，栈顶重新指向 C，元素数量回到 3。将最终序列与初始序列逐项比较，既验证后进先出，也能发现压栈或出栈时意外改写了下层元素的问题。"],
    ["Starting from A, B, C in bottom-to-top order, peek() should return C and leave the size at three. Comparing the full sequence before and after the call checks that the read has no side effects.","After push(D), the top becomes D, the size increases from three to four, and A, B, C retain their order. Checking all three conditions tests the insertion point and the size update together.","Calling pop() should return D, restore C to the top and reduce the size to three. Comparing the resulting sequence with the starting state detects changes below the top that a return-value check would miss."]
  ]
};
function plate(repo,s,t,scope="study") {
  // Each open project owns its paints. Replacing a step keeps the same IDs.
  const key=scope+'-'+repo+'-';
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
  const tag=(x,y,w,text,active=false)=>rect(x,y,w,26,'none',active?accent:line,5)+txt(x+w/2,y+18,text,active?accent:ink);
  const arrow=(x,y,len,c=accent)=>p('M'+x+' '+y+'h'+len+'l-5-5m5 5-5 5',c,1.8);
  const check=(x,y,c=sea)=>p('M'+x+' '+y+'l4 4 9-11',c,2.4);
  const ring=(x,y,r,c=accent)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="1.5"/>';
  const block=(x,y,w,h,z,active=false)=>{
    const f=active?blue:face,c=active?'#245da5':rim;
    return p('M'+x+' '+(y+h+2)+'h'+w+'l'+z+' -'+z/2+'H'+(x+z)+'Z','none',0,fine)+
      p('M'+x+' '+y+'l'+z+' -'+z/2+'h'+w+'l-'+z+' '+z/2+'z',c,.9,active?glass:metal)+
      p('M'+(x+w)+' '+y+'l'+z+' -'+z/2+'v'+h+'l-'+z+' '+z/2+'z',c,.9,active?'#193f7a':edge)+
      rect(x,y,w,h,f,c,1)+p('M'+(x+1)+' '+(y+1)+'h'+(w-2),'#ffffff77',1);
  };
  const strip=(x,y,w,h,value,fill=blue)=>rect(x,y,w,h,mix(tint,surface,64),'none',h/3)+
    rect(x,y,w*value,h,fill,'none',h/3);
  const left=(x,y,str,c=ink,size=13)=>txt(x,y,str,c,size,'start');
  const right=(x,y,str,c=ink,size=13)=>txt(x,y,str,c,size,'end',600);
  const rule=(x,y,X,Y,c=line,w=1.3,d='none')=>p('M'+x+' '+y+'L'+X+' '+Y,c,w,'none',d);
  const mark=(x,y,c=accent)=>ring(x,y,6,c)+dot(x,y,2.8,c);
  const cross=(x,y,c=warn)=>p('M'+(x-4)+' '+(y-4)+'l8 8m-8 0 8-8',c,2.3);
  // Use positions on a labelled axis for close estimates. Bar length always starts at zero.
  function pair(metric,delta,names,values,labels,ticks,format=String,c=accent){
    const x=v=>97+(v-ticks[0])/(ticks.at(-1)-ticks[0])*123;
    return left(7,17,metric)+right(293,17,delta,c,14)+
      ticks.map(v=>rule(x(v),30,x(v),91,line,1,'2 4')+txt(x(v),109,format(v),muted,12)).join('')+
      loop(2,i=>rule(97,44+i*34,220,44+i*34))+
      rule(x(values[0]),44,x(values[1]),78,c,1.8)+
      loop(2,i=>{
        const y=44+i*34,inkColor=i?c:ink;
        return left(7,y+4,names[i],inkColor,12.5)+right(293,y+5,labels[i],inkColor,14)+mark(x(values[i]),y,inkColor);
      });
  }
  // Each square is one observation, grouped by outcome, never a guessed case ID.
  function counts(total,a,b,title,detail){
    const x=11,y=25,cols=8,rows=total/cols,h=85/rows,w=19;
    const active=b==null?a:b;
    return left(9,15,title)+
      loop(total,i=>{
        const X=x+(i%cols)*w,Y=y+Math.floor(i/cols)*h;
        if(i<a)return rect(X,Y,14,h-3,blue,'none',1.5);
        if(i<active)return rect(X,Y,14,h-3,jade,'none',1.5);
        return rect(X,Y,14,h-3,'none',line,1.5);
      })+
      txt(233,52,active+' / '+total,b==null?accent:sea,23,'middle',650)+
      txt(233,79,detail,muted,12.5)+
      (b==null?'':rule(186,94,280,94,sea,2.3));
  }
  const foldGrid=()=>loop(5,i=>txt(26,22+i*18,i+1,muted)+
    loop(5,j=>rect(50+j*48,10+i*18,42,14,i===j?blue:'none',i===j?'none':line,2)))+
    txt(150,112,t('每轮留出一折验证','One validation fold per round'),muted);
  let g='';
  switch(repo){
    case 'legalbert-kd-ner': {
      const names=[t('教师模型','Teacher'),t('输出蒸馏','Logits'),t('两阶段蒸馏','Two-stage')];
      const values=s?[.7807,.5122,.6361]:[108,66.4,66.4],max=s?1:108;
      g=left(8,16,s?t('识别 F1','NER F1'):t('模型参数','Parameters'))+
        right(292,16,s?(s===1?t('差距 0.2685','Gap 0.2685'):t('差距 0.1446','Gap 0.1446')):t('学生模型 61.5%','Student 61.5%'),s===2?sea:accent)+
        loop(3,i=>{
          const y=38+i*30,target=84+140*values[i]/max;
          if(s===1&&i===2)return '';
          return left(8,y+5,names[i],ink,12.5)+right(292,y+5,values[i]+(s?'':'M'))+
            rule(84,y,224,y)+rect(84,y-5,target-84,10,[slate,blue,jade][i],'none',1)+
            (s&&i?rule(target+2,y,84+140*.7807,y,warn,1.6,'3 3'):'');
        })+
        (s?rule(84+140*.7807,30,84+140*.7807,s===1?79:108,muted,1.3,'3 3'):'');
      break;
    }
    case 'Kaggle-EV-Purchase-Prediction':
      if(!s)g=foldGrid();
      if(s===1)g=loop(5,i=>rect(15+i*56,12,48,27,'none',i===4?sea:accent,4)+txt(39+i*56,31,'F'+(i+1),i===4?sea:accent))+
        p('M39 44V54H207V44M95 44V54M151 44V54M123 54V69',accent,1.7)+
        tag(16,70,163,t('拟合类别频率','Fit frequencies'))+
        p('M179 83H263V45l-5 6m5 -6l5 6',sea,1.9)+txt(225,75,t('应用','Apply'),sea)+
        txt(150,113,t('仅用前四折拟合','Train on folds 1–4 only'),muted,12);
      if(s===2)g=pair(t('公开榜 ROC-AUC','Public ROC-AUC'),'+0.00328',['CatBoost',t('模型集成','Ensemble')],[.94111,.94439],['0.94111','0.94439'],[.94,.943,.946],v=>v.toFixed(3));
      break;
    case 'chart-vlm':
      if(!s)g=loop(4,i=>rule(39,99-i*24,277,99-i*24,i===3?accent:line,1,'3 4')+txt(23,103-i*24,i*10,i===3?accent:ink))+
        loop(4,i=>rect(54+i*57,99-[48,36,72,60][i],35,[48,36,72,60][i],i===2?blue:metal,i===2?'none':rim))+
        txt(185,19,'?',accent,17,'middle',700);
      else g=counts(48,35,s===2?44:null,s===1?t('基础模型 · 答对题数','Base · correct answers'):t('LoRA · 答对题数','LoRA · correct answers'),
        s===1?t('13 道错误','13 errors'):t('无标注图净增 9 题','+9 on unlabeled'));
      break;
    case 'intent-routing':
      if(!s)g=left(8,19,t('路由评估集','Routing evaluation'))+right(292,19,t('530 条','530 queries'))+
        rect(9,34,173,15,blue,'none',2)+rect(186,34,105,15,jade,'none',2)+
        rule(9,56,9,104,accent,2)+rule(185,56,185,104,sea,2)+
        left(17,72,t('域内 330','In scope 330'),accent)+left(194,72,t('域外 200','Other 200'),sea)+
        left(17,97,t('意图分类','Intent classification'))+left(194,97,t('拒识','Rejection'));
      if(s===1)g=pair(t('域内宏平均 F1','Macro F1'),t('+2.74 个百分点','+2.74 pp'),[t('基线','Base'),'QLoRA'],[95.6,98.34],['95.60%','98.34%'],[95,97,99],v=>v+'%');
      if(s===2)g=left(8,18,t('域外误接','False accepts'))+right(292,18,'1% → 2%',warn,15)+
        loop(2,i=>{
          const y=46+44*i;
          return left(8,y+5,i?'QLoRA':t('微调前','Base'))+right(292,y+5,(i?4:2)+' / 200',warn,14)+
            loop(4,j=>ring(103+j*29,y,9,i||j<2?warn:line)+(i||j<2?cross(103+j*29,y):''));
        });
      break;
    case 'sft-extraction':
      if(!s)g=left(8,16,t('原文标注','Labels'))+left(205,16,t('整条匹配','Record'))+
        loop(3,i=>tag(9,23+31*i,85,t('字段 ','Field ')+(i+1))+check(105,37+31*i)+rule(124,36+31*i,143,36+31*i,sea))+
        p('M143 36V98M143 67H203',sea,1.6)+dot(143,67,3,sea)+txt(174,59,'AND',sea)+tag(206,54,83,'3 / 3',true);
      if(s===1)g=counts(64,40,59,t('DPO → SFT · 完全匹配','DPO → SFT · exact matches'),t('净增 19 条','+19 matches'));
      if(s===2)g=left(9,17,t('无原文依据的字段','Unsupported fields'))+
        loop(28,i=>rect(10+(i%7)*24,26+Math.floor(i/7)*22,18,16,'none',sea,2)+rule(15+i%7*24,34+Math.floor(i/7)*22,23+i%7*24,34+Math.floor(i/7)*22,sea))+
        txt(235,62,'28 / 28',sea,22)+txt(235,87,t('正确留空','Left blank'),muted);
      break;
    case 'industrial-maintenance':
      if(!s)g=left(7,18,t('工单原文','Source text'))+right(293,18,t('执行状态','Status'))+
        loop(2,i=>{
          const y=46+44*i;
          return left(8,y+5,i?t('“已检查”','“Inspected”'):t('“计划检查”','“Plan to inspect”'))+
            arrow(127,y,43)+tag(181,y-13,110,i?t('已完成','Complete'):t('待执行','Planned'),!!i);
        });
      if(s===1)g=left(8,17,t('核对工单','Check source'))+right(292,17,t('缺少依据','No evidence'),warn)+
        loop(2,i=>tag(8,32+i*43,94,i?t('告警码','Alarm code'):t('部件','Part'))+rule(102,45+i*43,132,45+i*43)+
          ring(147,45+i*43,10,warn)+cross(147,45+i*43)+arrow(164,45+i*43,29)+tag(201,32+i*43,91,t('留空','Blank'),true));
      if(s===2)g=counts(64,38,41,t('五字段完全匹配','All five fields correct'),t('校验净增 3 条','+3 with checks'));
      break;
    case 'rag-baseline':
      if(!s)g=left(9,17,t('12 对等义问句','12 paired prompts'))+right(291,17,'12 × 2',accent,15)+
        loop(2,i=>left(9,49+42*i,i?t('改写','Variant'):t('原问','Original'),i?sea:accent))+
        loop(12,i=>{
          const x=82+i*18;
          return rule(x,45,x,87)+dot(x,45,5,blue)+dot(x,87,5,jade);
        });
      else g=counts(24,13,s===2?24:null,s===1?t('自由回答 · 两项均通过','Free form · both checks'):t('结构化回答 · 两项均通过','Structured · both checks'),
        s===1?t('11 条未通过','11 failures'):t('12 对全部通过','All 12 pairs pass'));
      break;
    case 'local-inference':
      if(s===2)g=pair(t('P90 毫秒 · 对数轴','P90 ms · log scale'),'204.8×',[t('均匀发送','Steady'),t('成批发送','Bursts')],[7.24,1482.70].map(Math.log10),['7.24','1,482.70'],[0,1,2,3,4],v=>['1','10','100','1k','10k'][v],warn);
      else g=left(9,17,t('80 次请求','80 requests'))+right(291,17,s?t('每 3.2 秒 4 次','4 every 3.2 s'):t('每 0.8 秒 1 次','1 every 0.8 s'),s?sea:accent)+
        loop(4,i=>{
          const y=39+i*20;
          return left(8,y+1,i*16+' s',muted,12)+rule(49,y+2,291,y+2)+
            loop(20,j=>dot(52+(s?Math.floor(j/4)*48:12*j),s?y-4.2*(j%4):y-6,s?1.6:2.3,s?sea:accent));
        })+txt(169,115,t('每行 16 秒 · 时间 →','16 s per row · time →'),muted,12);
      break;
    case 'industrial-data-analyst': {
      // D01–D16, in order, from results/2026-12-27/scores.json.
      // Symbols encode correct values, wrong values, and SQL errors/truncation.
      const scores=["vcvvvv--vvcv--vc","ccvc-c--c-cc-v-c","cccccccccccvv-vc"];
      const labels=t(['直接查询','区间公式','周视图'],['Direct','Formula','View']);
      const x=i=>64+11.6*i;
      const mark=(x,y,status)=>status==='c'?dot(x,y,4.2,sea):status==='v'?
        p('M'+(x-3)+' '+(y-3)+'l6 6m-6 0 6-6',warn,1.9):p('M'+(x-3)+' '+y+'h6',muted,1.7);
      g=(s===2?rect(x(11)-6,19,12,70,'none',warn,3):'')+
        [0,3,7,11,15].map(i=>txt(x(i),14,'D'+String(i+1).padStart(2,'0'),s===2&&i===11?warn:muted,12)).join('')+
        loop(3,j=>{
          const y=32+j*24,c=j===s?accent:muted;
          return txt(3,y+4.5,labels[j],c,12.5,'start',j===s?650:500)+
            loop(16,i=>j>s?dot(x(i),y,1.4,line):mark(x(i),y,scores[j][i]))+
            (j>s?'':txt(298,y+5,scores[j].split('c').length-1+'/16',c,13,'end',600));
        })+p('M3 93H297',line,1)+
        mark(10,106,'c')+txt(20,111,t('结果正确','Correct'),ink,12,'start')+
        mark(87,106,'v')+txt(97,111,t('结果有误','Wrong value'),ink,12,'start')+
        mark(198,106,'-')+txt(208,111,t('未执行成功','Did not run'),ink,12,'start');
      break;
    }
    case 'time-series-process-forecast-optimization':
      if(s===0)g=left(10,18,t('整组划分','Whole-trial split'))+right(291,18,t('171 组试验','171 trials'),ink)+
        loop(171,i=>dot(11+(i%19)*8.7,29+Math.floor(i/19)*9.75,3.1,i<136?blue:jade))+
        left(192,48,t('训练 136 组','136 train'),accent,15)+left(192,86,t('验证 35 组','35 held out'),sea,15);
      if(s===1)g=left(7,19,'Ridge',accent)+left(7,38,t('趋势','Trend'),muted,12)+
        left(7,67,'Extra Trees',sea)+left(7,86,t('调节响应','Response'),muted,12)+
        loop(6,i=>rule(101+i*36,6,101+i*36,89,line,1,'3 4')+txt(101+36*i,106,'+'+(i+1),muted))+
        loop(2,j=>{const v=j?[70,60,64,51,72,65]:[17,27,11,21,31,28],c=j?sea:accent;
          const line=v.map((y,i)=>(i?'L':'M')+(101+36*i)+' '+y).join('');
          return p(line,c,2)+loop(6,i=>dot(101+36*i,v[i],3.5,c));
        })+left(7,106,t('示意','Example'),muted,12);
      if(s===2)g=loop(3,i=>{
        const y=11+i*36;
        return left(8,y+16,[t('超出范围','Out of range'),t('步幅过大','Step too large'),t('可行','Feasible')][i],i===2?sea:ink,12.5)+
          rule(107,y,256,y,line,1,'3 3')+rule(107,y+22,256,y+22,line,1,'3 3')+
          p(['M110 27L138 20L166 13L194 5L222 15L250 12','M110 64L138 62L166 64L194 48L222 50L250 50','M110 100L138 97L166 94L194 92L222 94L250 88'][i],i===2?sea:accent,2)+
          (i===0?ring(194,5,4,warn):i===1?rule(166,64,194,48,warn,3):'')+
          (i===2?check(270,95):cross(277,y+11));
      });
      break;
    case 'employee-attrition-prediction':
      if(!s)g=left(8,16,t('随机森林','Random forest'))+right(292,16,t('重要性示意','Example ranks'),muted)+
        loop(5,i=>{
          const y=32+i*18,x=275-i*45;
          return left(9,y+4,'F'+(i+1))+rule(47,y,284,y)+rule(47,y,x,y,i===0?accent:muted,2.4)+mark(x,y,i===0?accent:muted);
        });
      if(s===1)g=foldGrid();
      if(s===2)g=left(8,17,'Extra Trees')+right(292,17,t('示意','Illustration'),muted)+
        loop(4,i=>loop(6,j=>rect(8+j*24,29+i*20,18,14,i===1&&j===3?blue:'none',i===1&&j===3?accent:line,2)))+
        p('M98 56H107V46H173V85H198',accent,1.8)+
        left(188,52,t('五折汇总','Five folds'))+tag(198,72,93,t('选定参数','Selection'),true);
      break;
    case 'election-integrity-analytics': {
      const X=228,Y=17;
      g=rule(12,8,12,92)+rule(12,92,288,92)+
        loop(31,i=>dot(90+Math.cos(i*2.4)*(12+i*1.8),52+Math.sin(i*2.4)*(7+i*.8),3.2,slate))+
        dot(X,Y,3.5,warn)+ring(X,Y,8,warn)+
        (s?rule(171,7,171,92,accent,1.7,'4 4'):'')+
        (!s?txt(X,49,t('待核查','Candidate'),warn):s===1?txt(X,50,t('一次分离','One split'),warn):
          rule(X,25,X,36,warn)+loop(2,i=>left(181,52+25*i,'X'+(i+1),ink,12)+rule(205,48+25*i,285,48+25*i)+
            dot(226+i*7,48+25*i,3,slate)+mark(249+31*i,48+25*i,warn)))+
        txt(150,112,s<2?t('模拟选区 · 两项指标','Simulated districts · two indicators'):t('示意 · 典型值与待核查值','Example · typical vs flagged values'),muted,12);
      break;
    }
    case 'DP_Final_Project':
      if(s===0)g=left(8,17,t('同一总体','Same population'))+right(292,17,t('抽样示意','Sample draws'),muted)+
        loop(3,i=>left(12,42+i*31,'#'+(i+1))+loop(9,j=>dot(60+j*28,37+i*31,6,[blue,jade,slate][['010201022','101001202','002101020'][i][j]])));
      if(s===1)g=loop(6,j=>txt(100+j*34,16,j+1,j===3?warn:muted,12))+
        loop(2,i=>left(10,41+i*35,i?'TrieHH':'SFP')+
          loop(6,j=>rect(89+j*34,26+i*35,22,20,[[0,1,4],[0,1,3,4]][i].includes(j)?blue:'none',line,2)))+
        rect(185,21,34,66,'none',warn,4)+txt(150,111,t('示意 · 第 4 项需核验','Example · verify candidate 4'),warn);
      if(s===2)g=left(8,17,t('F1 置信区间','F1 intervals'))+right(292,17,t('示意','Illustration'),muted)+
        loop(2,i=>{
          const y=43+i*36,a=i?136:107,b=i?243:256;
          return left(8,y+5,i?'TrieHH':'SFP')+rule(93,y,279,y)+
            rule(a,y,b,y,i?sea:accent,2.4)+rule(a,y-7,a,y+7)+rule(b,y-7,b,y+7)+mark((a+b)/2,y,i?sea:accent);
        })+txt(180,109,t('点为均值，线为区间','Mean and interval'),muted,12);
      break;
    case 'COSC-5455-Group-Project-Team7':{
      // A camera with the same viewfinder, lens rings and cobalt housing in both scenes.
      const camera=(x,y)=>rect(x-15,y-15,11,7,slate,muted,2)+rect(x+10,y-14,8,5,metal,muted,2)+
        rect(x-22,y-11,44,27,blue,'#214576',5)+rect(x-21,y-10,42,6,metal,'none',2)+
        rect(x-18,y-8,7,3,ink,'none',1)+dot(x+15,y-7,1.8,warn)+rect(x-19,y-2,6,15,slate,'none',2)+
        dot(x+3,y+4,11,'#183154')+dot(x+3,y+4,9,metal)+dot(x+3,y+4,7,'#0d213e')+dot(x+3,y+4,5,'#235386')+
        dot(x+5,y+2,2,'#c0ecff')+dot(x+1,y+6,1.2,'#84dfef');
      const frame=(x,y,scene)=>rect(x,y,104,72,scene?face:metal,rim,6)+
        (scene?p('M'+(x+7)+' '+(y+64)+'v-28h13v-11h11v-14h8v20h10v-13h12v17h31',muted,1.4)+dot(x+16,y+14,5,gold):
          p('M'+(x+5)+' '+(y+55)+'h94',line))+
        p('M'+(x+10)+' '+(y+18)+'v-9h10m64 0h10v9m0 36v9h-10m-64 0h-10v-9',muted,1.2)+camera(x+(scene?70:52),y+(scene?46:39));
      if(s===0)g=frame(18,12,false)+p('M131 31L179 26M131 67L179 72',rim,1.2,'none','3 4')+
        ring(229,47,35,accent)+camera(229,47)+txt(70,106,t('参考图','Reference'))+txt(229,106,t('主体','Subject'),accent);
      if(s===1)g=camera(38,50)+arrow(67,51,26)+tag(101,38,101,'DreamBooth',true)+arrow(210,51,20)+
          camera(262,50)+txt(38,100,t('参考图','Input'))+txt(152,100,t('扩散模型微调','Adapt model'),accent)+txt(262,100,t('主体','Subject'));
      if(s===2)g=frame(14,10,false)+arrow(130,46,38)+frame(181,10,true)+txt(66,105,t('参考图','Reference'))+txt(233,105,t('新构图','New scene'),accent);
      break;
    }
    case 'cnn-approx-compression':
      if(s<2){
        g=left(8,17,s?t('剪枝示意','Pruning example'):t('基线','Baseline'))+
          right(292,17,'ResNet-18 · MobileNetV2',muted,12)+
          loop(5,i=>loop(7,j=>s&&(i+j)%2?cross(17+j*17,33+i*17,muted):dot(17+j*17,33+i*17,5.4,blue)))+
          arrow(136,67,23)+loop(3,i=>left(182,42+i*28,[t('准确率','Accuracy'),t('模型大小','Model size'),t('推理延迟','Latency')][i],ink))+
          p('M176 31H168V100H176',accent);
      }else{
        g=left(7,17,t('剪枝后 ResNet-18','Pruned ResNet-18'))+right(293,17,'FC · INT8',accent)+
          rule(150,31,150,106)+
          txt(76,50,t('分类准确率','Accuracy'),muted)+txt(225,50,t('推理时间变化','Latency change'),muted)+
          txt(76,79,'81.6%',sea,22,'middle',650)+txt(225,79,'+0.167 ms',warn,20,'middle',650)+
          txt(76,103,t('保持不变','Unchanged'),sea,12)+txt(225,103,t('单次 CPU 推理','Per CPU call'),warn,12);
      }
      break;
    case 'cnn-model-design-tradeoffs':
      if(!s)g=left(8,17,t('参数规模','Parameters'))+right(292,17,'5.48×',accent,14)+
        loop(2,i=>left(8,46+i*46,i?'VGG':'Bottleneck')+right(292,46+i*46,i?'128.8M':'23.5M',i?accent:ink,15)+
          strip(8,52+i*46,284,10,i?1:23.5/128.8,i?blue:slate));
      if(s===1)g=pair(t('MNIST 准确率','MNIST accuracy'),t('+0.14 个百分点','+0.14 pp'),['Bottleneck','VGG'],[99.4,99.54],['99.40%','99.54%'],[99.3,99.45,99.6],v=>v+'%');
      if(s===2)g=txt(150,19,'Bottleneck → VGG')+rule(150,31,150,107)+
        txt(76,45,t('新增参数','More parameters'),muted)+txt(225,45,t('准确率变化','Accuracy gain'),muted)+
        txt(76,74,'+105.3M',ink,21,'middle',650)+txt(225,74,'+0.14 pp',accent,21,'middle',650)+
        loop(2,i=>rect(15,85+13*i,122*(i?1:23.5/128.8),8,i?blue:slate,'none',1)+
          rect(165,85+13*i,122*(i?.9954:.994),8,i?blue:slate,'none',1));
      break;
    case 'hybrid-3d-human-reconstruction':{
      // With particles, a rectangle does not mask the arm behind it.
      // Actually suppress unobserved joints in the middle RGB-D frame.
      const pose=(x,i,hide=false)=>{
        const hand=[57,37,18][i],elbow=[51,41,31][i];
        const arm=hide?'':'L'+(x+17)+' '+elbow+'L'+(x+28)+' '+hand;
        const joints=[[0,32],[0,56],[-15,41],[10,69],[-10,74]];
        if(!hide)joints.push([17,elbow],[28,hand]);
        return dot(x,19,8,slate)+p('M'+x+' 30v26',muted,14)+
          p('M'+(x-5)+' 32l-10 9-7 13M'+(x-3)+' 57l-7 17-7 12M'+(x+3)+' 57l7 12 5 17M'+(x+5)+' 32'+arm,muted,6)+
          p('M'+x+' 26v29M'+(x-6)+' 33h12'+arm,surface,1.1)+
          joints.map(([dx,dy])=>dot(x+dx,dy,2.8,accent)).join('');
      };
      if(!s){
        g=p('M81 42L191 6V93L81 64Z',rim,1,paint('beam'))+block(15,38,59,26,8,true)+
          dot(31,51,9,metal)+dot(31,51,6,slate)+dot(32,50,2,'#bafaff')+dot(55,51,6,slate)+dot(55,51,3,'#41dfdf')+
          txt(48,85,'RGB-D',accent)+pose(218,1)+loop(24,i=>dot(181+Math.sin(2.5*i)*9,12+i*3,1.4,sea))+
          txt(218,109,t('表面采样','Surface depth'),muted);
      }else{
        g=loop(3,i=>pose(46+94*i,i,i===1)+txt(46+94*i,109,['t − 1','t','t + 1'][i],muted))+
          rect(149,9,43,56,'none',rim,4)+loop(4,i=>p('M152 '+(13+i*6)+'h37',fine,1))+
          ring(74,57,5,sea)+ring(262,18,5,sea);
        if(s===1)g+=txt(171,49,'?',warn,18);
        if(s===2)g+=p('M145 32L157 41 168 37',accent,3)+p('M74 57L168 37L262 18',sea,1.6,'none','4 4')+ring(168,37,6,sea);
      }
      break;
    }
    case 'ENLP_Project_Group3':
      if(s===2)g=left(7,17,'InLegalNER')+right(293,17,t('14 类实体','14 entity types'),muted)+
        loop(2,i=>left(7,48+i*45,i?'LegalBERT':'RoBERTa')+
          loop(2,j=>rect(97+j*97,30+45*i,92,27,'none',i&&j?sea:line,3)+
            txt(143+j*97,48+45*i,i&&j?'F1 0.8613':j?t('回译','Augmented'):t('原文','Original'),i&&j?sea:muted,12.5)))+
        txt(240,70,t('+ 回译','Back-translation'),sea,12);
      else {
        const tokens=['A','v.','B','2025'],X=[39,110,174,255];
        g=loop(4,i=>{
          const x=X[i],w=i===3?33:19;
          return txt(x,39,tokens[i],i===1?muted:ink,18)+
            (i===1?'':p('M'+(x-w)+' 45v6h'+(2*w)+'v-6',accent,2))+
            (s&&i!==1?rule(x,51,x,68,accent)+dot(x,68,2.5,sea)+txt(x,94,i===3?t('日期','Date'):t('当事人','Party'),accent):'');
        });
        if(!s)g+=txt(150,91,t('3 个实体片段 · 排除 v.','Three spans · exclude “v.”'),muted);
      }
      break;
    case 'TripWeaverAgent': {
      const X=[28,89,148,206,271],Y=[65,28,57,21,64];
      if(s===1){
        g=left(9,17,t('硬约束检查','Hard constraints'))+right(291,17,t('离线验证','Offline tests'),muted)+
          loop(30,i=>check(10+(i%6)*28,41+Math.floor(i/6)*16))+
          txt(232,60,'30 / 30',sea,21)+txt(232,88,t('全部通过','Cases passed'),muted);
      }else{
        g=loop(4,i=>{
          const dx=X[i+1]-X[i],dy=Y[i+1]-Y[i],u=13/Math.hypot(dx,dy);
          return rule(X[i]+dx*u,Y[i]+dy*u,X[i+1]-dx*u,Y[i+1]-dy*u,s?i<2?muted:sea:accent,2.4,s&&i>1?'4 4':'none');
        })+
          loop(5,i=>ring(X[i],Y[i],12,s&&i>=2?sea:accent)+txt(X[i],Y[i]+4,i+1,ink,13,'middle',650));
        if(!s)g+=txt(150,107,t('5 个站点 · 4 段行程','5 stops · 4 route legs'),muted);
        if(s===2)g+=p('M148 71v16',sea)+txt(150,106,t('从第 3 站继续','Resume at stop 3'),sea);
      }
      break;
    }
    case 'JobPilotAgent':
      if(s===2)g=page(194,14)+tag(19,47,107,t('用户确认','Approved'),true)+check(66,32)+arrow(137,60,34)+
        rect(198,57,65,25,blue,'none')+txt(230,75,'DOCX','#fff',14,'middle',630);
      if(!s)g=txt(61,16,t('原始材料','Source'))+txt(238,16,t('重排段落','Reordered draft'))+loop(3,i=>{
        const y=23+31*i,newY=23+31*[2,0,1][i],label=String.fromCharCode(65+i);
        return tag(21,y,78,label,!i)+p('M99 '+(y+13)+'C148 '+(y+13)+' 152 '+(newY+13)+' 201 '+(newY+13),i?muted:accent,i?1.3:2.2)+tag(201,newY,78,label,!i);
      });
      if(s===1)g=left(9,17,t('原始指标','Source metric'))+right(291,17,t('改写示意','Draft example'),muted)+
        loop(2,i=>{
          const y=32+i*43;
          return tag(7,y,104,t('指标 A','Metric A')+' · n%')+arrow(117,y+13,34)+
            tag(157,y,103,t('指标 ','Metric ')+(i?'B':'A')+' · n%')+
            (i?cross(280,y+13):check(273,y+14));
        });
      break;
    case 'text-mining-tfidf-pipeline':
      if(s===0)g=txt(150,21,'“Play, playing… PLAYED!”')+p('M150 31v16l-5-5m5 5 5-5',accent)+
        ['play','playing','played'].map((w,i)=>tag(16+i*92,59,84,w,true)).join('');
      if(s===1)g=['play','playing','played'].map((w,i)=>tag(30,14+i*31,78,w)+p('M109 '+(27+i*31)+'L186 58',accent)).join('')+tag(186,45,78,'play',true);
      if(s===2)g=txt(77,16,'play',accent)+txt(199,16,t('其他词项','Other terms'))+
        loop(4,i=>left(8,40+i*22,'D'+(i+1))+
          loop(9,j=>{
            const x=77+j*25,y=35+i*22;
            return (i*11+j*3)%7===0?rect(x-8,y-7,16,14,j?jade:blue,'none',2):dot(x,y,1.6,line);
          }))+rect(63,23,28,89,'none',accent,3);
      break;
    case 'transfer-queue':{
      const size=[6,9,7],saved=[6,3,0],done=s===0?saved:s===1?[6,7,3]:size;
      g=loop(3,i=>{const y=11+37*i;return txt(15,y+14,'ABC'[i],ink,15)+
        loop(size[i],j=>rect(36+j*21,y,16,18,j>=done[i]?'none':s===2||j>=saved[i]?jade:blue,j>=done[i]?line:'none',2))+
        right(287,y+14,done[i]+' / '+size[i],done[i]===size[i]?sea:accent)});
      break;
    }
    case 'left_file_sharing':{
      const boundary=124;
      g=left(8,18,t('接收端','Receiver'))+right(292,18,s===2?'12 / 12 KiB':'5 / 12 KiB',s===2?sea:accent)+
        loop(12,i=>rect(9+i*23,47,19,25,i<5?blue:s===2?jade:'none',i<5||s===2?'none':line,2))+
        rule(boundary,36,boundary,82,muted,1.5,'3 3');
      if(!s)g+=arrow(9,34,107)+txt(150,105,t('已写入 5 KiB · 每格 1 KiB','5 KiB written · 1 KiB per block'));
      if(s===1)g+=cross(boundary,31)+txt(150,105,t('下次写入位置 · 5,120 字节','Resume at byte 5,120'),warn);
      if(s===2)g+=arrow(132,34,149,sea)+txt(65,103,t('保留 5 KiB','Kept 5 KiB'),accent)+txt(208,103,t('补发 7 KiB','Resent 7 KiB'),sea);
      break;
    }
    case 'vr-survival-crafting-game':{
      const gem=(x,y)=>p('M'+x+' '+y+'l18-11 18 11v22l-18 11-18-11Z',sea,1,jade)+
        p('M'+x+' '+y+'l18 11 18-11m-18 11v22','#c1fff9',1.5);
      if(s===2){
        g=loop(5,i=>p('M'+(12+i*50)+' 90l31-75 19 75M'+(12+i*50)+' 90l25-38 25 38',line,.85))+
          p('M12 90L43 15H243L262 90ZM27 52H252',rim,1)+
          block(115,49,62,35,20,false)+txt(146,72,t('障碍','Block'))+
          p('M28 76L93 25H210L252 77',accent,3)+mark(28,76)+mark(252,77,sea)+dot(93,25,4,sea)+dot(210,25,4,sea)+txt(150,110,'NavMesh',muted);
      }else if(s===1){
        g=block(20,32,32,32,14,true)+txt(89,48,'+',ink,18)+gem(109,33)+arrow(160,44,32)+
          p('M216 34L231 17H261L278 34L246 74Z',accent,1.4,blue)+p('M216 34H278M231 17L237 34L246 74L257 34L261 17M237 34L246 17L257 34','#c4e6ff',1.2)+
          txt(43,97,'A × 1',accent)+txt(127,97,'B × 1',sea)+txt(246,97,t('成品 × 1','Item × 1'),accent);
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
          p('M'+x+' '+y+'l'+w+' '+h+'v52l-'+w+' '+(-h)+'Z',accent,1.8,glass)+
          loop(3,i=>p('M'+x+' '+(y+(i+1)*13)+'l'+w+' '+h,sea,1.7))+
          loop(3,i=>p('M'+(x+w*(i+1)/4)+' '+(y+h*(i+1)/4)+'v52',sea,1.7));
        g+=mark(x,y,sea);
        if(s===1)g+=txt(257,59,'UV',accent)+p('M23 73V26l-4 5m4 -5 4 5M23 73h27l-5-4m5 4-5 4',accent)+txt(24,19,'V',accent)+txt(46,92,'U',accent);
        if(s===2)g+=block(239,52,37,22,8)+p('M239 58l-14-7v25l14-7Z',muted,1.3,slate)+
          p('M223 52L201 40M223 75L201 85',rim)+txt(255,100,t('视点','Camera'),accent);
      }
      break;
    case '2D_Game_Space_Fighter':
      g=loop(5,i=>rule(10,13+i*21,290,13+i*21,fine,1,'2 5'))+loop(8,i=>rule(28+35*i,7,28+35*i,109,fine,1,'2 5'))+
        (s===0?tag(172,22,104,t('左转 ↶','Turn left'),true)+arrow(163,73,62):
         s===1?p('M161 73H225',muted,1.5,'none','4 5')+p('M198 72Q197 53 189 43l8 2m-8-2 2 9',accent,2)+p('M156 58L233 22',rim,1,'none','4 4'):'')+
        (s===2?p('M38 73H124L184 45',sea,1.9)+dot(60,73,2,sea)+dot(92,73,3,sea)+dot(124,73,4,sea)+dot(151,60,3,sea)+txt(204,96,t('更新航迹','Updated path'),sea):'')+
        '<g transform="translate('+(s===2?'210 33':'124 73')+') rotate('+(s?-25:0)+')">'+
        p('M-30-8L-61 0L-30 8Z','none',0,glass)+p('M-27-5L-48 0L-27 5Z','none',0,jade)+
        p('M-25-24L26-3L35 0L26 3L-25 24L-16 0Z',accent,1.4,blue)+
        p('M-26-8L12-6L35 0L12 6L-26 8L-22 0Z',rim,1.2,metal)+p('M-13-4L16 0L-13 4Z',muted,1,slate)+
        p('M-20-17L1-9M-20 17L1 9','#d2ebff',1.5)+'</g>';
      break;
    case 'reservation':
      if(s===0)g=txt(31,17,t('教室','Room'))+loop(4,i=>txt(87+57*i,17,('0'+(8+i)).slice(-2)+':00'))+
        loop(3,i=>txt(31,44+i*28,'ABC'[i])+loop(4,j=>rect(65+j*57,28+i*28,44,21,'none',i===1&&j===2?sea:line)))+
        check(194,66,sea)+rule(201,21,201,53,accent,1.4,'3 3')+rule(42,66,178,66,accent,1.4,'3 3');
      else{
        g=txt(150,21,t('教室 B  ·  10:00','Room B  ·  10:00'),accent,15,'middle',620);
        if(s===1)g+=tag(8,47,60,t('界面','View'))+arrow(74,60,21)+tag(101,47,90,t('控制器','Controller'),true)+arrow(197,60,20)+tag(223,47,71,t('业务层','Service'),true);
        else g+=tag(19,47,72,t('业务层','Service'))+arrow(98,60,21)+tag(126,47,56,'DAO',true)+arrow(189,60,21)+
          loop(3,i=>p('M218 '+(76-i*17)+'q31-16 62 0v14q-31 16-62 0ZM218 '+(76-i*17)+'q31 16 62 0',rim,1.2,i===2?face:metal))+
          txt(249,73,'MySQL',ink)+p('M209 81h-19l5-5m-5 5 5 5M120 81H99l5-5m-5 5 5 5',sea);
      }
      break;
    case 'Java_Data_Structure':{
      const count=s===1?4:3,stack=Array.from('ABCD').slice(0,count);
      g=left(8,17,['peek()','push(D)','pop()'][s],accent)+
        p('M103 10V109H197V10',muted)+
        loop(count,i=>rect(108,85-i*23,84,19,'none',i===count-1?accent:line,2)+
          txt(150,99-i*23,stack[i],i===count-1?accent:ink))+
        right(292,17,'size = '+count,ink)+
        left(213,59,'top',muted)+right(292,59,stack.at(-1),accent,16)+
        (s===1?'':left(213,91,t('返回','return'),muted)+right(292,91,s===0?'C':'D',sea,16));
      if(!s)g+=p('M99 49H66l6-5m-6 5 6 5',sea,1.8)+tag(10,36,44,'C',true);
      if(s===1)g+=tag(10,36,44,'D',true)+p('M62 49L99 25l-9 0m9 0-3 8',accent,1.8);
      if(s===2)g+=tag(10,36,44,'D',true)+p('M99 25L62 49l9 0m-9 0 3-8',sea,1.8);
      break;
    }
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

export function relatedStudy(key,n,t){
  const [zh,en,cnNote,enNote]=traces[key];
  return {labels:t(zh,en),text:t(cnNote,enNote)[n],svg:plate(key,n,t,"related")};
}
