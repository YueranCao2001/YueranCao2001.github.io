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
        "按完整试验轨迹划分 171 组数据，留出 35 组验证多步预测效果，并在仿真中比较满足运行约束的策略。",
        "Held out 35 of 171 complete trials to validate multi-step forecasts and compared strategies under operating constraints in simulation."
      ],
      [
        "employee-attrition-prediction",
        "人员流动预测",
        "Employee attrition modeling",
        "对比多种树模型，用网格搜索检验特征组合与超参数选择对预测的影响。",
        "Compared tree ensembles and used grid search to test how feature choices and hyperparameters affect predictions."
      ],
      [
        "election-integrity-analytics",
        "异常模式分析",
        "Anomaly analysis",
        "用模拟选举数据比较无监督异常检测方法，在 Streamlit 中交互查看异常样本。",
        "Compared unsupervised detectors on synthetic election data and built a Streamlit view for inspecting flagged observations."
      ],
      [
        "DP_Final_Project",
        "隐私保护与频率估计",
        "Private frequency estimation",
        "在本地差分隐私实验中，以重复抽样估计 SFP 与 TrieHH 识别高频项的 F1 和置信区间。",
        "Estimated F1 scores and confidence intervals for SFP and TrieHH over repeated trials under local differential privacy."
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
        "参与团队的 DreamBooth 扩散模型微调实验，承担代码实现、文献调研与项目汇报。",
        "Contributed code and a literature review to a team project on DreamBooth fine-tuning and presented the work."
      ],
      [
        "cnn-approx-compression",
        "卷积网络压缩",
        "CNN compression",
        "对比 ResNet-18 与 MobileNetV2 的剪枝、微调和动态量化，分别测量精度、存储和延迟。",
        "Benchmarked pruning, fine-tuning and dynamic quantization on ResNet-18 and MobileNetV2 across accuracy, storage and latency."
      ],
      [
        "cnn-model-design-tradeoffs",
        "网络架构与参数效率",
        "Network architecture and parameter efficiency",
        "比较四种卷积网络。瓶颈结构用约 2,350 万个参数取得 99.40% 的 MNIST 准确率，接近 1.288 亿参数的 VGG 风格网络。",
        "Compared four CNNs on MNIST. A 23.5M-parameter bottleneck model reached 99.40% accuracy, close to a 128.8M-parameter VGG-style model."
      ],
      [
        "hybrid-3d-human-reconstruction",
        "动态人体重建 · 毕业设计",
        "Dynamic human reconstruction · Undergraduate thesis",
        "使用图神经网络与时序编码估计遮挡区域的运动，结合非刚性融合评估重建稳定性。公开仓库收录了研究方案。",
        "Estimated motion under occlusion with graph networks and a temporal encoder, then evaluated non-rigid fusion. The public repository contains the research proposal."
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
        "与团队分别测试 RoBERTa 和 LegalBERT 在使用与不使用回译增强时的表现，按实体类别比较四组结果。",
        "Our team tested RoBERTa and LegalBERT with and without back-translation and compared all four runs by entity type."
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
        "将可用材料和生成内容逐项关联，在导出文档前加入人工确认与 DOCX 格式检查。",
        "Linked generated content to supporting material and added human approval and DOCX validation to the export process."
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
        "用 Python 和多线程 TCP 实现文件传输，在两台 Linux 虚拟机间测试大文件、批量传输与断线恢复。",
        "Built a multithreaded TCP transfer service in Python and tested large files, batches and forced interruptions between two Linux VMs."
      ],
      [
        "vr-survival-crafting-game",
        "沉浸式交互原型",
        "Immersive interaction prototype",
        "在 Unity 中用 C# 开发 Quest 2 原型，结合物体交互、物品合成和 NavMesh 寻路。",
        "Built a Quest 2 prototype in Unity and C# with object interaction, crafting and NavMesh navigation."
      ],
      [
        "computer_graphics",
        "三维场景与视点控制",
        "3D scenes and camera control",
        "在两项 OpenGL 图形学实践中实现层级建模、纹理映射和视点切换。",
        "Implemented hierarchical modeling, texture mapping and camera controls across two OpenGL projects."
      ],
      [
        "2D_Game_Space_Fighter",
        "游戏交互与场景逻辑",
        "Gameplay and scene logic",
        "用 Unity 制作太空飞行游戏原型，在单个场景中组织玩家交互、预制体和游戏脚本。",
        "Built a Unity space game prototype, organizing player interactions, prefabs and scripts in a single scene."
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
        "通过 Java 编程实验实现常用数据结构，验证各类操作的行为。",
        "Implemented common data structures in Java and tested their operations in a series of programming labs."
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
