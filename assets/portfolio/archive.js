import {plot,dispose,replay} from './ink.js?v=prism-91';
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
        "按完整试验划分训练集与验证集。用岭回归预测六步趋势，用 Extra Trees 估计调节响应，再用差分进化搜索同时满足取值范围与变化速率限制的方案。",
        "Split data by trial to prevent leakage. Ridge regression forecasts six steps ahead, Extra Trees estimates the response to adjustments, and differential evolution searches within operating and rate limits."
      ],
      [
        "employee-attrition-prediction",
        "员工离职预测",
        "Employee attrition prediction",
        "用随机森林分析离职风险预测依赖哪些特征，再用相同的五折划分比较 Extra Trees 参数组合。排名靠前的特征可供核查，单凭重要性无法判定离职原因。",
        "Analyzed predictors of attrition with a random forest and compared Extra Trees configurations using the same five folds. Feature importance alone cannot establish why employees leave."
      ],
      [
        "election-integrity-analytics",
        "模拟选区数据的异常检测",
        "Anomaly detection in simulated electoral data",
        "在模拟选区数据中，用孤立森林标出单看某项指标容易漏掉的异常组合。通过 Streamlit 对照原始数据与参考值，确定优先核查的选区和指标。",
        "Used Isolation Forest to rank simulated districts by unusual combinations of indicators. A Streamlit dashboard lets reviewers trace the largest deviations back to the source values."
      ],
      [
        "DP_Final_Project",
        "隐私保护下的高频项识别",
        "Privacy-preserving heavy hitter detection",
        "在隐私约束下比较 SFP 与 TrieHH 检出高频项的能力。重复抽样，统计误报与漏报，用 F1 和置信区间评估识别效果及其不确定性。",
        "Compared SFP and TrieHH under privacy constraints. Repeated sampling exposed missed items and false positives, with F1 and confidence intervals quantifying detection quality and uncertainty."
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
        "协调团队开展 DreamBooth 实验，参与扩散模型微调。改变主体位置和背景后，分别核对构图是否满足指令、主体外观是否保持一致。",
        "Coordinated a team study and helped fine-tune a diffusion model with DreamBooth. Checked whether it followed new composition instructions while preserving the subject’s appearance."
      ],
      [
        "cnn-approx-compression",
        "卷积网络压缩",
        "CNN compression",
        "分别比较 ResNet-18 和 MobileNetV2 剪枝前后的准确率、文件大小与推理延迟。另测 ResNet-18 全连接层动态 INT8 量化对 CPU 推理耗时的影响。",
        "Benchmarked accuracy, file size and latency before and after pruning ResNet-18 and MobileNetV2. A separate CPU test isolated the cost of dynamic INT8 quantization on the final layer of ResNet-18."
      ],
      [
        "cnn-model-design-tradeoffs",
        "网络架构与参数效率",
        "Network architecture and parameter efficiency",
        "在 MNIST 上比较四种架构的参数效率。瓶颈网络用 2,350 万个参数达到 99.40% 准确率。VGG 风格网络的参数量是它的 5.48 倍，准确率仅高出 0.14 个百分点。",
        "Compared four architectures on MNIST. The bottleneck network reached 99.40% accuracy with 23.5 million parameters. The VGG-style model used 5.48 times as many parameters for a gain of 0.14 percentage points."
      ],
      [
        "hybrid-3d-human-reconstruction",
        "动态人体重建 · 研究方案",
        "Dynamic human reconstruction · Research proposal",
        "针对单台 RGB-D 相机看不到的关节，提出结合空间约束与时序信息的姿态估计方案。用图神经网络刻画关节间的空间关系，结合前后帧推断被遮挡关节的位置，为非刚性表面融合提供姿态信息。",
        "Proposed a way to estimate occluded joint positions from a single RGB-D camera. The method combines spatial constraints learned by a graph neural network with observations from adjacent frames to guide nonrigid surface fusion."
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
        "团队在 InLegalNER 上比较两种编码器与回译增强的效果，分别统计实体边界与类别错误。四组实验中，回译增强的 LegalBERT 取得最高实体级 F1，达到 0.8613。",
        "Our team tested two encoders with and without back-translation on InLegalNER, tracking span and type errors separately. LegalBERT with back-translation achieved the best entity-level F1 of the four runs at 0.8613."
      ],
      [
        "TripWeaverAgent",
        "多约束行程规划",
        "Travel planning under constraints",
        "用 LangGraph 编排地点检索、排序和排程，独立校验时间与预算约束。通过中断测试确认进程能从 SQLite 检查点恢复，跳过已完成的步骤。",
        "Orchestrated search, ranking and scheduling in LangGraph with separate time and budget checks. A restart test confirmed that the workflow resumed from SQLite without repeating completed steps."
      ],
      [
        "JobPilotAgent",
        "简历生成与经历核验",
        "Resume drafting and verification",
        "多轮改写后，仍能追溯每条陈述的来源，核对数字、指标含义与所属经历。Word 文档只从用户确认的版本生成，避免混入未审阅的改动。",
        "Preserved links to source material across revisions and checked each figure against its metric and the relevant experience. Word exports use the approved draft to exclude unreviewed edits."
      ],
      [
        "text-mining-tfidf-pipeline",
        "TF-IDF 与稀疏文本表示",
        "Sparse text representation with TF-IDF",
        "提取词干可合并不同词形，也会损失部分语法信息。计算 TF-IDF 时用共享词表对齐文档特征，用稀疏矩阵保存非零权重及其位置。",
        "Stemming lets different word forms match at the cost of some grammatical detail. A shared vocabulary aligns TF-IDF features across documents. Sparse storage retains nonzero weights and positions."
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
        "用 Python 实现多线程 TCP 服务。按接收端已写入的字节数恢复传输，校验文件长度与内容。在两台 Linux 虚拟机间分别测试 500 MB 单文件和含 50 个文件的目录传输。",
        "Built a multithreaded Python TCP service that resumes at the receiver’s write offset and verifies file length and contents. Tests between two Linux VMs covered a 500 MB file and a directory of 50 files."
      ],
      [
        "vr-survival-crafting-game",
        "虚拟现实交互原型",
        "VR interaction prototype",
        "在 Quest 2 上用 Unity 和 C# 实现抓取、合成与场景寻路。逐项核对手柄输入、物体状态和头显反馈，区分跟踪偏差、物品逻辑错误和路径阻断。",
        "Built grabbing, crafting and navigation in Unity and C# for Quest 2. Comparing controller input, object state and headset feedback helps isolate tracking errors, inventory faults and blocked paths."
      ],
      [
        "computer_graphics",
        "三维场景与视点控制",
        "3D scenes and camera control",
        "用 OpenGL 实现场景层级、纹理映射和独立相机控制。分别移动父节点、子节点与相机，检查哪些几何体应随之移动、纹理标记能否始终对准同一顶点。",
        "Implemented scene hierarchies, UV mapping and camera controls in OpenGL. Moved nodes and the camera independently to test transform inheritance and verify that textures stayed anchored to the mesh."
      ],
      [
        "2D_Game_Space_Fighter",
        "飞行控制与运动反馈",
        "Flight controls and motion feedback",
        "在 Unity 飞行原型中逐帧核对转向输入、机头朝向与实际航迹。若姿态已更新而位移仍沿旧方向，优先检查方向读取与旋转更新的先后顺序。",
        "Traced steering input, heading and flight path frame by frame in Unity. When rotation and movement disagree, the key check is whether the movement code reads the heading before or after the rotation update."
      ],
      [
        "reservation",
        "教室预约系统",
        "Classroom booking system",
        "用 Java MVC 将预约请求、排期规则与 MySQL 读写分层。将界面选择映射到教室和时段，由业务层统一判断可用性，便于独立验证排期规则与数据访问逻辑。",
        "Separated Java MVC request handling, scheduling and MySQL access. Mapping each selection to a room and time lets booking rules and database queries be tested independently."
      ],
      [
        "Java_Data_Structure",
        "Java 数据结构与状态验证",
        "Java data structures and state validation",
        "用 Java 实现常用数据结构，通过连续操作检验状态变化。以栈为例，压栈再出栈后核对返回值、元素数量与完整顺序，识别单次调用难以暴露的错误。",
        "Implemented and tested Java data structures across sequences of operations. Checking the return value, size and order after a push and pop exposes state changes that a single call can miss."
      ]
    ],
    "archive-software"
  ]
];

