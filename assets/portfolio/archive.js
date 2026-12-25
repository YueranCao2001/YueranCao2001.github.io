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
        "171 组完整试验中，136 组训练、35 组验证。岭回归预测未来六步，ExtraTrees 估计控制响应，差分进化在取值和变化速率约束内搜索候选方案。结果仅来自离线实验。",
        "Split 171 complete trials into 136 for training and 35 for validation. Ridge regression predicted six steps ahead. An ExtraTrees surrogate and differential evolution supported an offline search with bounds on settings and rates of change."
      ],
      [
        "employee-attrition-prediction",
        "人员流动预测",
        "Employee attrition modeling",
        "比较不同树模型，用网格搜索检验特征组合与超参数对人员流动预测的影响。",
        "Compared tree ensembles and used grid search to test how feature selection and hyperparameters affected attrition forecasts."
      ],
      [
        "election-integrity-analytics",
        "异常模式分析",
        "Anomaly analysis",
        "对照多种无监督方法在模拟选举数据上标出的异常样本，搭建 Streamlit 界面供逐条复查。",
        "Compared unsupervised detectors on simulated election data and built a Streamlit interface for reviewing flagged observations."
      ],
      [
        "DP_Final_Project",
        "隐私保护与频率估计",
        "Private frequency estimation",
        "在本地差分隐私设定下，反复抽样比较 SFP 与 TrieHH 识别高频项的表现，报告 F1 与置信区间。",
        "Compared SFP and TrieHH on frequent-item discovery under local differential privacy, reporting F1 and confidence intervals across repeated samples."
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
        "作为团队代表协调 DreamBooth 个性化图像生成实验，参与扩散模型微调代码实现、文献调研与项目汇报。",
        "Coordinated a team study of personalized image generation with DreamBooth. Contributed fine-tuning code, reviewed prior work and presented the project."
      ],
      [
        "cnn-approx-compression",
        "卷积网络压缩",
        "CNN compression",
        "对 ResNet-18 和 MobileNetV2 分别进行剪枝、微调和动态量化，对照分类精度、存储与实测延迟。",
        "Benchmarked pruning, fine-tuning and dynamic quantization on ResNet-18 and MobileNetV2, measuring accuracy, storage and latency separately."
      ],
      [
        "cnn-model-design-tradeoffs",
        "网络架构与参数效率",
        "Network architecture and parameter efficiency",
        "对照四种卷积网络。MNIST 上，瓶颈网络用 2,350 万个参数达到 99.40% 准确率，VGG 风格网络用 1.288 亿个参数达到 99.54%。",
        "Compared four CNNs on MNIST. The bottleneck network reached 99.40% accuracy with 23.5M parameters, close to the VGG-style model’s 99.54% with 128.8M."
      ],
      [
        "hybrid-3d-human-reconstruction",
        "动态人体重建 · 毕业设计",
        "Dynamic human reconstruction · Undergraduate thesis",
        "基于单视角 RGB-D 数据，用图神经网络和时序编码估计遮挡区域的运动，结合非刚性融合研究重建稳定性。公开仓库收录研究方案。",
        "Studied reconstruction from one RGB-D camera using graph neural networks, temporal encoding and nonrigid fusion to estimate motion under occlusion. The repository contains the research proposal."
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
        "团队在 InLegalNER 上比较 RoBERTa、LegalBERT 和回译增强的四种组合。LegalBERT 加回译的实体 F1 最高，达到 0.8613。另按 14 类实体复查差异。",
        "The team compared RoBERTa and LegalBERT with and without back-translation on InLegalNER. LegalBERT with augmentation scored the highest entity F1 at 0.8613. The analysis covered 14 entity types."
      ],
      [
        "TripWeaverAgent",
        "多约束规划",
        "Constraint-based planning",
        "分别测试规划、规则校验和中断恢复。30 个固定离线用例的结果均满足已实现的硬约束。",
        "Tested planning, rule checks and recovery independently. All 30 fixed offline cases satisfied the hard constraints in the implementation."
      ],
      [
        "JobPilotAgent",
        "基于证据的文档生成",
        "Evidence-grounded document generation",
        "为生成内容保留逐项可查的材料依据。导出 DOCX 前先请使用者确认内容，再校验文件格式。",
        "Linked generated claims to supporting material and added human review and DOCX checks before export."
      ],
      [
        "text-mining-tfidf-pipeline",
        "文本挖掘与稀疏表示",
        "Text mining and sparse representations",
        "搭建可复用的文本处理流程，清洗数据、提取词干并导出 TF-IDF 稀疏矩阵。",
        "Built a reusable pipeline for text cleaning, stemming and sparse TF-IDF feature export."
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
        "用 Python 实现多线程 TCP 协议。接收端重启后按已保存的字节偏移量续传，在两台 Linux 虚拟机上验证大文件、批量传输和中断恢复。",
        "Implemented a multithreaded TCP service in Python that resumes at the saved byte offset after a receiver restart. Two Linux VMs tested large files, batches and interrupted transfers."
      ],
      [
        "vr-survival-crafting-game",
        "沉浸式交互原型",
        "Immersive interaction prototype",
        "在 Unity 中用 C# 开发 Quest 2 原型，结合物体交互、物品合成和 NavMesh 寻路，在头显中检查操作反馈。",
        "Developed a Quest 2 prototype in Unity and C# to test object interaction, crafting and NavMesh navigation in a headset."
      ],
      [
        "computer_graphics",
        "三维场景与视点控制",
        "3D scenes and camera control",
        "在两个 OpenGL 项目中搭建层级场景，结合纹理映射和视点切换检查物体之间的空间关系。",
        "Built hierarchical scenes in two OpenGL projects, using texture mapping and camera controls to explore spatial relationships."
      ],
      [
        "2D_Game_Space_Fighter",
        "游戏交互与场景逻辑",
        "Gameplay and scene logic",
        "用 Unity 制作太空飞行游戏原型，以预制体和脚本组织单场景内的玩家操作与游戏反馈。",
        "Built a Unity spaceflight prototype using prefabs and scripts to connect player input to events in a single scene."
      ],
      [
        "reservation",
        "资源预约系统",
        "Resource booking system",
        "用 Java MVC 和 DAO 分离界面与数据访问逻辑，按第三范式设计 MySQL 教室预约数据库。",
        "Separated the interface from data access with Java MVC and DAO, and designed a MySQL schema in third normal form for classroom bookings."
      ],
      [
        "Java_Data_Structure",
        "数据结构实现",
        "Data structures in Java",
        "用 Java 实现常用数据结构，通过编程实验检查不同操作对结构状态的影响。",
        "Implemented common data structures in Java and tested how each operation changed their state."
      ]
    ]
  ]
];

export function archive(t){
  const total=groups.reduce((a,g)=>a+g[1].length,0);
  return `<section class="home-section archive" id="project-archive" translate="no" aria-labelledby="project-index">
    <div class="section-heading"><h2 id="project-index">${t('项目索引','Project index')}</h2>
    <span class="folio-index">${total} ${t('个补充项目','additional projects')}</span></div>
    ${groups.map(([[zh,en],rows],i)=>`<details ${i===0?'open':''}>
      <summary><span>${t(zh,en)}</span><small>${String(rows.length).padStart(2,'0')}</small></summary>
      <ul>${rows.map(([repo,z,e,desc,enDesc])=>`<li><a target="_blank" rel="noopener noreferrer" href="https://github.com/YueranCao2001/${repo}"><strong>${t(z,e)}</strong><span>${t(desc,enDesc)}</span><i aria-hidden="true">↗</i></a></li>`).join('')}</ul>
    </details>`).join('')}
  </section>`
}
