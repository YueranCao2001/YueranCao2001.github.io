import {plot,dispose,replay} from './ink.js?v=prism-44';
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
        "用岭回归预测六步趋势，用 Extra Trees 估计调节效果，再用差分进化搜索符合运行约束的轨迹。",
        "Ridge regression forecasts six steps ahead. Extra Trees estimates the effect of adjustments, and differential evolution searches for feasible trajectories."
      ],
      [
        "employee-attrition-prediction",
        "员工离职预测",
        "Employee attrition prediction",
        "用随机森林识别离职预测中影响较大的特征，再用五折交叉验证比较 Extra Trees 的候选参数。",
        "A random forest ranks predictors of employee attrition. A separate five-fold search compares settings for Extra Trees."
      ],
      [
        "election-integrity-analytics",
        "模拟选区数据的异常检测",
        "Anomaly detection in simulated electoral data",
        "用孤立森林筛查模拟选区数据，在 Streamlit 中从异常分数追溯到原始指标。",
        "An Isolation Forest flags unusual patterns in simulated district data. A Streamlit dashboard links each score to the underlying indicators."
      ],
      [
        "DP_Final_Project",
        "隐私保护下的高频项识别",
        "Privacy-preserving heavy hitter detection",
        "在隐私保护条件下比较 SFP 与 TrieHH 检出的高频项。通过重复抽样估计两种方法的 F1 和置信区间。",
        "Repeated sampling estimates F1 scores and confidence intervals for SFP and TrieHH, two methods for finding frequent items under privacy constraints."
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
        "协调 DreamBooth 团队实验并参与模型微调，检验构图改变后能否保留主体的外观特征。",
        "Coordinated a team study and helped fine-tune DreamBooth to test how well it preserves a subject’s appearance as the composition changes."
      ],
      [
        "cnn-approx-compression",
        "卷积网络压缩",
        "CNN compression",
        "比较两种网络剪枝前后的准确率、体积和延迟，再单独测试 ResNet-18 全连接层的动态 INT8 量化。",
        "Benchmarked accuracy, size and latency before and after pruning two networks. A separate test isolated dynamic INT8 quantization of ResNet-18’s final layer."
      ],
      [
        "cnn-model-design-tradeoffs",
        "网络架构与参数效率",
        "Network architecture and parameter efficiency",
        "在 MNIST 上对比四种网络。瓶颈网络用 2,350 万个参数达到 99.40% 的准确率。",
        "Compared four architectures on MNIST. The bottleneck network reached 99.40% accuracy with 23.5 million parameters."
      ],
      [
        "hybrid-3d-human-reconstruction",
        "动态人体重建 · 研究方案",
        "Dynamic human reconstruction · Research proposal",
        "提出单视角重建方案，将图神经网络建模的关节约束与时序姿态估计结合，处理遮挡和非刚性运动。",
        "A single-view reconstruction proposal combines joint constraints modeled by a graph neural network with temporal pose estimates to handle occlusion and nonrigid motion."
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
        "团队在 InLegalNER 上比较两种模型及回译增强的效果。采用回译增强的 LegalBERT 表现最好，实体级 F1 为 0.8613。",
        "Our team compared two encoders with and without back-translation on InLegalNER. LegalBERT trained with augmented data led with an entity-level F1 of 0.8613."
      ],
      [
        "TripWeaverAgent",
        "多约束行程规划",
        "Travel planning under constraints",
        "将行程生成、约束校验与中断恢复分开实现。30 个固定离线用例均满足已实现的硬性约束。",
        "Separated itinerary generation, constraint checks and recovery. All 30 fixed offline cases passed the implemented hard constraints."
      ],
      [
        "JobPilotAgent",
        "简历生成与经历核验",
        "Resume drafting and verification",
        "简历中的每条陈述都可追溯到原始材料。修订后核对指标与所属经历，经用户确认再导出 Word 文档。",
        "Each résumé claim links to its source. After revisions, the editor checks that figures still match the experience they describe, then exports the approved draft to Word."
      ],
      [
        "text-mining-tfidf-pipeline",
        "TF-IDF 与稀疏文本表示",
        "Sparse text representation with TF-IDF",
        "将清洗、词干提取与 TF-IDF 计算封装为可复用流程，用共享词表生成稀疏文档矩阵。",
        "A reusable pipeline cleans and stems text, computes TF-IDF and builds a sparse document matrix from a shared vocabulary."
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
        "多线程文件传输与断点续传",
        "Multithreaded file transfer with resume support",
        "用 Python 实现支持断点续传的多线程 TCP 服务，在两台 Linux 虚拟机间测试 500 MB 文件和包含 50 个文件的目录传输。",
        "Built a multithreaded Python TCP service with resumable transfers. Tests between two Linux VMs covered a 500 MB file and a directory containing 50 files."
      ],
      [
        "vr-survival-crafting-game",
        "虚拟现实交互原型",
        "VR interaction prototype",
        "在 Quest 2 上用 Unity 和 C# 实现抓取、合成与场景导航，核对手柄输入、对象状态和头显反馈。",
        "Built grabbing, crafting and navigation in Unity and C# on Quest 2. Tests compare controller input with object state and headset feedback."
      ],
      [
        "computer_graphics",
        "三维场景与视点控制",
        "3D scenes and camera control",
        "用 OpenGL 实现层级建模、纹理映射和独立视点控制，检查视角改变时的空间关系与表面细节。",
        "Implemented hierarchical modeling, UV mapping and independent camera controls in OpenGL to inspect spatial relationships and surface detail."
      ],
      [
        "2D_Game_Space_Fighter",
        "飞行控制与运动反馈",
        "Flight controls and motion feedback",
        "在 Unity 飞行原型中逐帧比对操控输入、机头朝向和航迹，区分转向、位移和渲染问题。",
        "A Unity flight prototype compares input, heading and trajectory frame by frame to isolate steering, movement and rendering errors."
      ],
      [
        "reservation",
        "教室预约系统",
        "Classroom booking system",
        "以 Java MVC 实现教室预约，通过数据访问层隔离业务规则与 MySQL 读写。",
        "A Java MVC reservation system separates scheduling rules from MySQL operations through a dedicated data access layer."
      ],
      [
        "Java_Data_Structure",
        "Java 数据结构与状态验证",
        "Java data structures and state validation",
        "用 Java 实现常用数据结构，对照操作前后的元素顺序和返回值验证状态变化。",
        "Implemented data structures in Java and verified each operation against both the returned value and the resulting element order."
      ]
    ],
    "archive-software"
  ]
];

