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
        "用未来六步的预测结果评估下一次调节。将 171 组完整试验中的 136 组用于训练，35 组留作验证。用岭回归预测趋势，ExtraTrees 估计不同调节量下的响应，再用差分进化搜索满足参数上下限和变化速率限制的方案。评估在离线环境中完成。",
        "This offline study tested whether a six-step forecast could guide the next adjustment. I held out 35 of 171 complete trials for validation. Ridge regression predicted the trend, ExtraTrees estimated the response to candidate settings, and differential evolution searched within limits on both values and rates of change."
      ],
      [
        "employee-attrition-prediction",
        "员工离职预测",
        "Employee attrition prediction",
        "用随机森林评估特征重要性，比较多种模型对员工离职的预测效果。针对 Extra Trees 做五折交叉验证和网格搜索，选择超参数。",
        "Ranked features by random forest importance and compared several models for employee attrition. Tuned Extra Trees with a grid search using five-fold cross-validation."
      ],
      [
        "election-integrity-analytics",
        "异常模式分析",
        "Anomaly analysis",
        "用孤立森林识别模拟选举数据中的异常选区，在 Streamlit 界面逐项复查异常评分和相关指标。",
        "Used Isolation Forest to flag unusual precincts in simulated election data. A Streamlit dashboard lets reviewers inspect each score and the underlying indicators."
      ],
      [
        "DP_Final_Project",
        "隐私保护与频率估计",
        "Private frequency estimation",
        "通过重复抽样比较 SFP 与 TrieHH 识别高频项的表现，用 F1 分数和置信区间衡量两种隐私保护方法的识别效果与稳定性。",
        "Compared SFP and TrieHH for identifying frequent items under differential privacy. Repeated sampling provided F1 scores and confidence intervals for both methods."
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
        "作为团队代表协调 DreamBooth 个性化图像生成实验，参与扩散模型微调、文献调研与项目汇报。",
        "As team representative, I coordinated DreamBooth experiments for personalized image generation and contributed to the fine-tuning code, literature review and project presentation."
      ],
      [
        "cnn-approx-compression",
        "卷积网络压缩",
        "CNN compression",
        "比较 ResNet-18 与 MobileNetV2 剪枝前后的分类准确率、存储开销和推理延迟。对剪枝后的 ResNet-18 另做 INT8 动态量化测试。",
        "Benchmarked accuracy, storage and latency before and after pruning ResNet-18 and MobileNetV2. A separate test measured the effect of dynamic INT8 quantization on the pruned ResNet-18."
      ],
      [
        "cnn-model-design-tradeoffs",
        "网络架构与参数效率",
        "Network architecture and parameter efficiency",
        "比较四种卷积网络的参数量与准确率。在 MNIST 上，瓶颈网络用 2,350 万个参数达到 99.40% 准确率，VGG 风格网络用 1.288 亿个参数达到 99.54%。",
        "Among four CNNs tested on MNIST, a bottleneck network achieved 99.40% accuracy with 23.5 million parameters. A VGG-style network achieved 99.54% with 128.8 million."
      ],
      [
        "hybrid-3d-human-reconstruction",
        "动态人体重建 · 毕业设计",
        "Dynamic human reconstruction · Undergraduate thesis",
        "用单台 RGB-D 相机采集的画面重建运动中的人体，以图神经网络和时序编码估计被遮挡部位的运动，结合非刚性融合研究重建稳定性。公开仓库收录了研究方案。",
        "My thesis investigated dynamic reconstruction from a single RGB-D camera. Graph neural networks and temporal encoding estimated motion under occlusion, while nonrigid fusion addressed reconstruction stability. The public repository contains the proposal."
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
        "团队在 InLegalNER 上分别测试 RoBERTa 和 LegalBERT，并比较有无回译增强的效果。加入回译增强的 LegalBERT 表现最好，实体级 F1 为 0.8613。评估还覆盖了 14 类实体各自的识别效果。",
        "The team compared RoBERTa and LegalBERT with and without back-translation on InLegalNER. LegalBERT with augmentation scored the highest entity F1 at 0.8613. The analysis covered 14 entity types."
      ],
      [
        "TripWeaverAgent",
        "多约束行程规划",
        "Travel planning under constraints",
        "分别测试行程规划、规则校验与中断恢复。在 30 个固定离线用例中，生成的行程均符合程序已实现的硬性约束。",
        "Separate tests covered planning, rule checks and recovery after interruptions. The generated itineraries met the implemented hard constraints in all 30 offline cases."
      ],
      [
        "JobPilotAgent",
        "基于证据的文档生成",
        "Evidence-grounded document generation",
        "将生成的陈述逐项关联到原始材料。用户确认后，程序核对陈述的支持状态和证据引用，再导出 DOCX 文件。",
        "Each generated claim links to its source material. After user review, the software checks support status and evidence references before exporting the DOCX file."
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
        "用 Python 开发多线程 TCP 文件传输服务。接收端重启后，从已保存的字节偏移量继续传输。在两台 Linux 虚拟机之间验证大文件传输、批量传输和中断恢复。",
        "A multithreaded Python service resumes TCP file transfers from a saved byte offset after the receiver restarts. Tests between two Linux virtual machines covered large files, directories and interrupted transfers."
      ],
      [
        "vr-survival-crafting-game",
        "沉浸式交互原型",
        "Immersive interaction prototype",
        "用 Unity 和 C# 开发 Quest 2 原型，实现物品操作、合成和 NavMesh 寻路，并在头显中逐项测试交互反馈。",
        "I built a Quest 2 prototype in Unity and C# and tested object interactions, crafting and NavMesh navigation in the headset."
      ],
      [
        "computer_graphics",
        "三维场景与视点控制",
        "3D scenes and camera control",
        "用 OpenGL 制作二维交互贺卡和三维场景。三维场景结合层级建模与纹理映射，支持旋转和缩放，便于从不同角度观察物体之间的空间关系。",
        "Built an interactive 2D greeting card and a 3D scene in OpenGL. The 3D scene combines hierarchical modeling and texture mapping with rotation and zoom controls."
      ],
      [
        "2D_Game_Space_Fighter",
        "游戏交互与场景逻辑",
        "Gameplay and scene logic",
        "用 Unity 制作太空飞行游戏原型，通过预制体与脚本实现飞行控制和场景反馈。",
        "A Unity spaceflight prototype uses prefabs and scripts to connect flight controls to the scene’s response."
      ],
      [
        "reservation",
        "资源预约系统",
        "Resource booking system",
        "用 Java MVC 和 DAO 分离界面、业务逻辑与数据访问层，按第三范式设计教室预约系统的 MySQL 数据库。",
        "The Java application separates presentation, business logic and data access using MVC and DAOs. The MySQL schema for classroom reservations follows third normal form."
      ],
      [
        "Java_Data_Structure",
        "数据结构实现",
        "Data structures in Java",
        "用 Java 实现常用数据结构，通过编程实验跟踪每次操作前后的状态变化，检查实现是否符合预期。",
        "Java implementations of common data structures include exercises that trace how each operation changes the stored state."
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
