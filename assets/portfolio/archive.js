import {plot} from './ink.js?v=prism-29';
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
        "将时序预测与方案选择分开处理。171 组试验中，136 组用于训练，35 组整组留作验证。岭回归预测未来六步的趋势，Extra Trees 估计调节响应。差分进化在参数范围和单步变化幅度的限制内搜索候选方案，评估限于离线环境。",
        "Separated forecasting from the search for feasible adjustments. Of 171 trials, 136 went into training and 35 remained intact for validation. Ridge regression projected the trend six steps ahead, and Extra Trees estimated the response to each adjustment. Differential evolution searched within parameter and step-size limits. All evaluation was offline."
      ],
      [
        "employee-attrition-prediction",
        "员工离职预测",
        "Employee attrition prediction",
        "以员工离职预测为例，分别考察哪些特征影响模型判断，以及模型在留出样本上表现如何。用随机森林分析特征重要性，比较多种分类模型，并通过五折交叉验证与网格搜索为 Extra Trees 选择参数。",
        "Compared classification models for employee attrition and examined two questions separately. A random forest ranked the features the model relied on. Five-fold cross-validation and grid search identified which Extra Trees settings performed best on held-out samples."
      ],
      [
        "election-integrity-analytics",
        "异常模式分析",
        "Anomaly analysis",
        "把异常检测和人工复核结合起来。用孤立森林为模拟选区评分，在 Streamlit 中把分数与原始指标并列展示，既能筛选值得关注的样本，也能追查具体哪些指标偏离常见范围。",
        "Paired anomaly detection with human review. Isolation Forest scored districts in simulated election data. A Streamlit dashboard placed each score alongside the underlying indicators so reviewers could prioritize unusual cases and examine where they differed."
      ],
      [
        "DP_Final_Project",
        "隐私保护与频率估计",
        "Private frequency estimation",
        "在隐私保护条件下比较 SFP 与 TrieHH 识别高频项的能力。重复抽样后，用 F1 同时考察误报和漏报，再用置信区间呈现估计的不确定性，减少单次抽样对判断的影响。",
        "Compared SFP and TrieHH for identifying frequent items under privacy constraints. Repeated sampling exposed variation across runs. F1 captured the balance between false detections and missed items, while confidence intervals quantified uncertainty in the estimate."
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
        "作为团队代表协调 DreamBooth 个性化图像生成实验，参与文献调研、扩散模型微调与成果汇报。研究重点是如何让模型记住主体的外观，同时允许背景、位置和构图发生变化。",
        "Coordinated a team study of personalized image generation with DreamBooth. The central question was how to preserve a subject’s appearance while varying the setting and composition. My contributions included reviewing prior work, fine-tuning a diffusion model and presenting the results."
      ],
      [
        "cnn-approx-compression",
        "卷积网络压缩",
        "CNN compression",
        "从准确率、模型大小和推理延迟三个维度评估卷积网络压缩。分别比较 ResNet-18 和 MobileNetV2 剪枝前后的表现，再单独量化已剪枝 ResNet-18 的全连接层，区分剪枝与动态 INT8 量化各自的影响。",
        "Evaluated CNN compression in terms of accuracy, model size and inference latency. Measured ResNet-18 and MobileNetV2 before and after pruning, then tested dynamic INT8 quantization on the pruned ResNet-18’s final layer to isolate its additional effect."
      ],
      [
        "cnn-model-design-tradeoffs",
        "网络架构与参数效率",
        "Network architecture and parameter efficiency",
        "在 MNIST 上比较四种卷积网络，考察扩大模型规模能换来多少准确率提升。瓶颈网络以 2,350 万个参数达到 99.40% 准确率，VGG 风格网络以 1.288 亿个参数达到 99.54%。",
        "Compared four CNN architectures on MNIST to measure how accuracy varies with the parameter budget. A bottleneck network reached 99.40% with 23.5 million parameters. A VGG-style network reached 99.54% with 128.8 million."
      ],
      [
        "hybrid-3d-human-reconstruction",
        "动态人体重建 · 毕业设计",
        "Dynamic human reconstruction · Undergraduate thesis",
        "研究单台 RGB-D 相机下的动态人体重建，重点处理遮挡造成的观测缺失。方案结合图神经网络、时序编码与非刚性融合，利用关节之间的空间关系和连续帧中的运动信息估计被遮挡部位的姿态。公开仓库收录研究方案。",
        "Developed a research proposal for reconstructing a moving person from a single RGB-D camera. It combines graph neural networks, temporal encoding and nonrigid fusion to infer occluded poses from joint relationships and motion across frames. The public repository contains the proposal."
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
        "团队在 InLegalNER 上对比 RoBERTa 与 LegalBERT，分别测试加入回译数据前后的表现，区分模型选择与数据增强的影响。回译增强的 LegalBERT 得分最高，实体级 F1 为 0.8613。另按 14 类实体分别分析识别结果。",
        "Our team tested RoBERTa and LegalBERT on InLegalNER with and without back-translation to distinguish model choice from the effect of augmentation. LegalBERT with back-translation scored highest at 0.8613 entity-level F1. We also examined performance across all 14 entity types."
      ],
      [
        "TripWeaverAgent",
        "多约束行程规划",
        "Travel planning under constraints",
        "将多步任务拆为计划生成、规则校验与中断恢复，分别测试规划是否合规、执行能否接续。以行程规划为例，30 个固定离线用例生成的行程均满足程序已实现的硬性约束。",
        "Separated plan generation, rule checks and recovery so that feasibility and resumption could be tested independently. In 30 fixed offline travel-planning cases, every itinerary met the hard constraints implemented in the program."
      ],
      [
        "JobPilotAgent",
        "简历生成与经历核验",
        "Resume drafting and verification",
        "将内容生成、事实核验和人工确认串成可追溯的文档流程。以简历为例，每条陈述都关联到原始材料，改写后重新核对数字和出处，用户确认后再导出 Word 文档。",
        "Built a drafting workflow that preserves the source of each claim through revisions. In the résumé application, the system rechecks figures and their sources after an edit and waits for the user’s approval before exporting a Word document."
      ],
      [
        "text-mining-tfidf-pipeline",
        "文本挖掘与稀疏表示",
        "Text mining and sparse representations",
        "将文本清洗、词干提取和特征计算组织为可复用的处理流程。把同一词的不同形态归并后，按文档计算 TF-IDF 权重，输出稀疏矩阵，方便在统一的特征空间中比较文档。",
        "Built a reusable pipeline for text cleaning, stemming and feature extraction. It groups related word forms and computes TF-IDF weights, producing a sparse matrix in which documents can be compared using a shared vocabulary."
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
        "用 Python 实现多线程 TCP 文件传输服务。接收端记录已写入的字节位置，重启后从断点继续，避免重复传输已保存的数据。在两台 Linux 虚拟机之间验证大文件传输、批量传输和断线恢复。",
        "Built a multithreaded TCP file service in Python. The receiver tracks bytes written so a restart can resume at the saved offset without retransmitting completed data. Tests between two Linux virtual machines covered large files, batches and interrupted transfers."
      ],
      [
        "vr-survival-crafting-game",
        "沉浸式交互原型",
        "Immersive interaction prototype",
        "用 Unity 和 C# 开发 Quest 2 原型，在头显中检验手柄输入、物品状态与场景反馈是否一致。测试覆盖抓取、移动和物品合成，并通过 NavMesh 验证角色在有障碍物的场景中如何寻路。",
        "Built a Quest 2 prototype in Unity and C# to test how controller input translates into object behavior and visual feedback. In-headset tests covered grabbing, moving and combining items, as well as NavMesh navigation around obstacles."
      ],
      [
        "computer_graphics",
        "三维场景与视点控制",
        "3D scenes and camera control",
        "用 OpenGL 制作二维交互贺卡和三维场景。通过层级建模组织物体间的空间关系，用纹理映射定义表面外观，支持旋转、缩放和多视角观察，便于检查物体变换与相机运动对画面的影响。",
        "Created an interactive 2D card and a 3D scene in OpenGL. Hierarchical modeling defines how objects move together, while texture mapping controls their surface appearance. Rotation, zoom and multiple viewpoints make it possible to inspect the scene from different angles."
      ],
      [
        "2D_Game_Space_Fighter",
        "游戏交互与场景逻辑",
        "Gameplay and scene logic",
        "用 Unity 制作太空飞行原型，以预制体组织场景对象，用脚本把玩家输入转换为飞行器的转向、位移和画面反馈。沿一次操作追踪物体状态，检查操控指令与实际运动是否一致。",
        "Built a Unity spaceflight prototype using prefabs for scene objects and scripts for flight controls and visual feedback. Tracing a turn from input through orientation and displacement makes it possible to check whether the ship moves as commanded."
      ],
      [
        "reservation",
        "资源预约系统",
        "Resource booking system",
        "以教室预约为例，用 Java MVC 架构和 DAO 模式划分界面、业务规则与数据访问的职责。按第三范式设计 MySQL 数据库，使预约请求从时段选择到记录读写都能对应到明确的处理层。",
        "Built a classroom booking system in Java using MVC and data access objects to separate the interface, booking rules and persistence. Designed the MySQL schema in third normal form and traced booking requests from slot selection to database operations."
      ],
      [
        "Java_Data_Structure",
        "数据结构实现",
        "Data structures in Java",
        "用 Java 实现常用数据结构，通过连续操作检查返回值、元素顺序和内部状态。以栈为例，依次读取、压入和弹出元素，验证后进先出规则以及未参与操作的元素是否保持原序。",
        "Implemented common data structures in Java and checked return values, element order and internal state across sequences of operations. The stack example tests last-in, first-out behavior and verifies that elements below the top retain their order."
      ]
    ],
    "archive-software"
  ]
];