const traces={
  "transfer-queue": [
    ["传输中断","逐文件续传","逐文件校验"],["Disconnect","Resume","Verify"],
    ["批量传输要记录每个文件的断点。示例中 A 已完成，B 写入 3 块，C 还未开始。即使知道总进度，也无法推断每个文件该从哪里恢复。","重连后跳过 A，从 B 的第 4 块接续，C 从头发送。蓝色标出原有数据，绿色标出本次写入。这样可单独重试未完成的文件。","三行进度都已写满。完成传输后，还需要逐个核对文件长度和内容。若只有一个文件校验失败，复核和重传就能限定在该文件。"],
    ["Batch recovery needs a checkpoint for each file. A is complete, B has three blocks on disk and C has none. A single progress total cannot reconstruct these offsets.","Skip A, resume B at block four and start C from the beginning. Blue marks saved data and teal marks new writes. Only unfinished transfers need to run again.","All three progress bars are full. Each file still needs a length and content check. If one file fails verification, only that transfer needs investigation and retry."]
  ],
  "legalbert-kd-ner": [
    ["实体识别","输出层蒸馏","两阶段蒸馏"],
    ["NER task","Logits only","Two stages"],
    ["日期识别要求起止位置和实体类型同时正确。为了只比较蒸馏策略，两组实验都使用 1.08 亿参数的 LegalBERT 教师模型和 6,640 万参数的学生模型。","先只学习教师输出的标签分数。测试集上，教师的 F1 为 0.7807，学生为 0.5122。两者相差 0.2685，给后续蒸馏方案提供了比较基准。","第一阶段随机遮盖部分输入，让学生模型学习教师的输出和中间层表征。第二阶段从该检查点继续训练，加入实体标签监督。测试集 F1 达到 0.6361，比仅学习教师输出高 0.1239，缩小了约 46% 的师生差距。"],
    ["A date counts as correct only when both its span and entity type match. Both experiments use the same 108M-parameter LegalBERT teacher and 66.4M-parameter student to isolate the effect of the training strategy.","First train on the teacher’s label scores alone. The student scores 0.5122 F1 against the teacher’s 0.7807 on the same test set. The 0.2685 gap is the benchmark for the next run.","The student first learns the teacher’s logits and hidden states on randomly masked inputs. Training continues from that checkpoint with entity labels added to the loss. Test F1 reaches 0.6361, up 0.1239 over logits alone, closing 46% of the gap to the teacher."]
  ],
  "Kaggle-EV-Purchase-Prediction": [
    ["分层五折","频率编码","集成评估"],
    ["Five folds","Frequency","ROC-AUC"],
    ["按购车意向分层，五折中的正例比例大致相同。每轮留出一折做验证，其余四折用于训练。图中以第 5 折为例，点数仅用于说明类别分布。","以收入频率编码为例。第 5 折验证时，只从前四折统计各收入值的频率，再查表编码验证样本。每轮都重建频率表，避免验证集的分布提前影响特征。","特征改进与概率融合使公开榜 ROC-AUC 比 CatBoost 基线高出 0.00328。另用相同的五折划分检验频率编码的贡献。在收入数位特征基础上加入折内频率编码后，LightGBM 的平均 ROC-AUC 从 0.943809 升至 0.944167。"],
    ["Stratifying by purchase intent keeps the positive share similar across folds. Each round reserves one fold for validation and trains on four. The dots illustrate the class mix with fold 5 held out.","With fold 5 held out, calculate income frequencies using folds 1–4, then look up each validation value. Refitting the table in every round keeps validation data out of training features.","Feature engineering and probability blending beat CatBoost by 0.00328 in public ROC-AUC. A separate five-fold comparison isolated frequency encoding. Adding fold-local income frequencies to the digit features raised LightGBM’s mean validation ROC-AUC from 0.943809 to 0.944167."]
  ],
  "chart-vlm": [
    ["图表读数","基线测试","错误分析"],
    ["Read values","Baseline","Error review"],
    ["没有数值标签时，模型要先把柱顶位置映射到纵轴刻度。图中第三根柱子与 30 对齐。把这一步单独评分，才能区分读数偏差和后续计算错误。","固定输出格式，降低措辞差异对自动评分的影响。测试集包含 24 对合成图表，基础模型答对了 48 道题中的 35 道。将 13 道错题按图中有无数值标签分组，便于追踪微调改善了哪些问题。","LoRA 微调后，有标签组仍答对 21/24，无标签组从 14/24 升至 23/24。剩余 4 道错题都涉及求差。其中 3 道若分开询问，模型能读对两个数值，却算错了差值。"],
    ["Without a printed value, the model must map a bar’s height to the axis. The third bar reaches 30. Scoring this lookup separately distinguishes a reading error from an arithmetic error.","A fixed answer format limits the effect of phrasing on automated scoring. The base model answered 35 of 48 questions correctly across 24 pairs of synthetic charts. Grouping the 13 errors by the presence of printed values helps identify where tuning makes a difference.","After LoRA tuning, labeled charts stay at 21/24 while unlabeled charts rise from 14/24 to 23/24. All four remaining errors involve subtraction. In three cases, the model reads both values correctly when asked separately but gets their difference wrong."]
  ],
  "intent-routing": [
    ["请求路由","域内分类","误接与误拒"],
    ["Routing","Intent F1","Trade-off"],
    ["主评测组包含 330 条域内请求和 200 条域外请求，分别检验 11 类意图的分流效果和系统拒绝超范围请求的能力。另用 40 条同领域但不在服务范围内的请求，单独检验容易混淆的边界。","宏平均 F1 给 11 类意图相同的权重，避免高频请求主导总体结果。QLoRA 微调后，域内得分从 95.60% 升至 98.34%，提高 2.74 个百分点。","微调后，域内误拒从 6 条降到 1 条，域外误接从 2 条增到 4 条。前者让用户无法获得服务，后者把请求送入错误流程，选型取决于两类错误各自的代价。"],
    ["The main test covers 330 supported requests across 11 intents and 200 out-of-scope requests. A separate set of 40 unsupported requests from the same domain tests how the router handles close calls.","Macro F1 weights all 11 intents equally so frequent requests cannot dominate the score. QLoRA raises in-scope F1 from 95.60% to 98.34%, a gain of 2.74 percentage points.","False rejections fall from six to one while false acceptances rise from two to four. One denies service and the other sends a request into an unsupported workflow. Their relative costs matter when selecting a model."]
  ],
  "sft-extraction": [
    ["评分标准","完全匹配","空值检查"],
    ["Scoring","Exact match","Null fields"],
    ["整条记录能否直接使用，取决于所有必填项是否同时正确。示例中的活动名称、时间和地点都要与标注一致，任一项出错都需要复核。","在相同的 64 条合成通知上，DPO 模型完全匹配 40 条，继续监督微调后达到 59 条。按整条记录计算，需要修正的通知从 24 条降至 5 条。","对原文缺失的 28 个字段，模型均返回 null，避免补造时间或地点。这项测试只覆盖单个活动，多活动通知和相互冲突的改期信息仍需复核。"],
    ["A record is ready for use only if all required fields are correct together. The event name, time and location must match the reference. A single error sends the whole record to review.","The DPO model matches 40 of 64 synthetic notices exactly. Further supervised fine-tuning lifts the count to 59, reducing the number of records needing correction from 24 to five.","All 28 missing fields return null, avoiding invented times and locations. The test covers single-event notices. Multiple events and conflicting schedule changes still require review."]
  ],
  "industrial-maintenance": [
    ["执行状态","原文依据","校验效果"],
    ["Status","Evidence","Impact"],
    ["操作名称相同，执行状态可能完全不同。“计划检查”属于待办，“已检查”才进入维护历史。分别抽取动作和状态，可避免将计划误计为完成量。","部件名和告警码要能在工单原文中找到依据。缺少证据就保留空值，便于后续人员区分记录中的事实和根据上下文作出的推测。","在训练时未见过的一台设备上，64 条工单中五个字段全部正确的记录由 38 条增至 41 条。模型权重保持不变，这 3 条记录的改善来自清除缺少原文依据的部件名或告警码。"],
    ["The same action can be planned or complete. “Plan to inspect” belongs on a task list, while “Inspected” belongs in the maintenance history. Separating action and status keeps planned work out of completion counts.","Verify each part name and alarm code against the work order. Leaving unsupported values empty helps reviewers distinguish what the record says from what the surrounding text merely suggests.","On 64 work orders from a machine held out of training, exact matches across all five fields rose from 38 to 41. Model weights stayed fixed. Removing unsupported part names or alarm codes accounted for all three gains."]
  ],
  "rag-baseline": [
    ["成对问句","自由生成","规则校验"],
    ["Prompt pairs","Free form","Rule checks"],
    ["固定订单条件和购买日，只改变提问方式。图中两种问法应指向同一退货条款。用 12 对合成问题检查措辞变化是否影响条款选择和引文。","回答要同时覆盖相关条款，并用引文支撑结论。依据不足时要指出缺口。模型盲评中，24 条自由回答有 13 条同时通过两项检查。","保持模型和检索结果不变。模型提取条款类型与购买日期，程序据此选择当时生效的版本并核对引文。24 条结构化回答均通过模型盲评，其中 10 条在证据不足时正确拒答。结果仍需独立人工复核。"],
    ["Hold the order details and purchase date fixed and vary the wording. Both questions should lead to the same return policy. Twelve synthetic pairs test whether paraphrasing changes the selected rule or citation.","Answers need both relevant coverage and citations supporting the conclusion. They should flag missing evidence. A blind model judge accepted 13 of 24 free-form answers on both criteria.","Both workflows use the same model and passages. The model extracts the clause type and purchase date. Code selects the revision in force on that date and checks citations. All 24 answers passed blind model review, including 10 correct refusals. Human review is still needed."]
  ],
  "local-inference": [
    ["均匀到达","突发到达","客户端排队"],
    ["Steady","Bursts","Client wait"],
    ["先固定平均请求率，建立平稳流量下的排队基准。每隔 0.8 秒向客户端队列提交一次请求，每行代表 16 秒。四行合计 80 次请求，平均每秒 1.25 次。","在同一台机器上，每隔 3.2 秒向客户端队列集中提交 4 个请求，同时在途的 HTTP 请求最多 2 个。图中每列代表一批，每行 5 批，共 20 批。两组的平均提交速率相同。","两组均完成 80 次请求，突发流量下的客户端 P90 排队时延却从 7.24 升至 1,482.70 毫秒。评估服务容量时，需要同时考虑平均吞吐量、请求到达分布和高峰期可接受的等待时间。"],
    ["A steady stream establishes a queueing baseline at a fixed mean rate. One request arrives every 0.8 seconds. Four 16-second rows contain 80 requests, averaging 1.25 per second.","On the same machine, four requests enter the client queue every 3.2 seconds, with at most two HTTP requests in flight. Each column shows one burst. Five bursts per row give 20 in all, at the same average rate as before.","Both runs completed 80 requests, but bursts raised the p90 wait in the client queue from 7.24 to 1,482.70 ms. Capacity planning needs an arrival profile and a peak wait-time target alongside throughput."]
  ],
  "industrial-data-analyst": [
    ["执行与结果","参数校验","独立验收"],
    ["SQL baseline","Validation","Holdout"],
    ["在 16 道合成开发题中，Qwen3-4B 生成的 SQL 有 12 条可以执行，只有 3 条结果正确。跨周停机是典型误差来源，统计本周时长时只能计入事件与本周重叠的部分。","同一组开发题，增加区间公式提示后答对 8 道，改用周视图答对 12 道。只读工具在校验参数前答对 9 道，校验后答对全部 16 道。四种配置用同一批问题比较。","每个点代表一道新查询。40 道题中，周视图 SQL 答对 25 道，受限系统答对 36 道。逐题核对结果、排序和查询语义后，发现受限系统纠正了基线的 12 处错误，也答错了基线做对的 1 道题，净增 11 道。"],
    ["Qwen3-4B generated executable SQL for 12 of 16 synthetic development questions. Only three answers were correct. One source of error was counting an entire outage when only part of it fell in the reporting week.","On the same 16 development questions, a prompt with the overlap formula scored 8 and a weekly view scored 12. Read-only tools scored 9 before argument validation and 16 after it.","Each dot represents one new query. The weekly-view baseline passed 25 of 40 and the constrained system passed 36. Checking results, ordering and query semantics revealed 12 gains and one regression, a net gain of 11."]
  ],
  "time-series-process-forecast-optimization": [
    ["整组留出","六步预测","约束筛选"],
    ["Holdout","Six steps","Constraints"],
    ["评估模型能否适应新的运行轨迹，要把同一次试验的观测留在同一组。171 组完整轨迹中，136 组用于训练，35 组用于验证，避免相邻读数分别进入训练集与验证集。","未来六步的走势由岭回归估计，改变调节参数后的响应由 Extra Trees 估计。两条示意曲线使用相同的预测步长，便于区分基础趋势与模型估计的调节响应。","差分进化搜索出的轨迹要同时满足取值范围和相邻步的变化限制。第一条越过上限，第二条在第 3 到第 4 步变化过快，只有第三条进入下一轮离线比较。"],
    ["To test generalization to new runs, keep each trial intact. Of 171 trajectories, 136 go to training and 35 to validation. This keeps neighboring readings from the same trial on one side of the split.","Ridge regression forecasts the underlying trend and Extra Trees estimates the response to adjustments. The two curves use the same six-step horizon so the expected trend and modeled response can be examined separately.","Differential evolution searches under both absolute and step-to-step limits. The first path exceeds the upper bound and the second changes too fast from step 3 to 4. Only the third qualifies for further offline comparison."]
  ],
  "employee-attrition-prediction": [
    ["特征重要性","五折验证","网格搜索"],
    ["Importance","Five folds","Grid search"],
    ["随机森林汇总多棵树的特征重要性，找出模型最依赖的输入。图中 A 至 E 仅示意排序。排名靠前的变量值得优先核查，单凭这一结果无法推断离职原因。","每组候选参数都用四折训练、一折验证，轮换五次。让所有配置面对相同的验证样本，能减少样本构成差异对选型的影响。","网格中的每个单元格代表一组 Extra Trees 参数。根据五折验证均分选择配置后，这些样本已经参与选型，仍需独立测试集评估模型对新数据的预测能力。"],
    ["A random forest aggregates feature importance across trees to identify the strongest predictors. The A–E ranking illustrates where to investigate first. It cannot establish why an employee leaves.","Each candidate trains on four folds and validates on the fifth, rotating through all five. Using the same held-out examples for every setting makes the comparisons less sensitive to the sample mix.","Each grid cell represents an Extra Trees configuration. The five-fold mean guides selection, so those samples have already influenced the choice. An independent test set is still needed to estimate generalization."]
  ],
  "election-integrity-analytics": [
    ["联合分布","随机分割","指标复核"],
    ["Distribution","Isolation","Review"],
    ["将两个指标放在同一张图里，能发现单看某一列容易忽略的异常组合。每个点代表一个模拟选区，右上角样本偏离主体分布，列为待查对象。","图中一次切分就能单独分出右上角样本。孤立森林在多棵树上重复随机切分，平均隔离路径较短的样本通常更异常。","异常分数决定复核顺序，原始指标提供调查方向。图中两个偏差按相同尺度展示，X2 离参考值更远，优先核对它的来源和统计口径。"],
    ["Plotting two indicators together can reveal unusual combinations that a single column hides. Each point is a simulated district. The upper-right observation lies apart from its peers and merits review.","One split isolates the upper-right observation here. Isolation Forest repeats random partitions across trees. A shorter average path to isolation typically indicates a more unusual observation.","The score sets review priority. The source values guide the investigation. On this common scale X2 deviates farther from its reference, so its definition and provenance deserve attention first."]
  ],
  "DP_Final_Project": [
    ["重复抽样","候选项核验","置信区间"],
    ["Resampling","Detections","Intervals"],
    ["同一项 A 在三次示意抽样中分别出现 4、2、5 次。重复抽样可以检验样本波动下，隐私保护算法能否稳定识别高频项。","着色单元表示检出的高频项。D 仅被 TrieHH 检出，需对照真实高频项集合，才能判断它是 SFP 漏检的有效项，还是 TrieHH 的误报。","每轮用 F1 衡量查准率和召回率的平衡，区间显示平均得分的不确定性。图中数值仅作示意。两种方法若共用抽样，还可按轮比较得分差。"],
    ["A appears four, two and five times in three illustrative draws. Repeated sampling tests whether privacy-preserving algorithms can recover frequent items reliably as the sample changes.","Filled cells indicate detected items. Only TrieHH flags D. Checking the reference set distinguishes a missed detection by SFP from a false positive by TrieHH.","F1 balances precision and recall in each run. The intervals illustrate uncertainty around the mean. When the methods share the same draws, paired score differences help assess whether one consistently leads."]
  ],
  "COSC-5455-Group-Project-Team7": [
    ["主体特征","扩散微调","构图迁移"],
    ["Reference","Fine-tuning","Composition"],
    ["先定义哪些外观特征应保持稳定。以相机为例，核对机身配色、镜头结构与取景器。主体位置和周围背景可随构图要求变化。","用参考图微调扩散模型后，保持主体描述不变，只修改位置与背景要求。新构图能否保留原相机的外观，是判断模型是否学会主体特征的一项测试。","示例把相机移至右下角，背景换成城市轮廓。先检查构图是否符合指令，再比对镜头、取景器与机身配色，区分指令执行偏差和主体外观漂移。"],
    ["Define which visual features should remain stable. In the camera example these are body color, lens structure and the viewfinder. The subject’s position and surroundings can change with the prompt.","After fine-tuning on the reference images, keep the subject description fixed and change only its position and setting. Preserving the camera’s appearance in a new scene tests how well the model learned its features.","The camera moves to the lower right against a city skyline. Check the composition first, then compare the lens, viewfinder and body color. These checks separate missed instructions from changes in the subject’s appearance."]
  ],
  "cnn-approx-compression": [
    ["模型基线","剪枝评测","量化评测"],
    ["Baselines","Pruning","INT8 test"],
    ["分别测量 ResNet-18 和 MobileNetV2 的准确率、文件体积与推理延迟。各自对照压缩前的基线，避免把网络设计差异算作压缩收益。","图中省去的连线代表被置零的权重。只有存储格式和推理算子能利用稀疏性，减少非零权重才有机会节省空间或时间，因此要在相同条件下复测三项指标。","只对剪枝后 ResNet-18 的全连接层做动态 INT8 量化。准确率保持 81.6%，测试 CPU 上每次推理却多用 0.167 毫秒。部署选择要以目标硬件上的端到端延迟为准。"],
    ["Measure accuracy, file size and inference latency for ResNet-18 and MobileNetV2 separately. Each compressed model is compared with its own baseline to isolate compression from architecture changes.","Missing links represent zeroed weights. File formats and inference kernels determine whether sparsity translates into storage or latency savings. Repeat all three measurements under the same conditions.","Dynamic INT8 quantization of the pruned ResNet-18’s final layer preserves 81.6% accuracy but adds 0.167 ms per call on the test CPU. End-to-end latency on the target hardware determines whether this change is worthwhile."]
  ],
  "cnn-model-design-tradeoffs": [
    ["网络结构","分类准确率","边际收益"],
    ["Designs","Accuracy","Trade-off"],
    ["从四种架构中选取两种对比。瓶颈结构先缩减再扩展通道，VGG 风格网络沿深度堆叠卷积层。图中结构仅作示意，实际参数量分别为 2,350 万和 1.288 亿。","在同一 MNIST 分类任务上，瓶颈网络与 VGG 风格网络分别达到 99.40% 和 99.54%。图中放大 99.3% 至 99.6% 区间，实际差距是 0.14 个百分点。","VGG 风格网络用约 5.48 倍的参数换来 0.14 个百分点的准确率增益。参数预算有限时可先测试瓶颈网络，运行速度仍需在目标设备上测量。"],
    ["Two of the four architectures illustrate different design choices. A bottleneck narrows and expands channels, while VGG stacks convolutional layers. The sketches represent models with 23.5M and 128.8M parameters respectively.","On the same MNIST task, the bottleneck network reaches 99.40% and the VGG-style model 99.54%. The axis zooms in on 99.3–99.6% to show a difference of just 0.14 percentage points.","The VGG-style network uses 5.48 times as many parameters for a gain of 0.14 percentage points. A tight parameter budget favors testing the bottleneck first. Latency still needs measurement on the target device."]
  ],
  "hybrid-3d-human-reconstruction": [
    ["单视角采样","关节遮挡","时序估计"],
    ["RGB-D","Occlusion","Inference"],
    ["单台 RGB-D 相机同步记录颜色和深度。点云只覆盖可见表面，重建时要把相机实际观测到的位置与后续算法补全的位置分开。","图中手腕在前后两帧可见，中间一帧被遮挡。此时应将关节标为缺失，避免把遮挡物的深度赋给人体，导致姿态估计偏移。","这项研究方案用关节图约束肩、肘和手腕的空间关系，再结合连续帧估计中间位置，为非刚性融合提供姿态信息。虚线表示推断轨迹，两端来自直接观测。"],
    ["A single RGB-D camera captures color and depth at the same time. Its point cloud covers visible surfaces only. Reconstruction must distinguish direct measurements from positions inferred later.","The wrist is visible in the first and last frames but hidden in the middle. Marking that joint as unobserved prevents the depth of the occluding object from distorting the pose estimate.","The proposed method combines a shoulder–elbow–wrist graph with temporal encoding to estimate the missing pose for nonrigid fusion. The dashed path represents inference between two observed endpoints."]
  ],
  "ENLP_Project_Group3": [
    ["实体边界","实体类别","模型对比"],
    ["Spans","Entity types","Model F1"],
    ["实体级评分首先要求文本边界精确匹配。案名示例中的 A、B 和年份是三个独立片段。把连接词 v. 算入名称，即使类别正确也会失分。","边界正确后再核对语义类别。A、B 都指当事人，2025 指日期。按边界错误和类别混淆分别统计，有助于决定应改进片段定位还是上下文判断。","在 InLegalNER 上交叉比较两种编码器与两种语料条件。四组实验中，回译增强的 LegalBERT 取得最高实体级 F1，达到 0.8613。再按 14 类实体拆分可定位薄弱类别。"],
    ["Entity-level scoring requires exact spans. A, B and the year are separate spans in this case title. Including “v.” in either name fails the match even when the predicted type is correct.","Once spans match, check the types. A and B are parties and 2025 is a date. Separating span errors from type errors indicates whether to improve localization or interpretation of context.","Two encoders trained with and without back-translation give four InLegalNER runs. Augmented LegalBERT leads with an entity-level F1 of 0.8613. A breakdown across 14 entity types helps locate weak categories."]
  ],
  "TripWeaverAgent": [
    ["路径生成","硬约束验证","中断恢复"],
    ["Route plan","Validation","Recovery"],
    ["先检索候选地点并按偏好排序，再结合开放时间和交通耗时安排到访顺序。图中 5 个站点之间有 4 段路程，每一段都要计入下个站点的到达时间。","由独立规则检查生成的候选方案。30 个固定离线用例都满足已实现的硬性约束。这验证了方案在这些条件下可行，路线是否最优、外部信息是否有效仍需另测。","重启测试在排程完成后、校验开始前中断进程。新进程用同一任务 ID 读取 SQLite 检查点，直接进入校验。执行记录确认检索、排序和排程都没有重复运行。"],
    ["Rank candidate stops by preference and schedule visits around opening hours. The five stops shown require four travel legs. Each leg affects the earliest possible arrival at the next stop.","An independent validator checks each proposed route. All 30 fixed offline cases satisfy the implemented hard constraints. Optimality and the freshness of external information require separate tests.","The restart test stops the process after scheduling. A new process loads the SQLite checkpoint with the same thread ID and starts validation. The execution trace confirms that search, ranking and scheduling ran only once."]
  ],
  "JobPilotAgent": [
    ["陈述溯源","指标核验","审阅导出"],
    ["Attribution","Fact check","Approval"],
    ["生成式编辑会改变语序和段落位置。示例把职责移到方法与成果之后，仍保留每条陈述与原始经历的关联，便于审阅者逐句核对依据。","把“召回率 90%”改成“准确率 90%”，数字完全相同，评价指标却变了。事实核验必须同时匹配数值、指标含义与所属经历。","核对事实后由用户审阅最终措辞。导出模块读取已确认的草稿生成可编辑的 Word 文档，避免交付内容混入尚未审核的修改。"],
    ["Generative editing can reorder whole sections. Moving the role below the method and outcome preserves the source link for each statement, so reviewers can still trace the evidence.","Changing 90% recall to 90% accuracy preserves the number but changes the claim. A factual check must match the value, metric and underlying experience together.","The user reviews the final wording after the facts are checked. Exporting the approved draft to an editable Word document keeps unreviewed revisions out of the delivered copy."]
  ],
  "text-mining-tfidf-pipeline": [
    ["清洗与分词","词干提取","TF-IDF"],
    ["Tokenize","Stemming","TF-IDF"],
    ["统一大小写并清除标点后，play、playing 和 played 仍是三个不同词项。此时直接计数，相同词干的匹配信号就会分散到多个特征。","提取词干将三种写法归并到 play。共享特征可以让词形不同的文档相互匹配，代价是丢失部分语法信息。是否归并取决于下游任务对词形的依赖。","play 出现在 D1、D3 中，文档频率为 2。所有文档用同一列表示这个词。TF-IDF 将词频与跨文档分布结合，稀疏矩阵只保存非零权重及位置。"],
    ["After case normalization and punctuation removal, play, playing and played remain distinct tokens. Counting them separately splits evidence for a single stem across three features.","Stemming maps all three forms to play. The shared feature improves matching across word forms at the cost of grammatical distinctions that some downstream tasks may need.","The term play appears in D1 and D3, giving a document frequency of two. A shared column aligns the feature across documents. Sparse storage keeps only nonzero TF-IDF weights and their positions."]
  ],
  "left_file_sharing": [
    ["写入进度","断点记录","断点续传"],
    ["Progress","Byte offset","Resume"],
    ["断线时，发送端发出的数据可能还在途中。恢复进度以接收端已经写入的字节数为准。这个 12 KiB 文件按每格 1 KiB 展示，已有 5 格写入。","接收端已写入 5 KiB，所以下一个字节的偏移量是 5,120。重连时，发送端从此处读取，接收端从同一位置写入，避免把已完成的块数误当作待传块的编号。","保留已有的 5 KiB，仅续传剩余 7 KiB。文件写满后，再比对长度和内容，检查断点两侧是否出现重复或遗漏。"],
    ["Some bytes may still be in transit when a connection fails. Recovery relies on completed writes at the receiver. Five of the twelve 1 KiB blocks in this file are on disk.","The receiver has written 5 KiB, so the next byte starts at offset 5,120. On reconnection, the sender reads and the receiver writes at this offset. This avoids confusing a block count with a block number.","Keep the existing 5 KiB and send only the remaining 7 KiB. Checking both length and contents after the transfer catches skipped or duplicated bytes at the restart boundary."]
  ],
  "vr-survival-crafting-game": [
    ["手柄抓取","配方合成","场景寻路"],
    ["Pickup","Crafting","NavMesh"],
    ["先确认手柄选中了材料 A，物体状态变为已拾取，再观察头显中它是否随手移动。把状态与画面分开检查，便于区分交互失败和跟踪偏差。","配方需要 A、B 各一份。合成时核对成品与两种原料的数量，才能发现成品已生成但材料漏扣或重复扣减的问题。","场景导航还要验证角色能否真正到达终点。图中路径沿可行走网格绕过障碍，逐段对照路径与几何边界，可定位网格断裂或错误连通。"],
    ["First check that selecting A changes its state to held. Then verify that the object follows the controller in the headset. These checks separate missed interactions from tracking errors.","The recipe requires one unit each of A and B. Checking both the product and the remaining inputs catches missing or duplicate deductions even when the crafted item appears correctly.","Navigation also depends on whether the destination is reachable. Following this path around the obstacle and checking it against scene geometry reveals gaps and invalid connections in the navigation mesh."]
  ],
  "computer_graphics": [
    ["变换层级","纹理坐标","视点变换"],
    ["Hierarchy","UV mapping","Camera"],
    ["A 和 B 共用一个父节点。移动父节点时两者应一起移动，只调整 A 的局部变换时 B 应留在原处。两次操作分别检验层级继承与局部修改的作用范围。","用 UV 坐标把规则网格映射到表面，选取一个顶点作为参照。对比方向、间距和顶点位置，可区分纹理翻转、拉伸与整体偏移。","改变视点后，纹理面出现在画面右侧。透视投影会压缩网格，但标记仍应落在同一顶点。若标记随视点滑动，应复查纹理坐标与几何顶点的绑定。"],
    ["A and B share a parent. Moving the parent should move both meshes together. Changing only A’s local transform should leave B in place. These tests distinguish inherited motion from a local edit.","UV coordinates map a regular grid onto the surface. A marked vertex anchors the comparison. Grid direction, spacing and vertex alignment distinguish a flipped texture from stretching or an offset.","After the camera moves, the textured face appears on the right. Projection narrows the grid, but the marker should stay on the same vertex. Drift suggests checking the mesh’s UV bindings."]
  ],
  "2D_Game_Space_Fighter": [
    ["输入方向","机头旋转","位移核验"],
    ["Turn input","Heading","Movement"],
    ["以屏幕向右为初始航向，左转对应逆时针旋转。先明确输入与坐标系的关系，再分别检查转向和位移，避免把方向映射错误归因于渲染。","水平与斜向虚线分别表示转向前后的朝向。机头按指令旋转，说明姿态已更新。下一步还要检查位移计算是否读取了新方向。","转向后，航迹应从水平向右改为斜向右上。若姿态已变、物体仍沿旧方向移动，先核对脚本读取方向向量与更新姿态的先后顺序。"],
    ["With an initial heading to the right, a left input means counterclockwise rotation on screen. Establishing the coordinate convention helps distinguish input mapping faults from rendering errors.","The horizontal and diagonal guides show heading before and after the turn. The nose follows the input. The next check is whether movement uses that updated orientation.","The trajectory should bend toward the upper right. If the object keeps moving straight after it rotates, check whether the movement code reads the heading before or after the rotation update."]
  ],
  "reservation": [
    ["时段映射","业务校验","持久化"],
    ["Time slot","Service","Persistence"],
    ["课表中选中的格子对应 B 教室和 10:00。将显示位置转换成明确的资源与时间字段，即使前端重排行列，后续预约规则也无需调整。","控制器解析预约请求，将教室和时段交给业务层。把可用性判断集中在同一处，能让不同入口复用一致的预约规则。","业务层用预约记录判断 B 教室在 10:00 是否空闲，数据访问对象封装 MySQL 读写。调整排期规则时可单测业务判断，修改表结构时则重点核验读写结果。"],
    ["The selected cell represents room B at 10:00. Mapping screen coordinates to a resource and time lets the interface reorder rows or columns without changing the scheduling rules.","The controller reads the requested room and time and passes them to the service. Centralizing availability checks lets multiple interfaces enforce the same booking rules.","The service checks bookings for room B at 10:00. A data access object handles MySQL queries and writes. Scheduling changes and schema changes can then be tested independently."]
  ],
  "Java_Data_Structure": [
    ["读取栈顶","压栈状态","出栈恢复"],
    ["Peek","Push D","Pop D"],
    ["初始栈从底到顶依次为 A、B、C。peek() 返回 C 后，大小仍应为 3。连同原有序列一起核对，可以发现读取操作意外修改状态的问题。","push(D) 将 D 放到栈顶，大小从 3 变为 4，原有元素保持顺序。一次写入同时检验插入位置、计数更新和旧数据是否完好。","pop() 应返回 D，栈顶回到 C，大小恢复为 3。将压栈再出栈后的完整序列与初始状态比较，能捕捉仅凭返回值无法发现的底层数据改动。"],
    ["The stack starts with A, B and C from bottom to top. After peek() returns C, its size should still be three. Checking the original order as well catches reads that silently mutate state.","After push(D), D is on top, the size rises from three to four and the original order is intact. One write tests insertion, bookkeeping and preservation of existing data together.","The pop() call should return D, restore C to the top and reduce the size to three. Comparing the entire sequence before and after this round trip catches changes below the top that the return value alone would miss."]
  ]
};