const traces={
  "transfer-queue": [
    ["传输中断","逐文件续传","逐文件校验"],["Disconnect","Resume","Verify"],
    ["示意数据中，A 已完成，B 只写入 3 个块，C 尚未开始。总进度无法代替各文件的独立断点。","保留 A，从 B 的第 4 块继续，C 则从头发送。蓝色块是已保存的内容，绿色块是新写入的内容。","分别校验三份文件的长度与内容。只有全部通过，整批任务才能报告成功。"],
    ["A is complete, B has three blocks on disk and C has not started. A single aggregate offset would lose this distinction.","Keep A, resume B at block four and start C at the beginning. Blue blocks were already present. Teal blocks are new.","Verify each file against its original length and contents. The batch is complete only when every entry passes."]
  ],
  "legalbert-kd-ner": [
    ["实体识别","输出层蒸馏","两阶段蒸馏"],
    ["NER task","Logits only","Two stages"],
    ["实体识别需要同时判断文本边界和类别。图中将完整日期标成一个实体。两次实验都以 1.08 亿参数的 LegalBERT 为教师，学生模型的参数量固定为 6,640 万。","先让学生模型学习教师对每个标签给出的原始分数。测试集上，学生模型的实体识别 F1 为 0.5122，比教师低 0.2685。只学习输出分数，能保留的识别能力有限。","加入中间层表征和实体标签监督后，学生模型的 F1 提高 0.1239，达到 0.6361，弥补了与教师差距的约 46%。同样的参数预算下，两阶段训练保留了更多识别能力。"],
    ["A legal NER model must identify both the boundaries and the type of an entity, such as the full date shown here. Both runs use a 108M-parameter LegalBERT teacher and a 66.4M-parameter student.","The first student learns from the teacher’s raw label scores. On the same test set, its F1 is 0.5122 versus the teacher’s 0.7807. This gap of 0.2685 gives the second run a benchmark.","Adding intermediate representations and entity labels as training targets lifted F1 by 0.1239 to 0.6361. Two-stage training closed about 46% of the original gap to the teacher without increasing the size of the student model."]
  ],
  "Kaggle-EV-Purchase-Prediction": [
    ["分层五折","频率编码","集成评估"],
    ["Five folds","Frequency","ROC-AUC"],
    ["按购车意向分成五折，使每折中有购车意向的样本占比接近。实心点和空心点代表两类样本，数量仅作示意。每轮留出一折验证，图中标出的是第 5 折。","以第 5 折验证为例，先统计每个收入值在前四折中的出现频率，再用这张表为验证样本编码。每轮重新计算频率，避免把验证集的分布信息带入训练。","加入收入频率等特征并融合多个模型的预测概率后，公开榜 ROC-AUC 提高 0.00328。这个差值反映整套方案的变化。若要量化单个特征的贡献，还需在相同划分上逐项移除并复测。"],
    ["The five folds keep the share of prospective buyers similar. Filled and open dots illustrate the two classes, with example counts. One fold is reserved for validation in each round, shown here as fold 5.","With fold 5 held out, count how often each income value appears in folds 1–4. Use those frequencies to encode the held-out samples. Rebuilding the lookup table each round prevents validation data from influencing the training features.","Feature engineering and probability blending raised public ROC-AUC by 0.00328. The gain measures the combined change. Isolating the contribution of income frequency would require removing it and rerunning the model on identical folds."]
  ],
  "chart-vlm": [
    ["图表读数","基线测试","错误分析"],
    ["Read values","Baseline","Error review"],
    ["示例中，第三根柱子没有数值标注，柱顶与纵轴的 30 对齐。将直接读数和算术推理分开评测，能定位错误发生在图形识别还是后续计算。","先用固定的回答格式测试基础模型，减少输出形式对判分的影响。48 道独立合成题中答对 35 道，作为后续微调的对照。","LoRA 微调后，48 题中答对 44 题。无数值标注组从 14/24 提高到 23/24，贡献了全部净增。剩下 4 道错题都要求计算差值，下一步应分别核验两个读数和相减结果。"],
    ["The third bar carries no printed value. Its height aligns with 30 on the axis. Testing visual lookup separately from arithmetic helps locate the source of an incorrect answer.","A fixed answer format limits the influence of formatting on scoring. The base model answered 35 of 48 held-out synthetic questions correctly, establishing the comparison for fine-tuning.","LoRA tuning raised the total to 44 of 48. Charts without printed values accounted for the entire gain, rising from 14 to 23 of 24. All four remaining errors involved differences. Checking the two readings and the subtraction separately would isolate the failure."]
  ],
  "intent-routing": [
    ["请求路由","域内分类","误接与误拒"],
    ["Routing","Intent F1","Trade-off"],
    ["图中列出英语客服路由的两项主要测试。330 条域内请求覆盖 11 类意图，检验服务分配是否正确。另用 200 条标准域外请求，检查系统会不会接下无法处理的任务。","域内意图分类采用宏平均 F1，各意图类别权重相同。QLoRA 微调后，得分从 95.60% 升至 98.34%，提高 2.74 个百分点。","微调后，330 条域内请求少误拒 5 条，但 200 条域外请求多误接 2 条。前者影响服务可达性，后者会把请求送错流程。上线前需要分别评估两类错误的代价。"],
    ["These two evaluation sets test different routing decisions. The 330 supported queries cover 11 service intents. Another 200 out-of-scope queries test whether the model rejects unsupported requests.","Macro F1 gives each supported intent equal weight. QLoRA tuning raises the score from 95.60% to 98.34%, a gain of 2.74 percentage points.","Fine-tuning prevented five false rejections among 330 supported queries but added two false accepts among 200 unsupported ones. A deployment decision depends on the relative cost of denying service and routing a request into the wrong workflow."]
  ],
  "sft-extraction": [
    ["评分标准","完全匹配","空值检查"],
    ["Scoring","Exact match","Null fields"],
    ["从单条活动通知抽取活动名称、时间和地点。三个字段必须全部与标注一致，这条通知才算通过。这样的计分方式能揭示单字段准确率掩盖的整条记录错误。","同一批 64 条合成通知中，DPO 模型完整抽对 40 条。在此基础上继续监督微调（SFT）后，完全匹配数增至 59 条，待修正记录从 24 条降至 5 条。","原文没有提供的 28 个字段，模型全部正确输出 null。保留缺失值能避免虚构时间或地点。遇到多个活动或改期冲突时，当前单活动抽取规则仍需人工复核。"],
    ["Each notice describes one event. Its name, time and location must all match the reference for the record to pass. Scoring complete records exposes errors that per-field accuracy can hide.","The DPO model produced 40 exact matches across 64 synthetic notices. Further supervised fine-tuning raised that count to 59. The number of records requiring correction dropped from 24 to 5.","The model returned null for all 28 fields missing from the source. Explicit nulls prevent invented times or locations. Notices with several events or conflicting schedule changes still need review."]
  ],
  "industrial-maintenance": [
    ["执行状态","原文依据","校验效果"],
    ["Status","Evidence","Impact"],
    ["“计划检查”和“已检查”提到的操作相同，执行状态却不同。将操作和状态分别抽取，才能区分待办事项与已完成的维护记录。","抽取部件名称和告警码后，逐项回查原文。工单没有提供对应值时保留空值，即使上下文指向某个可能的部件，也不把推测写进正式记录。","对未参与训练的设备，64 条工单中五个字段全部正确的记录从 38 条增至 41 条。三处修正都源于剔除原文不支持的部件名或告警码，模型权重保持不变。"],
    ["“Plan to inspect” and “Inspected” describe the same action at different stages. Extracting the action and its status separately keeps pending work out of the completed maintenance history.","Each part name and alarm code must be supported by the work order. If the source omits a value, the field stays blank, even when the surrounding text suggests a likely answer.","On 64 work orders from a held-out machine, records with all five fields correct rose from 38 to 41. All three corrections removed unsupported part names or alarm codes. The model weights stayed fixed."]
  ],
  "rag-baseline": [
    ["成对问句","自由生成","规则校验"],
    ["Prompt pairs","Free form","Rule checks"],
    ["“能退货吗”和“这单能办理退货吗”是同一政策问题的两种问法。固定购买日期和订单条件，用 12 对合成问句检查换个说法后，系统能否找到适用条款并引用原文。","完整性和引用依据同时达标才算通过。回答需要覆盖相关条款，结论应能回溯到引文。没有足够证据时，应明确指出缺口。自由生成的 24 条回答中有 13 条通过。","模型先定位条款与购买日，程序再计算适用区间并核验引文。固定模型和检索证据后，通过数从 13/24 提升到 24/24，其中 10 道证据不足的问题均正确拒答。改进来自整套流程。"],
    ["“Can I return it?” and “Is a return allowed?” illustrate the same policy question. With the purchase date and order details held constant, 12 synthetic prompt pairs test whether rewording changes the rule selected or the evidence cited.","Passing requires both coverage and supporting citations. Each claim must trace back to the policy text. When evidence is missing, the answer should identify the gap. Thirteen of 24 free-form answers passed.","The model identifies the clause and purchase date. Code checks the effective period and citations. With the same model and retrieved evidence, the revised workflow passed 24 of 24 cases, up from 13. It correctly declined all 10 questions with insufficient evidence."]
  ],
  "local-inference": [
    ["均匀到达","突发到达","排队时延"],
    ["Steady","Bursts","P90 wait"],
    ["在同一台机器上，每隔 0.8 秒发出一次请求，共 80 次。图中每行对应 16 秒，四行合计 64 秒，平均速率为每秒 1.25 次。先按这一节奏测量排队时延。","保持设备、请求总数和平均速率不变，每 3.2 秒同时发出 4 次请求，共 20 批。图中每列四个点在同一时刻到达，短时间内争用相同的推理资源。","设备、平均发送速率和请求数相同，批量发送的 P90 排队时延却从 7.24 毫秒升至 1,482.70 毫秒。两组均完成 80 次请求。评估容量时，需要同时测试突发流量和完整回复比例。"],
    ["The steady run sends one request every 0.8 seconds on a single machine. Each row spans 16 seconds. The four rows cover 80 requests in a 64-second window, or 1.25 requests per second.","The second run sends four simultaneous requests every 3.2 seconds, keeping the machine, total request count and mean rate unchanged. Each vertical group represents one of the 20 bursts.","Both runs completed all 80 requests at the same average arrival rate. Yet P90 queue time rose from 7.24 to 1,482.70 ms with bursts. Capacity tests should vary arrival patterns and track completion rates alongside latency."]
  ],
  "industrial-data-analyst": [
    ["生成 SQL","公式提示","参数校验"],
    ["Direct SQL","Formula","Tool checks"],
    ["Qwen3-4B 直接查询合成停机记录。16 道开发题中，12 条 SQL 能执行，只有 3 条结果正确。图中每列跟踪一道题在不同方案下的表现，区分正确、结果错误和执行失败三种情况。","把跨周区间的计算公式写入提示，让模型只统计落在本周内的停机时长。答对的题目从 3 道增至 8 道，成功执行的查询却从 12 条降至 10 条。执行成功率和结果正确率需要分开记录。","同一组 16 道开发题，周视图答对 12 道。改用只读工具时，参数未经校验只答对 9 道，加入规则校验后答对 16 道。这个结果包含程序校验的贡献，独立测试仍待完成。"],
    ["Qwen3-4B generates SQL over synthetic downtime records. Twelve of 16 queries run, but only three return the right value. Each column tracks one development question, distinguishing incorrect answers from execution failures.","A formula in the prompt limits each outage to the portion within the week. Correct answers rose from three to eight, yet only 10 queries ran successfully, down from 12. Execution and answer accuracy need separate checks.","The weekly view answered 12 of 16 development questions correctly. Switching to read-only tools reduced that to nine until argument checks brought it to 16. This score includes the effect of programmatic checks. Independent testing is pending."]
  ],
  "time-series-process-forecast-optimization": [
    ["整组留出","六步预测","约束筛选"],
    ["Holdout","Six steps","Constraints"],
    ["将 171 组试验按完整轨迹划分，136 组用于训练，35 组用于验证。这样，同一条曲线上的相邻读数不会跨越训练集和验证集。图中每条示意曲线代表一次完整试验。","用岭回归预测未来六步的基础趋势，用 Extra Trees 估计调整参数时的响应。图中横轴是预测步数。分开建模便于比较自然变化和调节后的预测结果。","离线搜索同时限制每一步的取值范围和相邻两步的变化量。第一条轨迹越过上限，第二条虽然没越界，却在第 3 步到第 4 步跳变过大。差分进化生成的三个示例里，只有第三条可以进入后续比较。"],
    ["Each curve illustrates one complete trial. Of 171 trials, 136 went into training and 35 into validation. Keeping each run intact prevents neighboring observations from the same trajectory appearing on both sides of the split.","Ridge regression predicts the baseline trend over six steps. Extra Trees estimates the response to adjustments over the same horizon. The two illustrative curves distinguish the underlying trend from the modeled response.","The offline search limits both the value at each step and the change between steps. The first example exceeds an upper bound. The second stays within bounds but jumps too far from step 3 to 4. Only the third candidate is feasible."]
  ],
  "employee-attrition-prediction": [
    ["特征重要性","五折验证","网格搜索"],
    ["Importance","Five folds","Grid search"],
    ["将多棵决策树给出的特征重要性汇总，找出离职预测模型最依赖的输入。图中的 A 到 E 仅用于演示排序。重要性高的特征值得优先复核，但无法据此推断员工离职的原因。","对每组候选参数，轮流用四折训练、一折验证，直至每折都参与过一次验证。使用相同的划分，可以降低样本差异对参数比较的干扰。","网格中的每格代表一组 Extra Trees 参数。所有组合都在相同的五折上评估，按平均得分选择配置。五折结果已经用于选型，判断模型能否泛化还要看独立测试集。"],
    ["A random forest aggregates feature importance across trees to reveal which inputs the attrition model relies on most. The ranking of A through E is illustrative. It guides further analysis without implying that any feature causes employees to leave.","Each candidate trains on four folds and is validated on the fifth, rotating until every fold has been held out. Reusing the splits makes the settings directly comparable.","Each cell represents a candidate Extra Trees configuration. Each is evaluated on the same five folds, and the mean score guides selection. An independent test set is still needed because these scores were used to choose the model."]
  ],
  "election-integrity-analytics": [
    ["联合分布","随机分割","指标复核"],
    ["Distribution","Isolation","Review"],
    ["每个点对应一个模拟选区，两个坐标分别代表一项指标。右上角样本偏离主要分布，下一步通过随机切分估计它与其他样本的隔离程度。","图中一次切分就把右上角的点单独分离。孤立森林综合多棵树的切分结果，平均隔离路径越短，样本通常越异常。","按异常分数确定复核顺序，再回到原始指标。图中用相同尺度示意待查值与典型值之间的差距。X2 偏离更远，可先查它的来源和计量口径，单凭异常分数无法判断原因。"],
    ["Each point represents a simulated district, positioned by two indicators. The upper-right district sits outside the main cluster. Random partitions quantify how readily it separates from its peers.","A single split isolates the upper-right point in this illustration. Isolation Forest averages path lengths across many trees. Observations isolated in fewer splits tend to be more unusual.","The anomaly score sets the review order. The sketch puts the two deviations on a common scale. X2 lies farther from its reference, so its source and definition merit checking first. The score alone cannot establish a cause."]
  ],
  "DP_Final_Project": [
    ["重复抽样","候选项核验","置信区间"],
    ["Resampling","Detections","Intervals"],
    ["图中每行是一次模拟抽样，A 分别出现 4 次、2 次和 5 次。样本变化足以改变哪些项最常见，因此在多轮抽样中比较两种方法找回高频项的能力。","对同一组候选项，着色表示算法将其判为高频项。示例中只有 TrieHH 选中了 D。对照真实高频集合，才能判断这次多检出一项是减少了漏报，还是增加了误报。","每轮用 F1 衡量查准率与召回率的平衡，再汇总均值与置信区间。图中区间仅作示意。两种方法在同一批样本上评估时，可进一步比较每轮 F1 的差值，判断领先幅度是否稳定。"],
    ["In three illustrative draws, A occurs four, two and five times. Sampling variation can change which items appear most often. Repeating the test shows how consistently each method recovers frequent items.","Filled cells mark candidates flagged as frequent. Only TrieHH flags D in this example. Comparing D with the reference set establishes whether this extra detection recovers a missed item or adds a false positive.","Mean F1 summarizes the balance between precision and recall. The intervals illustrate uncertainty around the means. When methods share the same draws, comparing paired F1 differences gives a more direct test of how consistently one leads."]
  ],
  "COSC-5455-Group-Project-Team7": [
    ["主体特征","扩散微调","构图迁移"],
    ["Reference","Fine-tuning","Composition"],
    ["以相机为例，将机身配色、镜头结构和取景器作为辨识主体的依据。背景和相机在画面中的位置可独立变化，两者不参与主体一致性的判断。","用参考图对扩散模型做 DreamBooth 微调。评估时需要区分两种结果，模型可能只记住了原来的构图，也可能真正学会了在不同场景中保留同一主体。","示例要求将相机移到右下角，并把背景换成城市轮廓。先核对位置与背景，再对照镜头、取景器和机身配色。分开检查能区分构图指令没生效和主体外观发生漂移这两类问题。"],
    ["In this example, the camera’s housing, lens assembly and viewfinder identify the subject. Its position and surroundings can change without changing its identity.","DreamBooth adapts a diffusion model to the subject in the reference images. The evaluation separates reproduction of the original composition from preservation of the subject under a new prompt.","The example moves the camera to the lower right against a city skyline. Reviewing position and background separately from the lens, viewfinder and body color distinguishes missed composition instructions from changes in the subject itself."]
  ],
  "cnn-approx-compression": [
    ["模型基线","剪枝评测","量化评测"],
    ["Baselines","Pruning","INT8 test"],
    ["为 ResNet-18 和 MobileNetV2 分别测量准确率、模型大小与推理延迟。每种架构与自身的原始版本对照，避免将架构差异误算成压缩收益。","剪枝将部分权重置零，图中省去了相应连线。模型文件是否更小、推理是否更快，还取决于存储格式和推理算子能否利用稀疏性。为此，在与基线相同的条件下复测三项指标。","对已剪枝的 ResNet-18 仅量化全连接层。动态 INT8 量化后，准确率仍为 81.6%，在测试 CPU 上每次推理却多用 0.167 毫秒。是否采用量化，要看目标硬件上的端到端实测。"],
    ["Record accuracy, model size and latency separately for ResNet-18 and MobileNetV2. Each architecture has its own baseline so that design differences do not distort the compression comparison.","Pruning sets selected weights to zero, shown as missing connections. Storage formats and inference kernels determine whether this sparsity saves space or time. The comparison repeats all three measurements under the original test conditions.","Dynamic INT8 quantization of the pruned ResNet-18’s final layer preserved 81.6% accuracy but added 0.167 ms per inference on the test CPU. An end-to-end benchmark on the target hardware is essential before adopting this change."]
  ],
  "cnn-model-design-tradeoffs": [
    ["网络结构","分类准确率","边际收益"],
    ["Designs","Accuracy","Trade-off"],
    ["从四种网络中选出两种比较。瓶颈结构先压缩再扩展通道，VGG 风格网络则沿深度堆叠卷积层。图中只示意结构差异。两种模型的实际参数量分别为 2,350 万和 1.288 亿。","在同一 MNIST 手写数字识别任务上，瓶颈网络准确率为 99.40%，VGG 风格网络为 99.54%。放大 99.3% 至 99.6% 的区间后，可以读出两者相差 0.14 个百分点。","VGG 风格网络的参数量约为瓶颈网络的 5.48 倍，准确率高出 0.14 个百分点。若参数预算有限，优先测试瓶颈结构更合适。是否更快，仍取决于目标设备上的实际推理时间。"],
    ["The sketch contrasts a bottleneck that narrows and expands channels with a VGG-style stack of convolutions. These two designs from the four-model comparison have 23.5M and 128.8M parameters respectively.","The bottleneck network reaches 99.40% on MNIST and the VGG-style model reaches 99.54%. A focused axis from 99.3% to 99.6% shows the difference of 0.14 percentage points.","The VGG-style network uses 5.48 times as many parameters for a gain of 0.14 percentage points in accuracy. A tight parameter budget favors testing the bottleneck design first. Speed still needs to be measured on the target device."]
  ],
  "hybrid-3d-human-reconstruction": [
    ["单视角采样","关节遮挡","时序估计"],
    ["RGB-D","Occlusion","Inference"],
    ["单台 RGB-D 相机同步记录彩色图像和深度。点云只覆盖相机可见的表面。关节被遮挡时，缺少深度观测的位置需要单独标记，以免把遮挡物的深度赋给人体。","连续三帧中，手腕在前后两帧可见，中间一帧因遮挡缺少直接观测。标记缺失的关节位置，避免把遮挡物的深度当作人体表面。","研究方案以关节图表达肩、肘、腕之间的空间约束，再结合时序编码估计中间帧的手腕位置，为非刚性融合提供姿态信息。虚线表示推断轨迹，前后两帧提供直接观测。"],
    ["The RGB-D camera records color and depth from one viewpoint. The point cloud covers visible surfaces only. Marking missing measurements prevents the depth of an occluder from being assigned to a hidden joint.","The wrist is visible before and after the middle frame. Flagging the missing joint observation prevents the depth of the occluding object from being assigned to the body.","The proposed joint graph constrains the shoulder, elbow and wrist. Temporal encoding uses neighboring frames to estimate the missing wrist position for nonrigid fusion. The dashed path is inferred, with direct observations at either end."]
  ],
  "ENLP_Project_Group3": [
    ["实体边界","实体类别","模型对比"],
    ["Spans","Entity types","Model F1"],
    ["示例案名中的 A、B 和年份构成三个独立片段，连接词 v. 不属于任何实体。实体级评估要求边界精确匹配，即使类别正确，把 v. 并入任一名称也会造成识别错误。","在边界确定后核对类别。A 和 B 对应当事人，2025 对应日期。将边界偏差和类别混淆分开分析，有助于定位识别错误。","在 InLegalNER 上分别用原始语料和回译增强语料训练两个模型，形成四组对照。加入回译的 LegalBERT 取得最高实体级 F1，达到 0.8613。再按 14 类实体拆分结果，检查哪些类别存在识别短板。"],
    ["A, B and the year are three distinct spans in the example case title. Exact entity matching excludes “v.” from both names. Including it produces an error even if the predicted type is correct.","A and B are parties, and 2025 is a date. Separating incorrect span boundaries from type errors helps identify where recognition failed.","The team tested two encoders on InLegalNER, each with and without back-translation. LegalBERT with augmented data led the four runs at 0.8613 entity-level F1. Reviewing all 14 entity types separately helps identify weak categories."]
  ],
  "TripWeaverAgent": [
    ["路径生成","硬约束验证","中断恢复"],
    ["Route plan","Validation","Recovery"],
    ["规划器将需求转换为依次访问的站点。示意地图中的 5 个站点构成 4 段行程，每段由起点和终点标识。这样既能逐段核验约束，也能记录中断前已完成的进度。","用独立规则验证生成的行程。30 个固定离线用例都满足已实现的硬性约束。这项测试覆盖的是方案可行性，路线是否最优、外部信息是否仍然有效需要分别评估。","假设任务在第 3 站中断。恢复时保留已经完成的两段，沿虚线继续剩余两段。对照恢复前后的路段序列，可以检查已执行的任务是否重复、待执行的任务是否遗漏。"],
    ["The planner converts travel requirements into an ordered set of stops. The five stops on this sketch define four legs. Identifying each leg by its endpoints lets the planner check constraints and record how far it got before an interruption.","An independent rule check confirms that all 30 fixed offline cases meet the implemented hard constraints. The result establishes feasibility for those cases. Route optimality and the freshness of external data require separate tests.","An interruption at stop 3 leaves two completed legs and two pending ones. The dashed path resumes there. Comparing the sequence before and after recovery reveals any repeated or skipped leg."]
  ],
  "JobPilotAgent": [
    ["陈述溯源","指标核验","审阅导出"],
    ["Attribution","Fact check","Approval"],
    ["示例把职责、方法和成果三项内容重新排序。通过保留每条陈述与原始材料的关联，即使简历经过多次改写，也能沿连线回查这句话来自哪段经历。","假设原始材料记录的是 90% 召回率。将它改写为 90% 准确率，数字没变，含义却变了。复核时需要同时匹配数值、指标名称与对应经历。","确认指标和所属经历无误后，用户审阅最终措辞。导出时只读取这份已确认的草稿，生成可编辑的 Word 文档。这样可以核对导出内容是否与审阅时一致。"],
    ["The draft moves the description of the role below the method and outcome. Each statement retains a link to its source, so a reviewer can still trace the claim after multiple revisions.","Suppose the source states 90% recall. Rewriting it as 90% accuracy preserves the number but changes the claim. Verification must match the value, the metric and the experience it describes.","Once each figure is linked to the right experience, the user reviews the wording. The editor uses the approved draft to generate an editable Word document, so its contents can be checked against the reviewed text."]
  ],
  "text-mining-tfidf-pipeline": [
    ["清洗与分词","词干提取","TF-IDF"],
    ["Tokenize","Stemming","TF-IDF"],
    ["统一大小写、剔除标点并分词后，例句仍包含 play、playing 和 played 三个不同词项。此时直接统计词频，会把同一词干的多种形式分开计算。","提取词干后，三种词形均映射到 play，词表中只需保留一个对应特征。这种归并有助于匹配不同词形，也会舍弃部分语法信息。","示例中，play 在 D1 和 D3 中出现，文档频率为 2。每篇文档用同一列表示这个词。计算 TF-IDF 后，稀疏矩阵只保存方块所示的非零权重及其位置，省去大量零值。"],
    ["After case normalization and punctuation removal, the tokenizer still distinguishes play, playing and played. Counting at this stage would spread occurrences of a single stem across three features.","Stemming maps all three forms to play. A shared feature lets documents match across word forms at the cost of some grammatical distinctions.","In this example, play occurs in D1 and D3, so its document frequency is two. A shared vocabulary assigns it the same column throughout. Sparse storage keeps only the nonzero TF-IDF weights shown as squares and their positions."]
  ],
  "left_file_sharing": [
    ["写入进度","断点记录","断点续传"],
    ["Progress","Byte offset","Resume"],
    ["将 12 KiB 示例文件按每格 1 KiB 展示。接收端已写入 5 KiB。续传进度以接收端完成的写入为准，发送端发出的字节数可能更多。","断线时，接收端记录下一次写入的字节偏移量 5,120。这个位置恰好接在已有的 5 KiB 数据之后，重连时双方可以据此对齐进度。","示例文件共 12 KiB。重连后从字节偏移 5,120 继续，保留已有的 5 KiB，只发送剩余 7 KiB。最后核对长度和内容，防止断点处出现重复字节或缺口。"],
    ["The example file contains twelve 1 KiB blocks. Five have been written at the destination. Progress depends on the receiver’s completed writes, since the sender may already have sent more bytes.","When the connection drops, the receiver records offset 5,120 for the next write. This places the restart immediately after the 5 KiB already saved.","The 12 KiB example resumes at byte offset 5,120. The receiver keeps 5 KiB and needs only the remaining 7 KiB. Checking both length and content catches skipped or duplicated bytes at the boundary."]
  ],
  "vr-survival-crafting-game": [
    ["手柄抓取","配方合成","场景寻路"],
    ["Pickup","Crafting","NavMesh"],
    ["材料 A 被手柄选中后，检查它是否进入已拾取状态，再通过头显确认物体随手柄移动。分别核对状态和画面，可以区分抓取失败与位置跟踪异常。","示例配方消耗 A、B 各一份并生成一件成品。合成后同时检查输出物和两种材料的剩余数量，可以发现成品正常出现、输入材料却未扣除或重复扣除的问题。","抓取和合成验证物体状态，导航测试则检查角色如何穿过场景。图中路径沿可行走网格绕过障碍。逐段检查路线是否穿模，并核对终点是否可达，能发现网格缺口或错误连通。"],
    ["Selecting item A should put it in the held state. Its motion in the headset should then follow the controller. Checking both helps distinguish a failed grab from a tracking problem.","The example recipe consumes one unit each of A and B and produces one item. Checking both the output and the remaining inventory catches cases where the item appears but an input was skipped or deducted twice.","After testing object interactions, a separate navigation test checks whether a character can cross the scene. Following the path around the obstacle and checking the endpoint can expose gaps or invalid connections in the navigation mesh."]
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
    ["选择课表中 B 教室与 10:00 的交点。界面将行列位置转换成教室与时段两个业务字段，后续处理无需依赖课表的显示顺序。","控制器接收教室与时段信息，再交给业务层处理预约规则。将规则集中在业务层，便于在更换界面时保持判断标准一致。","业务层根据预约记录判断教室 B 在 10:00 是否可用。数据访问对象（DAO）封装 MySQL 查询与写入。修改时段规则时可以单独测试业务判断，调整表结构时则重点复查读写结果。"],
    ["The selected timetable cell represents room B at 10:00. The interface converts its coordinates into a room and a time so downstream logic is independent of the display order.","The controller passes the room and time to the service layer. Keeping booking rules there preserves the same decision criteria when the interface changes.","The service uses booking records to check whether room B is available at 10:00. A data access object handles MySQL queries and writes. This separation lets tests target scheduling decisions when rules change and persistence when the schema changes."]
  ],
  "Java_Data_Structure": [
    ["读取栈顶","压栈状态","出栈恢复"],
    ["Peek","Push D","Pop D"],
    ["初始栈从底到顶依次为 A、B、C。读取栈顶时，peek() 应返回 C，元素数量仍为 3。核对返回值和完整序列，能发现读取时意外移除了栈顶元素的错误。","执行 push(D) 后，栈顶变为 D，元素数量从 3 增至 4，原有 A、B、C 的相对顺序保持不变。三项条件一起验证写入位置和计数更新是否一致。","pop() 应返回 D，栈顶重新指向 C，元素数量回到 3。将最终序列与初始序列逐项比较，既验证后进先出，也能发现压栈或出栈时意外改写了下层元素的问题。"],
    ["The stack starts with A, B and C from bottom to top. A call to peek() should return C and leave all three elements in place. Verifying the sequence catches accidental removal even when the returned value is correct.","After push(D), the top becomes D, the size increases from three to four, and A, B, C retain their order. Checking all three conditions tests the insertion point and the size update together.","Calling pop() should return D, restore C to the top and reduce the size to three. Comparing the resulting sequence with the starting state detects changes below the top that a return-value check would miss."]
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
    loop(3,i=>p('M'+(x+10)+' '+(y+20+7*i)+'h'+[45,36,51,43,28][i],i===1||i===3?accent:line,2));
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
  // Report aggregate counts, without implying a particular ordering of the test cases.
  function counts(total,a,b,title,detail){
    const arc=(x,v,col)=>{
      const end=v/total*2*Math.PI,y=57,r=29;
      const fill=v===total?ring(x,y,r,col):
        p('M'+x+' '+(y-r)+'A29 29 0 '+(v*2>total?1:0)+' 1 '+(x+r*Math.sin(end))+' '+(y-r*Math.cos(end)),col,3);
      return ring(x,y,r,line)+fill+txt(x,y+5,v+'/'+total,col,15,'middle',650);
    };
    if(b==null)return left(9,16,title)+arc(63,a,accent)+
      left(123,51,t('通过率','Pass rate'),muted,12)+right(286,51,(100*a/total).toFixed(1)+'%',accent,16)+
      rule(123,63,286,63)+left(123,85,detail,warn,13);
    const names={
      'sft-extraction':['DPO','SFT'],
      'industrial-maintenance':[t('原始输出','Raw output'),t('字段校验后','After checks')],
      'rag-baseline':[t('自由回答','Free form'),t('结构化回答','Structured')]
    }[repo];
    return txt(150,15,title,ink,12.5)+arc(55,a,accent)+arc(245,b,sea)+
      txt(55,108,names[0],accent,12.5)+txt(245,108,names[1],sea,12.5)+
      arrow(107,51,86,sea)+txt(150,76,detail,sea,12);
  }
  const foldGrid=()=>loop(5,i=>txt(26,22+i*18,i+1,muted)+
    loop(5,j=>rect(50+j*48,10+i*18,42,14,i===j?blue:'none',i===j?'none':line,2)))+
    txt(150,112,t('每轮留出一折验证','One validation fold per round'),muted);
  let g='';
  switch(repo){
    case 'legalbert-kd-ner': {
      if(!s){
        // The same example sentence is used for both networks. These are not predictions.
        const network=(x,y,n,c)=>loop(3,i=>{
          const a=i===1?n:3,b=i===1?3:n;
          const pt=(row,num)=>y+(row-(num-1)/2)*8;
          return (i<2?loop(a,j=>loop(b,k=>rule(x+i*27,pt(j,a),x+(i+1)*27,pt(k,b),rim,.85))):'')+
            loop(a,j=>dot(x+i*27,pt(j,a),2.8,c));
        });
        g=txt(52,20,t('法律文本','Legal text'),muted,12)+
          rect(8,32,88,54,'none',rim,4)+left(17,53,'May 16, 2025',ink,12)+
          p('M17 58v4h70v-4',accent)+txt(52,78,t('日期','Date'),accent,12)+
          p('M96 59H113V28H137M113 59V90H137',accent,1.6)+dot(113,59,2.6)+
          network(139,28,6,accent)+network(139,90,3,sea)+
          left(212,24,t('教师模型','Teacher'),muted,12)+left(212,44,'108M',accent,17)+
          left(212,86,t('学生模型','Student'),muted,12)+left(212,106,'66.4M',sea,17);
      }else{
        const guideEnd=s===1?78:90;
        g=left(7,16,t('测试集 F1','Test F1'))+right(293,16,s===1?t('差距 0.2685','Gap 0.2685'):t('差距 0.1446','Gap 0.1446'),s===1?warn:sea)+
          loop(s===1?2:3,i=>{
            const cy=34+i*28,x=100+[.7807,.5122,.6361][i]*124,c=[ink,accent,sea][i];
            return left(7,cy+4,[t('教师','Teacher'),t('输出蒸馏','Logits only'),t('两阶段','Two-stage')][i],c,12.5)+
              rule(100,cy,224,cy)+rule(100,cy,x,cy,c,2.6)+mark(x,cy,c)+right(293,cy+5,['0.7807','0.5122','0.6361'][i],c,14);
          })+rule(196.8,42,196.8,guideEnd,ink,1.2,'2 3')+
          (s===1?p('M164 73v5H197v-5',warn)+txt(150,104,t('仅学习教师输出的标签分数','Learn from label scores alone'),muted,12):
            txt(150,113,t('学生模型参数不变 · F1 提升 0.1239','Same size · F1 gain of 0.1239'),sea,12));
      }
      break;
    }
    case 'Kaggle-EV-Purchase-Prediction': {
      if(!s){
        const wheel=x=>ring(x,68,10,ink)+ring(x,68,5,accent)+loop(5,j=>rule(x,68,x+5*Math.cos(j*1.257),68+5*Math.sin(j*1.257),accent,1));
        g=txt(61,18,t('购车意向','Purchase intent'),ink,12)+
          p('M9 67V53L21 49L34 36Q39 32 50 32H65Q74 32 91 48L111 53Q117 55 117 67H105C105 50 81 50 81 67H44C44 50 20 50 20 67Z',accent,1.8)+
          p('M30 48L41 37H55V48ZM61 37H67L83 48H61ZM58 52V62M67 53H72M12 56H18M105 57H112',muted,1.3)+
          wheel(32)+wheel(93)+p('M9 81H116',line)+arrow(121,58,21)+
          left(10,104,t('有','Yes'),accent,12)+dot(40,100,3.2,accent)+left(60,104,t('无','No'),muted,12)+ring(88,100,3.4,muted)+
          txt(224,16,t('分层五折示意','Stratified folds'),muted,12)+
          loop(5,i=>left(154,34+i*18,i+1,i===4?sea:ink,12)+
            loop(8,j=>j<3?dot(181+j*15,30+i*18,3.2,accent):ring(181+j*15,30+i*18,3.3,muted)))+
          rect(148,93,149,18,'none',sea,4);
      }
      if(s===1)g=left(9,16,t('训练集 · 第 1 至 4 折','Train · folds 1–4'),ink,12)+right(291,16,t('第 5 折验证','Validate · fold 5'),sea,12)+
        loop(4,i=>txt(24+37*i,40,i+1,accent)+rule(24+37*i,47,24+37*i,55,accent))+
        p('M24 55H135M79 55V64',accent)+tag(8,64,143,t('收入频率表','Income frequency'),true)+
        p('M151 77H230V53l-5 6m5 -6l5 6',sea,1.9)+tag(184,25,104,t('查表编码','Look up'))+
        txt(150,111,t('每轮只用训练样本重新计算频率','Refit on training data in each round'),muted,12);
      if(s===2)g=pair(t('公开榜 ROC-AUC','Public ROC-AUC'),'+0.00328',['CatBoost',t('模型集成','Ensemble')],[.94111,.94439],['0.94111','0.94439'],[.94,.943,.946],v=>v.toFixed(3));
      break;
    }
    case 'chart-vlm':
      if(!s)g=loop(4,i=>rule(39,99-i*24,277,99-i*24,i===3?accent:line,1,'3 4')+txt(23,103-i*24,i*10,i===3?accent:ink))+
        loop(4,i=>rect(54+i*57,99-[48,36,72,60][i],35,[48,36,72,60][i],i===2?blue:metal,i===2?'none':rim))+
        txt(185,19,'?',accent,17,'middle',700);
      if(s===1)g=counts(48,35,null,t('基础模型 · 答对题数','Base · correct answers'),t('13 道错误','13 errors'));
      if(s===2)g=left(7,16,t('答对题数','Correct answers'))+
        txt(168,16,t('基础模型','Base'),muted,12.5)+txt(266,16,'LoRA',accent,12.5)+
        loop(2,i=>{
          const y=40+i*28;
          return left(7,y+5,i?t('未标数值','Unlabeled'):t('标出数值','Labeled'),ink,13)+
            txt(168,y+5,i?'14 / 24':'21 / 24',muted,14)+arrow(202,y,27,i?sea:muted)+
            txt(266,y+5,i?'23 / 24':'21 / 24',i?sea:ink,14,'middle',650);
        })+rule(7,84,293,84)+txt(150,107,t('剩余 4 道错题均涉及求差','4 errors left · all involve subtraction'),warn,12.5);
      break;
    case 'intent-routing':
      if(!s)g=left(7,19,t('请求','Queries'))+txt(38,56,'530',ink,19,'middle',660)+
        p('M7 32H69V66H44L34 76V66H7ZM69 49H88V26H116M88 49V89H116',accent,1.5)+dot(88,49,3)+
        loop(2,i=>{
          const y=i?89:26,c=i?sea:accent;
          return txt(142,y+5,i?'200':'330',c,16,'middle',650)+arrow(168,y,16,c)+
            left(193,y-3,i?t('域外请求','Out of scope'):t('域内请求','In scope'),c,12)+
            left(193,y+15,i?t('拒识','Reject'):t('匹配服务','Route to service'),ink,12);
        });
      if(s===1)g=pair(t('域内宏平均 F1','Macro F1'),t('+2.74 个百分点','+2.74 pp'),[t('基线','Base'),'QLoRA'],[95.6,98.34],['95.60%','98.34%'],[95,97,99],v=>v+'%');
      if(s===2)g=left(7,17,t('错误数','Errors'))+txt(158,17,t('基础模型','Base'),muted,12.5)+txt(262,17,'QLoRA',accent,13)+
        loop(2,i=>{
          const y=43+i*44,c=i?warn:sea;
          return left(7,y+4,i?t('误接','False accepts'):t('误拒','False rejects'),ink,13)+
            txt(158,y+4,(i?'2 / 200':'6 / 330'),ink,14)+arrow(192,y,33,c)+
            txt(262,y+4,i?'4 / 200':'1 / 330',c,14,'middle',650)+
            loop(i?2:6,j=>dot(135+9*j,y+16,2.4,muted))+loop(i?4:1,j=>dot(240+9*j,y+16,2.4,c));
        });
      break;
    case 'sft-extraction':
      if(!s)g=left(8,16,t('原文标注','Labels'))+left(205,16,t('整条匹配','Record'))+
        loop(3,i=>tag(9,23+31*i,85,t(['活动名称','时间','地点'],['Event','Time','Location'])[i])+check(105,37+31*i)+rule(124,36+31*i,143,36+31*i,sea))+
        p('M143 36V98M143 67H203',sea,1.6)+dot(143,67,3,sea)+txt(174,59,'AND',sea)+tag(206,54,83,'3 / 3',true);
      if(s===1)g=counts(64,40,59,t('三个字段全部匹配','All three fields correct'),t('净增 19 条','+19 matches'));
      if(s===2)g=left(9,17,t('原文未说明','Missing in source'))+right(291,17,t('抽取结果','Extracted field'),sea,12.5)+
        page(16,24)+arrow(99,62,43)+tag(161,33,120,'null',true)+
        txt(220,82,'28 / 28',sea,20,'middle',650)+txt(220,104,t('正确留空','Left blank'),muted,12);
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
      if(!s)g=txt(94,16,t('等义提问示例','Example pair'),muted,12)+
        loop(2,i=>{
          const y=24+i*44,c=i?sea:accent;
          return rect(6,y,176,31,'none',c,7)+txt(94,y+20,i?t('这单能办理退货吗？','Is a return allowed?'):t('能退货吗？','Can I return it?'),c,13)+
          p('M182 '+(y+15)+'Q205 '+(y+15)+' 211 61',c,1.5);
        })+
        dot(211,61,3,accent)+arrow(216,61,12)+rect(236,30,55,56,'none',muted,3)+
        loop(4,j=>rule(243,39+10*j,284,39+10*j,j===2?accent:muted,j===2?3:1))+
        txt(262,106,t('同一条款','Same rule'),ink,12);
      else g=counts(24,13,s===2?24:null,s===1?t('自由回答 · 两项均通过','Free form · both checks'):t('要点与引文均正确','Complete and supported answers'),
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
      // Results refer only to the shared 16 development questions. The tool
      // controls below come from the paired evaluation on 2026-12-28.
      if(s===2){
        const rows=t(['周视图','只读工具','工具 + 参数校验'],['Weekly view','Read-only tools','Checked inputs']);
        g=left(7,16,t('开发集 · 正确查询数','Correct development queries'))+
          loop(3,i=>{
            const y=37+i*32,n=[12,9,16][i],c=[ink,warn,sea][i];
            return left(7,y+4,rows[i],ink,12.5)+right(293,y+5,n+' / 16',c,14)+
              loop(16,j=>rule(117+j*7.2,y-7,117+j*7.2,y+7,j<n?c:line,j<n?3.1:1.4));
          });
        break;
      }
      // D01–D16 in the published order (2026-12-27/scores.json).
      const scores=["vcvvvv--vvcv--vc","ccvc-c--c-cc-v-c"];
      const labels=t(['直接查询','区间公式'],['Direct','Formula']);
      const x=i=>66+11.7*i;
      const glyph=(x,y,status)=>status==='c'?dot(x,y,3.5,sea):status==='v'?
        p('M'+(x-3)+' '+(y-3)+'l6 6m-6 0 6-6',warn,2):p('M'+(x-3)+' '+y+'h6',muted,1.9);
      g=[0,3,7,11,15].map(i=>txt(x(i),16,'D'+String(i+1).padStart(2,'0'),muted,12)).join('')+
        loop(1+s,j=>{
          const y=40+j*30,c=j===s?accent:muted;
          return left(3,y+4,labels[j],c,12.5)+loop(16,i=>glyph(x(i),y,scores[j][i]))+
            right(297,y+4,(j?8:3)+'/16',c,13);
        })+(s?'':txt(150,72,t('12 条可执行 · 仅 3 条结果正确','12 queries ran · 3 correct results'),warn,12.5))+
        rule(5,87,295,87)+
        glyph(11,103,'c')+left(21,108,t('正确','Correct'),ink,12.5)+
        glyph(91,103,'v')+left(101,108,t('值错误','Wrong value'),ink,12.5)+
        glyph(201,103,'-')+left(211,108,t('执行失败','Failed'),ink,12.5);
      break;
    }
    case 'time-series-process-forecast-optimization':
      if(s===0)g=left(9,16,t('按完整试验划分','Whole trials'),ink,13)+right(291,16,t('171 组 · 曲线示意','171 trials · example'),muted,12)+
        loop(2,i=>{
          const y=45+i*45,c=i?sea:accent;
          return left(9,y+4,i?t('验证 35 组','35 held out'):t('训练 136 组','136 train'),c,12.5)+
            loop(3,j=>{
              const x=92+j*70;
              const d=loop(16,k=>(k?'L':'M')+(x+3.6*k)+' '+(y+Math.cos(k*.41+j+i)*9+Math.sin(k*.93-j)*4));
              return rule(x,y+16,x+55,y+16,line,1)+rule(x,y-16,x,y+16,line,1)+p(d,c,1.7)+
                dot(x,y+Math.cos(j+i)*9-Math.sin(j)*4,2.5,c);
            });
        });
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
      if(!s)g=left(8,16,t('随机森林','Random forest'))+right(292,16,t('特征重要性示意','Example ranking'),muted,12)+
        loop(2,i=>{
          const x=43+i*59,y=39+i*20;
          return p('M'+x+' '+y+'l-20 18-10 17m10 -17 9 17m11 -35 20 18-9 17m9 -17 10 17',muted,1.3)+
            dot(x,y,5,accent)+loop(2,j=>dot(x-20+j*40,y+18,4,j?sea:accent))+
            loop(4,j=>dot(x+[-30,-11,11,30][j],y+35,3,muted));
        })+arrow(130,66,19)+loop(5,i=>{
          const y=32+i*18,x=281-i*18;
          return left(158,y+4,'ABCDE'[i],ink,12)+rule(178,y,287,y)+rule(178,y,x,y,i===0?accent:muted,2.2)+mark(x,y,i===0?accent:muted);
        });
      if(s===1)g=foldGrid();
      if(s===2)g=txt(65,16,t('候选参数','Search grid'),muted,12.5)+
        loop(4,i=>loop(5,j=>rect(8+j*23,29+i*20,16,13,i===1&&j===3?blue:'none',i===1&&j===3?accent:line,2)))+
        p('M85 55H142l-5-5m5 5-5 5',accent,1.7)+
        txt(222,16,t('按五折均分选择','Mean over 5 folds'),accent,12.5)+
        loop(5,i=>txt(164+29*i,47,i+1,ink,12)+rule(164+29*i,54,164+29*i,64,accent))+
        p('M164 64H280M222 64V78',accent)+tag(157,79,130,t('选定参数','Best setting'),true);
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
        txt(150,112,s<2?t('模拟选区 · 两项指标','Simulated districts · two indicators'):t('参考值与待查值 · 同尺度示意','Reference vs flagged · same scale'),muted,12);
      break;
    }
    case 'DP_Final_Project':
      if(s===0)g=left(8,17,t('重复抽样示意','Example samples'))+right(292,17,t('A 的频数','Count of A'),muted,12)+
        loop(3,i=>{
          const draw=['ABACABACC','BCBABBCAC','AACBABACA'][i];
          return left(8,42+i*31,'#'+(i+1),muted,12)+loop(9,j=>txt(44+j*21,42+i*31,draw[j],draw[j]==='A'?accent:muted,13,'middle',draw[j]==='A'?670:420))+
            arrow(222,37+i*31,16)+right(292,42+i*31,(draw.split('A').length-1)+' / 9',accent);
        });
      if(s===1)g=loop(6,j=>txt(100+j*34,16,'ABCDEF'[j],j===3?warn:muted,13))+
        loop(2,i=>left(10,41+i*35,i?'TrieHH':'SFP')+
          loop(6,j=>rect(89+j*34,26+i*35,22,20,[[0,1,4],[0,1,3,4]][i].includes(j)?blue:'none',line,2)))+
        rect(185,21,34,66,'none',warn,4)+txt(150,111,t('示例 · 仅 TrieHH 选中 D','Only TrieHH selects D'),warn);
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
        // Network topology is illustrative. Omit pruned edges rather than masking them.
        const heights=[3,5,4,2],node=(i,j)=>[12+i*38,66+16*(j-(heights[i]-1)/2)];
        g=left(8,17,s?t('剪枝示意','Pruning'):t('基线示意','Baseline'))+
          right(292,17,'ResNet-18 · MobileNetV2',muted,12)+
          loop(3,i=>loop(heights[i],j=>loop(heights[i+1],k=>{
            const [x,y]=node(i,j),[X,Y]=node(i+1,k);
            return s&&(j+k+i)%3===0?'':rule(x,y,X,Y,(j+k+i)%3===0?muted:accent,1);
          })))+loop(4,i=>loop(heights[i],j=>dot(...node(i,j),3.7,i===3?sea:accent)))+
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
      if(!s)g=left(8,17,t('网络结构示意','Layer sketches'))+right(292,17,t('参数量','Parameters'),muted,12)+
        loop(2,i=>{
          const y=42+i*48;
          return left(8,y+4,i?'VGG':'Bottleneck',ink,12.5)+right(292,y+4,i?'128.8M':'23.5M',i?accent:ink,15)+
            loop(5,j=>{const h=i?30:[30,18,10,18,30][j];
              return block(86+j*26,y-h/2,12,h,7,j===2)+
                (j<4?rule(105+j*26,y,112+j*26,y,accent,1.5):'');
            });
        });
      if(s===1)g=pair(t('MNIST 准确率','MNIST accuracy'),t('+0.14 个百分点','+0.14 pp'),['Bottleneck','VGG'],[99.4,99.54],['99.40%','99.54%'],[99.3,99.45,99.6],v=>v+'%');
      if(s===2)g=txt(148,16,t('参数量','Parameters'),muted,12)+
        txt(254,16,t('准确率','Accuracy'),muted,12)+
        loop(2,i=>{
          const y=39+i*27;
          return left(8,y+4,i?'VGG':'Bottleneck',ink,12.5)+
            txt(148,y+4,i?'128.8M':'23.5M',ink,14)+
            txt(254,y+4,i?'99.54%':'99.40%',ink,14);
        })+rule(7,83,293,83)+left(8,106,t('变化','Change'),muted,13)+
        txt(148,106,'5.48×',accent,15,'middle',650)+txt(254,106,t('+0.14 百分点','+0.14 pp'),sea,13,'middle',650);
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
      if(s===2)g=left(7,16,'InLegalNER',muted,12)+txt(142,16,t('原始语料','Original'),muted,12)+
        txt(246,16,t('加入回译','Augmented'),muted,12)+loop(2,i=>{
          const y=37+i*29;
          return left(7,y+4,i?'LegalBERT':'RoBERTa',ink,12.5)+
            loop(2,j=>i&&j?rect(198,y-13,95,25,'none',sea,4)+txt(245,y+4,'F1 0.8613',sea,14,'middle',650):
              check(136+103*j,y+1,muted));
        })+rule(7,87,293,87)+check(11,103,muted)+left(31,108,t('已评估','Tested'),muted,12)+
        right(293,108,t('最佳结果 · 实体级 F1','Best entity-level F1'),sea,12);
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
        g=left(9,17,t('离线行程校验','Offline route checks'))+right(291,17,'30 / 30',sea,15)+
          loop(3,i=>{
            const y=36+i*29;
            return left(9,y+5,['01–10','11–20','21–30'][i],muted,12)+
              loop(10,j=>check(70+j*23,y+2));
          });
      }else{
        // A route across a stylized city map. Keep the waypoint labels clear of the street grid.
        g=p('M7 8H52L89 65H158L206 91H290M18 91L36 84L64 79L108 85L132 74M9 19H48L65 45M95 7L140 32L172 7M236 8V45L282 29M251 7V32L284 19M170 33L182 53L217 71H248M168 43L181 68L199 78M108 51L93 69M121 14L109 8M27 25V45M15 28V47',line,1.2)+
          loop(4,i=>{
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
        rect(198,57,65,25,'none',sea)+check(218,71)+txt(230,112,'DOCX',accent,14,'middle',630);
      if(!s)g=txt(61,16,t('原始材料','Source'))+txt(238,16,t('简历草稿','Résumé draft'))+loop(3,i=>{
        const y=23+31*i,newY=23+31*[2,0,1][i],label=t(['职责','方法','成果'],['Role','Method','Outcome'])[i];
        return tag(10,y,94,label,!i)+p('M104 '+(y+13)+'C148 '+(y+13)+' 152 '+(newY+13)+' 196 '+(newY+13),i?muted:accent,i?1.3:2.2)+tag(196,newY,94,label,!i);
      });
      if(s===1)g=left(9,17,t('原始指标','Source metric'))+right(291,17,t('改写示例','Draft example'),muted)+
        loop(2,i=>{
          const y=32+i*43;
          return tag(7,y,112,t('召回率 90%','Recall 90%'))+arrow(126,y+13,21)+
            tag(153,y,112,i?t('准确率 90%','Accuracy 90%'):t('召回率 90%','Recall 90%'))+
            (i?cross(282,y+13):check(275,y+14));
        });
      break;
    case 'text-mining-tfidf-pipeline':
      if(s===0)g=txt(150,21,'“Play, playing… PLAYED!”')+p('M150 31v16l-5-5m5 5 5-5',accent)+
        ['play','playing','played'].map((w,i)=>tag(16+i*92,59,84,w,true)).join('');
      if(s===1)g=['play','playing','played'].map((w,i)=>tag(30,14+i*31,78,w)+p('M109 '+(27+i*31)+'L186 58',accent)).join('')+tag(186,45,78,'play',true);
      if(s===2)g=left(7,16,t('共享词表','Vocabulary'),muted,12.5)+txt(97,16,'play',accent,13)+
        txt(216,16,t('其他词项','Other terms'),muted,12.5)+
        loop(4,i=>left(8,38+i*18,'D'+(i+1),ink,12.5)+
          loop(8,j=>{
            const x=97+j*26,y=34+i*18;
            return [[0,3,6],[1,5],[0,1,3],[4,7]][i].includes(j)?rect(x-7,y-5,14,10,j?jade:blue,'none',2):dot(x,y,1.5,line);
          }))+rect(84,24,26,74,'none',accent,3)+
          txt(150,113,t('play 出现在 4 篇文档中的 2 篇','play appears in 2 of 4 documents'),accent,12.5);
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
      if(s===1)g+=cross(boundary,31)+txt(150,105,t('下次写入偏移量 · 5,120 字节','Resume at offset 5,120'),warn);
      if(s===2)g+=arrow(132,34,149,sea)+txt(65,103,t('保留 5 KiB','Kept 5 KiB'),accent)+txt(208,103,t('续传 7 KiB','Sent 7 KiB'),sea);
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
          txt(249,115,'MySQL',ink,12)+p('M209 81h-19l5-5m-5 5 5 5M120 81H99l5-5m-5 5 5 5',sea);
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

// A collapsed chart remembers its last step independently of its category.
const rememberedStep=new Map(),folded=new Set(),hiddenSections=new Set();
function traceMarkup(repo,t,label,links=''){
  if(!Object.hasOwn(traces,repo))return links;
  return `<div class="index-work study-trace" data-repo="${repo}">
    <div class="reading-controls">
      <button type="button" class="index-toggle" aria-expanded="true" aria-controls="trace-${repo}"><small>${label}</small></button>
      ${links}
    </div>
    <div class="index-body" id="trace-${repo}"></div>
  </div>`;
}
function portfolioPlate(repo,title,summary,t,tag,num=''){
  const code=`<a target="_blank" rel="noopener noreferrer" href="https://github.com/YueranCao2001/${repo}" aria-label="${title} · GitHub">${t('源码','Code')} ↗</a>`;
  return `<${tag} class="reading-entry" aria-labelledby="work-${repo}">
    <div class="entry-lead"><h3 id="work-${repo}">${num?'<small>'+num+'</small>':''}${title}</h3>
    <p>${summary}</p></div>
    ${traceMarkup(repo,t,t(tag==='li'?'项目图解':'实验图解',tag==='li'?'Project diagram':'Experiment diagram'),code)}
  </${tag}>`;
}

export function archive(t){
  const total=groups.reduce((a,g)=>a+g[1].length,0);
  return `<section class="home-section archive" id="project-archive" translate="no" aria-labelledby="project-index">
    <div class="section-heading"><h2 id="project-index">${t('项目索引','Project index')}</h2>
    <div class="archive-tools"><span class="folio-index">${total} ${t('个项目','projects')}</span><button class="fold-all" type="button" aria-controls="archive-groups">${t('收起各类','Collapse groups')}</button></div></div>
    <div id="archive-groups" aria-label="${total} ${t('个补充项目','additional projects')}" role="group">
    ${groups.map(([[zh,en],rows,id],i)=>`<details id="${id||'archive-group-'+i}" open>
      <summary><span>${t(zh,en)}</span><small>${String(rows.length).padStart(2,'0')}</small></summary>
      <ul class="reading-grid">${rows.map(([repo,z,e,cn,en],j)=>portfolioPlate(repo,t(z,e),t(cn,en),t,'li',String(j+1).padStart(2,'0'))).join('')}</ul>
    </details>`).join('')}
    </div>
  </section>`;
}
export function resultTrace(id,t,info,links=""){
  if(info)return portfolioPlate(id,...info,t,'article');
  return traceMarkup(id,t,t('实验图解','Diagram'),links);
}
export function mountArchive(root,t){
  const section=el=>root.querySelector('#'+el.getAttribute('aria-controls'));
  const scopeName=root.classList.contains('study-guide')?'notes:':'work:';
  const groups=Array.from(root.querySelectorAll('#archive-groups>details'));
  const all=root.querySelector('.fold-all');
  const key=item=>scopeName+item.dataset.repo;
  const isVisible=item=>!item.closest('details:not([open]),[hidden]');
  // Only nearby figures need a canvas. Reserve the full footprint, including the
  // active caption, before scrolling to a deep link or restoring history.
  const waiting=new IntersectionObserver(entries=>{
    for(const {target:host,isIntersecting} of entries){
      if(!isIntersecting||!root.contains(host)||!isVisible(host))continue;
      paint(host);
    }
  },{rootMargin:'300px 0px'});
  function paint(host){
    waiting.unobserve(host);
    const {repo}=host.closest('.index-work').dataset,n=Number(host.dataset.step);
    plot(host,plate(repo,n,t),repo,n);
  }
  function step(item,n,now=false){
    const {repo}=item.dataset,[zh,en,zNote,eNote]=traces[repo];
    const panel=item.querySelector('.index-body');
    let viz=panel.querySelector('figure');
    if(!viz){
      viz=document.createElement('figure');viz.className='index-viz';
      viz.innerHTML=`<div class="trace-options" role="group" aria-label="${t('图解步骤','Illustration steps')}">${t(zh,en).map((label,i)=>`<button type="button" data-trace="${i}">${label}</button>`).join('')}</div>
        <div class="trace-plate"></div><figcaption aria-live="polite"></figcaption>`;
      panel.append(viz);
    }
    viz.querySelectorAll('[data-trace]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
    viz.querySelector('figcaption').textContent=t(zNote,eNote)[n];
    const host=viz.querySelector('.trace-plate');
    host.dataset.step=String(n);
    rememberedStep.set(repo,n);
    if(now)paint(host);
    else if(!host.querySelector('.instrument'))waiting.observe(host);
  }
  function release(scope){
    for(const host of scope.querySelectorAll('.index-work .trace-plate')){
      waiting.unobserve(host);dispose(host);host.replaceChildren();
    }
  }
  function display(item,open,explicit=false){
    const panel=item.querySelector('.index-body'),btn=item.querySelector('.index-toggle');
    panel.hidden=!open;btn.setAttribute('aria-expanded',String(open));
    if(explicit){if(open)folded.delete(key(item));else folded.add(key(item))}
    if(!open)release(item);
    else if(isVisible(item))step(item,rememberedStep.get(item.dataset.repo)??0,explicit);
  }
  function restore(scope){
    for(const item of scope.querySelectorAll('.index-work')){
      const title=item.closest('article,li')?.querySelector('h2,h3')?.lastChild?.textContent;
      const btn=item.querySelector('.index-toggle');
      if(title)btn.setAttribute('aria-label',title+' · '+btn.textContent);
      display(item,!folded.has(key(item)));
    }
  }
  function showSection(btn,open){
    const block=section(btn);
    btn.setAttribute('aria-expanded',String(open));
    btn.textContent=open?t('收起','Collapse'):t('展开','Expand');
    const name=btn.parentElement.querySelector('h2,.guide-lead')?.textContent;
    if(name)btn.setAttribute('aria-label',btn.textContent+' · '+name);
    block.hidden=!open;
    if(open){hiddenSections.delete(block.id);restore(block)}
    else {hiddenSections.add(block.id);release(block)}
  }
  function groupLabel(){
    if(!all)return;
    all.textContent=groups.every(d=>d.open)?t('收起全部分类','Collapse groups'):t('展开全部分类','Expand groups');
  }
  function disclose(e){
    const group=e.target;
    if(!groups.includes(group))return;
    if(group.open)restore(group);else release(group);
    groupLabel();
  }
  function activate(event){
    const button=event.target.closest('.index-toggle,[data-trace],.fold-all,.fold-section');
    if(!button)return;
    if(button===all){
      const open=groups.some(d=>!d.open);
      for(const d of groups)d.open=open;
      groupLabel();return;
    }
    if(button.matches('.fold-section')){showSection(button,section(button).hidden);return}
    const item=button.closest('.index-work');
    if(button.matches('.index-toggle')){display(item,item.querySelector('.index-body').hidden,true);return}
    const host=item.querySelector('.trace-plate');
    if(button.getAttribute('aria-pressed')==='true'&&host.querySelector('.instrument'))replay(host);
    else step(item,Number(button.dataset.trace),true);
  }
  function navigate(event){
    const b=event.target.closest('[data-trace]');
    if(!b)return;
    const options=b.parentElement.children,i=Number(b.dataset.trace);
    const pos={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:options.length-1}[event.key];
    if(pos===undefined)return;
    event.preventDefault();
    const next=options[(pos+options.length)%options.length];
    next.focus({preventScroll:true});next.click();
  }
  for(const b of root.querySelectorAll('.fold-section'))showSection(b,!hiddenSections.has(section(b).id));
  const catalog=root.querySelector('#archive-groups');
  if(catalog)restore(catalog);
  groupLabel();
  root.addEventListener('toggle',disclose,true);
  root.addEventListener('click',activate);
  root.addEventListener('keydown',navigate);
  return {restore,release,destroy(){
    waiting.disconnect();release(root);
    root.removeEventListener('toggle',disclose,true);
    root.removeEventListener('click',activate);root.removeEventListener('keydown',navigate);
  }};
}

export function relatedStudy(key,n,t){
  const [zh,en,cnNote,enNote]=traces[key];
  return {labels:t(zh,en),text:t(cnNote,enNote)[n],svg:plate(key,n,t,"related")};
}