const traces={
  "legalbert-kd-ner": [
    ["固定规模","对齐输出","评估差距"],
    ["Model size","Logits","F1 gap"],
    ["教师模型有 1.08 亿个参数。两种蒸馏方法都把学生模型固定在 6,640 万个参数，约为教师的 61.5%，便于单独比较训练方法。","先让学生模型学习教师对各个标签给出的分数。法律实体识别测试中，教师的 F1 为 0.7807，学生为 0.5122。","换用两阶段蒸馏，学生模型的 F1 提升至 0.6361。模型规模相同，识别效果有了改善，与教师仍相差 0.1446。"],
    ["Both distillation methods use a 66.4M-parameter student, about 61.5% of the 108M-parameter teacher. Holding size constant isolates the training method.","The first student learns from the teacher’s raw scores for each label. On the legal entity recognition test, it scores 0.5122 F1 against the teacher’s 0.7807.","Two-stage distillation raises student F1 to 0.6361 at the same size. The remaining gap to the teacher is 0.1446."]
  ],
  "Kaggle-EV-Purchase-Prediction": [
    ["分层划分","计算频率","融合预测"],
    ["Stratify","Encode","Ensemble"],
    ["按购车意向分层抽样，让五组样本中有购车意向的占比接近。蓝色标出每轮留作验证的一组。","当第 5 组用于验证时，只用前四组统计类别频率，再用这些频率编码第 5 组，避免验证数据影响训练。","合并多个模型预测的购车概率，公开榜 ROC-AUC 从单个 CatBoost 的 0.94111 提高到 0.94439，提升 0.00328。"],
    ["Split the data into five folds with similar proportions of prospective buyers. Each row highlights the fold held out for validation that round.","With fold 5 held out, compute category frequencies on folds 1–4 and apply them to fold 5. This keeps validation data out of the frequency estimates.","Combining purchase probabilities across models raised public leaderboard ROC-AUC from 0.94111 for CatBoost alone to 0.94439, a gain of 0.00328."]
  ],
  "chart-vlm": [
    ["沿轴读数","统计答对数","定位提升"],
    ["Read axis","Base score","Gains"],
    ["图中第三根柱子没有数值标签。沿柱顶的虚线向左找到刻度 30，这道题就能检验模型能否从图形读出数值。","统一答案格式后，先测试未微调的模型。每格对应一道合成题，蓝色的 35 格代表 48 题中答对的部分。","用同一组题复测 LoRA 微调后的模型，答对数升至 44。按图表类型拆分，净增的 9 道全部来自未标数值的图表。"],
    ["Follow the dotted line from the third bar to 30 on the axis. With no value printed on the bar, the model has to infer the number from its height.","With the answer format fixed, the base model gets 35 of 48 synthetic questions right. Each blue cell marks one correct answer.","After LoRA tuning, the model gets 44 right on the same set. Breaking down the gain by chart type shows that all nine additional correct answers came from charts without value labels."]
  ],
  "intent-routing": [
    ["区分范围","评估意图","核查误接"],
    ["Scope","Intent F1","Misroutes"],
    ["客服分流要做两项判断。对可处理的 330 条请求，系统能否识别意图？对超出范围的 200 条，系统能否正确转出？","先看服务范围内的请求。QLoRA 微调后，意图识别的宏平均 F1 从 95.60% 升至 98.34%，提高 2.74 个百分点。","再看应当转出的 200 条请求。橙点表示系统误接的请求，微调后从 2 条增至 4 条。只看意图识别得分就会漏掉这项代价。"],
    ["Routing involves two decisions. Can the system classify 330 requests it supports and hand off 200 requests outside its scope?","For supported requests, QLoRA tuning raises macro F1 for intent classification from 95.60% to 98.34%, a gain of 2.74 percentage points.","Each amber dot marks a request the system should have handed off. False accepts rise from 2 to 4 out of 200, a trade-off the intent score alone misses."]
  ],
  "sft-extraction": [
    ["定义字段","整条判分","检查留空"],
    ["Fields","Full match","Blanks"],
    ["从一条通知中提取三个字段，逐项对照标注。任何一项有误，整条记录就判错。","在同一批 64 条合成通知上，经过 DPO 的模型有 40 条完全正确。追加监督微调（SFT）后，完全正确的记录增至 59 条。","还要检查模型会不会填入原文没有的信息。28 个应当留空的字段全部正确留空。"],
    ["Extract three fields from each notice and compare them with the annotations. A single mismatch makes the whole record incorrect.","The DPO model matches all three fields on 40 of 64 synthetic notices. Further supervised fine-tuning (SFT) raises that count to 59 on the same set.","Missing information is a separate test. All 28 fields with no value in the source stayed blank."]
  ],
  "industrial-maintenance": [
    ["辨别状态","核实出处","复测工单"],
    ["Status","Evidence","Retest"],
    ["工单中“计划检查”和“已检查”对应不同的执行状态。先把待执行与已完成分开标注。","再核实每个字段能否从原文找到依据。例如，工单未提及部件或告警码时，相应字段就应留空。","保持模型不变，单独加入原文校验。64 条工单中，五个字段全部正确的记录从 38 条增至 41 条。"],
    ["A planned inspection and a completed inspection describe different states. Label them separately even when the wording is similar.","Check each extracted value against the work order. If it names no part or alarm code, leave the corresponding field blank.","Keep the model fixed and add the source check. Across 64 work orders, the number with all five fields correct rises from 38 to 41."]
  ],
  "rag-baseline": [
    ["配对问法","核查引文","限定结构"],
    ["Rephrase","Free form","Structure"],
    ["基于虚构政策设计 12 个问题，每题保留 A、B 两种问法。每对相连的点都在问同一件事，用来检验回答对措辞变化是否敏感。","逐条核查自由生成的答案。只有内容完整、引文足以支持回答才计为通过。24 条回答中有 13 条达到两项要求。","沿用同一组问题和问法，要求模型按明确的结构作答。这次 24 条回答全部通过了完整性和引文核查。"],
    ["Each pair of dots represents two ways to ask the same question. The 12 pairs use fictional policies to test how phrasing affects the answer.","A free-form answer passes only if it covers the question fully and the citations support it. Thirteen of 24 answers meet both requirements.","Give the model a response structure and repeat all 24 prompts. Both phrasings of every question now produce complete answers with supporting citations."]
  ],
  "local-inference": [
    ["均匀发起","模拟突发","比较等待"],
    ["Steady load","Bursts","P90 wait"],
    ["先等间隔发出 80 次请求，平均每秒 1.25 次。每个点代表一次请求，每行按时间顺序显示 20 次。","把同样的 80 次请求改为 20 批，每批同时发出 4 次。平均速率不变，竖向排列的点表示同时到达的请求。","比较排队时间的第 90 百分位（P90）。仅改变到达节奏，P90 就从 7.24 毫秒升至 1,482.70 毫秒，超过原来的 200 倍。"],
    ["Send 80 requests at regular intervals, averaging 1.25 per second. Each row shows 20 requests in time order, one dot per request.","Keep the same average rate but send 20 bursts of four requests each. Vertically aligned dots arrive together.","The 90th percentile of queueing time rises from 7.24 ms to 1,482.70 ms. Changing only the arrival pattern increases this wait more than 200-fold."]
  ],
  "time-series-process-forecast-optimization": [
    ["整组留出","预测六步","筛选方案"],
    ["Holdout","Forecast","Limits"],
    ["171 组试验中，136 组用于训练，35 组完整留作验证。同一组中相邻的读数始终留在一起，减少信息泄漏。","用岭回归预测未来六步的原有趋势，再用 Extra Trees 估计调整引起的响应。图中两条示意曲线分别展示这两部分。","上方方案超出参数范围，中间方案单步变化过大。只有下方方案同时满足两项限制，可以进入离线比较。"],
    ["Of 171 trials, 136 go into training and 35 into validation. Keeping each trial intact prevents adjacent readings from leaking across the split.","Ridge regression projects the underlying trend six steps ahead. Extra Trees estimates the response to an adjustment. The two curves illustrate these distinct predictions.","The top candidate exceeds the parameter range. The middle one changes too abruptly. Only the bottom candidate satisfies both limits and qualifies for offline comparison."]
  ],
  "employee-attrition-prediction": [
    ["排序特征","轮换验证","选定参数"],
    ["Rank inputs","Five folds","Grid search"],
    ["用随机森林估计模型对各项特征的依赖程度。图中 F1 至 F5 仅演示重要性排序，排名本身不能解释离职原因。","让每组样本轮流承担一次验证任务。每行蓝色的一组用于检验模型，其余四组用于训练。","网格中的每格代表一组 Extra Trees 参数。汇总每组参数在五轮中的表现，选出验证得分最高的组合。"],
    ["A random forest ranks features by their importance to prediction. F1–F5 illustrate the ranking, which cannot establish why employees leave.","Each row shows one round of validation. Train on four folds and test on the highlighted fold until each has served as the holdout once.","Each cell represents one Extra Trees configuration. Compare scores across the five folds and select the configuration with the best overall validation score."]
  ],
  "election-integrity-analytics": [
    ["观察分布","隔离样本","追查指标"],
    ["Distribution","Isolate","Inspect"],
    ["把模拟选区画成散点，每点代表一个选区。右上方的点离主体较远，值得进一步检查。","图中的虚线只切分一次就隔离了这个点。孤立森林重复随机切分，寻找平均只需较少次数就能分离的样本。","回到被标记选区的原始指标，逐项查看差异。异常分数帮助安排复核顺序，原因仍需结合数据判断。"],
    ["Each dot represents a simulated district. The point at the upper right sits well away from the main cluster.","A single split along the dotted line isolates this point. Isolation Forest repeats random splits to find observations that take fewer splits on average to separate.","Inspect the flagged district’s underlying indicators to see where it differs. The anomaly score helps prioritize review but cannot explain the difference on its own."]
  ],
  "DP_Final_Project": [
    ["重复抽样","比对命中","估计区间"],
    ["Resample","Compare hits","Intervals"],
    ["每行代表从同一总体抽取的一批样本。多次抽样可以观察样本构成改变时，高频项识别结果是否稳定。","同一列对应同一候选项。蓝色格子标出 SFP 和 TrieHH 各自识别出的高频项，第四列展示两种方法判断不同的情况。","将识别结果与真实高频项对照，计算每轮 F1。示意图中圆点为平均 F1，横线为置信区间，体现估计的不确定性。"],
    ["Each row represents a fresh sample from the same population. Repeated draws test whether the methods consistently recover frequent items as the sample changes.","Read down each column to compare SFP and TrieHH on the same candidate. Blue cells mark detected items. The methods disagree on the fourth candidate in this example.","Compare detections with the true frequent items to compute F1 for each run. In this illustration, dots mark mean F1 and horizontal confidence intervals show uncertainty in the estimate."]
  ],
  "COSC-5455-Group-Project-Team7": [
    ["确定主体","学习外观","换景核对"],
    ["Subject","Fine-tune","New scene"],
    ["以参考图里的相机为例。蓝色机身、镜头和取景器是辨认这台相机的线索，背景和位置则可以改变。","用 DreamBooth 在参考图上微调扩散模型，让模型学到主体特有的外观，便于在其他构图中生成同一主体。","对照两幅示意图。相机移到右下方，背景换成山景，再看镜头、机身配色和取景器能否与参考图一一对应。"],
    ["Take the camera as an example. Its blue body, lens and viewfinder identify it even when the background and position change.","DreamBooth fine-tunes a diffusion model on reference images so it can reproduce the subject’s appearance in other compositions.","In the illustration, the camera moves to the lower right against a mountain backdrop. Compare its lens, body color and viewfinder with the reference to check what carried over."]
  ],
  "cnn-approx-compression": [
    ["记录基线","剪枝复测","单层量化"],
    ["Baseline","Prune","Quantize"],
    ["在相同测试条件下，记录原始 ResNet-18 和 MobileNetV2 的准确率、模型大小与推理延迟，作为各自的基线。","空位示意被剪去的权重。重新测量三项指标，检查参数减少后模型文件是否更小、推理是否更快，以及准确率变化多少。","保留剪枝后的 ResNet-18，只对最后的全连接层做动态 INT8 量化。与仅剪枝的版本比较，分辨量化带来的额外变化。"],
    ["Record accuracy, model size and inference latency for the original ResNet-18 and MobileNetV2 under matching conditions. Each model serves as its own baseline.","Gaps illustrate pruned weights. Measure again to see whether pruning shrinks the file or speeds up inference, and how much accuracy changes.","Apply dynamic INT8 quantization only to the final fully connected layer of the pruned ResNet-18. Compare against pruning alone to isolate the extra effect of quantization."]
  ],
  "cnn-model-design-tradeoffs": [
    ["统计参数","对照精度","衡量代价"],
    ["Parameters","Accuracy","Trade-off"],
    ["从四种网络中选取两种比较。瓶颈网络有 2,350 万个参数，VGG 风格网络有 1.288 亿个，约为前者的 5.5 倍。","回到相同的 MNIST 手写数字识别任务。瓶颈网络准确率为 99.40%，VGG 风格网络为 99.54%。","把两项差值并排看。VGG 风格网络多用约 1.053 亿个参数，准确率高出 0.14 个百分点，可据此权衡模型规模与精度。"],
    ["Two of the four architectures illustrate the scale difference. The VGG-style network has 128.8M parameters, about 5.5 times the bottleneck network’s 23.5M.","On the same MNIST digit classification task, the bottleneck network reaches 99.40% accuracy and the VGG-style network reaches 99.54%.","The VGG-style network uses 105.3M more parameters for a 0.14 percentage point accuracy advantage. These differences help weigh a small gain against a larger model."]
  ],
  "hybrid-3d-human-reconstruction": [
    ["采集深度","定位遮挡","估计轨迹"],
    ["Depth","Occlusion","Trajectory"],
    ["单台 RGB-D 相机同步采集颜色和深度。图中的点表示可见表面的测量值，遮挡物后方的关节没有直接观测值。","跟踪连续三帧中的手腕。前后两帧都能看到手腕，中间一帧却被挡住，运动轨迹因此出现缺口。","研究方案结合前后帧的手腕位置与手臂关节关系，估计遮挡时刻的位置。虚线表示推测的轨迹。"],
    ["A single RGB-D camera records color and depth. The dots represent measurements on visible surfaces. A hidden joint has no direct depth observation.","Follow the wrist across three frames. It is visible in the first and last frames, but an obstruction leaves a gap in the middle.","The proposed method uses the neighboring wrist positions and arm joint relationships to estimate the missing position. The dashed line illustrates the inferred trajectory."]
  ],
  "ENLP_Project_Group3": [
    ["划定边界","标注类别","分项评估"],
    ["Find spans","Label types","Type scores"],
    ["先确定实体在文本中的起止位置。示例案名中，A、B、年份与连接词 v. 分开，避免把相邻的词并入同一实体。","再给划出的片段判定类别。A 和 B 对应当事人，2025 对应日期，连接词 v. 不作实体标注。","在 InLegalNER 上，加入回译数据的 LegalBERT 取得团队实验中最高的实体级 F1（0.8613）。再分 14 类检查各类实体的识别表现。"],
    ["Find where each entity starts and ends. Separating A, B and the year from “v.” in this example keeps adjacent words out of the entity spans.","Assign a type to each span. A and B are parties, 2025 is a date, and “v.” receives no entity label.","On InLegalNER, LegalBERT with back-translation scored highest in the team’s comparison at 0.8613 entity-level F1. The team also examined each of the 14 entity types separately."]
  ],
  "TripWeaverAgent": [
    ["安排站点","校验约束","从断点续排"],
    ["Plan route","Check rules","Resume"],
    ["先把访问需求排成有序行程。图中五个编号代表访问顺序，每条连线对应一段待执行的行程。","再用独立的规则逐项检查结果。30 个固定离线用例生成的行程均满足程序已实现的硬性约束。","假设行程在第 3 站中断。灰色路段保留已完成的进度，恢复时从第 3 站继续规划余下两段。"],
    ["Turn the requested stops into an ordered route. The numbers show the visit order, and each line joins two consecutive stops.","Check the plan against the implemented rules. All 30 fixed offline cases produced itineraries that met every hard constraint encoded in the program.","If planning is interrupted at the third stop, the completed legs stay in gray, and planning resumes at stop 3 for the two remaining legs."]
  ],
  "JobPilotAgent": [
    ["关联原文","复核数字","确认导出"],
    ["Link sources","Check facts","Approve"],
    ["左侧是原始材料，右侧是简历草稿。连线把每条陈述关联到对应的依据，方便改写后回查。","以高亮的百分比为例。沿连线回到原文，核对数字和出处，确认改写保留了原来的数值。","将核对后的文稿交给用户审阅。用户确认内容后，系统才生成可继续编辑的 Word 文档。"],
    ["The lines connect each claim in the draft résumé on the right to its source on the left. These links remain available after an edit.","Follow the highlighted percentage back to the source. Check the figure and its attribution to catch any change introduced by rewriting.","The user reviews the checked draft and approves the wording before the application exports an editable Word document."]
  ],
  "text-mining-tfidf-pipeline": [
    ["清洗分词","归并词形","存储权重"],
    ["Tokenize","Stem","Store TF-IDF"],
    ["统一大小写并去掉标点后，例句拆成 play、playing 和 played。此时它们仍是三个不同的词项。","提取词干后，playing 和 played 都归入 play。三种词形共享一个特征，避免分散计算同一个词的权重。","按文档计算 TF-IDF，每行是一篇文档，首列对应 play。稀疏矩阵只需记录蓝色非零项的权重与位置。"],
    ["Remove punctuation and lowercase the text. The example still has three distinct tokens, play, playing and played.","Stemming maps playing and played to play. All three forms now share one feature when the pipeline computes term weights.","Each row holds one document’s TF-IDF weights, with play in the first column. Sparse storage keeps only the values and positions of the nonzero entries shown in blue."]
  ],
  "left_file_sharing": [
    ["跟踪写入","记录偏移","断点续传"],
    ["Write data","Save offset","Send rest"],
    ["示例文件大小为 12 KiB，每格代表 1 KiB。前五格颜色较深，表示接收端已经写入 5 KiB。","此时连接中断。接收端依据已写入的数据量保存下一次写入的偏移量，5 KiB 正好是 5,120 字节。","重连后从虚线标记的位置继续传输。前 5 KiB 保留，发送端只需补发余下的 7 KiB。"],
    ["The example file spans 12 KiB, one KiB per block. The five dark blocks show what the receiver has already written.","The connection drops after 5 KiB. The receiver saves the next write position as a byte offset of 5,120.","After reconnection, transfer resumes at the dashed line. The first 5 KiB stay in place, so only the remaining 7 KiB need to cross the network."]
  ],
  "vr-survival-crafting-game": [
    ["抓取材料","合成物品","绕障寻路"],
    ["Grab item","Craft","Find path"],
    ["用手柄拾取材料 A。移动手柄，检查头显里的物体是否跟手，确认拾取状态与画面一致。","把 A 和 B 放入合成区。按图中配方检查两件材料是否被消耗，以及生成的物品是否正确。","再检验同一场景中的角色移动。沿蓝线查看 NavMesh 算出的路径，确认角色能绕开障碍物到达终点。"],
    ["Pick up item A with the controller. Move your hand and check that the held object follows it in the headset.","Combine A and B in the crafting area. Check that the recipe consumes both materials and produces the expected item.","Next, test movement in the scene. Follow the blue NavMesh path to verify that the character reaches its destination without crossing the obstacle."]
  ],
  "computer_graphics": [
    ["组织层级","映射纹理","移动视点"],
    ["Group meshes","Map UVs","Move camera"],
    ["把几何体 A 和 B 放在同一父节点下。改变父节点可同时移动两者，单独改变子节点只影响对应物体。","用 UV 坐标把网格纹理映射到指定表面。蓝色网格标出纹理在该面上的方向和位置。","移动相机后，带网格的面转到画面右侧。观察网格是否仍贴在同一个面上，检查纹理映射随视角变化的表现。"],
    ["Place meshes A and B under a shared parent. Moving the parent moves both meshes, while changing one child affects only that mesh.","UV coordinates map the grid texture onto one face. The blue grid makes its placement and orientation visible.","As the camera moves, the textured face appears on the right. Check that the grid remains attached to that face throughout the change in perspective."]
  ],
  "2D_Game_Space_Fighter": [
    ["接收指令","更新朝向","核对航迹"],
    ["Turn input","Rotate","Trace flight"],
    ["飞行器最初向右飞行。此时输入左转指令，用水平箭头标记转向前的航向。","控制脚本根据输入调整机头朝向。对照水平虚线与斜向虚线，可以看出机头向左转过的角度。","沿尾迹追踪转向后的位移。飞行器应朝画面右上方前进，实际移动方向与机头朝向一致。"],
    ["The ship starts out moving to the right. A left turn is requested while the horizontal arrow marks the initial heading.","The control script rotates the ship. Compare the horizontal and diagonal guides to see how far the nose has turned.","Follow the trail toward the upper right. The ship’s displacement should match the new heading shown by its nose."]
  ],
  "reservation": [
    ["选取时段","传递请求","读写预约"],
    ["Pick a slot","Pass request","Save booking"],
    ["在课表中选择 B 教室上午 10 点的时段。界面把行列交点转换为教室和时间两项预约信息。","控制器接收预约请求，将 B 教室和 10 点传给业务层，由业务层处理预约逻辑。","业务层通过数据访问对象（DAO）读写 MySQL 中的预约记录。界面和业务规则都无需直接处理数据库操作。"],
    ["Select room B at 10:00. The interface translates the highlighted cell into a room and a time for the booking request.","The controller passes room B and 10:00 to the service, where the application handles the booking rules.","The service reads and writes the booking in MySQL through a data access object (DAO). Database operations stay separate from the interface and booking rules."]
  ],
  "Java_Data_Structure": [
    ["查看栈顶","压入新元素","弹出复核"],
    ["Peek","Push D","Pop D"],
    ["栈中从下到上依次是 A、B、C。读取栈顶应返回 C，同时保持三个元素及其顺序不变。","将 D 压入栈中，栈顶随之从 C 变为 D。原来的三个元素仍按原顺序排在下方。","执行一次出栈操作，应当返回最后压入的 D。再核对栈顶是否恢复为 C，下面的 A 和 B 是否仍保持原序。"],
    ["The stack holds A, B and C from bottom to top. Peeking should return C while preserving all three elements in order.","Push D above C. The top moves to D, and the three original elements keep their relative order below it.","A pop should return D, the last element pushed. Check that C is back on top and that A and B remain in their original order."]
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
    const plateRoot=viz.querySelector('.trace-plate');
    plateRoot.innerHTML=plate(repo,n,t);
    const svg=plateRoot.firstElementChild;
    requestAnimationFrame(()=>plot(svg,repo,n));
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