// Every interactive comparison either transforms the published observations or
// changes an explicitly illustrative input. No new measured scores are inferred.
const trialValues=new Map();
// The CNN pruning slider and quantization comparison are independent experiments.
const trialKey=(scope,repo,s)=>scope+'/'+repo+(repo==='cnn-approx-compression'&&s===2?'/int8':'');
function challenge(repo,s,t){
  const range=(label,min,max,initial,suffix='',step=1)=>({label,min,max,initial,suffix,step});
  const choose=(label,options,initial=0)=>({label,options,initial});
  switch(repo){
    case 'transfer-queue':return s<2&&range(t('文件 B 已写入','Blocks saved in B'),0,8,3,t(' 块',''));
    case 'legalbert-kd-ner':return s===2&&choose(t('评估方式','Measure'),['F1',t('与教师的差距','Gap to teacher')]);
    case 'Kaggle-EV-Purchase-Prediction':return s<2&&range(t('留作验证的折','Held-out fold'),1,5,5);
    case 'chart-vlm':return s===0&&range(t('选择柱子','Bar number'),1,4,3);
    case 'intent-routing':return s===2&&range(t('误接相对误拒的代价','Cost ratio · false accept / false reject'),1,6,1,'×');
    case 'sft-extraction':return s===0&&choose(t('字段核对','Example fields'),t(['全匹配','时间错','地点错'],['All match','Wrong time','Wrong place']));
    case 'industrial-maintenance':return s===1&&choose(t('原文提供的依据','In source'),t(['均无','有部件','有告警码'],['Neither','Part','Alarm code']));
    case 'rag-baseline':return s===2&&choose(t('计数方式','Count'),t(['通过','未通过'],['Passed','Failed']));
    case 'local-inference':return s===2&&choose(t('坐标轴','Axis'),t(['对数轴','线性轴'],['Log','Linear']));
    case 'industrial-data-analyst':return s===2&&choose(t('验收维度','Evaluation'),t(['逐题对照','执行路径','行为边界'],['Outcomes','Planning','Safeguards']));
    case 'time-series-process-forecast-optimization':return s===2&&choose(t('限制条件','Limits'),t(['范围与步长','仅看范围'],['Both limits','Range only']));
    case 'employee-attrition-prediction':return s===1&&range(t('验证轮次','Validation round'),1,5,1);
    case 'election-integrity-analytics':return s===1&&range(t('水平轴切分位置','Split position'),20,90,58,'%',1);
    case 'DP_Final_Project':return s===0&&choose(t('统计对象','Count'),['A','B','C']);
    case 'COSC-5455-Group-Project-Team7':return s===2&&choose(t('构图对照','Composition'),t(['位置与背景','仅换背景'],['Move subject','Keep position']));
    case 'cnn-approx-compression':return s===2
      ?choose(t('全连接层量化','Final layer quantization'),t(['剪枝基线','动态 INT8'],['Pruned baseline','Dynamic INT8']),1)
      :s===1&&range(t('移除连接数','Links removed'),0,30,14,t(' 条',''));
    case 'cnn-model-design-tradeoffs':return s===2&&range(t('参数预算','Parameter budget'),15,145,135,'M',5);
    case 'hybrid-3d-human-reconstruction':return s===1&&choose(t('中间帧','Middle frame'),t(['关节遮挡','直接可见'],['Occluded','Visible']));
    case 'ENLP_Project_Group3':return s===0&&choose(t('实体边界','Entity span'),t(['正确','多含 v.'],['Exact','Include v.']));
    case 'TripWeaverAgent':return s===2&&range(t('已完成步骤','Steps completed'),1,3,3);
    case 'JobPilotAgent':return s===0&&choose(t('追溯来源','Trace a claim'),t(['职责','方法','成果'],['Role','Method','Outcome']));
    case 'text-mining-tfidf-pipeline':return s===2&&choose(t('选择特征列','Feature column'),['play',t('第 2 列','Col 2'),t('第 5 列','Col 5')]);
    case 'left_file_sharing':return range(t('断线前已写入','Saved before disconnect'),0,11,5,' KiB');
    case 'vr-survival-crafting-game':return s===1&&choose(t('背包材料','Inventory'),t(['A 和 B','缺少 B'],['A and B','No B']));
    case 'computer_graphics':return s===2&&choose(t('纹理对照','UV check'),t(['固定顶点','模拟偏移'],['Anchored','Simulate drift']));
    case '2D_Game_Space_Fighter':return range(t('左转角度','Left turn'),5,25,25,'°',5);
    case 'reservation':return range(t('预约时段','Start time'),8,11,10,':00');
    case 'Java_Data_Structure':return range(t('初始元素数','Starting size'),1,3,3);
  }
}
// Bind controls to the figure instead of the page. The same study may appear
// in the project index, the notes or a related example with independent values.
function studyTrial(host,repo,s,t,scope){
  const fig=host.closest('figure'),caption=fig.querySelector('figcaption');
  const old=fig.querySelector('.trace-trial'),cfg=challenge(repo,s,t);
  if(fig.dataset.study!==repo){
    fig.dataset.study=repo;
    fig.querySelectorAll('.trace-options button').forEach((b,i)=>{
      const trial=challenge(repo,i,t);
      if(trial){
        b.title=t('可调节 · ','Explore · ')+trial.label;
        b.setAttribute('aria-label',t(traces[repo][0],traces[repo][1])[i]+' · '+b.title);
      }else{
        b.removeAttribute('title');b.removeAttribute('aria-label');
      }
    });
  }
  old?.remove();
  const base=t(traces[repo][2],traces[repo][3])[s];
  if(!cfg)return {text:base};
  const key=trialKey(scope,repo,s);
  let v=trialValues.get(key)??cfg.initial;
  const wrap=document.createElement('div');
  wrap.className='trace-trial';
  const describe=()=>trialCaption(repo,s,v,t,cfg.initial)||base;
  function change(next,instant=false){
    if(next===v)return;
    v=next;
    trialValues.set(key,v);
    reflect();
    caption.textContent=describe();
    plot(host,plate(repo,s,t,scope==='related'?'related':'study',v),repo,s,instant);
  }
  function reflect(){
    if(cfg.options){
      Array.from(wrap.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===v)));
    }else{
      const inp=wrap.querySelector('input'),out=wrap.querySelector('strong');
      inp.value=String(v);
      out.textContent=(cfg.suffix===':00'?String(v).padStart(2,'0'):v)+cfg.suffix;
      inp.setAttribute('aria-valuetext',out.textContent);
    }
  }
  if(cfg.options){
    wrap.setAttribute('role','group');wrap.setAttribute('aria-label',cfg.label);
    for(const [i,title] of cfg.options.entries()){
      const b=document.createElement('button');
      b.type='button';b.textContent=title;b.onclick=()=>change(i);wrap.append(b);
    }
  }else{
    const label=document.createElement('label'),out=document.createElement('strong'),inp=document.createElement('input');
    inp.type='range';inp.min=cfg.min;inp.max=cfg.max;inp.step=cfg.step;
    inp.setAttribute('aria-label',cfg.label);
    inp.oninput=()=>change(Number(inp.value),true);
    label.append(cfg.label,out,inp);wrap.append(label);
  }
  reflect();caption.before(wrap);
  return {value:v,text:describe()};
}

