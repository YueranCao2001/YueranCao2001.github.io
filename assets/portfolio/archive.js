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
  "legalbert-kd-ner": [
    ["模型规模","蒸馏","对照"],
    ["Size","Distill","Compare"],
    ["两种蒸馏方法使用同样大小的学生模型，各有 6,640 万个参数，约为教师模型的 61.5%。","只让学生模型学习教师给出的分数，识别法律文本中实体的测试 F1 为 0.5122。","学生模型大小不变，采用两阶段蒸馏后 F1 达到 0.6361，距教师模型还差 0.1446。"],
    ["Both students have 66.4 million parameters, about 61.5% of the teacher’s size.","Training on the teacher’s scores alone gives the student a test F1 of 0.5122 for legal entity recognition.","Two-stage distillation raises F1 to 0.6361 at the same model size. The gap to the teacher is 0.1446."]
  ],
  "Kaggle-EV-Purchase-Prediction": [
    ["划分","编码","集成"],
    ["Split","Encode","Blend"],
    ["按购车意向的比例把样本分成五组。每轮留一组验证，其余四组用于训练。","例如用第 5 组做验证时，各类别的出现频率只从前四组计算，避免提前看到验证数据。","合并多种模型预测的购车概率，公开榜 ROC-AUC 从 0.94111 升至 0.94439，提高了 0.00328。"],
    ["Split the data into five groups with similar purchase rates. Reserve a different group for validation on each run.","When group 5 is held out, compute category frequencies from groups 1–4 only. This keeps validation data out of training.","Blending purchase probabilities lifts public ROC-AUC from 0.94111 to 0.94439, a gain of 0.00328."]
  ],
  "chart-vlm": [
    ["读图","微调前","微调后"],
    ["Read","Baseline","LoRA"],
    ["第三根柱子有多高？柱顶没有数字，模型需要把它与左侧刻度对齐，才能读出 30。","每格代表一道合成题，蓝色表示答对。统一回答格式后，微调前的模型答对了 48 道中的 35 道。","同一组题目中，LoRA 微调后的模型答对 44 道。净增的 9 道都来自没有标出数值的图表。"],
    ["How high is the third bar? With no printed value, the model must read 30 from the axis.","Each cell is one synthetic question. Blue marks a correct answer. The baseline answers 35 of 48 correctly under a fixed response format.","After LoRA tuning, the model gets 44 right. All nine additional correct answers come from charts without printed values."]
  ],
  "intent-routing": [
    ["请求范围","识别意图","误接请求"],
    ["Requests","In scope","False accepts"],
    ["把 330 条客服可以处理的请求与 200 条超出服务范围的请求分开评估。","对于可处理的请求，QLoRA 微调让意图识别的宏平均 F1 提高了 2.74 个百分点。","识别更准也有代价。200 条本应转出的请求中，被系统误接的数量从 2 条增至 4 条。"],
    ["Test 330 requests the service handles separately from 200 it should turn away.","For supported requests, QLoRA tuning improves macro F1 for intent recognition by 2.74 percentage points.","The gain comes with a trade-off. Of 200 requests outside the service’s scope, false accepts rise from two to four."]
  ],
  "sft-extraction": [
    ["抽取","字段全对","空值检查"],
    ["Extract","Exact match","Blanks"],
    ["把一条通知整理成三个字段。只有三项都与标注一致，才算整条提取正确。","对同一组 64 条合成通知继续评估。追加监督微调后，整条提取正确的通知从 40 条增至 59 条。","原文未给出的信息要留空。检查 28 个这样的字段，模型没有误填任何一项。"],
    ["Extract three fields per notice. A notice counts as correct only when all three match the reference.","Additional supervised fine-tuning raises the number of exact matches from 40 to 59 on the same 64 synthetic notices.","The test includes 28 fields with no value in the source. The model correctly leaves all 28 blank."]
  ],
  "industrial-maintenance": [
    ["工单状态","核对原文","比较结果"],
    ["Annotate","Validate","Review"],
    ["“计划检查”和“已检查”描述的状态不同，工单标注时要把两种状态分开。","把提取结果逐项与工单核对。原文没有提到的部件或告警码，直接留空。","模型本身没有改动。加上这项检查，64 条工单中五个字段全部正确的从 38 条增至 41 条。"],
    ["A planned inspection and a completed inspection describe different states. Label them separately in the work order.","Check every extracted field against the work order. Leave part names and alarm codes blank when the text omits them.","With the model unchanged, the checks raise the count of records correct on all five fields from 38 to 41 out of 64."]
  ],
  "rag-baseline": [
    ["改写","自由生成","结构化"],
    ["Rephrase","Free form","Structured"],
    ["围绕虚构政策设计 12 个问题，每个写成 A、B 两种问法，测试换种表达会不会影响回答。","答案既要完整，也要有引文支持。自由生成的 24 条回答中，13 条同时达到这两个要求。","对同样的问题，按明确结构组织回答后，24 条都满足完整性和引用要求。"],
    ["Ask each of 12 questions about a fictional policy in two ways, A and B, to test the effect of phrasing.","Answers must be complete and supported by citations. Thirteen of 24 free-form answers pass both checks.","With a structured response format, all 24 answers to the same questions pass both checks."]
  ],
  "local-inference": [
    ["均匀到达","突发到达","排队耗时"],
    ["Steady","Bursts","Queue"],
    ["每个点代表一次请求。均匀发送 80 次请求，平均每秒 1.25 次，作为对照。","改成每次同时发送 4 个请求，共 20 批。请求总数和平均速率都保持不变。","看 90% 的请求能在多久内结束排队。均匀发送时只需 7.24 毫秒，成批发送时升至 1,482.70 毫秒，超过原来的 200 倍。"],
    ["Each dot is a request. The reference run sends 80 evenly spaced requests at 1.25 per second.","Group the requests into 20 bursts of four, keeping the total count and average rate fixed.","The 90th percentile of queue time jumps more than 200-fold, from 7.24 ms with steady arrivals to 1,482.70 ms with bursts."]
  ],
  "time-series-process-forecast-optimization": [
    ["划分试验","六步预测","筛选方案"],
    ["Split","Forecast","Optimize"],
    ["将 171 组试验按整组划分，避免同一组的相邻读数同时出现在训练集和验证集中。","未来六步中，岭回归预测原有趋势，Extra Trees 估计调节带来的响应。图中曲线为示意。","先排除超过允许范围的方案，再排除单步调整过大的方案，剩下的才参与离线比较。"],
    ["Keep each of the 171 trials intact so neighboring readings from a trial cannot fall into both training and validation.","Ridge regression forecasts the trend and Extra Trees estimates the response over six steps. The curves illustrate the two outputs.","Reject plans that exceed a limit or change too much in one step. Compare the remaining plans offline."]
  ],
  "employee-attrition-prediction": [
    ["特征排序","交叉验证","参数选择"],
    ["Features","Folds","Tuning"],
    ["用随机森林评估各特征对离职预测的重要性。这里用编号 F1 至 F5 演示排序。","每行表示一轮训练。蓝色的一组只做验证，其余四组用来训练。","每格代表 Extra Trees 的一组参数。比较五轮验证结果，选出表现最好的组合。"],
    ["A random forest ranks features by importance for attrition prediction. F1 through F5 illustrate the ranking.","Each row is one run. Hold out the blue group and train on the other four.","Each cell represents one Extra Trees configuration. Compare performance across the five runs to select a configuration."]
  ],
  "election-integrity-analytics": [
    ["样本","孤立","复查"],
    ["Sample","Isolate","Inspect"],
    ["每个点代表一个模拟选区。右上方的点明显远离大部分样本。","画出一条分界线就能把这个点单独分开。孤立森林利用这种现象识别异常。","标记只提示需要复核。查看该选区的原始指标，寻找它与其他选区不同的原因。"],
    ["Each dot is a simulated district. One district sits far from the cluster.","A single split can separate this point. Isolation Forest uses how easily points can be isolated to flag anomalies.","The flag prompts a review. Inspect the underlying indicators to see what sets this district apart."]
  ],
  "DP_Final_Project": [
    ["重复抽样","高频项","置信区间"],
    ["Sample","Recover","Interval"],
    ["从同一总体多次抽样，观察样本改变时，两种算法能否稳定识别常见项目。","每列代表一个候选项。对照两行的蓝色方格，查看两种算法分别找出了哪些高频项。","圆点表示多次评估的平均 F1，横线表示置信区间。这里仅演示如何读图。"],
    ["Repeat sampling from the same population to test how consistently the methods identify common items.","Each column is a candidate item. Blue cells show which frequent items each method recovered in this example.","Each dot marks the mean F1 across runs. Lines show confidence intervals. These ranges are illustrative."]
  ],
  "COSC-5455-Group-Project-Team7": [
    ["参考图","微调","生成"],
    ["Reference","Tune","Generate"],
    ["用图中的蓝色相机作例子。换一个场景后，相机的轮廓、镜头和配色应该仍能被认出来。","用参考图微调扩散模型，让模型学习这个主体的外观。","对照两幅示意图。相机换了位置，背景也变了，再检查镜头和机身的特征是否保留。"],
    ["Consider the blue camera. Its outline, lens and colors should remain recognizable in a new scene.","Use DreamBooth to fine-tune the diffusion model on reference images of the subject.","Compare the two illustrations. The camera moves to a new setting. Check that its lens and body still match the reference."]
  ],
  "cnn-approx-compression": [
    ["基线","剪枝","量化"],
    ["Baseline","Prune","Quantize"],
    ["在相同条件下记录两种网络的准确率、模型大小和推理延迟，作为压缩前的对照。","图中空位表示被剪去的权重。重复测量三项指标，观察压缩对速度和精度的影响。","固定已经剪枝的 ResNet-18，仅对最后的全连接层做动态 INT8 量化，单独测量这一步的影响。"],
    ["Record accuracy, model size and latency for both networks before compression.","Gaps show pruned weights. Repeat the three measurements to assess the trade-off between speed and accuracy.","Keep the pruned ResNet-18 fixed and apply dynamic INT8 quantization only to its final fully connected layer."]
  ],
  "cnn-model-design-tradeoffs": [
    ["参数量","准确率","对比"],
    ["Weights","Accuracy","Compare"],
    ["选取两种网络来比较。VGG 风格网络有 1.288 亿个参数，约为瓶颈网络的 5.5 倍。","在同一项手写数字识别任务上，两种模型的准确率都超过 99%。","VGG 风格网络多用约 1.053 亿个参数，准确率只高出 0.14 个百分点。"],
    ["Compare two of the networks. The VGG-style model has 128.8 million parameters, about 5.5 times as many as the bottleneck model.","Both networks recognize handwritten digits with over 99% accuracy on MNIST.","The VGG-style network uses 105.3 million more parameters for a gain of 0.14 percentage points."]
  ],
  "hybrid-3d-human-reconstruction": [
    ["深度","遮挡","估计"],
    ["Depth","Occlusion","Estimate"],
    ["一台 RGB-D 相机同时记录颜色和深度，只能直接测到镜头看得见的表面。","看连续三帧。中间一帧有遮挡物，手腕的位置暂时无法直接测量。","研究方案利用前后帧的手腕位置和手臂关节关系，估计中间一帧的位置。虚线表示推测的轨迹。"],
    ["An RGB-D camera captures color and depth for surfaces in view.","Follow the wrist across three frames. In the middle frame an object hides it from the camera.","The proposed method uses neighboring frames and joint relationships to estimate the hidden wrist position. The dashed line shows the inferred path."]
  ],
  "ENLP_Project_Group3": [
    ["划分片段","标注实体","评估结果"],
    ["Text","Entities","Evaluate"],
    ["把示例案名中的两位当事人、连接词和年份分开，确定每个片段的边界。","A 和 B 是当事人，2025 是日期。连接词不属于任何一个实体。","在团队比较的模型中，加入回译数据的 LegalBERT 得分最高。另对 14 类实体分别检查识别效果。"],
    ["Split the sample case title into the two parties, the connector and the year.","A and B are parties, and 2025 is a date. The connector belongs to neither party’s name.","LegalBERT trained with back-translated examples scored highest among the models tested. The team also reviewed 14 entity types separately."]
  ],
  "TripWeaverAgent": [
    ["规划路线","检查约束","断点恢复"],
    ["Plan","Rules","Resume"],
    ["为图中的五个站点安排访问顺序，连线表示相邻两站之间的行程。","逐条检查生成的行程。30 个固定离线用例全部符合程序已实现的硬性约束。","图中演示在第 3 站中断后，如何保留已完成的路段，从第 3 站继续规划。"],
    ["Set the visiting order for the five stops in this example. Each line marks one leg of the trip.","All 30 fixed offline cases satisfy the hard constraints implemented in the planner.","Simulate an interruption at stop 3. Keep the completed legs and resume planning from that stop."]
  ],
  "JobPilotAgent": [
    ["材料","核对","导出"],
    ["Source","Verify","Export"],
    ["左边是原始材料，右边是简历。每条经历都保留一条能回到出处的连线。","以百分比为例，改写后逐项核对数值是否仍与原始材料一致。","把核对后的文稿交给用户确认，得到确认后再导出 Word 文档。"],
    ["Each statement on the right links to its supporting material on the left.","After editing, check the percentage in the résumé against the original source.","Ask the user to review the verified draft before exporting the approved text as a Word document."]
  ],
  "text-mining-tfidf-pipeline": [
    ["分词","提取词干","稀疏矩阵"],
    ["Clean","Stem","Matrix"],
    ["去掉标点并统一大小写。例句中保留了同一个动词的三种形式。","将 playing 和 played 归到词干 play，计算权重时只需保留一列。","每行代表一篇文档，首列是 play 的权重。蓝色表示非零值，空白位置无需存储。"],
    ["Remove punctuation and normalize case. The example retains three forms of one verb.","Reduce playing and played to the stem play, so all three forms share a column.","Each row is a document. The first column stores the weight for play. Only the nonzero weights in blue need storage."]
  ],
  "left_file_sharing": [
    ["传输","中断","续传"],
    ["Send","Interrupt","Resume"],
    ["示例文件共 12 KiB，每格代表 1 KiB。深色的五格表示接收端已经写入的部分。","写入 5 KiB 时连接中断。接收端保存下一个写入位置，即字节偏移量 5,120。","重新连接后，保留原有五格，只从断点传输剩下的七格。"],
    ["Each block is 1 KiB of a 12 KiB file. Five dark blocks have already been written.","After 5 KiB the connection drops. The receiver saves the next write position, byte offset 5,120.","After reconnecting, keep the first five blocks and send only the seven that remain."]
  ],
  "vr-survival-crafting-game": [
    ["拾取","合成","寻路"],
    ["Pick up","Craft","Navigate"],
    ["用手柄选中材料 A。拿起后，头显里的物品应随手柄移动。","把 A 和 B 两件材料放进合成区，检查头显中是否只留下合成后的物品。","蓝线表示角色通过导航网格找到的路径。检查它能否绕开中间的障碍物。"],
    ["Select material A with the controller. After pickup, the object should move with the controller in the headset.","Place A and B in the crafting zone. Check that the two materials turn into a single item.","Follow the blue path across the navigation mesh. Check that it routes around the obstacle."]
  ],
  "computer_graphics": [
    ["场景层级","纹理映射","切换视角"],
    ["Model","Texture","Camera"],
    ["把两个几何体放在同一场景下。这样既能整体移动场景，也能单独调整其中一个物体。","给表面标出纹理坐标。蓝色网格用来检查纹理在这个面上的位置。","绕物体移动相机。原本朝向镜头的网格转到侧面，仍应贴在原来的表面。"],
    ["Group two meshes under one scene so they can move together or be adjusted separately.","Map texture coordinates to a surface. A blue grid makes the alignment visible.","Move the camera around the object. The grid should stay on the same face as it shifts to the side of the view."]
  ],
  "2D_Game_Space_Fighter": [
    ["输入","转向","反馈"],
    ["Input","Turn","Feedback"],
    ["飞行器正在向右飞行。这时给出向左转弯的指令。","脚本更新机头的朝向。虚线保留转弯前的方向，便于比较。","沿新的航向追踪飞行轨迹，检查飞行器的实际移动方向是否与机头一致。"],
    ["The craft is heading right. Issue a left-turn command.","The script rotates the craft. The dashed line shows its earlier heading.","Follow the new flight path and check whether the craft moves in the direction its nose points."]
  ],
  "reservation": [
    ["选择时段","处理请求","读写记录"],
    ["Select","Process","Storage"],
    ["在课表中选中 B 教室上午 10 点的时段，界面将教室和时间一起提交。","控制器接收 B 教室 10 点的预约请求，再交给业务层处理。","业务层通过数据访问对象（DAO）读写 MySQL 中这条预约记录。"],
    ["Select room B at 10:00. The interface submits the room and time together.","The controller receives the booking for room B at 10:00 and passes it to the service.","The service uses a data access object (DAO) to read and write the booking in MySQL."]
  ],
  "Java_Data_Structure": [
    ["初始状态","入栈","出栈"],
    ["Start","Push","Pop"],
    ["栈里从下到上依次是 A、B、C。下一个能取出的元素是最上方的 C。","把 D 放到 C 上方。D 最后进入，也会最先被取出。","移除栈顶的 D，C 重新回到栈顶，下面的 A 和 B 顺序保持不变。"],
    ["The stack holds A, B and C from bottom to top. The next item available is C.","Push D above C. As the last item in, D will be the first one out.","Pop D. C returns to the top and A and B keep their order below it."]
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
        txt(76,91,t('参数量','Parameters'),muted)+txt(225,91,t('准确率','Accuracy'),muted);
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
