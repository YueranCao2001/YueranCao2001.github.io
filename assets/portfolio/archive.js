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

export function archive(t){
  const total=groups.reduce((a,g)=>a+g[1].length,0);
  return `<section class="home-section archive" id="project-archive" translate="no" aria-labelledby="project-index">
    <div class="section-heading"><h2 id="project-index">${t('项目索引','Project index')}</h2>
    <span class="folio-index">${total} ${t('个补充项目','additional projects')}</span></div>
    ${groups.map(([[zh,en],rows,id],i)=>`<details${id?' id="'+id+'"':''} ${i===0?'open':''}>
      <summary><span>${t(zh,en)}</span><small>${String(rows.length).padStart(2,'0')}</small></summary>
      <ul>${rows.map(([repo,z,e,desc,enDesc])=>`<li><a target="_blank" rel="noopener noreferrer" href="https://github.com/YueranCao2001/${repo}"><strong>${t(z,e)}</strong><span>${t(desc,enDesc)}</span><i aria-hidden="true">↗</i></a></li>`).join('')}</ul>
    </details>`).join('')}
  </section>`
}