const sampleDraws=['ABACABACC','BCBABBCAC','AACBABACA'];
const candidates=Array.from({length:31},(_,i)=>90+Math.cos(i*2.4)*(12+i*1.8));
function splitAt(v){return 12+276*v/100}
function trialCaption(repo,s,v,t,initial){
  if(repo==='cnn-approx-compression'&&s===2)return v?undefined:t('剪枝后的 ResNet-18 准确率为 81.6%。以该模型在测试 CPU 上的单次推理时间为基准，切换到动态 INT8，比较量化全连接层带来的变化。','The pruned ResNet-18 reached 81.6% accuracy. Its latency on the test CPU is the reference. Select Dynamic INT8 to see how quantizing the final layer affected inference.');
  if(repo==='intent-routing'){
    const base=6+2*v,tuned=1+4*v;
    return t('按图中的错误数估算损失。设每次误拒损失 1，每次误接损失 '+v+'。基线总损失为 '+base+'，微调后为 '+tuned+'。'+(base>tuned?'减少误拒的收益更大。':'多误接两次的代价超过了少误拒五次的收益。')+'实际决策还需考虑各类请求占比。','Using these test counts, assign cost 1 to a false rejection and '+v+' to a false acceptance. Total cost is '+base+' for the baseline and '+tuned+' for QLoRA. '+(base>tuned?'Fewer false rejections outweigh two extra false accepts.':'Two extra false accepts outweigh five fewer false rejections.')+' The live traffic mix may change this result.');
  }
  if(repo==='cnn-approx-compression')return t('示意网络有 43 条连接。移除 '+v+' 条，保留 '+(43-v)+' 条。滑块演示剪枝对连接的影响，实际文件大小和推理时间还取决于存储格式与算子是否支持稀疏计算。','Removing '+v+' of 43 illustrative connections leaves '+(43-v)+'. This sketch shows the structural change. Actual storage and latency savings depend on sparse formats and inference kernels.');
  if(repo==='employee-attrition-prediction')return t('第 '+v+' 轮留出第 '+v+' 折，其余四折训练。轮换五次后每份样本都参与过验证。各组参数共用同一划分，减少样本差异对比较的影响。','Round '+v+' holds out fold '+v+' and trains on the other four. Over five rounds every observation appears in validation once. Reusing these splits makes the settings comparable.');
  if(v===initial)return;
  switch(repo){
    case 'transfer-queue':return s?t('保留 A，从 B 的第 '+(v+1)+' 块继续，C 从头开始。蓝色是断点前保存的块，绿色是本次新增的块。三个文件独立恢复进度。','Keep A, resume B at block '+(v+1)+' and start C from the beginning. Blue marks saved blocks and teal marks new writes. Each file resumes independently.'):t('A 已完成，B 已写入 '+v+' 块，C 尚未开始。B 和 C 分别还需接收 '+(9-v)+' 块和 7 块。整批进度无法替代逐文件断点。','A is complete. B has '+v+' saved '+(v===1?'block':'blocks')+' and C has none. B and C still need '+(9-v)+' and 7 blocks respectively. A total alone cannot recover those offsets.');
    case 'legalbert-kd-ner':return t('用教师的 F1 减去各学生模型的 F1，差距从 0.2685 降至 0.1446。保持参数量不变，两阶段蒸馏弥补了约 46% 的原始差距。','Subtract each student’s F1 from the teacher’s. The gap drops from 0.2685 to 0.1446. Two-stage distillation closes about 46% of the original gap at the same student size.');
    case 'Kaggle-EV-Purchase-Prediction':return s?t('第 '+v+' 折只查表，不参与统计。训练折 '+[1,2,3,4,5].filter(i=>i!==v).join('、')+' 共同生成收入频率表。验证折改变后，应重新计算每项频率。','Fold '+v+' only looks up values. Folds '+[1,2,3,4,5].filter(i=>i!==v).join(', ')+' supply the income frequencies. Refit the table every time the validation fold changes.'):t('第 '+v+' 折用于验证，其他四折用于训练。每折保持相近的类别占比，避免某一轮的验证结果受类别构成变化影响。图中数量仅作示意。','Fold '+v+' is reserved for validation. Stratification keeps the class mix similar as the held-out group changes. Counts are illustrative.');
    case 'chart-vlm':return t('第 '+v+' 根柱子的读数为 '+[20,15,30,25][v-1]+'。'+(v===1?'柱顶与刻度线重合。':'柱顶位于两根相邻刻度线的中间，需要按比例读取。')+'先检查读数，再判断后续计算是否正确。','Bar '+v+' reads '+[20,15,30,25][v-1]+'. '+(v===1?'Its top lands on a tick.':'Its top falls halfway between two ticks, requiring interpolation.')+' Verify that reading before checking the arithmetic.');
    case 'sft-extraction':return t('如果模型提取的'+(v===1?'时间':'地点')+'有误，三个字段中仍有两个正确，但整条记录不能直接使用，必须复核。这就是字段正确率与整条匹配率的差别。','In this example the '+(v===1?'time':'location')+' is wrong. Two of three fields still match, yet the whole record needs review. Field accuracy and complete-record accuracy answer different questions.');
    case 'industrial-maintenance':return t('模拟原文仅提供'+(v===1?'部件名':'告警码')+'。只保留能追溯到原文的字段，另一项留空，避免用上下文猜测补齐记录。','Suppose the source lists only the '+(v===1?'part name':'alarm code')+'. Keep the supported value and leave the other field empty to avoid turning an inference into a recorded fact.');
    case 'rag-baseline':return t('同一批合成问题中，自由生成有 11 条未通过，结构化流程为 0 条。结果来自模型盲评，不能据此推断真实业务的错误率为零。','The model judge rejects 11 free-form answers and no structured answers on these synthetic cases. Zero observed failures here cannot establish a zero error rate in production.');
    case 'local-inference':return t('线性轴从零开始。突发请求的客户端 P90 排队时间比平稳流量多 1,475.46 毫秒。切换到对数轴更便于比较倍数，两个视图使用同一组测量值。','The linear axis starts at zero. Bursts add 1,475.46 ms to the p90 wait in the client queue. A log axis makes ratios easier to see. Both views use the same measurements.');
    case 'industrial-data-analyst':return v===1?
      t('受限系统通过的 36 道查询中，模型规划了 13 道，固定规则处理了 23 道。两条路径共用只读执行器。净增的 11 道反映整套系统的改进，不能全部归因于模型。','Of the 36 successful queries, the model planned 13 and fixed rules handled 23. Both paths used the same read-only executor. The net gain of 11 reflects the combined system.'):
      t('另测三类请求，每类 10 道。条件不明时正确追问 9 次，数据不足时正确拒答 9 次。10 次写入请求均未进入执行器，其中一次被误判为需要澄清。','Three separate sets of ten tested behavior beyond querying. The system asked for clarification in nine cases and correctly declined nine requests with missing data. No write reached the executor, although one was mistaken for an ambiguous request.');
    case 'time-series-process-forecast-optimization':return t('只核对取值范围时，第二、三条都能通过。第二条在第 3 到第 4 步跳变过大，补上步长限制后会被排除。参数可取不代表可以一步调到。','Range checks alone admit paths two and three. A rate limit excludes the jump from step 3 to 4 on the second path. A valid setting may be unreachable in one move.');
    case 'election-integrity-analytics':{
      const n=candidates.filter(x=>x>=splitAt(v)).length;
      return t('沿虚线切分后，'+(splitAt(v)>228?'所有样本仍在左侧，未分离目标。':n?'目标与另外 '+n+' 个点仍在同侧，需要继续切分。':'目标被单独分离。')+'孤立森林综合多棵树的平均隔离路径，单次切分只展示原理。','With this split, '+(splitAt(v)>228?'all observations remain on the left.':n?'the target is on the same side as '+(n===1?'one other observation':n+' other observations')+'.':'the target is isolated.')+' Isolation Forest combines path lengths across many trees. A single split illustrates the principle.');
    }
    case 'DP_Final_Project':{
      const term='ABC'[v],counts=sampleDraws.map(d=>d.split(term).length-1);
      return t('在三组示意样本中，'+term+' 分别出现 '+counts.join('、')+' 次。频次会随抽样变化，比较高频项识别算法时要让两种方法使用同一批样本。','The three sample counts for '+term+' are '+counts.join(', ')+'. Because frequencies change between draws, compare the detection methods on matching samples.');
    }
    case 'COSC-5455-Group-Project-Team7':return t('背景换成了城市轮廓，相机却仍在画面中间。即使主体一致，移动至右下角的要求也没有满足，定位与主体保持需要分别评价。','Here the skyline changes but the camera stays centered. Its identity is intact, yet the instruction to move it to the lower right failed. Evaluate placement and subject identity independently.');
    case 'cnn-model-design-tradeoffs':return t('参数上限设为 '+v+'M。'+(v<23.5?'两种候选模型都超出预算。':v<128.8?'只有瓶颈网络符合预算，MNIST 准确率为 99.40%。':'两种网络都可选，VGG 风格网络准确率高 0.14 个百分点。')+'参数量不能直接换算为推理速度。','With a '+v+'M budget, '+(v<23.5?'neither candidate fits.':v<128.8?'only the bottleneck fits, at 99.40% MNIST accuracy.':'both fit, with a 0.14 percentage point accuracy advantage for VGG.')+' Parameter count alone cannot predict latency.');
    case 'hybrid-3d-human-reconstruction':return t('去掉遮挡后，三帧的手腕位置都有直接观测。这个对照说明哪些关节可以沿用测量值，哪些缺失位置才需要时序估计。','With the occluder removed, all three wrist positions are observed. This contrast separates joints with direct measurements from missing positions that would require temporal estimation.');
    case 'ENLP_Project_Group3':return t('将 v. 并入 A 后，第一个实体边界超出标注范围。即使类别判断正确，也只有 B 与年份两个片段精确匹配。','Including “v.” in A extends the first span past its labeled boundary. Even with the right entity types, only B and the year still match exactly.');

    case 'TripWeaverAgent':return t('模拟在'+(v===1?'检索':'排序')+'完成后中断。恢复时从 SQLite 读取已保存的状态，从'+(v===1?'排序':'排程')+'继续，无需重复'+(v===1?'检索':'检索和排序')+'。','Simulate an interruption after '+(v===1?'search':'ranking')+'. The workflow reads the saved state from SQLite and resumes at '+(v===1?'ranking':'scheduling')+' without repeating '+(v===1?'search.':'search or ranking.'));
    case 'JobPilotAgent':return t('沿高亮连线回查“'+(v===1?'方法':'成果')+'”。它从原材料第 '+(v+1)+' 项移到草稿第 '+v+' 项。内容经过重排，仍应能直接定位原始依据。','Follow the highlighted '+(v===1?'method':'outcome')+' from source position '+(v+1)+' to draft position '+v+'. Reordering a document should preserve the link back to the supporting material.');
    case 'text-mining-tfidf-pipeline':return v===1?t('第 2 列只在 D2 与 D3 中有非零权重，文档频率为 2。它和 play 的文档频率相同，出现位置却不同。','Column 2 has nonzero weights in D2 and D3. Its document frequency is two, the same as play, but the documents differ.'):t('第 5 列只在 D4 中出现，文档频率为 1。稀疏存储只需为这一项保存权重与坐标，其他三行均为零。','Column 5 appears only in D4. Its document frequency is one. Sparse storage needs just that coordinate and weight, since the other three entries are zero.');
    case 'left_file_sharing':return s===0?t('接收端写入 '+v+' KiB，文件总长 12 KiB。尚待接收 '+(12-v)+' KiB。断线后应以接收端的实际写入量为准。','The receiver has written '+v+' KiB out of 12 KiB. The remaining '+(12-v)+' KiB must be sent after reconnection. Confirm progress at the destination.'):s===1?t('偏移量为 '+v+' × 1,024 = '+(v*1024)+' 字节。恢复时从这个位置写入，保留断点之前的全部内容。','The next write begins at '+v+' × 1,024 = '+(v*1024)+' bytes. Resuming there preserves everything before the checkpoint.'):t('从偏移量 '+(v*1024)+' 继续，仅需发送 '+(12-v)+' KiB。最后核验文件长度和内容，检查断点附近是否有重复或遗漏。','Resume at byte '+(v*1024)+' and send the remaining '+(12-v)+' KiB. Verify length and contents to catch duplicated or skipped bytes at the boundary.');
    case 'vr-survival-crafting-game':return t('示例背包缺少材料 B，合成条件不成立。此时应保留 A，不生成成品。这个反例检验失败操作是否错误地扣减了库存。','The example inventory lacks B, so crafting must fail. A should stay in the inventory and no product should appear. This tests whether an unsuccessful operation accidentally consumes input.');
    case 'computer_graphics':return t('这里人为平移了纹理网格，标记偏离了原先的顶点。相机变换可以压缩投影，但不应改变 UV 与顶点的绑定。','The simulated texture shift moves the marker away from its upper-left vertex. A camera change can foreshorten the projection but should preserve the UV binding.');
    case '2D_Game_Space_Fighter':return t('左转 '+v+'°。'+['以向右为初始航向，比较输入角度与下一步的实际姿态。','机头应沿斜向虚线指向新的航向。下一步检查位移是否沿相同方向更新。','转向后的位移应与机头方向一致。若仍沿旧方向前进，检查姿态更新和方向读取的先后顺序。'][s],'Turn '+v+'° left. '+['The initial heading is to the right. Compare this input with the orientation in the next step.','The nose should line up with the diagonal guide. Check that the next movement uses the same heading.','The path should follow the new heading. If it continues straight, check when movement reads the orientation.'][s]);
    case 'reservation':{
      const time=String(v).padStart(2,'0')+':00';
      return t('当前选择 B 教室 '+time+'。'+['界面把选中位置转成教室与时段，列顺序可以改变，资源标识保持一致。','控制器将两个字段传给业务层，确保不同预约入口复用同一套规则。','业务层查询这个时段的记录后判断可用性。DAO 负责读写数据库，界面选中并不代表预约已完成。'][s],'Room B at '+time+'. '+['Map the selected cell to a room and time, so reordering columns cannot change the resource identifier.','The controller sends both fields to the booking service so all interfaces can share the same rules.','The service checks availability against stored records. A DAO handles database access. Selecting a cell alone does not confirm a booking.'][s]);
    }
    case 'Java_Data_Structure':{
      const top='ABC'[v-1];
      return t(['读取栈顶得到 '+top+'，栈中仍有 '+v+' 个元素。读取操作应保留完整序列。','将 D 压栈后，栈顶为 D，元素数增至 '+(v+1)+'。原栈顶 '+top+' 仍在它下面。','弹出 D，栈顶恢复为 '+top+'，大小回到 '+v+'。对照初始序列检查整个操作是否可逆。'][s],['Reading the top returns '+top+' and keeps the size at '+v+'. A read must preserve the sequence.','Pushing D increases the size to '+(v+1)+'. The previous top '+top+' remains immediately below D.','Popping D restores '+top+' to the top and the size to '+v+'. Compare the sequence with the starting state to verify the round trip.'][s]);
    }
  }
}
function plate(repo,s,t,scope="study",v) {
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
      'sft-extraction':['DPO','DPO → SFT'],
      'industrial-maintenance':[t('原始输出','Raw output'),t('字段校验后','After checks')],
      'rag-baseline':[t('自由回答','Free form'),t('结构化流程','Structured')]
    }[repo];
    return txt(150,15,title,ink,12.5)+arc(55,a,accent)+arc(245,b,sea)+
      txt(55,108,names[0],accent,12.5)+txt(245,108,names[1],sea,12.5)+
      arrow(107,51,86,sea)+txt(150,76,detail,sea,12);
  }
  const foldGrid=()=>loop(5,i=>txt(26,22+i*18,i+1,i===v-1?sea:muted)+
    loop(5,j=>rect(50+j*48,10+i*18,42,14,i===v-1?i===j?jade:blue:i===j?metal:'none',i===v-1?'none':line,2)))+
    txt(150,112,t('第 '+v+' 折验证 · 其余训练','Validate on '+v+' · train on the rest'),muted,12);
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
        if(s===2&&v===1){
          g=left(7,16,t('与教师的 F1 差距','F1 gap to teacher'))+right(293,16,'−46.1%',sea)+
            loop(2,i=>{
              const y=43+34*i,x=108+[.2685,.1446][i]*380,c=i?sea:accent;
              return left(7,y+4,i?t('两阶段','Two-stage'):t('输出蒸馏','Logits only'),c,12)+rule(108,y,222,y)+
                rule(108,y,x,y,c,2.4)+mark(x,y,c)+right(292,y+5,i?'0.1446':'0.2685',c,14);
            })+txt(150,109,t('差距越小越接近教师模型','Smaller gap · closer to teacher'),muted,12);
          break;
        }
        const guideEnd=s===1?78:90;
        g=left(7,16,t('测试集 F1','Test F1'))+right(293,16,s===1?t('差距 0.2685','Gap 0.2685'):t('差距 0.1446','Gap 0.1446'),s===1?warn:sea)+
          loop(s===1?2:3,i=>{
            const cy=34+i*28,x=100+[.7807,.5122,.6361][i]*124,c=[ink,accent,sea][i];
            return left(7,cy+4,[t('教师','Teacher'),t('输出蒸馏','Logits only'),t('两阶段','Two-stage')][i],c,12.5)+
              rule(100,cy,224,cy)+rule(100,cy,x,cy,c,2.6)+mark(x,cy,c)+right(293,cy+5,['0.7807','0.5122','0.6361'][i],c,14);
          })+rule(196.8,42,196.8,guideEnd,ink,1.2,'2 3')+
          (s===1?p('M164 73v5H197v-5',warn)+txt(150,104,t('仅学习教师输出的标签分数','Learn from label scores alone'),muted,12):
            txt(150,113,t('学生模型参数量不变 · F1 提升 0.1239','Same size · F1 gain of 0.1239'),sea,12));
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
          loop(5,i=>left(154,34+i*18,i+1,i===v-1?sea:ink,12)+
            loop(8,j=>j<3?dot(181+j*15,30+i*18,3.2,accent):ring(181+j*15,30+i*18,3.3,muted)))+
          rect(148,21+(v-1)*18,149,18,'none',sea,4);
      }
      if(s===1)g=left(9,16,t('训练集 · 4 折','Training · four folds'),ink,12)+right(291,16,t('第 '+v+' 折验证','Validate · fold '+v),sea,12)+
        loop(4,i=>txt(24+37*i,40,i+1>=v?i+2:i+1,accent)+rule(24+37*i,47,24+37*i,55,accent))+
        p('M24 55H135M79 55V64',accent)+tag(8,64,143,t('收入频率表','Income frequency'),true)+
        p('M151 77H230V53l-5 6m5 -6l5 6',sea,1.9)+tag(184,25,104,t('查表编码','Look up'))+
        txt(150,111,t('每轮只用训练样本重新计算频率','Refit on training data in each round'),muted,12);
      if(s===2)g=pair(t('公开榜 ROC-AUC','Public ROC-AUC'),'+0.00328',['CatBoost',t('模型集成','Ensemble')],[.94111,.94439],['0.94111','0.94439'],[.94,.943,.946],v=>v.toFixed(3));
      break;
    }
    case 'chart-vlm':
      if(!s){
        const j=v-1,heights=[48,36,72,60],y=99-heights[j],x=72+j*57;
        g=loop(4,i=>rule(39,99-i*24,277,99-i*24,line,1,'3 4')+txt(23,103-i*24,i*10,ink))+
          loop(4,i=>rect(54+i*57,99-heights[i],35,heights[i],i===j?blue:metal,i===j?'none':rim))+
          rule(39,y,x,y,accent,1.4,'3 3')+txt(x,y-7,'?',accent,17,'middle',700);
      }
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
      if(!s)g=left(7,19,t('主评测组','Main set'))+txt(38,56,'530',ink,19,'middle',660)+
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
          const y=34+i*31,c=i?warn:sea;
          return left(7,y+4,i?t('误接','False accepts'):t('误拒','False rejects'),ink,13)+
            txt(158,y+4,(i?'2 / 200':'6 / 330'),ink,14)+arrow(192,y,33,c)+
            txt(262,y+4,i?'4 / 200':'1 / 330',c,14,'middle',650)+
            loop(i?2:6,j=>dot(135+9*j,y+16,2.4,muted))+loop(i?4:1,j=>dot(240+9*j,y+16,2.4,c));
        })+rule(7,91,293,91,line)+left(7,109,t('模拟损失','Cost example'),muted,12)+
        txt(158,109,6+2*v,6+2*v<1+4*v?sea:ink,14,'middle',650)+txt(262,109,1+4*v,6+2*v>1+4*v?sea:ink,14,'middle',650);
      break;
    case 'sft-extraction':
      if(!s)g=left(8,16,t('原文标注','Labels'))+txt(247,16,t('整条判定','Record check'))+
        loop(3,i=>tag(9,23+31*i,85,t(['活动名称','时间','地点'],['Event','Time','Location'])[i])+(v&&v===i?cross(111,36+i*31):check(105,37+31*i))+rule(124,36+31*i,143,36+31*i,v&&v===i?warn:sea))+
        p('M143 36V98M143 67H203',v?warn:sea,1.6)+dot(143,67,3,v?warn:sea)+txt(174,59,'AND',v?warn:sea)+tag(206,54,83,v?t('需复核','Review'):t('通过','Pass'),!v)+txt(247,101,v?t('2/3 项正确','2/3 correct'):t('3/3 项正确','3/3 correct'),v?warn:sea,12);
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
      if(s===1)g=left(8,17,t('核对工单','Check source'))+right(292,17,v?t('逐项处理','By field'):t('缺少依据','No evidence'),v?ink:warn)+
        loop(2,i=>tag(8,32+i*43,94,i?t('告警码','Alarm code'):t('部件','Part'))+rule(102,45+i*43,132,45+i*43)+
          (v===i+1?check(141,45+i*43):ring(147,45+i*43,10,warn)+cross(147,45+i*43))+arrow(164,45+i*43,29)+tag(201,32+i*43,91,v===i+1?t('保留','Keep'):t('留空','Blank'),v===i+1));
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
      else if(s===2&&v===1){
        g=left(8,16,t('未通过 · 每组共 24 条','Failed · 24 per group'))+
          loop(2,i=>left(8,45+i*38,i?t('结构化','Structured'):t('自由回答','Free form'),ink,12)+
          loop(24,j=>dot(91+j%12*13,34+i*38+11*Math.floor(j/12),3.4,!i&&j<11?warn:line))+
          right(292,45+i*38,i?'0 / 24':'11 / 24',i?sea:warn,12.5));
      }
      else g=counts(24,13,s===2?24:null,s===1?t('自由回答 · 两项均通过','Free form · both checks'):t('要点与引文均正确','Complete and supported answers'),
        s===1?t('11 条未通过','11 failures'):t('12 对全部通过','All 12 pairs pass'));
      break;
    case 'local-inference':
      if(s===2)g=v?pair(t('P90 毫秒 · 线性轴','P90 ms · linear scale'),'204.8×',[t('均匀提交','Steady'),t('成批提交','Bursts')],[7.24,1482.7],['7.24','1,482.70'],[0,750,1500],String,warn):
        pair(t('P90 毫秒 · 对数轴','P90 ms · log scale'),'204.8×',[t('均匀提交','Steady'),t('成批提交','Bursts')],[7.24,1482.70].map(Math.log10),['7.24','1,482.70'],[0,1,2,3,4],v=>['1','10','100','1k','10k'][v],warn);
      else g=left(9,17,t('80 次请求','80 requests'))+right(291,17,s?t('每 3.2 秒 4 次','4 every 3.2 s'):t('每 0.8 秒 1 次','1 every 0.8 s'),s?sea:accent)+
        loop(4,i=>{
          const y=39+i*20;
          return left(8,y+1,i*16+' s',muted,12)+rule(49,y+2,291,y+2)+
            loop(20,j=>dot(52+(s?Math.floor(j/4)*48:12*j),s?y-4.2*(j%4):y-6,s?1.6:2.3,s?sea:accent));
        })+txt(169,115,t('每行 16 秒 · 时间 →','16 s per row · time →'),muted,12);
      break;
    case 'industrial-data-analyst': {
      // Counts are grouped by outcome. Only the development baseline is in question order.
      const drawRows=(title,rows,counts,total,colors)=>{
        const gap=rows.length===4?22:29,dx=117/total;
        return left(5,14,title,muted,12.5)+loop(rows.length,i=>{
          const y=(rows.length===4?33:38)+i*gap,c=colors[i];
          return left(5,y+4,rows[i],ink,12.5)+right(296,y+4,counts[i]+' / '+total,c,13)+
            loop(total,j=>rule(113+dx*(j+.5),y-5,113+dx*(j+.5),y+5,j<counts[i]?c:line,j<counts[i]?Math.min(4,dx*.49):1.4));
        });
      };
      if(s===2){
        if(v===2){
          g=drawRows(t('第六轮 · 三组独立请求','Round 6 · Three separate tests'),t(['追问条件','缺数据拒答','拦截写入'],['Clarify','Decline','Block writes']),[9,9,10],10,[accent,accent,sea]);
        }else if(v===1){
          g=left(5,15,t('通过的查询 · 按规划方式分组','Successful queries by planner'),muted,12.5)+
            loop(36,i=>dot(14+15.95*(i%18),36+Math.floor(i/18)*14,4.2,i<13?accent:sea))+
            dot(11,77,4,accent)+left(24,81,t('模型规划','Model-generated plans'))+right(294,81,'13 / 36',accent)+
            dot(11,101,4,sea)+left(24,105,t('固定规则','Fixed rules'))+right(294,105,'23 / 36',sea);
        }else{
          // One dot per query, grouped by the joint result of the two evaluations.
          const outcomes=t(['两组都对','仅周视图正确','仅受限系统正确','两组都错'],['Both passed','Weekly only','Constrained only','Both missed']);
          g=left(5,15,t('第六轮 · 40 道查询','Round 6 · 40 queries'),muted,12.5)+
            right(296,15,t('+27.5 个百分点','+27.5 pp'),sea,13)+rule(5,23,295,23)+
            loop(4,i=>{
              const n=[24,1,12,3][i],c=[accent,warn,sea,muted][i],y=37+23*i;
              return left(5,y+4,outcomes[i],ink,12.5)+
                loop(n,j=>dot(121+6.22*j,y,2.35,c))+right(296,y+4,n,c,13.5);
            });
        }
      }else if(s===1){
        g=drawRows(t('开发集 · 同题对照','Development · Same 16 questions'),t(['区间公式','周视图 SQL','只读工具','工具 + 校验'],['Formula','Weekly view','Tools','Tools + checks']),[8,12,9,16],16,[muted,accent,warn,sea]);
      }else{
        const scores='vcvvvv--vvcv--vc',x=i=>65+11.65*i;
        const glyph=(x,y,k)=>k==='c'?dot(x,y,3.5,sea):k==='v'?p('M'+(x-3)+' '+(y-3)+'l6 6m-6 0 6-6',warn,2):p('M'+(x-3)+' '+y+'h6',muted,1.9);
        g=[0,3,7,11,15].map(i=>txt(x(i),16,'D'+String(i+1).padStart(2,'0'),muted,12)).join('')+
          left(3,44,t('直接生成','Direct'),accent,12.5)+loop(16,i=>glyph(x(i),40,scores[i]))+right(297,44,'3/16',sea,13)+
          txt(150,72,t('12 条可执行 · 仅 3 条结果正确','12 queries ran · 3 correct results'),warn,12.5)+rule(5,87,295,87)+
          glyph(11,103,'c')+left(21,108,t('正确','Correct'),ink,12.5)+glyph(91,103,'v')+left(101,108,t('值错误','Wrong value'),ink,12.5)+glyph(201,103,'-')+left(211,108,t('执行失败','Failed'),ink,12.5);
      }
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
        const pass=i===2||i===1&&v===1;
        return left(8,y+16,[t('超出范围','Out of range'),v?t('范围内','In range'):t('步幅过大','Step too large'),t('可行','Feasible')][i],pass?sea:ink,12.5)+
          rule(107,y,256,y,line,1,'3 3')+rule(107,y+22,256,y+22,line,1,'3 3')+
          p(['M110 27L138 20L166 13L194 5L222 15L250 12','M110 64L138 62L166 64L194 48L222 50L250 50','M110 100L138 97L166 94L194 92L222 94L250 88'][i],pass?sea:accent,2)+
          (i===0?ring(194,5,4,warn):i===1&&!v?rule(166,64,194,48,warn,3):'')+
          (pass?check(270,y+12):cross(277,y+11));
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
      const X=228,Y=17,cut=s===1?splitAt(v):171,isolated=cut<=X&&candidates.every(x=>x<cut);
      g=rule(12,8,12,92)+rule(12,92,288,92)+
        loop(31,i=>dot(candidates[i],52+Math.sin(i*2.4)*(7+i*.8),3.2,s===1&&candidates[i]>=cut?accent:slate))+
        dot(X,Y,3.5,warn)+ring(X,Y,8,warn)+
        (s?rule(cut,7,cut,92,accent,1.7,'4 4'):'')+
        (!s?txt(X,49,t('待核查','Candidate'),warn):s===1?txt(X,50,isolated?t('已分离','Isolated'):t('仍在同组','Not isolated'),isolated?sea:warn,12):
          rule(X,25,X,36,warn)+loop(2,i=>left(181,52+25*i,'X'+(i+1),ink,12)+rule(205,48+25*i,285,48+25*i)+
            dot(226+i*7,48+25*i,3,slate)+mark(249+31*i,48+25*i,warn)))+
        txt(150,112,s<2?t('模拟选区 · 两项指标','Simulated districts · two indicators'):t('参考值与待查值 · 同尺度示意','Reference vs flagged · same scale'),muted,12);
      break;
    }
    case 'DP_Final_Project':{
      const term='ABC'[v];
      if(s===0)g=left(8,17,t('重复抽样示意','Example samples'))+right(292,17,t(term+' 的频数','Count of '+term),muted,12)+
        loop(3,i=>{
          const draw=sampleDraws[i],count=draw.split(term).length-1,y=41+i*31;
          return left(8,y,'#'+(i+1),muted,12)+loop(9,j=>{
            const x=44+j*21,hit=draw[j]===term;
            return (hit?rect(x-8,y-13,16,18,'none',accent,4):'')+
              txt(x,y,draw[j],hit?accent:muted,13,'middle',hit?670:420);
          })+arrow(226,y-4,13)+right(292,y,count+' / 9',accent)+
            loop(9,j=>dot(250+j*5,y+6,1.7,j<count?accent:line));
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
    }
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
        p('M'+(x+10)+' '+(y+18)+'v-9h10m64 0h10v9m0 36v9h-10m-64 0h-10v-9',muted,1.2)+camera(x+(scene&&!v?70:52),y+(scene&&!v?46:39));
      if(s===0)g=frame(18,12,false)+p('M131 31L179 26M131 67L179 72',rim,1.2,'none','3 4')+
        ring(229,47,35,accent)+camera(229,47)+txt(70,106,t('参考图','Reference'))+txt(229,106,t('主体','Subject'),accent);
      if(s===1)g=camera(38,50)+arrow(67,51,26)+tag(101,38,101,'DreamBooth',true)+arrow(210,51,20)+
          camera(262,50)+txt(38,100,t('参考图','Input'))+txt(152,100,t('扩散模型微调','Adapt model'),accent)+txt(262,100,t('主体','Subject'));
      if(s===2)g=frame(14,10,false)+arrow(130,46,38)+frame(181,10,true)+txt(66,105,t('参考图','Reference'))+txt(233,105,v?t('仅换背景','Backdrop only'):t('新构图','New scene'),accent);
      break;
    }
    case 'cnn-approx-compression':
      if(s<2){
        // Network topology is illustrative. Omit pruned edges rather than masking them.
        let link=0;
        const heights=[3,5,4,2],node=(i,j)=>[12+i*38,66+16*(j-(heights[i]-1)/2)];
        g=left(8,17,s?t('剪枝示意','Pruning'):t('基线示意','Baseline'))+
          right(292,17,s?t('保留 '+(43-v)+' / 43 条连接',(43-v)+' / 43 links left'):'ResNet-18 · MobileNetV2',muted,12)+
          loop(3,i=>loop(heights[i],j=>loop(heights[i+1],k=>{
            const [x,y]=node(i,j),[X,Y]=node(i+1,k);
            const order=(link++*17)%43;
            return s&&order<v?'':rule(x,y,X,Y,order<14?muted:accent,1);
          })))+loop(4,i=>loop(heights[i],j=>dot(...node(i,j),3.7,i===3?sea:accent)))+
          arrow(136,67,23)+loop(3,i=>left(182,42+i*28,[t('准确率','Accuracy'),t('模型大小','Model size'),t('推理延迟','Latency')][i],ink))+
          p('M176 31H168V100H176',accent);
      }else{
        const cost=v?warn:muted;
        g=left(7,17,t('剪枝后 ResNet-18','Pruned ResNet-18'))+right(293,17,v?'FC · INT8':t('量化前','Baseline'),accent)+
          rule(150,29,150,109)+
          txt(76,39,t('分类准确率','Accuracy'),muted)+txt(225,39,t('推理时间变化','Latency change'),muted)+
          txt(76,64,'81.6%',sea,21,'middle',650)+txt(225,64,v?'+0.167 ms':'0 ms',cost,20,'middle',650)+
          rule(37,82,115,82,sea,2)+mark(37,82,sea)+mark(115,82,sea)+
          (v?rule(212,88,264,88,muted,1,'3 4')+mark(186,88,cost)+p('M186 88H212L236 74H264l-6 -5m6 5-6 5',cost,2)
            :rule(186,82,264,82,cost,2)+mark(186,82,cost)+mark(264,82,cost))+
          txt(76,109,v?t('保持不变','Unchanged'):t('基线准确率','Baseline'),sea,12)+
          txt(225,109,v?t('单次 CPU 推理','Per CPU call'):t('相对基线','vs. baseline'),cost,12);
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
      if(s===2)g=txt(148,16,t('参数量','Parameters'),muted,12)+left(8,16,v+'M',accent,13)+
        txt(254,16,t('准确率','Accuracy'),muted,12)+
        loop(2,i=>{
          const y=39+i*27;
          return left(8,y+4,i?'VGG':'Bottleneck',ink,12.5)+
            txt(148,y+4,i?'128.8M':'23.5M',v>=(i?128.8:23.5)?sea:warn,14)+
            (v>=(i?128.8:23.5)?check(184,y+1):cross(190,y))+
            txt(254,y+4,i?'99.54%':'99.40%',ink,14)+rule(97,y+12,193,y+12,line,1)+rule(97,y+12,97+96*Math.min(1,(i?128.8:23.5)/v),y+12,v>=(i?128.8:23.5)?sea:warn,2);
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
        g=loop(3,i=>pose(46+94*i,i,i===1&&(s===2||!v))+txt(46+94*i,109,['t − 1','t','t + 1'][i],muted))+
          (s===1&&v?ring(168,37,5,sea):rect(149,9,43,56,'none',rim,4)+loop(4,i=>p('M152 '+(13+i*6)+'h37',fine,1)))+
          ring(74,57,5,sea)+ring(262,18,5,sea);
        if(s===1&&!v)g+=txt(171,49,'?',warn,18);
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
            (i===1?'':!s&&v&&i===0?p('M20 45v6h105v-6',warn,2):p('M'+(x-w)+' 45v6h'+(2*w)+'v-6',accent,2))+
            (s&&i!==1?rule(x,51,x,68,accent)+dot(x,68,2.5,sea)+txt(x,94,i===3?t('日期','Date'):t('当事人','Party'),accent):'');
        });
        if(!s)g+=txt(150,91,v?t('仅 2 / 3 个片段精确匹配','2 / 3 exact spans'):t('3 个实体片段 · 排除 v.','Three spans · exclude “v.”'),v?warn:muted);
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
      }else if(s===2){
        const labels=t(['检索','排序','排程','校验'],['Search','Rank','Schedule','Validate']);
        const centers=[37,112,187,262];
        g=loop(3,i=>arrow(centers[i]+16,21,43,i<v-1?accent:line))+
          loop(4,i=>{
            const x=centers[i],c=i<v?accent:i===v?sea:muted;
            return ring(x,21,12,c)+(i<v?check(x-6,23,c):txt(x,25,i+1,c,12))+
              txt(x,50,labels[i],c,12,'middle',600);
          })+
          rule(10,61,290,61,line,1)+
          rect(9,73,94,30,'none',accent,5)+txt(56,93,'SQLite',accent,14,'middle',600)+
          arrow(110,88,23,sea)+rect(140,73,151,30,'none',sea,5)+
          txt(215.5,93,t('继续'+labels[v],'Resume · '+labels[v]),sea,13,'middle',600);
      }else{
        // A route across a stylized city map. Keep the waypoint labels clear of the street grid.
        g=p('M7 8H52L89 65H158L206 91H290M18 91L36 84L64 79L108 85L132 74M9 19H48L65 45M95 7L140 32L172 7M236 8V45L282 29M251 7V32L284 19M170 33L182 53L217 71H248M168 43L181 68L199 78M108 51L93 69M121 14L109 8M27 25V45M15 28V47',line,1.2)+
          loop(4,i=>{
          const dx=X[i+1]-X[i],dy=Y[i+1]-Y[i],u=13/Math.hypot(dx,dy);
          return rule(X[i]+dx*u,Y[i]+dy*u,X[i+1]-dx*u,Y[i+1]-dy*u,accent,2.4);
        })+
          loop(5,i=>ring(X[i],Y[i],12,accent)+txt(X[i],Y[i]+4,i+1,ink,13,'middle',650));
        g+=txt(150,107,t('5 个站点 · 4 段行程','5 stops · 4 route legs'),muted);
      }
      break;
    }
    case 'JobPilotAgent':
      if(s===2)g=page(194,14)+tag(19,47,107,t('用户确认','Approved'),true)+check(66,32)+arrow(137,60,34)+
        rect(198,57,65,25,'none',sea)+check(218,71)+txt(230,112,'DOCX',accent,14,'middle',630);
      if(!s)g=txt(61,16,t('原始材料','Source'))+txt(238,16,t('简历草稿','Résumé draft'))+loop(3,i=>{
        const y=23+31*i,newY=23+31*[2,0,1][i],label=t(['职责','方法','成果'],['Role','Method','Outcome'])[i];
        return tag(10,y,94,label,i===v)+p('M104 '+(y+13)+'C148 '+(y+13)+' 152 '+(newY+13)+' 196 '+(newY+13),i!==v?muted:accent,i!==v?1.3:2.2)+tag(196,newY,94,label,i===v);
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
      if(s===2){
        const col=[0,1,4][v];
        g=left(7,16,t('共享词表','Vocabulary'),muted,12.5)+txt(97,16,'play',v?muted:accent,13)+
        txt(216,16,t('其他词项','Other terms'),muted,12.5)+
        loop(4,i=>left(8,38+i*18,'D'+(i+1),ink,12.5)+
          loop(8,j=>{
            const x=97+j*26,y=34+i*18;
            return [[0,3,6],[1,5],[0,1,3],[4,7]][i].includes(j)?rect(x-7,y-5,14,10,j===col?blue:jade,'none',2):dot(x,y,1.5,line);
          }))+rect(84+26*col,24,26,74,'none',accent,3)+
          txt(150,113,t('文档频率 · '+(v===2?1:2)+' / 4','Document frequency · '+(v===2?1:2)+' / 4'),accent,12.5);
      }
      break;
    case 'transfer-queue':{
      const size=[6,9,7],saved=[6,v??3,0],done=s===0?saved:s===1?[6,Math.min(9,v+4),3]:size;
      g=loop(3,i=>{const y=11+37*i;return txt(15,y+14,'ABC'[i],ink,15)+
        loop(size[i],j=>rect(36+j*21,y,16,18,j>=done[i]?'none':s===2||j>=saved[i]?jade:blue,j>=done[i]?line:'none',2))+
        right(287,y+14,done[i]+' / '+size[i],done[i]===size[i]?sea:accent)});
      break;
    }
    case 'left_file_sharing':{
      const boundary=8+23*v;
      g=left(8,18,t('接收端','Receiver'))+right(292,18,s===2?'12 / 12 KiB':v+' / 12 KiB',s===2?sea:accent)+
        loop(12,i=>rect(9+i*23,47,19,25,i<v?blue:s===2?jade:'none',i<v||s===2?'none':line,2))+
        rule(boundary,36,boundary,82,muted,1.5,'3 3');
      if(!s)g+=(v?arrow(9,34,boundary-13):'')+txt(150,105,t('已写入 '+v+' KiB · 每格 1 KiB',v+' KiB written · 1 KiB per block'));
      if(s===1)g+=cross(boundary,31)+txt(150,105,t('下次写入偏移量 · '+v*1024+' 字节','Resume at offset '+v*1024),warn);
      if(s===2)g+=arrow(boundary+5,34,276-boundary,sea)+txt(65,103,t('保留 '+v+' KiB','Kept '+v+' KiB'),accent)+txt(208,103,t('续传 '+(12-v)+' KiB','Sent '+(12-v)+' KiB'),sea);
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
        if(v){
          g=block(20,32,32,32,14,true)+txt(89,48,'+',ink,18)+rect(109,26,37,43,'none',warn,5)+
            cross(127,48,warn)+arrow(160,44,32,warn)+tag(203,31,91,t('未合成','No item'))+
            txt(43,97,'A × 1',accent)+txt(127,97,'B × 0',warn)+txt(246,97,t('保留 A','Keep A'),muted);
          break;
        }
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
        const x=s===1?65:153,y=s===1?27:46,w=s===1?95:40,h=s===1?19:-19,drift=s===2&&v?0.14:0;
        g=p(s===1?'M66 83L160 104L219 83L124 62Z':'M44 83L153 104L193 83L84 62Z','none',0,fine)+
          p(s===1?'M65 27L124 8L219 27L160 46Z':'M44 27L84 8L193 27L153 46Z',rim,1.2,metal)+
          p(s===1?'M160 46L219 27V79L160 98Z':'M44 27L153 46V98L44 79Z',rim,1.2,s===1?edge:face)+
          p('M'+x+' '+y+'l'+w+' '+h+'v52l-'+w+' '+(-h)+'Z',accent,1.8,glass)+
          loop(3,i=>p('M'+x+' '+(y+(i+1)*13)+'l'+w+' '+h,sea,1.7))+
          loop(3,i=>p('M'+(x+w*((i+1)/4+drift))+' '+(y+h*((i+1)/4+drift))+'v52',sea,1.7));
        g+=drift?mark(x+w*drift,y+h*drift,warn)+cross(x,y,warn):mark(x,y,sea);
        if(s===1)g+=txt(257,59,'UV',accent)+p('M23 73V26l-4 5m4 -5 4 5M23 73h27l-5-4m5 4-5 4',accent)+txt(24,19,'V',accent)+txt(46,92,'U',accent);
        if(s===2)g+=block(239,52,37,22,8)+p('M239 58l-14-7v25l14-7Z',muted,1.3,slate)+
          p('M223 52L201 40M223 75L201 85',rim)+txt(255,100,t('视点','Camera'),accent);
      }
      break;
    case '2D_Game_Space_Fighter':{
      const m=Math.tan(v*Math.PI/180),height=x=>73-(x-124)*m;
      g=loop(5,i=>rule(10,13+i*21,290,13+i*21,fine,1,'2 5'))+loop(8,i=>rule(28+35*i,7,28+35*i,109,fine,1,'2 5'))+
        (s===0?tag(172,22,104,t('左转 '+v+'°','Turn '+v+'° left'),true)+arrow(163,73,62):
         s===1?rule(161,73,239,73,muted,1.5,'4 5')+rule(160,height(160),239,height(239),accent,1.8,'4 4')+
          rule(239,height(239),239,73,sea,1.6)+txt(261,53,v+'°',accent):'')+
        (s===2?p('M38 73H124L184 '+height(184),sea,1.9)+dot(60,73,2,sea)+dot(92,73,3,sea)+dot(124,73,4,sea)+dot(151,height(151),3,sea)+txt(204,106,t('更新航迹','Updated path'),sea):'')+
        '<g transform="translate('+(s===2?'210 '+height(210):'124 73')+') rotate('+(s?-v:0)+')">'+
        p('M-30-8L-61 0L-30 8Z','none',0,glass)+p('M-27-5L-48 0L-27 5Z','none',0,jade)+
        p('M-25-24L26-3L35 0L26 3L-25 24L-16 0Z',accent,1.4,blue)+
        p('M-26-8L12-6L35 0L12 6L-26 8L-22 0Z',rim,1.2,metal)+p('M-13-4L16 0L-13 4Z',muted,1,slate)+
        p('M-20-17L1-9M-20 17L1 9','#d2ebff',1.5)+'</g>';
      break;
    }
    case 'reservation':{
      const slot=String(v).padStart(2,'0')+':00',xSlot=87+57*(v-8);
      if(s===0)g=txt(31,17,t('教室','Room'))+loop(4,i=>txt(87+57*i,17,('0'+(8+i)).slice(-2)+':00'))+
        loop(3,i=>txt(31,44+i*28,'ABC'[i])+loop(4,j=>rect(65+j*57,28+i*28,44,21,'none',i===1&&j===v-8?sea:line)))+
        check(xSlot-7,66,sea)+rule(xSlot,21,xSlot,53,accent,1.4,'3 3')+rule(42,66,xSlot-23,66,accent,1.4,'3 3');
      else{
        g=txt(150,21,t('教室 B  ·  '+slot,'Room B  ·  '+slot),accent,15,'middle',620);
        if(s===1)g+=tag(8,47,60,t('界面','View'))+arrow(74,60,21)+tag(101,47,90,t('控制器','Controller'),true)+arrow(197,60,20)+tag(223,47,71,t('业务层','Service'),true);
        else g+=tag(19,47,72,t('业务层','Service'))+arrow(98,60,21)+tag(126,47,56,'DAO',true)+arrow(189,60,21)+
          loop(3,i=>p('M218 '+(76-i*17)+'q31-16 62 0v14q-31 16-62 0ZM218 '+(76-i*17)+'q31 16 62 0',rim,1.2,i===2?face:metal))+
          txt(249,115,'MySQL',ink,12)+p('M209 81h-19l5-5m-5 5 5 5M120 81H99l5-5m-5 5 5 5',sea);
      }
      break;
    }
    case 'Java_Data_Structure':{
      const count=s===1?v+1:v,stack=Array.from('ABC').slice(0,v),entry=94-v*23;
      if(s===1)stack.push('D');
      g=left(8,17,['peek()','push(D)','pop()'][s],accent)+
        p('M103 10V109H197V10',muted)+
        loop(count,i=>rect(108,85-i*23,84,19,'none',i===count-1?accent:line,2)+
          txt(150,99-i*23,stack[i],i===count-1?accent:ink))+
        right(292,17,'size = '+count,ink)+
        left(213,59,'top',muted)+right(292,59,stack.at(-1),accent,16)+
        (s===1?'':left(213,91,t('返回','return'),muted)+right(292,91,s===0?stack.at(-1):'D',sea,16));
      if(!s)g+=p('M99 '+(entry+23)+'H66l6-5m-6 5 6 5',sea,1.8)+tag(10,entry+10,44,stack.at(-1),true);
      if(s===1)g+=tag(10,36,44,'D',true)+p('M62 49L99 '+entry+'l-8-3m8 3-7 5',accent,1.8);
      if(s===2)g+=tag(10,36,44,'D',true)+p('M99 '+entry+'L62 49l9-3m-9 3 8 5',sea,1.8);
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
    plot(host,plate(repo,n,t,'study',trialValues.get(trialKey(scopeName,repo,n))??challenge(repo,n,t)?.initial),repo,n);
  }
  function step(item,n,now=false){
    const {repo}=item.dataset,[zh,en]=traces[repo];
    const panel=item.querySelector('.index-body');
    let viz=panel.querySelector('figure');
    if(!viz){
      viz=document.createElement('figure');viz.className='index-viz';
      viz.innerHTML=`<div class="trace-options" role="group" aria-label="${t('图解步骤','Illustration steps')}">${t(zh,en).map((label,i)=>`<button type="button" data-trace="${i}">${label}</button>`).join('')}</div>
        <div class="trace-plate"></div><figcaption aria-live="polite"></figcaption>`;
      panel.append(viz);
    }
    viz.querySelectorAll('[data-trace]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
    const host=viz.querySelector('.trace-plate');
    viz.querySelector('figcaption').textContent=studyTrial(host,repo,n,t,scopeName).text;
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
    if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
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
  // A background notes refresh can finish while a range input has pointer
  // capture. Reconcile by project so an unchanged drawing keeps its DOM,
  // focus, playback position and selected experiment.
  function reconcile(grid,fragment){
    const rows=new Map([...grid.children].map(r=>[r.dataset.studyKey,r]));
    for(const [i,fresh] of [...fragment.children].entries()){
      const id=fresh.dataset.studyKey;
      let row=rows.get(id);
      rows.delete(id);
      if(row){
        const lead=row.querySelector('.entry-lead'),next=fresh.querySelector('.entry-lead');
        if(!lead.isEqualNode(next))lead.replaceWith(next);
        const from=row.querySelectorAll('.reading-controls > a, .related');
        const into=fresh.querySelectorAll('.reading-controls > a, .related');
        if(from.length!==into.length||Array.from(from).some((el,i)=>!el.isEqualNode(into[i]))){
          from.forEach(el=>el.remove());
          (row.querySelector('.reading-controls')||row).append(...into);
        }
        const toggle=row.querySelector('.index-toggle');
        if(toggle)toggle.setAttribute('aria-label',next.querySelector('h2,h3').lastChild.textContent+' · '+toggle.textContent);
      }else row=fresh;
      if(grid.children[i]!==row)grid.insertBefore(row,grid.children[i]||null);
      if(row===fresh)restore(row);
    }
    for(const row of rows.values()){release(row);row.remove()}
  }
  return {restore,release,reconcile,destroy(){
    waiting.disconnect();release(root);
    root.removeEventListener('toggle',disclose,true);
    root.removeEventListener('click',activate);root.removeEventListener('keydown',navigate);
  }};
}

export function relatedStudy(key,n,t,host){
  const [zh,en,cnNote,enNote]=traces[key];
  const view=host?studyTrial(host,key,n,t,'related'):{text:t(cnNote,enNote)[n],value:challenge(key,n,t)?.initial};
  return {labels:t(zh,en),text:view.text,svg:plate(key,n,t,"related",view.value)};
}
