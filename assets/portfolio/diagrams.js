import {relatedStudy} from './archive.js?v=prism-51';
import {plot,replay,dispose} from './ink.js?v=prism-49';
// Each entry pairs the current drawing with a title and interpretation.
// The fifth state explores an alternative outcome or comparison.
function examples(t){
  return {
    workspace: {compare:t(...["模拟计算期间改版","Change the design mid-run"]), steps:[
      t(...[["从设计要求定位可修改的参数","工作台把自然语言要求对应到规范原文和模型参数。工程师指定按规范 A 调整型材宽度，大模型定位到 120 mm 的条款，在草图上标出变更位置。其余截面尺寸保持不变，供提交前逐项核对。"],["Link design requirements to model parameters","The workspace connects a request to its source and the geometry it affects. For a change in section width, the LLM finds the 120 mm requirement in specification A and identifies the dimension on the sketch. The engineer can check which dimensions must stay fixed."]]),
      t(...[["换算计量单位，识别规范冲突","第二份规范要求宽度为 0.14 m，换算成 140 mm 后，与规范 A 仍相差 20 mm。工作台在同一张草图上标出差异，暂停建模。工程师核实适用范围，选定规范 A，任务记录保留这次选择，便于后续复查。"],["Resolve conflicting specifications","A second source specifies 0.14 m. Converting to millimeters reveals a 20 mm discrepancy. The workspace shows both widths on one sketch and pauses modeling. The engineer checks which specification applies, and the job records the decision to use A."]]),
      t(...[["恢复长任务的进度推送","设计版本 R1 与已确认的参数一起提交，后台计算独立于浏览器会话。模拟浏览器在收到第一条更新后断线。重连时，服务端根据最后收到的事件编号补发第 2、3 条更新，无需重新计算。"],["Resume a running job after a disconnect","The approved parameters travel with revision R1. Computation runs independently of the browser session. Simulate a disconnect after the first update. On reconnect, the server uses the last event ID to replay updates 2 and 3 without launching a second job."]]),
      t(...[["提交结果前核对版本与执行权限","进程 A 交回按 R1 计算的模型。当前设计仍是 R1，任务也归 A 执行，服务端接受结果。分别切换设计版本和任务归属，可以观察系统如何识别过期结果和失去提交权限的进程。"],["Check the revision and job owner before saving","Worker A returns geometry for R1. The design still matches R1 and A still owns the job, so the write succeeds. Change the design or transfer the job to see how the service checks for stale inputs and expired write authority independently."]]),
      t(...[["阻止旧计算结果覆盖新设计","计算期间，工程师将宽度改为 150 mm，保存为 R2。即使进程 A 仍有提交权限，它按 R1 生成的 120 mm 模型也已过期。服务端拒绝写入，下一次计算以 R2 的参数为准。"],["Protect a newer design from stale results","While the job runs, the engineer saves a width of 150 mm as R2. Worker A still owns the job, but its 120 mm model is based on R1. The service rejects the write and preserves the R2 inputs for the next calculation."]])
    ]},
    generation: {compare:t(...["移除间隙要求","Omit the clearance"]), steps:[
      t(...[["将自然语言要求转成计算约束","“保留这根轴，单侧间隙调到 1 mm，更新模型和图纸。”大模型把要求拆成可核对的输入和待求量。轴径取自现有零件，间隙来自工程师的要求，孔径由求解器计算。"],["Translate a request into engineering constraints","“Keep the shaft, allow 1 mm of clearance on each side, and update the model and drawing.” The LLM separates inputs from unknowns. The part supplies the shaft diameter, the engineer specifies clearance and the solver determines the bore."]]),
      t(...[["按数据依赖组织工具调用","读取轴径与提取间隙要求可以并行。两项输入齐备后才能求解，孔径通过校验后才能建模，制图又依赖更新后的零件。沿这组依赖关系，可以判断参数变化后哪些结果需要重新生成。"],["Schedule tool calls by dependency","Reading the part and extracting the clearance can run in parallel. The solver needs both inputs, modeling requires a verified diameter and the drawing depends on the updated part. The same dependency graph identifies which outputs a change invalidates."]]),
      t(...[["验证计算结果与变更授权","接入能改写工程文件的工具时，参数正确和操作获准是两项独立条件。24 mm 的轴与 26 mm 的孔恰好留出 1 mm 单侧间隙。切换孔径或授权状态，观察工作台何时要求重新求解，何时等待工程师确认。"],["Validate tool arguments and approval","Before a tool can modify a design, its arguments must satisfy the geometry and an engineer must approve the change. A 26 mm bore around a 24 mm shaft leaves 1 mm per side. Vary the diameter or approval to test each check."]]),
      t(...[["从导出模型复核计算与图纸","工具返回成功后，重新打开导出模型，在剖面上独立量取孔径。测量值、求解结果和图纸标注均为 26 mm。沿计算、建模和出图三个环节比对，可以定位参数传递或文件导出引入的偏差。"],["Check exported geometry against the calculation and drawing","After the tool finishes, reopen the exported part and measure the bore in section. The measurement, solver result and drawing all read 26 mm. Comparing these outputs helps isolate discrepancies introduced during parameter transfer, modeling or export."]]),
      t(...[["输入不完整时暂停依赖任务","仅凭 24 mm 的轴径无法确定配合要求。工作台保留已核实的尺寸，向工程师追问目标间隙。所有依赖该数值的求解、建模与制图任务都要等到要求明确后才能继续。"],["Hold dependent tasks when inputs are missing","The 24 mm shaft diameter alone cannot determine the fit. The workspace retains the verified dimension and asks the engineer for the target clearance. Sizing, modeling and drawing all wait for the missing value."]])
    ]},
    retrieval: {compare:t(...["查看 11 题的差异","Review the 11 cases"]), steps:[
      t(...[["将检索结果定位到原始页面","扫描文档中的适用条件可能写在正文、表格或脚注中。我把识别内容与页面位置关联，对识别不确定的区域做视觉复核。检索时按访问权限筛选结果，让使用者能从引文直接回到原页核对。"],["Trace search results to the original page","Conditions may appear in prose, tables or footnotes. I link extracted content to page coordinates and use a vision model to recheck uncertain regions. Search respects access permissions and keeps each citation linked to the original page."]]),
      t(...[["按适用条件和生效时间补齐证据","查到例外条款后，还要找到它引用的基础规则，确认事发时哪一版有效。检索可以改写问句、补充关联条款，最终回答则需保留每项判断所依据的原文、版本和位置。"],["Retrieve the rule, its exceptions and the applicable revision","An exception refers to a base rule that may have changed over time. Retrieve both passages and check which revision was in force on the relevant date. Query expansion can improve coverage while citations preserve the wording, revision and location of each source."]]),
      t(...[["分离证据提取与规则计算","在独立的合成文档实验中，两套流程使用相同的问题、原文和模型。一套直接生成答案和引用，另一套让模型提取有依据的日期与来源类型，再由程序判定版本、计算期限并核验引文。关键日期缺失时须说明原因。"],["Separate evidence extraction from rule evaluation","A synthetic study held the model, questions and passages fixed. One pipeline generated answers and citations directly. The other extracted supported dates and source types, then used code to select revisions, compute deadlines and verify citations. Missing dates required an explanation."]]),
      t(...[["用成对问句评估回答与引用","12 个问题各有两种问法。评审模型逐题检查答复完整性、必要引文和证据不足时的拒答理由。直接生成通过 13 题，结构化流程通过全部 24 题。两套流程的提示词和后处理也有差异，结果反映整套流程的表现。"],["Evaluate answers and citations across paraphrases","A model judge checked completeness, required citations and reasons for abstaining on two phrasings of 12 questions. Direct generation passed 13 of 24 cases. The structured pipeline passed all 24. Prompts and postprocessing also differed, so the comparison covers entire pipelines."]]),
      t(...[["按误差来源组织回归测试","在评审结果不同的 11 题中，8 题涉及日期和版本，2 题需要同时引用规则与例外，1 题缺少有效日期。按原因保留样例，后续调整检索、提示词或模型时，就能逐类检查哪些判断受到影响。"],["Build regression tests around failure modes","Of the 11 cases with different outcomes, eight involved dates and revisions, two required both the rule and its exception, and one lacked a valid date. Grouping them by cause reveals which decisions change after a retrieval, prompt or model update."]])
    ]},
    vision: {compare:t(...["改看前五名","Show top-five results"]), steps:[
      t(...[["对齐视频帧与文本标注","相邻手术阶段常出现相同的器械，模型需要结合画面细节区分阶段。在 SurgClip 中，我按时间戳关联视频帧和人工标注。模型只接收画面和七条候选描述，人工标注留作评估。这一帧的正确描述为 D。"],["Align video frames with text annotations","Adjacent surgical phases often feature the same instruments. In SurgClip, I matched surgical frames to annotations by timestamp. The model sees only the frame and seven descriptions. The annotation supplies the reference for evaluation, D in this example."]]),
      t(...[["比较领域适配前后的图文排序","保留 CLIP 的图像和文本编码器，训练轻量适配器调整特征表示。两版模型使用同一帧和同一组描述，对归一化向量计算余弦相似度。逐帧比较排名，可以定位哪些类别从适配中受益。"],["Compare rankings after domain adaptation","I kept the CLIP encoders and trained a lightweight adapter. Both versions rank the same descriptions for the same frame by cosine similarity between normalized embeddings. Comparing ranks frame by frame reveals which classes benefit from adaptation."]]),
      t(...[["区分首选错误和候选遗漏","B 排在首位，正确描述 D 排第三。只返回一项时判断错误，保留五项时复核人仍能找到 D。调整候选数量，观察正确答案从第几项开始出现，以及复核人需要查看多少条结果。"],["Distinguish a wrong first choice from a missed candidate","B ranks first and the correct description D ranks third. A single prediction misses D, while a reviewer with five candidates can find it. Adjust the shortlist to see how many results a reviewer needs to inspect."]]),
      t(...[["评估首选结果的准确率","在完整索引的 184,578 帧中，正确描述排在首位的比例从 17.77% 升至 51.55%。这 33.78 个百分点的提升反映领域适配在该索引上的效果。由于索引包含训练帧，新视频上的表现仍需独立评估。"],["Measure first-choice accuracy on the full index","Across 184,578 frames, adaptation raised Top-1 accuracy from 17.77% to 51.55%, a gain of 33.78 percentage points. This index includes training frames. Performance on unseen videos requires a separate evaluation."]]),
      t(...[["评估候选列表的覆盖率","固定保留七条描述中的前五条，适配前后的覆盖率分别为 83.96% 和 96.18%。适配后仍有 3.82% 的帧需要到列表外寻找答案。决定复核界面展示多少结果时，要同时权衡漏检率和人工阅读量。"],["Measure shortlist coverage","With the shortlist fixed at five of seven descriptions, adaptation raises coverage from 83.96% to 96.18%. For 3.82% of frames, reviewers still need to look beyond the shortlist. Its length determines both the miss rate and the review workload."]])
    ]},
    efficiency: {compare:t(...["并排比较部署代价","Compare the trade-offs"]), steps:[
      t(...[["固定模型主干，单独评估适配器量化","量化能否改善部署表现，取决于瓶颈所在。我固定 CLIP 主干、评估索引和候选描述，比较同一适配器的 FP32 与动态 INT8 版本，分别测量文件大小、检索质量和单次 CPU 调用耗时。"],["Isolate the effect of quantization","The value of quantization depends on the bottleneck. I held the CLIP backbone, index and descriptions fixed and compared FP32 and dynamic INT8 versions of one adapter. I measured file size, retrieval quality and CPU time per call separately."]]),
      t(...[["估算适配器压缩对安装体积的影响","FP32 适配器文件为 2.006 MiB，INT8 为 0.507 MiB，每份节省约 1.5 MiB。未量化的主干大小不变。估算实际分发体积时，还要考虑随应用交付的适配器数量和其他组件所占空间。"],["Estimate how adapter compression affects package size","The adapter shrinks from 2.006 MiB to 0.507 MiB, saving about 1.5 MiB per copy. The backbone stays the same size. Overall savings depend on how many adapters ship with the application and how much space other components occupy."]]),
      t(...[["按使用方式衡量精度损失","在同一索引上，Top-1 从 51.55% 降至 51.03%，Top-5 从 96.18% 降至 95.75%。用于自动判定时，首选准确率下降了 0.52 个百分点。用于人工复核时，前五覆盖率下降了 0.43 个百分点。该索引包含训练帧。"],["Assess accuracy loss for each use case","On the same index, including training frames, Top-1 fell from 51.55% to 51.03% and Top-5 from 96.18% to 95.75%. For automated decisions the loss is 0.52 percentage points. For reviewers using five results, coverage falls by 0.43 percentage points."]]),
      t(...[["测量适配器的单次调用延迟","在同一台 CPU 上，FP32 适配器单次调用耗时 0.0474 ms，INT8 为 0.1605 ms，约为前者的 3.39 倍。量化节省了存储空间，却增加了这一步的耗时。判断用户等待时间还需计入图像编码与检索。"],["Measure latency per adapter call","On this CPU, one adapter call took 0.0474 ms in FP32 and 0.1605 ms in INT8, about 3.39 times as long. Quantization reduced storage and increased latency here. User-facing timing also needs to include image encoding and search."]]),
      t(...[["按目标设备选择部署精度","存储预算紧张时，INT8 能减小安装体积。在这台 CPU 上，FP32 的调用耗时更短，首选准确率也更高。迁移到其他硬件时，需要在目标环境重新计时，再按检索质量要求取舍。"],["Choose precision for the target device","INT8 fits a tighter storage budget. On this CPU, FP32 delivers faster calls and higher first-choice accuracy. For another processor, repeat the benchmark on the target hardware and weigh the results against the required retrieval quality."]])
    ]},
    alignment: {compare:t(...["推进到 11:00","Advance to 11:00"]), steps:[
      t(...[["区分事件发生时间与数据可用时间","采样发生在 09:00，报告到 11:00 才送达。分析生产过程时，化验值对应 09:00 的工况。回放预测时，系统从 11:00 起才能使用这个值。我在数据模型中同时保留两类时间，支持过程追溯与历史回测。"],["Distinguish event time from data availability","A 09:00 sample describes conditions at collection, but its result reaches the system at 11:00. I store both timestamps so process analysis can trace the value to its source and a backtest can determine when it first became available."]]),
      t(...[["按采样周期识别重复与缺测","仪表 A 每 15 分钟采样，B 每 30 分钟采样。按各自的周期检查，B 在 09:30 有两条记录，10:30 缺了一条。若直接求均值，重复时刻会获得双倍权重。我保留原始记录，分别标记重复与缺测。"],["Detect duplicate and missing observations","Meter A samples every 15 minutes and B every 30. Checking each against its schedule reveals two records for B at 09:30 and none at 10:30. A simple average would count one slot twice. I retain the raw readings and flag each issue separately."]]),
      t(...[["对齐不同采样频率的信号","先核实 09:30 两条记录来自同一次采样，只计入一次。10:30 的缺测保留为空。化验结果关联到 09:00 的样品，并从 11:00 起参与计算。这样既能联合分析多路信号，也能追溯每条记录的来源。"],["Align sources with different sampling rates","The duplicate records at 09:30 describe one observation and count once. The 10:30 gap remains empty. The lab result links back to its 09:00 sample and enters calculations at 11:00. The aligned timeline retains the origin of each value."]]),
      t(...[["重建预测时点的特征窗口","将回放时钟停在 10:00，已经送达的仪表记录可以参与特征计算，09:00 的样品仍在等待报告。若只按采样时间关联数据，回测就会比现场提前一小时看到结果，模型评估也会受到影响。"],["Reconstruct the feature window at prediction time","At 10:00, features can use meter readings already received. The 09:00 sample still awaits its report. Joining by sample time alone would give the backtest an hour of advance information that the live model could never use."]]),
      t(...[["检验补录数据是否改变历史输入","时钟推进到 11:00，新预测可以使用刚送达的报告。此时重建 10:00 的输入，仍应排除这份报告。将两次查询纳入同一回归测试，可以发现数据补录、特征重算或关联规则变更引入的时间泄漏。"],["Test for leakage after a backfill","At 11:00, a new forecast can use the report. Reconstructing the 10:00 inputs must still exclude it. Running both queries in one regression test exposes leakage introduced by backfills, feature rebuilds and changes to join logic."]])
    ]},
    forecast: {compare:t(...["与基线比较","Compare with baseline"]), steps:[
      t(...[["按预测目标划分训练与验证数据","为评估未来时段或新批次上的表现，我先留出连续时段或完整批次作为验证集，再核对训练窗口中每个预测目标的时间。图中只要八个目标有一个跨入验证段，就排除整个训练窗口。"],["Split training and validation data by target time","I hold out continuous periods or entire batches to test performance on later observations. Each training window must keep all its targets on the training side of the boundary. Here, even one of eight targets crossing the cutoff disqualifies the window."]]),
      t(...[["用历史信号刻画响应滞后","图中的输入信号先上升，过程读数随后才变化。滞后特征记录变化从何时开始，滚动统计量概括各路信号近期的水平与波动。构造这些特征时，只使用预测起点已经收到的读数。"],["Model delayed responses across signals","The input rises before the process reading follows. Lagged features capture when the change began. Rolling statistics summarize the recent level and variability of each signal. Every feature uses only readings available at the forecast origin."]]),
      t(...[["从同一时点比较多个预测步长","模型预测信号将在第 5 步达到峰值。作为参照，基线把最近一次读数保持八步不变。两条曲线从相同信息出发，待实测值到齐后，便能逐步判断在哪些时间范围内使用模型更有价值。"],["Compare forecasts from a common starting point","The model predicts a peak at step five. A persistence baseline carries the last reading forward for eight steps. Both start with the same information. Comparing each with subsequent observations shows how far ahead the model adds value."]]),
      t(...[["定位峰值与趋势转向的偏差","实测信号在第 3 步见顶，预测峰值则出现在第 5 步。其间实测已经下降，预测仍在上升。调整预测步长，对照模型和基线的误差，可以定位哪些时段的趋势偏差可能影响调节方向。"],["Locate errors around a turning point","The observed signal peaks at step three. The forecast keeps rising until step five. For two steps the trends point in opposite directions. Adjust the horizon to compare errors and identify where a decision based on the predicted trend could go wrong."]]),
      t(...[["按决策所需的提前量比较误差","前四步中，模型的平均绝对误差为 7，基线为 23。后四步则分别为 22.75 和 5。这组示例中，两者的优势随预测步长反转。选模时需按实际决策所需的提前量，在更多批次中验证差异。"],["Compare errors at the lead time a decision requires","Mean absolute error over steps 1–4 is 7 for the model and 23 for persistence. Over steps 5–8 it is 22.75 and 5. The preferred method reverses on this trace. Model selection needs evidence across batches at the lead time the operation requires."]])
    ]},
    decisions: {compare:t(...["收紧风险上限","Tighten the limit"]), steps:[
      t(...[["建立风险与成本的帕累托前沿","我用差分进化搜索候选参数，保留帕累托前沿上的方案。在制造质量优化示例中，横轴代表调节成本，纵轴代表质量风险。从 A 到 F，继续降低风险就要付出更高的调节成本。"],["Map the trade-off between risk and cost","I use differential evolution to search for operating settings and retain the Pareto frontier. In this quality example, the horizontal axis shows adjustment cost and the vertical axis shows risk. Moving from A to F reduces risk at an increasing total cost."]]),
      t(...[["在约束内选择最低成本方案","风险指数上限为 55 时，A、B 虽然成本较低，却都超限。可行方案中，C 的成本指数最低，为 24。它的风险指数为 48，距上限还有 7 点。下一步要检验这部分余量能否承受工况变化。"],["Find the least-cost feasible plan","At a risk limit of 55, the two cheapest plans, A and B, are infeasible. C is the least expensive remaining option at a cost index of 24. Its risk of 48 leaves seven points of headroom. Will that margin survive a disturbance?"]]),
      t(...[["固定参数，模拟工况扰动","对六套候选参数施加相同的工况扰动。空心点表示原始估计，实心点表示扰动后的结果。C 的风险指数从 48 升至 61，超出上限 6 点。原来的成本最优方案失效，需要重新筛选。"],["Test each candidate under the same disturbance","Hold the settings fixed and apply the same disturbance to each candidate. Hollow markers show the original risk estimates and solid markers show the new ones. C rises from 48 to 61, six points above the limit. The original least-cost choice is no longer feasible."]]),
      t(...[["根据风险余量重新选择方案","扰动后，D、E、F 的风险指数仍低于 55。其中 D 的成本指数最低，比原方案 C 高 6 点。风险指数为 45，留有 10 点余量。调整风险上限，观察哪些候选方案退出，以及最低可行成本如何变化。"],["Reassess the options as risk margins change","After the disturbance, D, E and F remain below 55. D has the lowest cost, six index points above the original choice C. Its risk of 45 leaves ten points of headroom. Vary the limit to see when the lowest-cost feasible option changes."]]),
      t(...[["量化收紧约束的成本","保持扰动不变，风险上限从 55 降至 25。D 和 E 退出，只剩 F，最低可行成本指数从 30 升至 42。增加的 12 点是当前候选集下的代价，可据此判断是否值得扩大参数搜索范围。"],["Quantify the cost of a tighter constraint","With the same disturbance, reducing the risk limit from 55 to 25 eliminates D and E. Only F qualifies, raising the minimum cost index from 30 to 42. That twelve-point premium applies to these candidates and can justify a wider search."]])
    ]},
    assembly: {compare:t(...["缩小孔径至 22 mm","Set bore to 22 mm"]), steps:[
      t(...[["从功能要求确定装配基准","在参数化装配中，正确定位的零件也可能无法滑动。沿共同轴线展开轴和套筒，可以看到两个配合面。图中孔径和轴径均为 24 mm，公称间隙为零。要为滑动留出空间，需调整孔径，保持轴径和轴线不变。"],["Identify the mating surfaces and assembly datum","An assembly can satisfy its positional constraints and still fail to slide. Separating the shaft and sleeve along their shared axis reveals a 24 mm shaft in a 24 mm bore with zero nominal clearance. The change must preserve the shaft and axis."]]),
      t(...[["调整目标参数，核对关联约束","将孔径从 24 mm 改为 26 mm，在相同比例和定位基准下对照两张端视图。检查轴心、轴的外轮廓和套筒内壁，可以确认孔径变化是否通过关联约束意外带动了其他零件。"],["Check how a parameter change propagates","Increase the bore from 24 to 26 mm. Both end views share a scale and datum. Comparing the centerline, shaft profile and sleeve wall reveals whether the updated dimension moved or resized another part through an assembly constraint."]]),
      t(...[["用极限尺寸校核间隙范围","孔径 26 mm、轴径 24 mm，同轴时单侧间隙为 1 mm。示例中，孔径允许偏差为 ±0.2 mm，轴径为 ±0.1 mm。切换尺寸组合，分别检查最小滑动间隙与最大径向游隙。"],["Evaluate clearance at the tolerance limits","A 26 mm bore around a 24 mm shaft leaves 1 mm per side when the axes coincide. Allow ±0.2 mm on the bore and ±0.1 mm on the shaft. Switch between the extreme combinations to check the smallest working gap and the greatest play."]]),
      t(...[["从剖视图复核设计变更","沿端视图中的 A–A 线剖开装配体。纵剖面上，套筒孔径应更新为 26 mm，轴径仍为 24 mm。将变更项和固定项一并核对，有助于识别图纸标注过期和关联件被意外修改的问题。"],["Verify changed and fixed dimensions in section","Section A–A cuts through the assembly axis. The sleeve bore should now read 26 mm and the shaft should still read 24 mm. Checking both dimensions exposes outdated drawing annotations and unintended edits to related parts."]]),
      t(...[["识别尺寸变化引起的装配干涉","将孔径缩至 22 mm，轴径仍为 24 mm。单侧间隙变为 −1 mm，剖面高亮处出现材料重叠。模型可以完成重建，但零件已经发生干涉，无法满足自由滑动的要求。"],["Detect interference after regeneration","A 22 mm bore around the same 24 mm shaft gives a signed clearance of −1 mm. The highlighted band shows overlapping material. The model regenerates successfully, yet interference prevents the intended sliding motion."]])
    ]},
    graphics: {compare:t(...["检查上方净空","Check headroom"]), steps:[
      t(...[["从空间布局确定检修约束","评估设备布置时，除了安装位置，还要考虑部件如何拆出和运走。以中间机组为例，屋面和立柱限定可用空间，也遮住部分通道。需要从同一模型中量取两侧通道净宽和上方拆卸净空。"],["Define the space needed for maintenance","Layout reviews need to account for removal and transport as well as installation. The roof and columns define the available space and obscure parts of the route. For the middle unit, both aisle widths and overhead clearance must come from the same model."]]),
      t(...[["分层查看设备与通行路径","隐藏厂房外壳，保留每台设备的原始坐标和朝向。此时可以看清 02 号机组两侧的通道。斜视图适合辨认设备与路线，比较净宽还需固定测量位置，消除视角和遮挡造成的误判。"],["Isolate equipment and access routes","Hide the building shell while preserving equipment positions and orientations. The oblique view reveals an aisle on each side of unit 02. Comparing their widths requires a common measurement plane to remove ambiguity from perspective and occlusion."]]),
      t(...[["将剖切面固定在模型坐标中","俯视图中的 A–A 线穿过三台设备，沿线提取外轮廓与底座边界，两条通道便有了共同的测量基准。切换视角或恢复建筑图层后，仍可在相同位置复核尺寸。"],["Anchor the section plane in model coordinates","In plan view, line A–A crosses all three units. Extracting their profiles and base edges along this line gives both aisles a common measurement reference. The same points remain available when reviewers rotate the view or restore building layers."]]),
      t(...[["比较路径净宽与运输需求","在 A–A 剖面上，02 与 03 号机组之间的右侧通道净宽约为左侧的 2.1 倍，值得优先评估。确定整条路线能否通行，还要把部件外形与沿途最窄处、转弯所需空间逐段对照。"],["Compare clear widths against transport needs","At A–A, the aisle between units 02 and 03 is about 2.1 times as wide as the left aisle. It is the first route to investigate. Confirming passage requires checking the part envelope against each bottleneck and the space needed to turn."]]),
      t(...[["核对垂直行程与上方净空","保持剖切面不变，恢复屋面结构。02 号机组上方的净空最小。部件必须先抬升到能够横移的高度，因此还要比较所需拆卸行程与梁底净空，才能判断这条路径是否可用。"],["Check vertical travel against overhead clearance","Restoring the roof at the same section shows the least headroom above unit 02. The part must rise before it can move sideways. Compare the required lift with clearance under the lowest beam to determine whether removal is possible."]])
    ]},
    systems: {compare:t(...["改为退回申请","Return for revision"]), steps:[
      t(...[["在权限范围内合并并发查询","交班时，多名用户可能同时查看同一批生产数据。图中两人拥有相同的查看权限，第二个请求到达时首个查询仍在执行。后端复用这次数据库查询的结果，两个浏览器都显示设备读数 68。"],["Coalesce concurrent reads within an access scope","At shift change, two users with identical access open the same batch. The second request reaches the API while the first database query is still running. Both dashboards receive the device reading of 68 from a single query."]]),
      t(...[["保留签字原件，提交更正申请","设备日志显示 68，已签记录却写成 86。前端将设备日志和签字记录并排显示，操作员填写更正理由，申请改为 68。接口校验写入权限与记录版本，数据库新增待审申请，原始读数和签字保持不变。"],["Submit a correction while preserving the signed record","The device log shows 68 and the signed entry reads 86. The form displays both values so the operator can propose 68 and explain the change. The API checks write permissions and the revision before storing a pending request. The signed original remains intact."]]),
      t(...[["验证断线重试的幂等性","数据库已保存申请，确认消息却因断线未能送达。浏览器沿用同一请求编号重试，接口返回已有申请的状态，复核队列中仍只有一条记录。切换账号权限或记录版本，可进一步检查哪些提交应当拒绝。"],["Verify idempotent retries after a disconnect","The database saves the request but the connection drops before confirmation. The browser retries with the same request ID. The API returns the existing status, leaving one item in the review queue. Try different permissions or revisions to test rejection paths."]]),
      t(...[["核实审批结果在报表中的生效时间","更正获批后，68 成为当前有效值。下一班重新打开报表，接口从数据库读取 68 并返回页面。变更历史仍能追溯原签字记录 86、更正理由和审批人，便于核实读数何时、为何发生变化。"],["Verify the report after approval","Once approved, 68 becomes the active value. When the next shift opens the report, the API reads 68 from the database and returns it to the browser. Reviewers can still trace the signed value of 86, the reason for the change and the approver."]]),
      t(...[["确认退回申请不改变有效记录","复核人退回申请后，数据库保存审批决定，已签记录继续生效。重新打开报表，浏览器仍显示 86。设备日志中的 68 保留为独立依据，操作员可以补充说明后再次提交。"],["Keep the signed value active after a return","When the reviewer returns a request, the database records the decision and leaves the signed value in effect. Reopening the report still shows 86. The device log retains 68 as independent evidence for a revised submission."]])
    ]},
    integration: {compare:t(...["模拟无应答、无读数变化","Simulate a missing reply and no sensor change"]), steps:[
      t(...[["对齐应用、控制器与传感器的时间戳","分析响应延迟前，我和现场工程师分别确认应用发出指令、控制器确认接收、传感器首次检测到变化的时刻。把三路日志对齐到同一时钟后，才能逐段测量响应耗时。"],["Align application, controller and sensor clocks","I work with site engineers to define three events before measuring latency. The application sends a command, the controller acknowledges it and a sensor detects a change. Aligning the logs to a common clock makes each interval measurable."]]),
      t(...[["区分通信应答与实际执行","发送指令后第 1 秒，应用收到控制器应答。这个往返时间包含通信和控制器处理耗时。按本例的接口约定，应答只确认接收。判断动作是否完成，还要核对执行状态与传感器读数。"],["Separate acknowledgment from execution","The reply arrives one second after transmission. The round trip includes communication and controller processing. Under this interface contract, the reply confirms receipt. Execution status and subsequent readings indicate whether the action completed."]]),
      t(...[["回放响应过程，分解观测延迟","在本地模拟器中回放同一组操作，第 1 秒收到应答，第 4 秒读数开始上升。其间 3 秒可能包含执行、过程变化和采样延迟。改变应答时刻，保持传感器曲线不变，观察计时起点如何影响判断。"],["Break down the observed response delay","The simulator receives a reply at one second and detects a rise at four. The three-second interval can include actuation, process dynamics and sampling delay. Move the reply while keeping the sensor trace fixed to test how the choice of reference time affects the diagnosis."]]),
      t(...[["对照现场与模拟曲线核验动态响应","以发送时刻为起点，现场与模拟读数均在第 4 秒开始上升，随后两条曲线逐渐分开。响应起点一致，还要分别核对变化幅度和稳定时间，才能判断整段响应是否达到验收要求。"],["Compare field and simulated response traces","Measured from transmission, both traces begin to rise at four seconds and then diverge. Matching the onset establishes one part of the response. Magnitude and settling time each need a separate check against acceptance tolerances."]]),
      t(...[["应答缺失时追溯指令状态","应用只留下发送记录，没有收到应答，读数也没有变化。仅凭这些信息，无法区分请求未送达和应答丢失。先核对设备端接收与发送日志，确认指令状态，再决定复现哪一段，避免重复执行。"],["Trace a command when the reply is missing","The application logged a send but saw no reply or sensor change. Either the request or the acknowledgment could have been lost. Checking device logs for receipt and transmission narrows the fault and prevents accidental repetition of a command that already ran."]])
    ]},
    transfer: {compare:t(...["改变第 9 块内容","Alter block 9"]), steps:[
      t(...[["区分已发送数据和已写入数据","多线程 TCP 服务在断线时可能仍有数据在途。图中 12 KiB 的文件分为 12 块，第 6、7 块尚未确认，接收端只连续写入了前 5 块。若从发送端的进度继续，文件中间可能出现缺口。"],["Distinguish bytes sent from bytes written","A multithreaded TCP service sends a 12 KiB file in twelve blocks. Blocks six and seven are still in flight when the connection drops. The destination has written only five contiguous blocks. Resuming from the sender’s counter could leave a gap."]]),
      t(...[["以接收端确认的连续长度恢复传输","接收端确认已从头连续写入 5 KiB，即 5,120 字节。重连后，发送端和接收端都将文件偏移量设为 5,120，从第 6 块恢复。已确认的前 5 块可以保留，避免从头重传。"],["Resume at the receiver’s confirmed offset","The receiver confirms a contiguous prefix of 5 KiB, or 5,120 bytes. On reconnect, both endpoints seek to offset 5,120 from the start of the file. Transfer resumes at block six, preserving the first five blocks."]]),
      t(...[["在续传边界检查重复与遗漏","补写第 6 至第 9 块后，接收端共写入 9 KiB，剩余 3 KiB。将第 5 块末尾、第 6 块开头与源文件对应位置逐一比较，再核对累计长度，可以发现恢复传输时重复或遗漏的字节。"],["Check the boundary for gaps and duplicate bytes","Writing blocks six through nine brings the total to 9 KiB, with 3 KiB remaining. Compare the end of block five and the start of block six against the source, then check the running length. This targets errors at the exact point of recovery."]]),
      t(...[["统一正常传输与续传的完成条件","接收端写满 12 KiB 后，先核对总长度，再校验源文件与目标文件的内容。图中两行对应两个文件，12 块全部匹配。无论中途是否断线，任务都应通过相同的完整性检查才能标记成功。"],["Apply the same completion checks to resumed transfers","After writing 12 KiB, the receiver verifies the total length and compares contents with the source. All twelve blocks match across the two rows. The service requires the same integrity checks for resumed and uninterrupted jobs."]]),
      t(...[["检测等长文件中的内容差异","保持文件长度为 12 KiB，改动目标文件的第 9 块，观察任务能否识别内容不一致。图中标出的是测试时主动改动的位置。整文件校验能发现差异，精确定位还需要分块比对。"],["Detect a mismatch between equal-length files","Change block 9 at the destination while keeping the file at 12 KiB. The highlighted block marks where the test introduced the change. Whole-file verification detects the mismatch. Locating the affected data requires a finer comparison."]])
    ]},
    deployment: {compare:t(...["模拟上线后回退","Simulate rollback"]), steps:[
      t(...[["用关键业务流程建立升级基线","离线升级前，先确定哪些功能必须保留，以及异常时如何恢复。以现场 AI 助手为例，用户询问设备启动前的检查项，V1 能引用正确的手册 A。验收清单保留问题与预期出处，同时保留可回退的 V1。"],["Establish a baseline for the upgrade","Before an offline upgrade, identify the behavior to preserve and the path back to a working release. Here, V1 cites manual A when a user asks about startup checks. The acceptance record keeps the question and expected source. V1 remains available for rollback."]]),
      t(...[["离线打包，隔离新旧运行环境","目标主机无法访问互联网。我按现场配置打包应用、模型、资料索引和运行库，单独安装 V2，再按清单核对各组件实际加载的版本。测试人员从独立入口验证 V2，现场用户仍使用 V1。"],["Package dependencies and isolate the new release","The target host has no internet access. I package the application, model, document index and runtime for that environment. I install V2 separately and verify loaded versions against the manifest. Testers use a dedicated address while staff continue working on V1."]]),
      t(...[["重启后验证服务与数据恢复","重启 V2 前后，从浏览器提交同一问题，沿引用打开手册 A。两次结果一致，说明这条检索路径能够恢复。切换到引用错误或启动失败的情形，检查系统能否在保留 V1 服务的同时完成修复与复测。"],["Verify service and data recovery after restart","Repeat the baseline question in the browser before and after restarting V2. Both citations open manual A, confirming recovery for this query. Try a wrong source or a startup failure to see how V1 stays available during diagnosis and retesting."]]),
      t(...[["切换正式入口并完成现场交接","验收通过后，将用户入口切换到 V2。现场人员用自己的账号重新提问，通过日常使用的入口打开手册 A。交接清单包含生效版本、配置、验收结果和回退步骤，维护团队可独立复测与恢复服务。"],["Verify the cutover with site users","After acceptance, the regular user address switches to V2. A site user signs in, repeats the question and opens manual A. The handover records the active release, configuration, acceptance results and rollback procedure so the maintenance team can repeat the checks independently."]]),
      t(...[["回退后从用户端确认恢复","若切换后打开了错误的手册，将入口切回保留的 V1。用同一账号重新提问，确认手册 A 能正常打开，再通知用户恢复使用。保留 V2 的日志与版本清单，供定位问题、修复和重新验收。"],["Confirm recovery from the user’s account","If the regular address opens the wrong manual after cutover, route it back to V1. Repeat the query with the same account and verify that manual A opens before resuming use. Retain V2 logs and its version manifest for diagnosis and retesting."]])
    ]},
    immersive: {compare:t(...["在区域外松手","Release outside"]), steps:[
      t(...[["核对射线命中与输入事件的接收对象","在 Unity VR 原型中，手柄射线命中方块，按下扳机后抓取状态绑定到方块，旁边的圆环保持原位。让两个可交互物体同时出现在场景中，可以检查选中对象是否与实际接收输入的对象一致。"],["Match the input event to the selected object","In the Unity VR prototype, the controller ray hits a block. Pressing the trigger binds the grab to that block while the ring stays on the bench. Two interactive objects reveal whether the input reaches the intended target."]]),
      t(...[["检查局部坐标与世界坐标之间的变换","保持手柄朝向不变，向右平移。方块应移动相同距离，抓取点相对手柄的位置保持不变。若出现滑移，我会依次核对手柄位姿、局部抓取偏移和物体世界坐标，定位偏差最早出现的变换。"],["Trace a grip through local and world coordinates","Move the controller right without rotating it. The block should travel the same distance and preserve its grip offset. If it slips, I compare the controller pose, local grip offset and world position to isolate the transform that introduced the drift."]]),
      t(...[["在三维空间判定有效落点","从头显看，方块与台面目标区域已经重叠。切换到侧视图，可以看到它仍悬在目标上方。释放时需要按场景坐标检查物体是否真正进入有效区域，避免视角变化导致误触发。"],["Validate placement in three dimensions","The headset view shows the block overlapping the target on the bench. A side view reveals that the block is still above it. Testing the actual position in world space prevents the viewing angle from triggering an invalid placement."]]),
      t(...[["检验合成后的物体与交互状态","在目标区域内松手，方块和圆环合成为一个部件。再次抓取时，只有成品应当响应。通过这次操作，可以检查原材料消失后是否仍有碰撞体或输入绑定留在场景中。"],["Check interaction state after crafting","Releasing inside the target combines the block and ring into a single part. Only the new part should respond to the next grab. This second action exposes consumed objects that disappeared visually but retained an active collider or input binding."]]),
      t(...[["验证失败操作能否安全重试","在目标区域外松手，两件材料都应保留，手柄同时解除抓取。重新选中方块、移入区域并释放，可以验证上一次操作是否误耗材料，或留下阻碍后续输入的选中状态。"],["Verify that an invalid action can be retried","Release outside the target. Both materials should remain available and the controller should let go. Select the block again and complete the placement to check for consumed materials or a stale selection that blocks further input."]])
    ]},
  };
}

function engineeringArt(id,n,alt,t,value){
  const ink='var(--d-ink)',sub='var(--d-sub)',hair='var(--d-hair)',blue='var(--d-blue)',sea='var(--d-sea)',hot='var(--d-hot)';
  const paper='var(--d-paper)',pale='var(--d-pale)',wash='var(--d-wash)',white='var(--d-white)';
  const slate='#3c5a73',navy='#173953',sun='#f5fbff';
  const many=(k,fn)=>Array.from({length:k},(_,i)=>fn(i)).join('');
  const point=p=>p.map(x=>Math.round(x*10)/10).join(' ');
  const path=(d,c=slate,w=1,f='none',attr='')=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" ${attr}/>`;
  const line=(a,b,c,w,attr)=>path(`M${point(a)}L${point(b)}`,c,w,'none',attr);
  const shape=(pts,f,c=slate,w=1)=>path('M'+pts.map(point).join('L')+'Z',c,w,f);
  const group=(attr,s)=>`<g ${attr}>${s}</g>`;
  const faint=(o,s)=>group(`opacity="${o}"`,s);
  const local=(x,y,s,k=1)=>group(`transform="translate(${x} ${y}) scale(${k})"`,s);
  const dash='stroke-dasharray="5 4"',axis='stroke-dasharray="13 4 2 4"';
  const signal=(d,c=sea,w=1.6,a='')=>path(d,c,w,'none',`data-signal="" ${a}`);
  const ring=(x,y,rx,ry,f='none',c=slate,w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
  const dot=(x,y,r,f,c='none',w=1)=>ring(x,y,r,r,f,c,w);
  const rect=(x,y,w,h,f,c=slate,r=0,d=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${c}" stroke-width="${d}"/>`;
  const label=(x,y,txt,c=ink,align='middle',size=16)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${align}" font-size="${size}" font-weight="560" stroke="${paper}" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${txt}</text>`;
  const leader=(d,x,y,c=sea)=>path(d,c,1.25)+dot(x,y,3,c,white,1);
  const dim=(x,y,end,c=sea)=>signal(`M${x} ${y}H${end}`,c,1.5)+
    path(`M${x+6} ${y-3}l-6 3 6 3M${end-6} ${y-3}l6 3-6 3`,c,1.8);
  const vdim=(x,y,end,c=sea)=>signal(`M${x} ${y}V${end}`,c,1.5)+
    path(`M${x-3} ${y+6}l3-6 3 6M${x-3} ${end-6}l3 6 3-6`,c,1.8);
  const uid='mech-'+id+'-';
  let defs='';
  function grad(key,stops,vertical=false){
    defs+=`<linearGradient id="${uid+key}" x2="${vertical?0:1}" y2="${vertical?1:0}">`+
      stops.split(' ').map((v,i,a)=>`<stop stop-color="#${v}" offset="${i/(a.length-1)}"/>`).join('')+'</linearGradient>';
    return `url(#${uid+key})`;
  }
  const finish=s=>`<defs>${defs}</defs>${s}`;
  const steel=grad('steel','7995ae d7e6ef f5fbff abc3d3 7e9aaa 466278 254760 7192ac b9cedf',true);
  const face=grad('face','f7fbfe e0edf5 b8d0e0 90afc7',true);
  const edge=grad('edge','6a869b 2e4a64 153148 315676',true);
  const cobalt=grad('cobalt','88cdff 368fd8 1660b0 0e3f82',true);
  const bevel=grad('bevel','365f7d 183a56 6c8da7 d8e9f3',true);

  if(id==='assembly'){
    // All projections use the same datum. The sleeve is sectioned through clear material between the bolts.
    const offset=n===2?[0,-1,1][value||0]:0;
    const bore=alt?22:n?26+.2*offset:24,shaftDia=24-.1*offset,c=alt?hot:sea;
    const gap=Number(((bore-shaftDia)/2).toFixed(2));
    const bolts=(x,y,R,k,r)=>many(8,i=>{
      const a=(i+.5)*Math.PI/4,X=x+k*R*Math.cos(a),Y=y+R*Math.sin(a);
      return ring(X,Y,r*k,r,'none',slate,1.5);
    });
    if(n===1){
      // Both faces share their scale and center datum. Only the inner sleeve radius changes.
      const faceAt=(X,isNew)=>{
        const hole=isNew?52:48,C=isNew?sea:blue;
        return ring(X,141,88,88,'none',slate,1.9)+bolts(X,141,74,1,5)+
          ring(X,141,59,59,'none',slate,1.3)+
          dot(X,141,48,blue,blue,1.3)+
          ring(X,141,hole,hole,'none',C,2.4)+
          path('M'+(X-99)+' 141h198M'+X+' 44v194',sub,1,'none',axis)+
          label(X,31,t('孔径','Bore')+'  Ø'+(hole/2)+' mm',C)+
          label(X,268,t('轴径','Shaft')+'  Ø24 mm',ink);
      };
      return finish(faceAt(127,false)+faceAt(393,true)+
        signal('M230 141H290',sea,2)+path('M281 136L290 141L281 146',sea,2)+
        label(260,119,'+2 mm',sea));
    }
    if(n===0){
      const tube=(x,l,r,c,fill='none')=>
        path('M'+x+' '+(150-r)+'h'+l+'a'+(r*.44)+' '+r+' 0 0 1 0 '+(r*2)+'h-'+l,c,1.6,fill)+
        ring(x,150,r*.44,r,'none',c,1.65);
      const shaft=tube(55,131,48,blue,blue)+ring(55,150,18,41,'none',slate,1.4)+
        ring(55,150,5,11,'none',slate,1.4)+ring(69,150,21,48,'none',blue,1.2);
      const hub=tube(420,13,69,slate)+tube(333,88,64,slate)+tube(300,31,94,slate)+
        ring(300,150,30,68,'none',slate,1.2)+bolts(300,150,79,.44,6)+
        ring(294,150,26,59,'none',slate,1.4)+
        ring(294,150,21.12,48,'none',sea,2.6)+
        path('M294 102H433M294 198H433',sub,1,'none',dash);
      const view=group('transform="rotate(-12 260 150)"',hub+shaft);
      return finish(view+
        path('M20 201L500 99',sub,1,'none',axis)+
        signal('M214 160L263 149',blue,2)+path('M253 146L263 149L256 156',blue,2)+
        leader('M116 132L94 89H37',116,132,blue)+label(35,79,t('轴','Shaft')+'  Ø24 mm',blue,'start',17)+
        leader('M303 190L361 238H479',303,190,sea)+
        label(481,261,t('孔','Bore')+'  Ø24 mm',sea,'end',17));
    }
    const x=125,y=149,R=94,s=shaftDia*2,h=bore*2;
    const flange=dot(x,y,R,'none',slate,1.7)+bolts(x,y,78,1,5.5)+
      dot(x,y,63,'none',slate,1.6)+
      dot(x,y,Math.max(h,s),'none',c,2.1)+
      dot(x,y,Math.min(h,s),blue,alt?hot:blue,1.3)+
      path('M19 149H231M125 45V253',sub,.9,'none',axis);
    const hatch=(X,Y,W,H)=>rect(X,Y,W,H,'none')+
      many(Math.ceil((W+H)/8)-1,i=>{
        const m=8*(i+1);
        return line([X+Math.max(0,m-H),Y+Math.min(H,m)],[X+Math.min(W,m),Y+Math.max(0,m-W)],slate,.85);
      });
    if(n===3&&!alt){
      const walls=many(2,i=>{
        const level=i?201:85;
        return hatch(274,level,176,12)+hatch(280,i?213:55,31,30)+
          hatch(311,i?213:77,18,8)+hatch(436,i?213:81,14,4);
      });
      return finish(flange+label(125,30,t('端视图','End view'))+
        label(361,30,t('A–A 剖面','Section A–A'))+
        path('M22 149H228',ink,1,'none',axis)+path('M22 163V137l-4 7m4-7 4 7M228 163V137l-4 7m4-7 4 7',ink,1.7)+
        label(22,129,'A',ink)+label(228,129,'A',ink)+
        path('M125 97H484M125 201H484',sea,1.05,'none',dash)+walls+
        rect(257,101,209,96,blue,blue,2)+
        path('M245 149H493',sub,1,'none',axis)+
        signal('M274 97H450',sea,2)+signal('M274 201H450',sea,2)+vdim(482,97,201,sea)+
        leader('M89 186L49 231V254',89,186,sea)+label(40,277,t('孔','Bore')+'  Ø26 mm',sea,'start')+
        leader('M383 193L403 235V254',383,193,blue)+label(402,277,t('轴','Shaft')+'  Ø24 mm',blue));
    }
    // Local radial detail, with a physical overlap replacing the air gap on interference.
    const boreY=alt?170:124-4.6*offset,shaftY=alt?124:170+2.3*offset;
    const top=Math.min(boreY,shaftY),bottom=Math.max(boreY,shaftY);
    return finish(flange+
      ring(125,alt?103:99,16,16,'none',c,2)+path('M136 '+(alt?91:87)+'L276 52M141 '+(alt?106:102)+'L276 237',c,1,'none',dash)+
      label(381,32,t('径向剖面','Radial detail'),sub)+
      hatch(276,52,210,top-52)+rect(276,bottom,210,237-bottom,blue,blue)+
      rect(276,top,210,bottom-top,alt?hot:'none',c,0,1.25)+
      signal('M276 '+boreY+'H486',c,2)+signal('M276 '+shaftY+'H486',c,2)+vdim(296,top,bottom,c)+
      label(381,93,t('孔','Bore')+'  Ø'+bore,ink)+
      label(381,210,t('轴','Shaft')+'  Ø'+shaftDia,ink)+label(390,154,(gap<0?'−':'')+Math.abs(gap)+' mm',c,'middle',19)+
      label(125,276,alt?t('发生干涉','Interference'):offset<0?t('最小间隙','Minimum gap'):offset>0?t('最大间隙','Maximum gap'):t('公称间隙','Nominal gap'),c)+
      label(366,276,'('+bore+' − '+shaftDia+') / 2 = '+(gap<0?'−':'')+Math.abs(gap)+' mm',ink));
  }

  if(id==='graphics'){
    // A shared world model drives the oblique view, reflected plan and section.
    const units=[[30,86,69],[145,78,116],[284,55,83]];
    const aisles=[[116,145],[223,284]],lanes=[hot,sea];
    const q=(x,d,z=0)=>[34+x+.64*d,218+.12*x-.32*d-z];
    const quad=(x1,x2,d1,d2,z,f,c,w)=>shape([q(x1,d1,z),q(x2,d1,z),q(x2,d2,z),q(x1,d2,z)],f,c,w);
    const project=x=>42+1.22*x;
    const bright=grad('vessel','375775 6c8ba4 c1d5df f1f9ff 8ba8be 55738f 24445e');
    const fan=(x,y,r)=>dot(x,y,r,'none',slate,1.6)+
      many(6,k=>group(`transform="rotate(${60*k} ${x} ${y})"`,path(`M${x} ${y}q-10-10-4-15l6 4Z`,blue,1.2,blue)))+dot(x,y,4,steel);
    function machine(i,ax){
      const [,w,H]=units[i];
      const casework=(x,y,W,h,d,f=face)=>{
        const a=ax ? .64*d : 0,b=-a*.62;
        return (ax?
          shape([[x,y],[x+a,y+b],[x+W+a,y+b],[x+W,y]],'#d9e8f0',slate,.85)+
          shape([[x+W,y],[x+W+a,y+b],[x+W+a,y+h+b],[x+W,y+h]],'#587895',slate,.85):'')+
          rect(x,y,W,h,'none',slate,.5,1.5);
      };
      let art=casework(0,-8,w,8,88,edge)+many(2,j=>rect(4+(w-14)*j,-4,10,4,steel));
      if(i===0){
        art+=casework(2,-64,w-4,56,84)+casework(7,-69,35,5,24,edge)+
          rect(7,-59,45,45,'none',slate,2)+fan(29.5,-36.5,19)+
          many(4,j=>dot(10+39*(j%2),-56+39*(j>>1),1.3,sun,slate,.7))+
          rect(56,-59,23,45,'none',navy,1)+many(6,j=>path(`M59 ${-53+6.8*j}h17`,slate,1.4))+
          (ax?many(6,j=>path(`M${89+j*8} ${-58-j*4.96}v38`,'#98aebf',.9)):'');
      }else if(i===1){

        const pipe='M19 -96v-11q0-6 6-6H53q6 0 6 6v11';
        art+=path(pipe,slate,2.4)+rect(35,-116,8,6,cobalt)+
          many(2,j=>{
            const X=19+j*40;
            return rect(X-11,-22,22,14,edge,navy,1)+rect(X-8,-20,16,10,bright)+
              rect(X-16,-105,32,88,blue,blue,15)+
              many(2,k=>rect(X-17,-85+k*47,34,4,bright,slate,1,.7))+
              line([X-6,-96],[X-6,-89],sun,1)+dot(X,-63,7,'none',slate,1.3)+
              line([X,-63],[X+2,-66],navy,1.15)+dot(X,-63,.9,navy);
          })+path('M19-29v13h40v-13',navy,2);
      }else{
        art+=casework(2,-83,w-4,75,84)+rect(7,-78,41,64,'none','#7593aa',1,.85)+
          rect(11,-74,33,22,'none',navy,1)+path('M14-61h4l3-8 5 11 3-7 4 4h7','#9be9ef',1.2)+
          many(3,j=>dot(16+j*11,-46,2.5,['#87e5c8','#f9c16d',sun][j],navy,.7))+
          many(5,j=>rect(14,-38+4.5*j,27,2.1,'#4a6881','none'));
      }
      return art;
    }
    if(n<2){
      const floor=quad(0,352,0,156,0,'none',slate,1.35)+
        line(q(0,10),q(352,10),hair,.9)+line(q(0,147),q(352,147),hair,.9);
      const aisles3=aisles.map(([x,X],i)=>
        quad(x,X,5,137,.25,'none',lanes[i],1.4)+
        signal('M'+point(q((x+X)/2,8))+'L'+point(q((x+X)/2,136)),lanes[i],2.4,dash)
      ).join('');
      const bay=(x,d,s)=>group(`transform="translate(${point(q(x,d))}) skewY(6.84277)"`,s);
      const rear=line(q(0,156),q(0,156,145),slate,2)+line(q(352,156),q(352,156,145),slate,2);
      const scene=[2,1,0].map(i=>bay(units[i][0],32,machine(i,true))).join('');
      const shell=bay(0,0,
        many(4,i=>rect(114*i,-137,8,137,bright,navy,0,.9)+
          (i<3?path(`M${114*i+5}-96l34-41h41l34 41`,slate,2):''))+
        rect(0,-145,352,10,edge))+
        many(4,i=>line(q(352,35*i,0),q(352,35*i,137),slate,1.1))+
        quad(0,352,0,156,145,'none',slate,1.7)+
        many(12,i=>line(q(15+i*29,0,145),q(15+i*29,156,145),slate,1.25));
      if(!n)return finish(floor+rear+scene+shell+
        signal('M'+point(q(0,0,145))+'L'+point(q(0,156,145))+'L'+point(q(352,156,145))+'L'+point(q(352,0,145)),sea,1.5)+
        leader('M203 72L244 25H351',203,72,sea)+label(359,30,t('屋顶','Roof'),sea,'start')+
        leader('M152 210L129 249H89',152,210,blue)+label(41,272,t('承重柱','Columns'),ink,'start'));
      const lines=units.map(([x,w,h],i)=>{
        const [u,v]=q(x+w*.5,i===1?32:55,h);
        return leader(`M${u} ${v}V${v-30}`,u,v,blue)+label(u,v-38,'0'+(i+1),ink);
      }).join('');
      return finish(floor+aisles3+scene+lines+
        leader('M172 227L148 256H81',172,227,hot)+label(61,278,t('左侧通道','Left aisle'),hot,'start')+
        leader('M291 242L316 266H385',291,242,sea)+label(392,272,t('右侧通道','Right aisle'),sea,'start',16));
    }
    if(n===2){
      const plan=rect(42,44,429.44,190.32,'none')+
        many(11,i=>line([project(16+i*32),44],[project(16+i*32),234],hair,.75))+
        many(4,i=>line([42,68+46*i],[471,68+46*i],hair,.75))+
        many(2,j=>many(4,i=>rect(40+140*i,39+190*j,11,11,edge,navy,.5)))+
        aisles.map(([x,X],i)=>rect(project(x),55,(X-x)*1.22,168,i?wash:white,lanes[i],0,1)+
          dim(project(x),212,project(X),lanes[i])).join('')+
        units.map(([x,w],i)=>{
          const X=project(x),W=w*1.22;
          return rect(X,88,W,107,'none',slate,0,1.6)+
            (i===1?many(2,j=>dot(X+23+48.8*j,141.5,20,blue,blue)+dot(X+23+48.8*j,141.5,9,'none',slate))+
              rect(X+21,138,53,7,steel):i===0?fan(X+31,141,19)+
              many(7,j=>rect(X+59,104+j*11,33,7,steel)):many(7,j=>rect(X+13,104+j*11,40,7,steel)))+
            label(X+W/2,77,'0'+(i+1));
        }).join('');
      return finish(plan+signal('M24 142H493',blue,2.4,axis)+
        path('M24 156v-27l-4 7m4-7 4 7M493 156v-27l-4 7m4-7 4 7',blue,1.7)+
        label(24,119,'A',blue)+label(493,119,'A',blue)+label(258,272,t('俯视图','Plan view'),sub));
    }
    const base=236,limit=base-137*1.22;
    const profile=rect(42,base,429.44,12,face)+many(34,i=>line([43+12.4*i,247],[53+12.4*i,237],slate,.85))+
      units.map(([x],i)=>local(project(x),base,machine(i,false),1.22)).join('');
    const scale=(value??15)/10;
    const gap=aisles.map(([a,b],i)=>{
      const x=project(a),X=project(b),c=b-a>=29*scale?sea:hot;
      const span=29*scale*1.22,mid=(X+x)*.5;
      return path(`M${x} 145V236M${X} 145V236`,c,1.2,'none',dash)+dim(x,186,X,c)+
        rect(mid-span/2,202,span,20,'none',c,2,2)+
        many(5,j=>line([mid-span*.5+span*(j+.2)/5,220],[mid-span*.5+span*(j+.8)/5,204],c,1.1));
    }).join('');
    const roof=rect(42,42,429.44,8,edge)+rect(42,limit-4,429.44,4,edge)+
      many(13,i=>path(`M${42+33*i} 50l16.5 13 16.5-13`,slate,2.35))+
      many(2,i=>rect(42+i*420,67,9,169,bright));
    const headroom=roof+units.map(([x,w,h],i)=>{
      const X=project(x+w/2),y=base-1.22*h,c=i===1?hot:sub;
      return path(`M${X-12} ${y}h24`,c,1.5)+vdim(X,limit,y,c);
    }).join('');
    return finish(profile+(alt?headroom+
      leader('M267 81H335l13 13',267,81,hot)+label(348,114,t('最小净空','Least room'),hot):
      gap+leader('M201 168V111L154 79H104',201,168,scale<=1?sea:hot)+label(106,68,t('左侧 1.0×','Left   1.0×'),scale<=1?sea:hot)+
      leader('M352 163V125L394 97H439',352,163,scale<=2.1?sea:hot)+label(410,86,t('右侧 2.1×','Right   2.1×'),scale<=2.1?sea:hot))+
      label(258,276,alt?t('A–A 剖面','Section A–A'):t('A–A 剖面 · 斜线框表示所需宽度','A–A · Hatched boxes show required width'),sub));
  }

  if(id==='immersive'){
    // All five views keep the same bench, world-space drop zone and two source objects.
    const title=(left,right)=>label(24,32,left,ink,'start',17)+label(496,32,right,sub,'end')+line([24,47],[496,47],hair,1);
    const foot=(s,c=sea)=>line([24,243],[496,243],hair,1)+label(260,278,s,c,'middle',18);
    const box=(x,y,w,h,d,c)=>{
      const z=d*.54;
      return shape([[x,y],[x+d,y-z],[x+w+d,y-z],[x+w,y]],'none',c,1.6)+
        shape([[x+w,y],[x+w+d,y-z],[x+w+d,y-z+h],[x+w,y+h]],'none',c,1.6)+
        rect(x,y,w,h,'none',c,1,1.8)+
        many(Math.floor(d/5)-1,i=>line([x+w+5+i*5,y-(5+i*5)*.54],[x+w+5+i*5,y+h-(5+i*5)*.54],hair,1.2));
    };
    const bench=box(234,213,220,13,40,sub)+many(2,i=>rect(241+i*186,226,19,7,'none',sub,1,1.3));
    const zone=path('M266 208h84l31-17h-84Z',sea,2,'none',dash);
    const part=(x,y,c=blue)=>box(x,y,62,62,24,c)+
      rect(x+8,y+8,46,46,'none',c,3,1)+
      many(4,i=>dot(x+8+46*(i%2),y+8+46*(i>>1),2.5,c));
    const ringPart=ring(421,172,30,12,'none',ink,1.6)+ring(421,172,16,6,'none',sub,1.25)+
      path('M391 172v14a30 12 0 0 0 60 0v-14',ink,1.6)+
      many(9,i=>{const a=Math.PI*(i+1)/10;return line([421+30*Math.cos(a),172+12*Math.sin(a)],[421+30*Math.cos(a),186+12*Math.sin(a)],sub,.95)});
    const controller=(x,y)=>local(x,y,
      ring(52,45,47,35,'none',ink,1.85)+ring(52,45,41,29,'none',sub,1.15)+
      path('M41 49Q44 32 66 33Q88 35 84 53L52 133Q46 149 29 141Q18 136 24 116Z',ink,1.85)+
      path('M27 119L45 63Q49 53 63 64L39 133',sub,1.3)+
      dot(62,45,8,'none',blue,1.85)+dot(74,58,3,blue)+
      many(5,i=>line([34+i*2,116-i*6],[44+i*2,113-i*6],sub,1.1)));
    const X=n?278:173;
    if(n<2){
      const shift=n?105:0;
      const ghost=path('M173 106h62l24-13h-62ZM173 106v62h62l24-13V93M235 106v62',hair,1.3,'none',dash)+
         ring(74,126,47,35,'none',hair,1.2)+path('M64 156l-18 49q-4 15 15 18l26-63',hair,1.3,'none',dash);
      return finish(title(n?t('位姿跟随','Grip transform'):t('手柄射线','Controller ray'),n?t('保持朝向','Fixed orientation'):t('单一命中','Single target'))+
        bench+zone+ringPart+(n?ghost:'')+controller(22+shift,81)+part(X,106)+
        signal(`M${121+shift} 126L${X} 137`,sea,2.1)+dot(X,137,4,sea,white,1.2)+
        (n?dim(74,75,179,blue)+dim(216,75,321,blue):
          label(75,78,t('手柄','Controller'),sub)+label(216,78,t('抓取目标','Selected'),blue))+
        label(422,126,t('圆环','Ring'),sub)+line([422,133],[422,154],sub,1.35)+
        foot(n?t('手柄与方块等距平移','Controller and block travel equally'):t('仅方块响应抓取','Only the block responds')));
    }
    if(n===2){
      const height=value??50,baseY=188-height,tone=height?hot:sea;
      return finish(title(t('头显投影','Headset projection'),t('侧视图','Side view'))+
        line([256,62],[256,228],hair,1)+
        path('M24 116Q29 82 62 82H194Q228 82 232 116V171Q230 198 202 198H160L145 181Q128 169 111 181L96 198H54Q27 195 24 171Z',ink,1.85)+
        rect(61,107,84,61,'none',sea,2,1.8)+rect(73,112,60,51,'none',blue,1.5,2)+
        ring(181,135,22,16,'none',sub,1.6)+ring(181,135,11,7,'none',sub,1.2)+
        rect(282,211,211,12,'none',sub,1.5,1.4)+rect(301,188,91,23,'none',sea,1.5,1.6)+
        rect(316,baseY-61,61,61,'none',height?blue:sea,2,1.9)+
        (height?line([316,baseY],[316,188],hair,1,dash)+line([377,baseY],[377,188],hair,1,dash)+
          (height>12?vdim(396,baseY,188,hot):line([396,baseY],[396,188],hot,2)):
          signal('M316 188H377',sea,3))+
        label(409,Math.min(180,baseY+height/2+5),height+' mm',tone,'start')+
        rect(422,194,47,17,'none',sub,2,1.4)+foot(height?t('投影重叠，仍悬在目标面上方','Aligned in view, still above the target'):t('已接触目标面，松手可合成','In contact, ready to release'),tone));
    }
    const result=box(284,130,74,74,24,blue)+
      many(4,i=>dot(291+60*(i%2),137+60*(i>>1),2.45,blue))+
      ring(321,167,26,26,'none',sea,2)+ring(321,167,14,14,'none',sea,1.8);
    return finish(title(alt?t('区域外释放','Release outside'):t('区域内释放','Release inside'),alt?t('保留两件材料','Both parts retained'):t('合成为一件','One new part'))+
      bench+controller(20,79)+
      (alt?zone+ringPart+part(134,128,hot)+signal('M181 100Q246 57 309 182',sea,1.6,dash)+
         path('M299 177L309 182 310 170',sea,2)+label(342,94,t('重新放置','Try again'),sea):
         result+signal('M119 124L284 167',sea,2)+dot(284,167,4.5,sea,white,1.35)+
         leader('M321 118L347 83H372',321,118,sea)+label(384,89,t('成品','New part'),sea,'start'))+
      foot(alt?t('解除抓取，可再次选中','Grip released, ready to retry'):t('仅成品响应下一次抓取','Only the new part accepts a grab'),alt?hot:sea));
  }
  return '';
}

function systemsArt(id,n,alt,t,value){
  const ink='var(--d-ink)',sub='var(--d-sub)',hair='var(--d-hair)',blue='var(--d-blue)',sea='var(--d-sea)',hot='var(--d-hot)';
  const paper='var(--d-paper)',pale='var(--d-pale)',wash='var(--d-wash)',white='var(--d-white)';
  const slate='#3c5a73',navy='#173953',sun='#f5fbff';
  const many=(k,fn)=>Array.from({length:k},(_,i)=>fn(i)).join('');
  const point=p=>p.map(x=>Math.round(x*10)/10).join(' ');
  const path=(d,c=slate,w=1,f='none',attr='')=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" ${attr}/>`;
  const line=(a,b,c,w,attr)=>path(`M${point(a)}L${point(b)}`,c,w,'none',attr);
  const shape=(pts,f,c=slate,w=1)=>path('M'+pts.map(point).join('L')+'Z',c,w,f);
  const group=(attr,s)=>`<g ${attr}>${s}</g>`;
  const faint=(o,s)=>group(`opacity="${o}"`,s);
  const local=(x,y,s,k=1)=>group(`transform="translate(${x} ${y}) scale(${k})"`,s);
  const dash='stroke-dasharray="5 4"';
  const signal=(d,c=sea,w=1.6,a='')=>path(d,c,w,'none',`data-signal="" ${a}`);
  const ring=(x,y,rx,ry,f='none',c=slate,w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
  const dot=(x,y,r,f,c='none',w=1)=>ring(x,y,r,r,f,c,w);
  const rect=(x,y,w,h,f,c=slate,r=0,d=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${c}" stroke-width="${d}"/>`;
  const label=(x,y,txt,c=ink,align='middle',size=16)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${align}" font-size="${size}" font-weight="560" stroke="${paper}" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${txt}</text>`;
  const leader=(d,x,y,c=sea)=>path(d,c,1.25)+dot(x,y,3,c,white,1);
  const uid='station-'+id+'-';
  let defs='';
  function grad(key,stops,vertical=false){
    defs+=`<linearGradient id="${uid+key}" x2="${vertical?0:1}" y2="${vertical?1:0}">`+
      stops.split(' ').map((v,i,a)=>`<stop stop-color="#${v}" offset="${i/(a.length-1)}"/>`).join('')+'</linearGradient>';
    return `url(#${uid+key})`;
  }
  const finish=s=>`<defs>${defs}</defs>${s}`;
  const steel=grad('steel','7995ae d7e6ef f5fbff abc3d3 7e9aaa 466278 254760 7192ac b9cedf',true);
  const face=grad('face','f7fbfe e0edf5 b8d0e0 90afc7',true);
  const edge=grad('edge','6a869b 2e4a64 153148 315676',true);
  const cobalt=grad('cobalt','88cdff 368fd8 1660b0 0e3f82',true);
  const bevel=grad('bevel','365f7d 183a56 6c8da7 d8e9f3',true);

  const txt=(x,y,s,c,size=16,w=600)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${w}" text-anchor="middle" style="font-variant-numeric:tabular-nums">${s}</text>`;
  const arrow=(x,y,c)=>path(`M${x-7} ${y-4}l7 4-7 4`,c,1.8);
  const check=(x,y,c=sea)=>dot(x,y,10,white,c,1.6)+path(`M${x-5} ${y}l3 4 7-8`,c,2);
  const cross=(x,y,c=hot)=>dot(x,y,10,white,c,1.6)+path(`M${x-4} ${y-4}l8 8m0-8-8 8`,c,2);
  const clock=(x,y)=>dot(x,y,10,white,blue,1.6)+path(`M${x} ${y-6}v6l4 3`,blue,1.8);
  const lock=(x,y,c)=>path(`M${x-5} ${y+1}v-5a5 5 0 0 1 10 0v5`,c,2.3)+rect(x-8,y-1,16,12,c,'none',2)+dot(x,y+4,1.8,white)+path(`M${x} ${y+4}v3`,white,1.5);

  if(id==='systems'){
    // One topology throughout. Upper lanes carry requests, lower lanes the corresponding replies.
    const mode=n===2?(Number(value)||0):0;
    const denied=mode===1,stale=mode===2,blocked=denied||stale;
    const report=n===3,approved=report&&!alt,current=approved?'68':'86';
    const web=n===0||n===1?blue:report?sea:sub;
    const api=blocked?hot:n===2?blue:report?sea:ink;
    const db=n===1||report?sea:sub;
    const head=label(80,32,t('浏览器','Browser'),web,'middle',17)+
      label(260,32,t('后端 API','Backend API'),api,'middle',17)+
      label(440,32,t('数据库','Database'),db,'middle',17)+
      line([22,46],[498,46],hair,1);
    const bottom=(a,b,c,d,e,f=sea)=>label(80,222,a,ink,'middle',16)+
      label(260,222,b,blocked?hot:ink,'middle',16)+label(440,222,c,ink,'middle',16)+
      line([22,241],[498,241],hair,1)+label(23,276,d,sub,'start',16)+label(497,277,e,f,'end',18);
    const go=(start,end,y,c,w=2.1)=>{
      const dir=end>start?1:-1;
      return signal(`M${start} ${y}H${end}`,c,w)+
        path(`M${end-dir*8} ${y-4.5}l${dir*8} 4.5 ${-dir*8} 4.5`,c,w);
    };
    const cabinet=(x,y,w,h,d,c)=>{
      const X=x+w,Y=y+h,z=d*.5;
      return shape([[x,y],[x+d,y-z],[X+d,y-z],[X,y]],'none',c,1.25)+
        shape([[X,y],[X+d,y-z],[X+d,Y-z],[X,Y]],edge,c,1.2)+rect(x,y,w,h,'none',c,2,1.65)+
        faint(.39,many(Math.floor(d/4),i=>line([X+2+i*4,y-i*2],[X+2+i*4,Y-2-i*2],sub,1)))+
        faint(.42,many(Math.floor(w/8),i=>line([x+3+i*8,y-1],[x+d+1+i*8,y-z],sub,.85)));
    };
    const screen=(y,h,detail,stand=false)=>cabinet(24,y,103,h,9,web)+
      line([25,y+14],[126,y+14],web,1.2)+
      many(3,j=>dot(32+j*6,y+7,1.55,j===0?web:sub))+
      line([62,y+7],[117,y+7],hair,2.25)+detail+
      (stand?path(`M62 ${y+h}l-4 13h35l-4-13M46 ${y+h+16}h59`,sub,1.55):'');
    const record=(y,c=sea)=>screen(y,59,
      signal(`M31 ${y+46}l8-8 6 4 9-14 9 8 8-5`,c,1.95)+
      line([31,y+50],[71,y+50],sub,1)+txt(99,y+44,'68',c,23));
    const chip=(x,y,c)=>rect(x,y,12,5,c,'none',1);
    const service=(content)=>cabinet(209,79,85,104,18,api)+
      rect(216,86,71,47,'none',sub,3,1.15)+content+
      many(2,i=>{
        const y=141+i*19;
        return rect(216,y,71,15,'none',sub,1,1.2)+
          many(4,j=>line([222+4*j,y+4],[222+4*j,y+11],sub,1.25))+
          chip(244,y+5,sub)+chip(260,y+5,i===0?api:blue)+dot(280,y+7.5,2.25,i===0?sea:api);
      })+
      path('M215 183v6h13v-6M275 183v6h13v-6',sub,1.3)+
      many(6,i=>line([298,116+i*6],[308,111+i*6],ink,1));
    // The two persistent rows provide room for a value and its review state.
    const database=contents=>{
      const layer=(y,c)=>path(`M393 ${y}v31a47 12 0 0 0 94 0v-31`,c,1.65)+
        path(`M393 ${y}a47 12 0 0 0 94 0`,c,1.3)+
        faint(.48,many(5,j=>{
          const a=(j+1)*.166,X=47*Math.cos(a),v=y+12*Math.sin(a);
          return line([440-X,v+1],[440-X,v+30],c,1.05)+line([440+X,v+1],[440+X,v+30],c,1.05);
        }));
      return layer(81,db)+layer(117,db)+
        path('M393 153v20a47 12 0 0 0 94 0v-20M393 153a47 12 0 0 0 94 0',db,1.6)+
        ring(440,81,47,12,'none',db,1.7)+ring(440,81,34,7,'none',sub,1.1)+
        many(6,i=>line([427+i*6,78],[427+i*6,84],db,1.1))+
        many(3,i=>dot(407+i*7,171+i*1.15,2.1,i===0?sea:sub))+
        line([446,175],[473,172],sub,1.3)+contents;
    };
    const locked=lock(424,109,sub)+txt(451,116,'86',ink,19);
    const pending=txt(440,152,t('待审 1 份','1 open'),blue,16);
    if(!n){
      // Both dashboards share a single query for the same batch.
      const merge=signal('M222 97H232Q240 97 242 104L243 108Q245 111 253 111H282',blue,1.85)+
        signal('M222 122H232Q240 122 242 116L243 114Q245 111 253 111',blue,1.85)+
        dot(224,97,3.1,blue)+dot(224,122,3.1,blue)+dot(250,111,3.6,sea)+arrow(282,111,blue);
      return finish(head+record(61)+record(135)+service(merge)+
        database(txt(440,117,'68',sea,22)+line([417,145],[463,145],sub,1.6)+line([417,151],[448,151],sub,1.2))+
        go(142,202,96,blue)+go(142,202,149,blue)+
        go(202,142,114,sea)+go(202,142,170,sea)+
        go(319,386,103,blue)+label(352,90,t('查询','Query'),blue)+
        go(386,319,153,sea)+txt(352,142,'68',sea,17)+
        bottom(t('两个看板','2 dashboards'),t('请求合并','Merge reads'),t('同一批次','Same batch'),
          t('并发读取','Concurrent reads'),t('2 个请求，1 次查询','2 requests, 1 query')));
    }
    if(n===1){
      const form=screen(80,96,
        label(32,112,t('日志','Log'),sub,'start',15)+txt(108,112,'68',sea,17)+
        label(32,138,t('已签','Signed'),sub,'start',15)+txt(108,138,'86',hot,17)+
        line([31,144],[120,144],hair,1)+path('M34 165l3-7 10-10 4 4-10 10Z',blue,1.55)+
        label(59,164,t('原因','Reason'),blue,'start',15),true);
      const validation=check(236,109)+check(267,109);
      return finish(head+form+service(validation)+database(locked+pending)+
        go(142,202,128,blue)+label(172,113,t('提交','Send'),blue)+
        go(319,386,128,sea)+label(352,113,t('新增','Insert'),sea)+
        bottom(t('更正申请','Correction'),t('角色与版本','Role + version'),t('保留原值','Keep original'),
          t('已签值仍为 86','Signed value stays 86'),t('1 份待审申请','1 pending request'),blue));
    }
    if(n===2){
      const mark=blocked?hot:blue;
      const request=screen(80,96,
        txt(75,124,denied?t('只读','Read only'):stale?t('旧版本','Stale rev.'):'ID · A',mark,17)+
        (denied?lock(75,150,hot):path('M87 150a12 12 0 1 1-6-10l4 4m-9-1 9 1-1-9',mark,2)),true);
      const validation=blocked?cross(251,109):txt(251,116,'ID · A',api,17);
      const storeLink=blocked?
        line([319,129],[338,129],hot,1.8,dash)+cross(352,129)+line([366,129],[386,129],hair,1.7,dash)+
        label(352,105,t('未写入','No write'),hot):
        '';
      const previous=signal('M202 74H181',hot,1.4,dash)+
        path('M168 69l9 10m0-10-9 10',hot,1.7)+line([164,74],[142,74],hair,1.15,dash);
      return finish(head+request+service(validation)+database(locked+pending)+
        previous+go(142,202,109,mark)+go(202,142,159,blocked?hot:sea)+
        (blocked?storeLink:
          go(319,386,109,blue)+label(352,95,t('查重','Lookup'),blue)+
          go(386,319,159,sea)+label(352,146,t('已有','Found'),sea))+
        label(172,146,denied?t('拒绝','Deny'):stale?t('刷新','Reload'):t('复用','Reuse'),blocked?hot:sea)+
        bottom(denied?t('尝试新建','New request'):stale?t('提交变更','Submit edit'):t('沿用请求标识','Same ID'),
          denied?t('权限不足','Access denied'):stale?t('版本冲突','Conflict'):t('识别重复请求','Duplicate ID'),
          t('仍为 1 份','Still 1 open'),
          denied?t('只读账号','Read-only account'):stale?t('表单已过期','Outdated form'):t('首次响应中断','First reply lost'),denied?t('拒绝新增','Creation denied'):stale?t('刷新后重试','Reload and retry'):t('返回已有申请','Existing request returned'),
          blocked?hot:sea));
    }
    const review=approved?sea:hot;
    const decision=path('M228 113q14-26 12-15l-5 21 14-16-3 12q8-8 11-6l4 4h12',review,1.9)+
      line([228,123],[275,123],sub,1.3);
    const result=screen(80,96,
      txt(75,138,current,review,34)+line([42,148],[108,148],hair,1.2)+
      label(75,167,t('生效值','Effective'),sub,'middle',15),true);
    return finish(head+result+service(decision)+
      database(locked+label(440,152,approved?t('批准','Approved'):t('退回','Returned'),review,'middle',15))+
      go(386,319,128,sea,2.6)+go(202,142,128,sea,2.6)+
      txt(352,112,current,review,20)+txt(172,112,current,review,20)+
      bottom(t('下一班报表','Next shift'),t('读取生效值','Read current'),t('原值与决定','Audit trail'),
        approved?t('更正获批','Approved'):t('申请退回','Returned'),
        approved?t('报表更新为 68','Report updated to 68'):t('报表仍为 86','Report stays at 86'),review));
  }
  if(id==='transfer'){
    const saved=[5,5,5+(value??4),12][n],x=i=>26+i*39.4;
    const chunk=(j,y,source=false)=>{
      const missing=!source&&j>=saved,bad=!source&&alt&&j===8;
      const tone=missing?hair:bad?hot:source||n<3&&j<5?blue:sea;
      const bits=(j+1)*53+(bad?29:0);
      return rect(x(j),y,34,44,missing?paper:tone===sea?wash:pale,tone,4,1.3)+
        txt(x(j)+17,y+20,String(j+1),missing?sub:tone,15)+
        (missing?'':many(6,k=>line([x(j)+7+k*4,y+37],[x(j)+7+k*4,y+((bits>>k)&1?26:32)],tone,2.1)));
    };
    const active=saved;
    const source=many(12,j=>chunk(j,51,true));
    const receiver=many(12,j=>chunk(j,179));
    const transport=many(active,j=>{
      const X=x(j)+17,c=alt&&j===8?hot:n<3&&j<5?blue:sea;
      if(n<3&&j<5)return line([X,101],[X,173],hair,1,dash)+dot(X,137,3,blue);
      if(alt&&j===8)return path(`M${X} 101v21m0 30v21`,hot,1.9,'none',dash)+cross(X,137);
      return signal(`M${X} 101V169`,c,n===2?2:1.5)+path(`M${X-4} 163l4 6 4-6`,c,1.5);
    });
    const cut=x(5)-2.7;
    const resume=n===3?'':path(`M${cut} 43V231`,hot,1.6,'none',dash)+path(`M${cut-4} 42h8l-4 6Z`,hot,1,hot);
    const middle=!n?many(2,j=>{const X=x(5+j)+17;
      return signal(`M${X} 101V130`,blue,1.8)+rect(X-9,130,18,11,pale,blue,2)+line([X,149],[X,170],hair,1,dash)})+
      label(391,144,t('传输途中断开','Connection lost'),hot):
      n===1?path('M228 137H263M258 132l5 5-5 5',hot,2)+
        label(282,143,t('从第 6 块续传','Resume at block 6'),hot,'start'):
      n===2&&saved<=9?label(433,143,t('剩余 '+(12-saved)+' 块',(12-saved)+' left'),sub):'';
    const c=alt?hot:n===1?blue:sea;
    return finish(
      label(26,32,t('源文件','Source'),blue,'start')+label(494,32,'12 × 1 KiB',sub,'end')+
      source+receiver+transport+resume+middle+
      label(26,249,t('接收端已写入','Saved at destination'),ink,'start')+
      label(494,249,saved+' / 12 KiB',ink,'end',17)+
      label(260,282,[t('第 6、7 块尚未写入','Blocks 6 and 7 still in flight'),
        t('下一字节偏移量  5,120 B','Next byte offset  5,120 B'),
        t('保留 5 KiB，续传 '+(saved-5)+' KiB','5 KiB retained + '+(saved-5)+' KiB resumed'),
        alt?t('测试改动第 9 块 · 整文件校验失败','Block 9 changed in test · File check failed'):t('长度与内容均一致','Size and contents match')][n],c,'middle',18));
  }

  if(id==='deployment'){
    const heading=(left,right)=>label(24,32,left,ink,'start',17)+label(496,32,right,sub,'end',16)+line([23,46],[497,46],hair,1);
    const foot=(text,c=sea)=>line([23,245],[497,245],hair,1)+txt(260,277,text,c,18,620);
    const flow=(x,X,y,c)=>signal(`M${x} ${y}H${X}`,c,2)+arrow(X,y,c);
    // The same front edge, receding side and cooling fins identify the local host in every view.
    const chassis=(x,y,w,h,d,c)=>{
      const z=d*.48;
      return local(x,y,
        shape([[0,0],[d,-z],[w+d,-z],[w,0]],'none',sub,1.25)+
        shape([[w,0],[w+d,-z],[w+d,h-z],[w,h]],edge,sub,1.3)+
        faint(.52,many(Math.floor(w/10),i=>line([5+i*10,-1],[d+3+i*10,1-z],sub,.85)))+
        faint(.76,many(Math.floor(h/6)-1,i=>line([w+4,6+i*6],[w+d-4,10-z+i*6],sub,1.15)))+
        rect(0,0,w,h,'none',c,2,1.65));
    };
    const disk=(x,y,w,c)=>local(x,y,
      rect(0,0,w,13,'none',sub,1.5,1.15)+
      path(`M5 4H${w-11}M5 8H${w-11}`,sub,1.15)+dot(w-5,6.5,1.75,c));
    // Directional traces show a request leaving the browser, and the citation coming back.
    const browser=(x,y,verified=false)=>local(x,y,
      chassis(0,0,122,81,10,ink)+rect(6,6,110,67,'none',sub,1,1.25)+
      path('M6 20H116M26 20V73',sub,1.1)+
      many(3,i=>dot(12+i*6,13,1.5,i===2?sea:sub))+
      path('M37 13H88M105 13H110',sub,1.4)+
      many(3,i=>rect(12,27+i*15,8,8,i===0?blue:'none',i===0?blue:sub,1.5,1.25))+
      (verified?
        path('M39 27H60L69 36V65H39ZM60 27V36H69',sea,1.65)+
        check(92,47):
        path('M36 32H45M51 32H82M36 39H93M36 46H73',blue,1.7)+
        path('M36 56H107V66H36ZM99 58l4 3-4 3',sea,1.4)+
        dot(42,61,1.4,sea))+
      path('M53 81L50 94H72L69 81M37 96H86',ink,1.8))+
      (verified?txt(x+54,y+56,'A',sea,19,680):'');
    const tower=(x,y)=>local(x,y,
      chassis(0,0,79,95,38,ink)+
      many(3,i=>disk(7,7+19*i,65,sea))+
      many(2,i=>path(`M${6+52*i} 95v5h14v-5`,sub,1.8))+
      many(7,i=>line([9+i*5,67],[9+i*5,83],sub,1.7))+
      dot(60,76,8,'none',sea,1.7)+dot(60,76,3,sea));
    const unit=(x,y,w,c,online)=>local(x,y,
      chassis(0,0,w,43,25,c)+
      disk(6,6,35,online?sea:c)+disk(6,24,35,online?sea:c)+
      (w>90?line([49,5],[49,38],hair,1.4):'')+
      (online?dot(w-14,21.5,6,'none',c,1.5)+dot(w-14,21.5,2.25,c):
        w<90?path(`M${w-20} 16l11 11m0-11-11 11`,c,2.5):
        path(`M${w-18} 16v11M${w-11} 16v11`,c,2.5)));
    // V1 always occupies the upper slot. Changing the route never swaps the two services.
    const slot=(y,version,state,c,online)=>unit(284,y,179,c,online)+
      txt(359,y+28,version,c,19,680)+txt(413,y+27,state,ink,15.5,550);
    if(!n){
      const internet=local(450,127,
        ring(0,0,34,34,'none',sub,1.7)+ring(0,0,15,34,'none',sub,1.3)+
        path('M-34 0H34M-28 -18Q0 -7 28 -18M-28 18Q0 7 28 18M0 -34V34',sub,1.3));
      return finish(
        heading(t('工厂内网 · AI 资料助手','On-site AI document assistant'),t('升级目标  V1 → V2','Upgrade  V1 → V2'))+
        browser(25,88)+tower(232,86)+
        flow(164,224,120,blue)+signal('M224 142H164',sea,1.8)+path('M171 138L164 142L171 146',sea,1.8)+
        txt(194,104,t('内网','LAN'),blue,15)+
        path('M381 66V113M381 151V222',sub,1.5,'none',dash)+lock(381,131,hot)+
        internet+txt(87,218,t('工程师浏览器','Browser'),ink)+
        txt(290,218,t('本地服务 V1','Local service V1'),sea)+
        txt(449,218,t('公网隔离','No internet'),hot)+
        foot(t('保留可用的 V1，便于回退','Keep V1 available for rollback')));
    }
    if(n===1){
      const app=local(42,67,
        rect(0,0,51,34,'none',blue,2,1.5)+
        path('M0 10H51M7 17H32M7 23H23M7 29H42',sub,1.5)+
        many(3,i=>dot(6+i*5,5,1.5,blue)));
      const network=local(147,64,
        faint(.65,many(3,j=>many(2,k=>line([0,9+20*k],[21,j*18],blue,1.1)+
          line([21,j*18],[42,9+20*k],blue,1.1))))+
        many(2,j=>dot(0,9+j*20,3.5,blue)+dot(42,9+j*20,3.5,blue))+
        many(3,j=>dot(21,j*18,3.5,white,blue,1.75)));
      const corpus=local(44,157,
        many(3,i=>path(`M0 ${6+i*11}v7a23 6 0 0 0 46 0v-7`,sea,1.6)+
          path(`M0 ${6+i*11}a23 6 0 0 0 46 0`,sea,1.3))+
        ring(23,6,23,6,'none',sea,1.45)+ring(23,6,11,2.5,'none',sub,1.1));
      const libs=local(145,157,
        path('M6 6V0H48V32H42M0 7H42V38H0Z',sea,1.55)+
        path('M14 16L7 23L14 30M28 16L35 23L28 30M23 14L19 31',sub,1.8));
      return finish(
        heading(t('V2 离线安装包','V2 offline bundle'),t('现场主机 · 独立安装','Install V2 separately'))+
        path('M35 56H23V70M200 56H212V70M23 217V231H35M200 231H212V217',sub,1.5)+
        app+network+corpus+libs+
        txt(67,127,t('应用','App'),ink)+txt(168,127,t('模型','Model'),ink)+
        txt(67,221,t('资料索引','Index'),ink)+txt(168,221,t('运行库','Runtime'),ink)+
        signal('M212 144H233Q246 144 246 157V174Q246 187 259 187H279',blue,2)+arrow(279,187,blue)+
        slot(76,'V1',t('在用','Live'),sea,true)+slot(166,'V2',t('验证','Test'),blue,true)+
        foot(t('用户继续使用 V1，单独验证 V2','Users stay on V1 while V2 is tested')));
    }
    if(n===2){
      const state=Number(value)||0;
      const source=(x,y,letter,c)=>local(x,y,
        path('M6 1V-5H32L45 8V45H40',sub,1.15)+
        path('M0 0H27L39 12V51H0ZM27 0V12H39',c,1.8)+
        path('M6 8H17M6 43H32',c,1.5))+txt(x+19.5,y+35,letter,c,22,670);
      const row=(y,issue)=>{
        const stopped=issue===2,wrong=issue===1;
        const response=stopped?
          path(`M301 ${y}H325M354 ${y}H374`,sub,1.25,'none',dash)+cross(339,y)+
          path(`M383 ${y-24}H411L423 ${y-12}V${y+24}H383Z`,sub,1.2,'none',dash)+
          txt(403,y+6,'—',sub,19):
          flow(301,371,y,wrong?hot:sea)+source(382,y-24,wrong?'B':'A',wrong?hot:sea)+
          (wrong?cross(466,y):check(466,y));
        return ring(131,y-4,10,10,'none',blue,1.9)+path(`M138 ${y+3}l10 10`,blue,2.4)+
          flow(155,188,y,blue)+unit(196,y-20,66,stopped?hot:sea,!stopped)+
          response;
      };
      const result=state===2?t('服务未启动 · 继续使用 V1','Service failed to start · Keep V1 live'):
        state===1?t('服务在线但误引 B · 继续使用 V1','Online, wrong source B · Keep V1 live'):
          t('两次均引用 A · 恢复检查通过','Both runs cite A · Recovery test passed');
      return finish(
        heading(t('V2 重启 · 同一问题','V2 restart · Same query'),t('预期引用 A','Expected source A'))+
        label(24,99,t('重启前','Before'),ink,'start')+row(93,0)+
        line([24,145],[496,145],hair,1,dash)+
        label(24,206,t('重启后','After'),ink,'start')+row(200,state)+
        foot(result,state?hot:sea));
    }
    const target=alt?97:187,other=alt?187:97;
    return finish(
      heading(alt?t('异常后回退','Rollback'):t('切换用户入口','Switch user traffic'),
        alt?t('引用异常 · V2 → V1','Citation fault · V2 → V1'):t('验收通过 · V1 → V2','Tests passed · V1 → V2'))+
      browser(25,93,true)+txt(87,218,t('浏览器复测','Browser retest'),ink)+
      path(`M201 142V${other}H223M254 ${other}H275`,alt?hot:sub,1.35,'none',dash)+
      (alt?cross(239,other):path(`M235 ${other-6}v12M242 ${other-6}v12`,sub,2.25))+
      signal(`M164 142H201V${target}H276`,sea,2.25)+arrow(276,target,sea)+dot(201,142,4.5,sea)+
      slot(76,'V1',alt?t('在用','Live'):t('保留','Ready'),alt?sea:sub,alt)+
      slot(166,'V2',alt?t('停用','Off'):t('在用','Live'),alt?hot:sea,!alt)+
      foot(alt?t('V1 复测引用 A · V2 停用待查','V1 cites A again · V2 offline for review'):
        t('现场确认引用 A · 交接 V2','Source A verified on site · Hand over V2')));
  }

  return '';
}

// Shared values keep the particle geometry, control readouts and conclusions in sync.
const plans={
  cost:[12,18,24,30,36,42],baseline:[82,67,48,35,22,10],stressed:[93,76,61,45,33,18]
};
const sequence={
  truth:[53,65,75,86,78,63,57,53,47],pred:[53,61,68,77,86,90,84,72,65]
};
const ranking='BFDACEG',rank=ranking.indexOf('D')+1;
const lengths=[234,204,176,155,135,96,60];
// Controls change a hypothetical constraint or replay position. Measurements stay fixed.
const timeMark=k=>String(9+Math.floor(k/4)).padStart(2,'0')+':'+String(k%4*15).padStart(2,'0');
function experiment(id,n,alt,t){
  if(id==='efficiency'&&n===2)return [t('允许的最大降幅','Allowed accuracy drop'),0,60,50,v=>(v/100).toFixed(2)+t(' 个百分点',' pp')];
  if(id==='alignment'&&n===3)return [t('预测时刻','Forecast cutoff'),2,8,alt?8:4,timeMark];
  if(id==='graphics'&&n===3&&!alt)return [t('所需宽度 / 左通道净宽','Width relative to left aisle'),5,25,15,v=>(v/10).toFixed(1)+'×'];
  if(id==='transfer'&&n===2)return [t('续传块数','Blocks resumed'),0,7,4];
  if(id==='immersive'&&n===2)return [t('离目标面的高度','Height above target'),0,70,50,v=>v+' mm'];
  if(id==='decisions'&&n===3)return [t('风险指数上限','Risk limit'),10,100,alt?25:55];
  if(id==='forecast'&&n===3&&!alt)return [t('预测步长','Forecast horizon'),1,8,5];
  if(id==='vision'&&n===2)return [t('保留候选数','Shortlist size'),1,7,5];
}
function readout(id,k,t){
  if(id==='efficiency')return k<43?t('两项都超出容差。保留 FP32，或重新评估压缩方案。','Both losses exceed the budget. Keep FP32 or revisit compression.'):k<52?t('Top-5 达标，Top-1 超出容差。是否可用，取决于系统只取首项还是展示候选。','Only Top-5 passes. The decision depends on whether the application uses the first match or shows a shortlist.'):t('两项都满足容差。部署前还需复测目标设备的延迟。','Both meet the budget. Check latency on the target hardware next.');
  if(id==='alignment'){
    const a=k+1,b=Math.floor(k/2)+1-(k>=6?1:0);
    return t('截至 '+timeMark(k)+'，仪表 A 有 '+a+' 个读数，B 有 '+b+' 个。'+(k>=6?'B 在 10:30 缺测。':'')+(k===8?'报告刚送达，可用于本次预测。':'化验报告还未送达。'),
      timeMark(k)+' · '+a+' readings from A and '+b+' from B. '+(k>=6?'B has a gap at 10:30. ':'')+(k===8?'The lab result is now available.':'Lab result pending.'));
  }
  if(id==='graphics')return k<=10?t('两侧净宽均满足要求。仍需核对转弯空间和上方净空。','Both aisles meet this width. Check turning clearance and headroom next.'):k<=21?t('只有右侧通道足够宽。剖面只反映此处的净宽。','Only the right aisle fits here. Check the rest of the route for narrower sections.'):t('两侧通道都太窄。需要拆分部件或改选路线。','Neither aisle fits. Consider a different route or a smaller subassembly.');
  if(id==='transfer')return k===7?t('12 KiB 已全部写入。还需核对内容才能确认传输成功。','All 12 KiB have arrived. Verify the contents before marking the transfer complete.'):t('已写入 '+(5+k)+' KiB，下一块从偏移量 '+((5+k)*1024)+' B 开始，还差 '+(7-k)+' KiB。','Saved '+(5+k)+' KiB. Next offset '+((5+k)*1024)+' B. Remaining '+(7-k)+' KiB.');
  if(id==='immersive')return k?t('方块仍高出目标面 '+k+' mm。正面投影已重合，松手仍不能触发合成。','The block is '+k+' mm above the target. It looks aligned but releasing it here will not trigger crafting.'):t('方块已接触目标面。现在松手可以触发合成。','The block touches the target. It can now be released to craft the new part.');
  if(id==='decisions'){
    const best=plans.stressed.findIndex(r=>r<=k),count=plans.stressed.filter(r=>r<=k).length;
    if(best<0)return t('当前没有可行方案。最低风险指数为 18。','No feasible plan. The lowest risk index is 18.');
    return t(count+' 个方案达标。'+('ABCDEF'[best])+' 的成本最低，风险余量为 '+(k-plans.stressed[best])+'。',count+(count===1?' feasible plan. ':' feasible plans. ')+('ABCDEF'[best])+' has the lowest cost, with '+(k-plans.stressed[best])+' points of risk headroom.');
  }
  if(id==='forecast'){
    const {truth,pred}=sequence,model=Math.abs(pred[k]-truth[k]),base=Math.abs(truth[0]-truth[k]);
    return t('第 '+k+' 步绝对误差 · 模型 '+model+'，基线 '+base,'Absolute error at step '+k+' · model '+model+', baseline '+base);
  }
  return t('正确阶段排在第 '+rank+' 位。'+(k<rank?'当前列表遗漏了 D。':'当前列表包含 D。'),'Phase D ranks '+rank+'. '+(k<rank?'The shortlist misses D.':'The shortlist includes D.'));
}
function draw(id,n,alt,t,value){
  const ink='var(--d-ink)',sub='var(--d-sub)',sea='var(--d-sea)',blue='var(--d-blue)',hot='var(--d-hot)',rule='var(--d-hair)',paper='var(--d-paper)',card='var(--d-white)',pale='var(--d-pale)',wash='var(--d-wash)';
  const seq=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
  const tx=(x,y,s,c=ink,z=17,anchor='start',weight=540,face='')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${c}" style="font-size:${z}px;font-weight:${weight};${face}">${s}</text>`;
  const num=(x,y,s,c=ink,z=19,a='start')=>tx(x,y,s,c,z,a,600,'font-family:var(--mono,monospace);letter-spacing:-.04em');
  const mid=(x,y,s,c,z,w)=>tx(x,y,s,c,z,'middle',w);
  const end=(x,y,s,c,z,w)=>tx(x,y,s,c,z,'end',w);
  const g=(s,attr='')=>`<g ${attr}>${s}</g>`;
  const at=(x,y,s,k=1)=>g(s,`transform="translate(${x} ${y}) scale(${k})"`);
  const line=(d,c=ink,w=1.5,dash='',fill='none',signal=false)=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" ${dash?`stroke-dasharray="${dash}"`:''} ${signal?'data-signal=""':''}/>`;
  const run=(d,c=blue,w=2,dash='')=>line(d,c,w,dash,'none',true);
  const l=(x,y,X,Y,c=rule,w=1,dash='')=>line(`M${x} ${y}L${X} ${Y}`,c,w,dash);
  const dot=(x,y,r,c=sea,b='none',w=1.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${b}" stroke-width="${w}"/>`;
  const rect=(x,y,w,h,c=card,r=4,b='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${b}" stroke-width="${sw}"/>`;
  const grad=(id,stops,vertical=false)=>`<linearGradient id="wf-${id}" x2="${vertical?0:1}" y2="${vertical?1:0}">${stops.map((c,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const sign=(x,y,c=sea)=>dot(x,y,4.4,c,card,1.7)+dot(x,y,9,'none',c,1);
  const bar=(x,y,w,h,c=blue)=>`<g class="rise">${rect(x,y,w,h,c,2)}</g>`;
  const base=`<defs>${grad('metal',['#eff8ff','#a1bdd2','#e4f1fd','#6a89a9'],true)}${grad('side',['#365d8b','#a4c3dc','#6486a9'],true)}${grad('blue',['#6ba5f0','#2256a7'])}${grad('sea',['#57cbbb','#097f80'])}${grad('fog',[pale,paper],true)}<pattern id="wf-field" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M-1 1L1 -1 M0 6L6 0 M5 7L7 5" stroke="${sub}" opacity=".28" stroke-width="1"/></pattern></defs>`;
  const hatch='url(#wf-field)',metal='url(#wf-metal)',side='url(#wf-side)';
  const summary=(key,val,c=sea)=>l(22,245,498,245)+dot(28,270,4,c)+tx(41,276,key,sub,16)+end(497,277,val,c,19,650);
  const dim=(x,X,y,label,c=blue)=>l(x,y-9,x,y+11,c)+l(X,y-9,X,y+11,c)+run(`M${x} ${y}H${X}`,c,1.4)+line(`M${x} ${y}l8 -3v6zM${X} ${y}l-8 -3v6z`,c,1,'',c)+mid((x+X)/2,y-10,label,c,17,650);
  const columns=(left,right)=>tx(22,32,left,sub,16)+end(498,32,right,ink,16,610)+l(22,46,498,46);
  const wave=(arr,x,y,dx,dy)=>arr.map((v,i)=>(i?'L':'M')+(x+dx*i)+' '+(y-dy*v)).join('');
  const grid=(x,y,x2,y2,rows=4,cols=8)=>seq(rows+1,i=>l(x,y+(y2-y)*i/rows,x2,y+(y2-y)*i/rows,rule,1,i!==rows?'3 4':''))+seq(cols+1,i=>l(x+(x2-x)*i/cols,y,x+(x2-x)*i/cols,y2,rule,.7));
  const bars=(x,y,values,col)=>values.map((v,i)=>rect(x+i*5,y-v,3,v*2,col,1)).join('');
  let art='';
  switch(id){
    case 'workspace':{
      const beam=(x,y,z)=>at(x,y,
        line('M0 0L78 -39H194L116 0ZM0 105L78 66H194L116 105Z','#6386a6',1,'',metal)+
        line('M116 0L194 -39V-21L116 18ZM116 105L194 66V84L116 123ZM67 18L145 -21V66L67 105Z','#3d5f86',1,'',side)+
        line('M0 0H116V18H67V105H116V123H0V105H49V18H0Z',blue,1.7,'',pale)+
        line('M0 0H116V18H67V105H116V123H0V105H49V18H0Z',blue,1,'',hatch)+
        l(58,-9,58,133,sub,1,'6 3 1 3'),z);
      if(n<2){
        const doc=(y,k,v,c)=>at(23,y,rect(0,0,173,64,card,5,c,1.4)+tx(13,23,t('规范 ','Spec ')+k,c,16)+seq(3,j=>l(91,11+j*7,156-j*8,11+j*7,rule,1.65))+num(13,50,v,ink,20));
        art=columns(n?t('设计依据','Specifications'):t('对话中的引用','Cited source'),n?t('比较宽度','Compare widths'):t('定位草图尺寸','Linked dimension'))+
          doc(61,'A','120 mm',blue)+(n?doc(156,'B','0.14 m',hot):tx(24,166,t('保留原值','Unchanged'),sub,16)+tx(24,198,t('截面高度与厚度','Height and thickness'),ink,17))+
          run('M196 94C254 94 222 134 279 134',blue,2)+
          (n?run('M196 189C249 189 226 152 269 152',hot,2):'')+
          beam(294,117,.85)+l(294,90,294,115,blue,1,'3 3')+l(393,90,393,115,blue,1,'3 3')+
          dim(294,393,87,'120 mm',blue)+
          (n?line('M286 116V223H401V116Z',hot,1.6,'4 4')+l(285,164,293,164,hot,3)+l(394,164,402,164,hot,3)+end(496,221,'140 mm',hot,16,650):sign(289,124,blue))+
          summary(n?t('宽度差','Difference'):t('变更范围','Edit scope'),n?'140 − 120 = 20 mm':t('仅调整宽度','Width only'),n?hot:sea);
      }else if(n===2){
        const cut=value===1,positions=[145,222,298,461],delivery=cut?[145,365,405,461]:positions;
        art=columns(t('建模任务','Modeling job'),t('R1 · 计算进程 A','R1 · worker A'))+
          tx(23,94,t('任务事件','Job log'),ink)+tx(23,200,t('浏览器','Browser'),ink)+
          run('M118 88H492',blue,2.25)+run(cut?'M118 194H192M351 194H492':'M118 194H492',sea,2.3)+
          (cut?l(193,194,351,194,hot,1.6,'3 6')+mid(270,221,t('连接中断','Offline'),hot,16,600):'')+
          seq(4,i=>{const x=positions[i],dest=delivery[i],later=cut&&(i===1||i===2),c=later?hot:sub;
            return dot(x,88,5,blue)+num(x,73,'0'+(i+1),blue,15,'middle')+
            run('M'+x+' 94 C'+x+' 149 '+dest+' 134 '+dest+' 186',c,1.65,later?'5 3':'')+
            dot(dest,194,5,sea)+num(dest,222,'0'+(i+1),sea,15,'middle')})+
          summary(t('重放事件','Replayed events'),cut?'02  →  03':t('无需补收','None'));
      }else{
        const takeover=value===1,ok=!alt&&!takeover,c=ok?sea:hot;
        const test=(y,title,pair,reject)=>{
          const tone=reject?hot:sea;
          return run('M153 143C178 143 178 '+y+' 206 '+y,tone,1.7)+
            run('M388 '+y+'C418 '+y+' 408 143 439 143',tone,1.9,reject?'4 4':'')+
            rect(206,y-33,182,66,card,7,tone,1.3)+
            mid(297,y-8,title,sub,16,570)+num(297,y+19,pair,tone,20,'middle');
        };
        art=columns(t('进程 A 提交模型','Worker A submits'),t('写入前核验','Commit checks'))+
          beam(29,113,.59)+mid(89,221,'R1 · 120 mm',blue,16,630)+
          test(95,t('设计版本','Design revision'),alt?'R1 ≠ R2':'R1 = R1',alt)+
          test(193,t('任务归属','Job owner'),takeover?'A ≠ B':'A = A',takeover)+
          dot(465,143,26,pale,c,1.8)+dot(465,143,31,'none',c,1)+
          line(ok?'M453 142l9 9 15-18':'M455 133l20 20M475 133l-20 20',c,3.2)+
          summary(t('写入检查','Commit decision'),ok?t('允许 A 写入 R1','Accept A · R1'):alt?t('拒绝 A，保留 R2','Reject A · keep R2'):t('拒绝 A，仅 B 可写入','Reject A · B owns job'),c);
      }
      break;
    }
    case 'generation':{
      // An axonometric exploded view. The mating diameters share a 24:26 ratio.
      const wheel=(x,y,k=1)=>{
        const face=(p,r,c,w=1.3)=>'<ellipse cx="'+p+'" cy="0" rx="'+r*.41+'" ry="'+r+'" stroke="'+c+'" fill="none" stroke-width="'+w+'"/>';
        const piece=(p,q,r,c)=>face(p,r,c,2)+face(q,r,c,1.2)+seq(2,i=>l(p,i?r:-r,q,i?r:-r,c,1.7))+
          g(seq(12,j=>{let a=(j+.45)*Math.PI/12;return l(p+.41*r*Math.sin(a),r*Math.cos(a),q+.41*r*Math.sin(a),r*Math.cos(a),c,.75)}),'opacity=".34"');
        const body=piece(8,103,24,blue)+face(16,24,blue)+face(20,24,blue)+l(112,0,152,0,sub,1,'5 3')+
          piece(185,244,43,sub)+piece(162,185,60,blue)+face(162,54,blue)+face(162,26,sea,2.6)+face(176,26,sea,1.35)+
          seq(8,j=>{let a=j*Math.PI/4;return g(face(162+.41*43*Math.cos(a),4.6,blue),'transform="translate(0 '+(43*Math.sin(a))+')"')})+
          face(237,43,sub)+face(244,36,blue);
        return at(x,y,g(body,'transform="rotate(-12 124 0)"'),k);
      };
      if(!n){
        art=columns(t('装配变更','Assembly change'),t('参数来源','Parameter sources'))+
          wheel(32,143,.88)+seq(3,i=>{const y=84+i*57;return tx(276,y,[t('模型 · 轴径','Shaft in CAD'),t('要求 · 间隙','Required gap'),t('求解 · 孔径','Bore to solve')][i],sub,16)+
            end(497,y,['24 mm','1 mm','?'][i],[blue,sea,hot][i],18,620)})+
          summary(t('关联文件','Affected files'),t('三维模型与图纸','3D model + drawing'));
      }else if(n===1){
        const block=(x,y,k,v,c,w=118)=>rect(x,y,w,60,card,5,c)+mid(x+w/2,y+23,k,c,16,620)+mid(x+w/2,y+46,v,sub,15);
        art=columns(t('工具调用依赖','Tool dependencies'),t('输入 → 求解 → 出图','Inputs → sizing → files'))+
          run('M143 92C176 92 160 143 199 143',sea)+run('M143 194C176 194 160 143 199 143',blue)+
          run('M317 143C355 143 336 92 371 92',blue)+run('M430 122V164',sea)+
          block(25,62,t('设计约束','Constraint'),'1 mm',sea)+block(25,164,t('几何读取','Geometry'),'Ø24 mm',blue)+
          block(199,113,t('参数求解','Sizing'),'Ø26 mm',blue)+block(371,62,t('三维建模','Model'),'3D',blue)+block(371,164,t('工程图纸','Drawing'),'2D',sea)+
          summary(t('执行条件','Execution gate'),t('上游结果通过校验','Validated inputs'));
      }else if(n===2){
        const wrong=value===1,hold=value===2,shade=wrong?hot:sea,bore=wrong?25:26,radius=bore*3;
        art=columns(t('工具调用参数','Tool arguments'),t('轴径 24 mm','Shaft Ø24 mm'))+
          dot(122,143,91,pale,blue,1.3)+dot(122,143,91,hatch,blue,1.2)+
          dot(122,143,radius,wash,shade,2)+dot(122,143,72,metal,blue,1.35)+
          l(25,143,217,143,sub,1,'6 3')+l(122,49,122,237,sub,1,'6 3')+
          seq(8,j=>{const a=j*Math.PI/4;return dot(122+84.5*Math.cos(a),143+84.5*Math.sin(a),3.7,card,blue,1.1)})+
          run('M177 93L219 62H239',shade)+sign(177,93,shade)+
          seq(3,i=>{const y=79+i*43;return tx(249,y,[t('提议孔径','Bore'),t('单侧间隙','Radial gap'),t('工程师确认','Approval')][i],sub,16)+
            end(496,y,[bore+' mm',wrong?'0.5 mm':'1 mm',wrong?'—':hold?t('等待确认','Pending'):t('已确认','Granted')][i],i<2?shade:wrong?sub:hold?hot:sea,18,620)})+
          l(249,183,496,183)+num(496,217,'('+bore+' − 24) ÷ 2 = '+(wrong?'0.5':'1'),shade,19,'end')+
          summary(t('建模调用','Modeling call'),wrong?t('退回求解','Return to solver'):hold?t('等待授权','Await approval'):t('允许执行','Ready to run'),wrong||hold?hot:sea);
      }else if(!alt){
        art=columns(t('孔径复核','Bore diameter'),t('三处尺寸一致','All three match'))+
          wheel(25,145,.9)+
          seq(3,i=>{const y=85+i*57;return tx(278,y,[t('计算值','Calculated'),t('剖面实测','Measured'),t('图纸标注','Drawing')][i],sub,17)+num(497,y,'Ø26 mm',sea,18,'end')})+
          run('M171 137L202 65H246',sea,1.7)+sign(171,137,sea)+end(251,58,'Ø26',sea,14,600)+
          summary(t('复核方法','Verification'),t('测量导出模型','Measure exported part'));
      }else{
        art=columns(t('缺失约束','Missing constraint'),t('执行计划暂停','Plan suspended'))+
          seq(4,i=>{const x=70+126*i,c=i===0?sea:i===1?hot:sub;return (i<3?line('M'+(x+26)+' 133h74',i===0?sea:sub,1.7,i?'4 5':'','none',!i):'')+
            dot(x,133,26,i===1?hatch:card,c)+mid(x,140,['Ø24','?','—','—'][i],c,18,630)+mid(x,87,[t('轴径','Shaft'),t('径向间隙','Clearance'),t('计算','Sizing'),t('建模','Model')][i],ink,16)+mid(x,193,[t('已确认','Known'),t('待确认','Missing'),t('阻止','Blocked'),t('未执行','On hold')][i],c,16)})+
          summary(t('请求补充参数','Required input'),t('目标径向间隙','Radial clearance'),hot);
      }
      break;
    }
    case 'retrieval':{
      // Use the same folded passage in the source, dependency graph and review.
      const leaf=(x,y,c,variant=0)=>at(x,y,
        line('M0 0H17L25 8V31H0ZM17 0V8H25',c,1.5)+
        l(5,8,12,8,c,1.4)+l(5,15,20,15,variant?sub:c,1.35)+
        l(5,20,variant?16:20,20,variant?c:sub,1.35)+l(5,25,14,25,rule,1.2));
      const focus=(x,y,w,h,c)=>at(x,y,
        line('M0 11V0H11M'+(w-11)+' 0H'+w+'V11M'+w+' '+(h-11)+'V'+h+'h-11M11 '+h+'H0v-11',c,2.1));
      if(n===0){
        const sheet=at(40,77,
          line('M0 0H108L134 26V148H0ZM108 0V26H134',sub,1.65)+
          line('M108 0L134 26H108Z',blue,1.15,'',blue)+
          line('M13 16H63M70 16H89',blue,2.8)+
          line('M13 28H78M85 28H100M13 36H46M51 36H79M84 36H118',sub,1.1)+
          rect(13,46,108,36,'none',0,sub,1.2)+
          rect(13,46,108,10,pale,0)+
          line('M13 56H121M13 69H121M48 46V82M89 46V82',sub,1)+
          seq(2,i=>at(0,63+i*12,line('M18 0H37M55 0H75M96 0H113',rule,2.25)))+
          focus(8,91,118,38,sea)+
          line('M15 100H62M68 100H113M15 110H36M43 110H92M98 110H119M15 120H79',sea,1.9)+
          line('M14 138H56M62 138H90M102 138H120',rule,1.5));
        art=columns(t('文档识别','Document parsing'),t('可引用片段','Source passage'))+
          seq(2,i=>at(40+10*(i+1),77-9*(i+1),
            line('M0 7V0H108L134 26V148H126',i?rule:sub,1.35)))+
          sheet+
          run('M166 168L263 84M166 206L263 208',sea,1.55,'4 5')+
          focus(263,76,230,141,sea)+
          tx(282,107,t('例外条款','Exception'),sea,19,'start',650)+
          line('M282 124H360M368 124H468M282 136H317M326 136H408M417 136H469M282 148H399',sub,1.9)+
          line('M282 164H474',rule,1)+
          run('M284 177V188H301',blue,1.6)+line('M296 183L301 188L296 193',blue,1.6)+
          tx(312,194,t('引用基础规则','Refers to base rule'),ink,16)+
          summary(t('引文定位','Citation'),t('原页与段落位置','Page + passage'));
      }else if(n===1){
        const link=at(313,100,g(
          rect(-25,-8,30,16,'none',8,blue,2.6)+rect(-5,-8,30,16,'none',8,blue,2.6),'transform="rotate(-36)"'));
        const calendar=at(313,191,rect(-19,-16,38,33,'none',4,sea,1.7)+
          line('M-19 -6H19M-10 -21V-12M10 -21V-12',sea,2.1)+
          seq(2,i=>seq(3,j=>dot(-10+10*j,1+9*i,1.85,i===1&&j===1?sea:sub))));
        art=columns(t('原文快照','Source snapshots'),t('联合证据','Evidence set'))+
          seq(4,i=>{const y=78+i*45,c=i<2?blue:sea,join=i<2?100:191;
            return leaf(28,y-16,c,i%2)+
              tx(68,y+6,[t('基础条款','Base rule'),t('例外条款','Exception'),t('修订前版本','Earlier revision'),t('修订后版本','Later revision')][i],ink,16)+
              dot(202,y,3,c)+run('M202 '+y+'C239 '+y+' 230 '+join+' 268 '+join,c,1.8)+
              (i%2?dot(268,join,4,c)+l(273,join,285,join,c,1.5):'')})+
          link+calendar+
          seq(2,i=>{const y=100+i*91;return tx(353,y-4,i?t('日期适用性','Effective dates'):t('规则依赖','Rule dependency'),i?sea:blue,16,'start',630)+
            tx(353,y+18,i?t('比较生效区间','Compare intervals'):t('两条引文','Cite both'),sub,15)})+
          summary(t('引文定位','Citation anchor'),t('原文与偏移量','Source + offset'));
      }else if(n===2){
        const die=at(83,133,
          rect(-40,-40,80,80,'none',6,blue,1.7)+rect(-30,-30,60,60,pale,3,sub,1.15)+
          seq(4,j=>g(seq(7,k=>l(-27+9*k,-41,-27+9*k,-50,blue,1.9)),
            'transform="rotate('+(j*90)+')"'))+
          dot(-34,-34,2.2,blue)+
          seq(5,j=>l(-20+j*9,-18,-15+j*9,-18,sub,1.8)+l(-20+j*9,18,-15+j*9,18,sub,1.8)))+mid(83,139,'LLM',blue,20,690);
        const fields=at(219,154,rect(-23,-14,46,32,'none',3,sea,1.7)+
          seq(3,j=>dot(-15,-6+j*8,1.5,sea)+l(-8,-6+j*8,15-4*j,-6+j*8,sea,1.5)));
        const rules=at(419,154,
          line('M0 -19L20 0L0 19L-20 0Z',sea,1.8)+
          run('M-9 0L-2 7L10 -6',sea,2.2));
        art=columns(t('同一问题与证据','Same query and evidence'),'Qwen3 8B')+
          die+mid(83,214,t('本地推理','Local'),sub,16)+
          run('M133 133H151V95Q151 80 166 80H195',blue,1.8)+dot(151,133,3.5,blue)+
          leaf(206,64,blue)+tx(247,86,t('直接生成结论与引文','Generate answer and citations'),ink,16,'start',610)+
          run('M151 133V139Q151 154 166 154H195',sea,1.9)+fields+
          run('M242 154H399',sea,2.1)+line('M385 148L393 154L385 160',sea,2)+rules+
          mid(219,198,t('字段选择','Select fields'),sea,17,630)+mid(219,220,t('类型与日期','Type + date'),sub,15)+
          mid(419,198,t('规则执行','Apply rules'),sea,17,630)+mid(419,220,t('版本与引文','Check cites'),sub,15)+
          summary(t('比较对象','Comparison'),t('端到端问答流程','Entire pipeline'));
        if(value){
          const missing=value===1?t('适用日期','Date'):t('基础条款','Source rule');
          art=columns(t('结构化流程 · 证据核验','Evidence check'),t('示例','Example'))+
            die+mid(83,214,t('字段提取','Extract'),sub,16)+
            run('M133 133H172M165 127L172 133 165 139',blue,1.8)+
            seq(2,i=>{
              const y=99+i*68,fail=i===value-1,col=fail?hot:sea;
              return rect(180,y-24,142,48,'none',5,col,1.6)+
                tx(193,y+5,i?t('基础条款','Source rule'):t('适用日期','Date'),col,16)+
                at(301,y,fail?line('M-6 -6L6 6M-6 6L6 -6',hot,2):line('M-7 0L-2 5 7 -6',sea,2))+
                run('M322 '+y+'H345V133H371',col,1.7,'4 4');
            })+dot(395,133,22,'none',hot,2)+l(390,124,390,142,hot,3)+l(400,124,400,142,hot,3)+
            mid(412,191,value===1?t('补充日期','Ask for date'):t('补查原文','Find source'),hot,16)+
            summary(t('缺少依据','Missing'),missing,hot);
        }
      }else if(!alt){
        art=columns(t('合成文档问答','Synthetic Q&A'),t('12 题，每题两种问法','12 pairs of prompts'))+
          seq(2,i=>{const y=84+i*90,c=i?sea:blue,v=i?24:13;return tx(24,y,i?t('结构化流程','Structured pipeline'):t('直接生成','Direct generation'),ink,18,'start',610)+num(494,y,v+' / 24',c,22,'end')+
          seq(24,j=>at(25+19.6*j,y+13,
            line('M0 0H10L15 5V24H0Z',j<v?c:rule,1.25,'',j<v?c:'none')+
            (j<v?line('M3 10H12M3 15H10',c,1.55):line('M3 12H12',rule,1.2))))+
          run('M25 '+(y+43)+'h'+(v*19.6-4),c,1.45)})+
          summary(t('新增通过 / 新增失败','Gains / regressions'),'+11  /  0');
      }else{
        art=columns(t('新增通过的 11 题','Eleven additional passes'),t('按失败类型','Failure class'))+
          seq(3,i=>{const y=84+i*58,v=[8,2,1][i],c=[blue,sea,hot][i];return tx(22,y+5,[t('日期与版本','Date and version'),t('例外与基础规则','Linked rules'),t('缺少适用日期','Missing date')][i],ink,16)+
          seq(v,j=>leaf(209+31*j,y-16,c,j%2))+num(496,y+6,v,c,20,'end')})+
          summary(t('合成评测','Synthetic test'),t('11 = 8 + 2 + 1','11 = 8 + 2 + 1'));
      }
      break;
    }
    case 'vision':{
      if(n===3){
        const scores=alt?[83.96,96.18]:[17.77,51.55];
        art=columns((alt?'Top-5':'Top-1')+'  /  Cholec80',t('184,578 帧','184,578 frames'))+
          seq(5,i=>{const x=43+i*108;return l(x,70,x,205,rule,1,'3 4')+num(x,227,i*25+'%',sub,14,'middle')})+
          seq(2,i=>{const y=96+i*75,v=scores[i],c=i?sea:blue;
            return tx(43,y-13,i?t('领域适配','Adapted CLIP'):'CLIP',c,17,'start',610)+num(475,y-13,v.toFixed(2)+'%',c,22,'end')+
              rect(43,y,432,22,pale,3)+bar(43,y,4.32*v,22,i?'url(#wf-sea)':'url(#wf-blue)')+
              run('M43 '+(y+11)+'h'+4.32*v,c,1)+dot(43+4.32*v,y+11,4,card,c)
          })+summary(t('评估含训练帧','Includes training frames'),(alt?'+12.22':'+33.78')+t(' 个百分点',' pp'));
      }else{
        const frame=(x,y,j,c)=>at(x,y,
          rect(0,0,102,76,card,6,c,1.75)+
          line('M7 57Q26 '+(29+j*3)+' 44 49T94 43',sub,1.5)+
          line('M7 63Q26 '+(36+j*3)+' 44 55T94 49',rule,1.2)+
          g(line('M10 9L44 33L57 33M44 33L49 44M8 12L41 36L49 44',c,2),'transform="rotate('+(j-1)*6+' 10 9)"')+
          g(line('M94 64L69 40L56 44M91 67L66 43L63 31',c,2),'transform="rotate('+(j-1)*-7+' 94 64)"'));
        if(n===0){
          art=columns(t('关键帧序列','Video keyframes'),t('按时间戳匹配','Match by timestamp'))+
            seq(4,i=>{const x=27+121*i,c=i===2?sea:sub;return frame(x,67,i,c)+
              l(x+51,146,x+51,182,c,1.5,'3 3')+dot(x+51,182,4,c)+mid(x+51,217,['C','C','D','E'][i],c,18,620)})+
            run('M28 182H493',sub,1.6)+rect(263,60,118,90,'none',sea,2.2)+sign(320,182,sea)+
            summary(t('人工标注','Annotation'),t('选中帧 · 阶段 D','Selected frame · D'));
        }else if(n===1){
          const block=(x,y,w,txt,c)=>rect(x,y,w,48,card,5,c)+mid(x+w/2,y+30,txt,c,16,620);
          art=columns(t('图像与文本编码','Image and text encoders'),'CLIP')+
            at(27,60,frame(0,0,2,blue),.82)+
            seq(7,j=>l(31,151+10*j,[91,106,93,76,96,80,105][j],151+10*j,sea,j===3?2.5:1.25))+
            run('M111 91H142',blue)+run('M111 182H142',sea)+
            block(142,67,114,t('图像特征','Image'),blue)+block(142,158,114,t('文本特征','Text × 7'),sea)+
            run('M256 92C302 92 270 135 306 135',blue)+run('M256 182C302 182 270 135 306 135',sea)+
            block(306,111,99,t('适配器','Adapter'),ink)+run('M405 135H428',blue)+
            seq(7,i=>bar(433,84+i*15,lengths[ranking.indexOf('ABCDEFG'[i])]/4,8,i===3?sea:blue))+
            summary(t('排序依据','Rank by'),t('图文余弦相似度','Cosine similarity'));
        }else{
          const labels=ranking,cut=value??5;
          art=columns(t('候选阶段排名','Ranked phases'),t('人工标注 D','Reference D'))+
            seq(7,i=>{let y=68+24.7*i,c=i===rank-1?(cut>=rank?sea:hot):i===0?blue:sub;return num(26,y+5,'0'+(i+1),sub,15)+mid(77,y+5,labels[i],c,17,650)+
              bar(100,y-6,lengths[i],12,i===2||i===0?c:rule)+(i===2?sign(281,y,c):'')})+
            line('M361 57H371V'+(78+24.7*(cut-1))+'H361',cut>=rank?sea:hot,1.8)+tx(391,85,'Top-'+cut,ink,18)+tx(391,119,cut>=rank?t('命中','Hit'):t('遗漏','Miss'),cut>=rank?sea:hot,17)+
            summary(t('正确描述','Reference'),t('第 3 位，共 7 项','Rank 3 of 7'),cut>=rank?sea:hot);
        }
      }
      break;
    }
    case 'efficiency':{
      const pair=(y,a,b,label,leftGood)=>{
        const c=leftGood?sea:blue,d=leftGood?blue:sea;
        return tx(24,y,label,ink,16)+num(330,y,a,c,17,'end')+num(493,y,b,d,17,'end')+
          dot(leftGood?249:413,y-6,3.5,sea)+l(24,y+16,495,y+16,rule,1);
      };
      if(n===0){
        // Separate the unchanged encoder stack from the adapter's weight representation.
        const mat=(x,y,c,top)=>at(x,y,
          line('M0 0L75 27L150 0V7L75 34L0 7ZM75 27V34',c,1.5)+
          (top?line('M0 0L75 -27L150 0',c,1.65)+
            seq(5,j=>{const d=(j+1)*12.5;return l(d,-d*.36,d+75,27-d*.36,sub,.9)+
              l(150-d,-d*.36,75-d,27-d*.36,sub,.9)})+
            line('M50 0L75 -9L100 0L75 9Z',blue,1.8,'',blue):
            line('M0 0L19 -7M131 -7L150 0',c,1.4))+
          seq(7,j=>l(5+j*9,4+3.24*j,5+j*9,7+3.24*j,c,1.35)));
        const weights=(y,compact)=>{
          const c=compact?sea:blue,count=compact?1:4;
          return at(267,y,
            seq(count,i=>{
              const v=15*i-(count-1)*7.5;
              return at(0,v,
                line('M0 -5H112L124 -11V-1L112 5H0ZM112 -5V5',c,1.25,'',c)+
                seq(7,k=>l(14+k*14,-5,14+k*14,5,paper,.9))+
                (i===0?line('M0 -5L12 -11H124',c,1.2)+seq(7,k=>l(14+k*14,-5,26+k*14,-11,c,.9)):''));
            }))+num(414,y+6,compact?'INT8':'FP32',c,21);
        };
        art=columns(t('固定主干与评估集','Fixed backbone and data'),t('只换适配器','Adapter only'))+
          seq(4,j=>mat(24,159-j*20,j===3?blue:sub,j===3))+
          mid(99,221,t('CLIP 主干','CLIP backbone'),ink,17,600)+
          run('M174 140H190C227 140 211 98 258 98',blue,2.1)+
          run('M190 140C227 140 211 193 258 193',sea,2.1)+
          dot(190,140,3.2,sub)+line('M251 93L258 98L251 103',blue,2)+line('M251 188L258 193L251 198',sea,2)+
          weights(98,false)+weights(193,true)+
          summary(t('逐项比较','Measure'),t('体积 · 质量 · 时间','Size · quality · time'));
      }else if(n===1){
        // Both file volumes have the same cross-section. Length alone encodes MiB.
        const amount=[2.006,.507],scale=327/amount[0];
        const volume=(y,i)=>{
          const w=scale*amount[i],c=i?sea:blue;
          return num(23,y+18,i?'INT8':'FP32',c,19)+num(488,y-24,amount[i].toFixed(3),ink,20,'end')+
            at(119,y,
              line('M0 0h'+w+'v27H0Z',c,1.5,'',c)+
              line('M0 0L20 -11H'+(w+20)+'L'+w+' 0M'+w+' 27l20 -11v-27',c,1.7)+
              seq(Math.floor((w-2)/20),j=>line('M'+20*(j+1)+' 27V0l20 -11',c,1.15))+
              run('M0 32H'+w,c,1.6)+
              (i?l(w+22,15,347,15,rule,1.1,'5 5')+l(347,7,347,23,rule,1.5):''));
        };
        art=columns(t('适配器文件','Adapter file'),'MiB')+
          volume(96,0)+volume(193,1)+summary(t('文件缩小','File reduction'),'74.7%');
      }else if(n===2||alt){
        art=tx(23,33,n===2?t('检索复测','Retrieval test'):t('部署对照','Deployment'),sub,16)+
          end(330,33,'FP32',ink,17,650)+end(493,33,'INT8',ink,17,650)+l(22,47,498,47)+
          (n===2?
            pair(86,'51.55%','51.03%','Top-1',true)+pair(170,'96.18%','95.75%','Top-5',true)+
            seq(2,i=>{
              const y=i?211:127,loss=i?43:52,span=loss/60*302,threshold=478-(value??50)*302/60,score=loss<=(value??50)?sea:hot;
              return tx(24,y+5,t(i?'−0.43 个百分点':'−0.52 个百分点',i?'−0.43 pp':'−0.52 pp'),score,16)+
                l(176,y,478,y,rule,1.1,'5 5')+
                seq(7,j=>l(176+j*302/6,y-6,176+j*302/6,y+6,rule,1.15))+
                (i?num(176,236,'−0.6',sub,14,'middle')+num(327,236,'−0.3',sub,14,'middle')+num(478,236,'0',sub,14,'middle'):'')+
                run('M478 '+y+'h-'+span,score,2.3)+l(threshold,y-13,threshold,y+13,blue,2.5)+
                dot(478,y,4,'none',sub)+sign(478-span,y,score);
            })+
            summary(t('蓝线 · 容差','Blue mark · budget'),((value??50)/100).toFixed(2)+t(' 个百分点',' pp'),blue):
            pair(87,'2.006','0.507',t('文件 / MiB','File / MiB'),false)+
            pair(145,'51.55%','51.03%','Top-1',true)+
            pair(205,'0.0474','0.1605',t('耗时 / ms','CPU / ms'),true)+
            summary(t('绿色标记','Teal'),t('该项更优','Better on this metric')));
      }else{
        const values=['0.0474','0.1605'];
        art=columns(t('适配器单次调用','Adapter call'),'CPU  /  ms')+
          seq(2,i=>{
            const y=107+i*91,c=i?blue:sea,w=350*Number(values[i])/Number(values[1]);
            return num(22,y+5,i?'INT8':'FP32',c,20)+
              l(122,y,472,y,rule,1.25)+
              seq(21,j=>l(122+17.5*j,y+15,122+17.5*j,y+(j%5===0?25:20),sub,1.1))+
              bar(122,y-6,w,12,c)+run('M122 '+y+'h'+w,c,2)+
              l(122+w,y-15,122+w,y+14,c,1.6)+sign(122+w,y,c)+
              num(491,y-22,values[i],ink,20,'end');
          })+
          summary(t('INT8 耗时','INT8 latency'),t('为 FP32 的 3.39 倍','3.39× FP32'),hot);
      }
      break;
    }
    case 'alignment':{
      const x=i=>120+i*44,cut=n===3?(value??(alt?8:4)):8,cutX=x(cut);
      const marks=['09:00','09:30','10:00','10:30','11:00'];
      art=seq(5,j=>{
        const u=x(2*j),active=n===3&&u===cutX;
        return num(u,33,marks[j],active?blue:sub,16,'middle')+
          l(u,49,u,223,active?blue:rule,active?1.8:1,active?'':'3 5');
      });
      if(!n){
        art+=tx(22,91,t('采样','Sample'),ink,16)+tx(22,207,t('报告','Report'),ink,16)+
          run('M120 85V133Q120 145 132 145H460Q472 145 472 157V201',blue,2.2)+
          sign(120,85,blue)+sign(472,201,sea)+
          tx(142,91,t('对应 09:00 的工况','Conditions at 09:00'),blue,17)+
          end(451,207,t('11:00 开始可用','Available from 11:00'),sea,17)+
          mid(296,129,t('等待化验','Pending result'),sub,16)+
          summary(t('报告延迟','Reporting lag'),t('2 小时','2 hours'));
      }else{
        if(n===3&&cut%2)art+=l(cutX,49,cutX,223,blue,1.8);
        const lane=(row,y)=>{
          const z=row?sea:blue;
          return tx(20,y+6,row?t('仪表 B','Meter B'):t('仪表 A','Meter A'),ink,16)+
            l(x(0),y,x(8),y,rule,1.1,'3 5')+
            (row&&cut>4?run('M120 '+y+'H'+x(4),z,1.65)+l(x(4)+5,y,x(8)-5,y,rule,1,'2 7'):run('M120 '+y+'H'+(row?x(2*Math.floor(cut/2)):cutX),z,1.65))+
            seq(row?5:9,j=>{
              const k=row?2*j:j,u=x(k);
              if(k>cut)return dot(u,y,4,'none',rule);
              if(row&&k===6)return dot(u,y,7,'none',hot,1.7)+line('M380 '+(y-4)+'l8 8',hot,1.7);
              if(row&&k===2&&n===1)return dot(u,y-7,5.5,hot,card)+dot(u,y+7,5.5,hot,card);
              return dot(u,y,5,z,card);
            });
        };
        art+=lane(0,79)+lane(1,134);
        if(n===1){
          art+=l(208,151,208,181,hot)+l(384,145,384,181,hot)+
            mid(208,205,t('重复记录','Duplicate entry'),hot,17,600)+mid(384,205,t('缺少读数','Missing'),hot,17,600)+
            summary(t('采样间隔 A / B','Intervals A / B'),'15 min  /  30 min',blue);
        }else{
          const pending=cut<8;
          art+=tx(20,208,t('化验','Lab'),ink,16)+dot(x(0),202,6,'none',blue,2)+
            run('M127 202H'+(cutX-10),pending?hot:sea,2.2,'5 4')+
            (pending?sign(cutX,202,hot)+l(cutX+10,202,464,202,rule,1,'3 5')+
              dot(472,202,6,'none',sub,1.3)+mid(296,184,t('等待报告','Pending result'),hot,16):
              sign(472,202,sea)+end(455,188,t('收到报告','Report arrives'),sea,16))+
            summary(n===2?t('清洗后','After cleaning'):t('化验结果','Lab result'),
              n===2?t('去重，保留缺口','Gap preserved'):timeMark(cut)+(pending?t('  不可用','   Excluded'):t('  可用','   Included')),pending?hot:sea);
        }
      }
      break;
    }
    case 'forecast':{
      // The paired comparison and both peak markers derive from this exact illustrative trace.
      const prev=[16,21,17,23,35,33,27,39,42,53],{truth,pred}=sequence;
      const err=(values,k)=>values.slice(k,k+4).reduce((s,v,j)=>s+Math.abs(v-truth[k+j]),0)/4;
      if(alt){
        const persistent=truth.map(()=>prev.at(-1));
        art=columns(t('平均绝对误差','Mean absolute error'),t('越低越好','Lower is better'))+
          seq(2,j=>{
            const y=78+94*j;
            return mid(68,y+22,j?t('后四步','5–8'):t('前四步','1–4'),ink,17,640)+
              seq(2,i=>{
                const v=err(i?persistent:pred,4*j+1),c=i?sea:blue,Y=y+32*i;
                return end(200,Y+6,i?t('基线','Baseline'):t('模型','Model'),c,16)+
                  bar(217,Y-7,v*9,15,c)+num(228+v*9,Y+6,String(v),c,17);
              });
          })+summary(t('优势区间','Model advantage'),t('第 1–4 步','Steps 1–4'),blue);
        break;
      }
      const X=264,dx=27,y=v=>222-v*1.46;
      const path=values=>wave(values,X,222,dx,1.46),history=wave(prev,21,222,dx,1.46);
      const peak=(series)=>series.indexOf(Math.max(...series));
      const A=peak(truth),P=peak(pred),xa=X+dx*A,xp=X+dx*P;
      if(n===1){
        const signals=[[14,15,15,19,36,39,38,42,42,45],[14,14,15,15,16,16,17,39,42,53]];
        art=columns(t('两路传感器','Two signals'),t('预测起点','Forecast origin'))+
          l(474,53,474,227,sub,1.2,'4 4')+seq(2,j=>{
            const baseY=124+94*j,values=signals[j],c=j?sea:blue;
            return tx(22,baseY-24,j?t('响应','Response'):t('输入','Input'),c,16)+
              l(117,baseY,474,baseY,rule)+run(wave(values,118,baseY,39.5,1.25),c,2.5)+
              seq(10,i=>dot(118+39.5*i,baseY-values[i]*1.25,3,c));
          })+
          sign(276,79,blue)+sign(394.5,169.25,sea)+
          l(276,92,276,139,blue,1.2,'4 4')+l(394.5,140,394.5,157,sea,1.2,'4 4')+
          run('M276 139H394.5',hot,1.7,'4 3')+
          summary(t('特征窗口','Features'),t('滞后值与滚动统计','Lags and rolling statistics'),blue);
        break;
      }
      if(!n){
        const split=337;
        art=columns(t('训练时段','Training period'),t('留出时段','Held-out period'))+
          l(split,48,split,232,hot,1.6,'5 5')+
          seq(2,i=>{
            const start=i?178:113,row=107+i*88,c=i?hot:sea;
            return tx(23,row-28,i?t('跨入留出段','Crosses split'):t('目标全在训练段','All targets in training'),c,16)+
              run('M24 '+row+'H'+(start-4),blue,2.2)+dot(start-7,row,4,blue)+
              seq(8,j=>{const x=start+27*j,beyond=x>split,color=beyond?hot:sea;
                return rect(x,row-12,22,26,beyond?wash:pale,3,color,1.4)+num(x+11,row+6,''+(j+1),color,15,'middle')})+
              end(496,row+6,i?t('剔除','Exclude'):t('保留','Keep'),c,17,640);
          })+summary(t('训练窗口','Training window'),t('检查全部 8 个目标','Check all 8 targets'));
        break;
      }
      art=columns(t('多步预测','Forecast horizon'),n===3?t('第 '+(value??5)+' 步 / 共 8 步','Step '+(value??5)+' of 8'):t('未来 8 步','8 steps ahead'))+
        seq(5,j=>l(21,62+38*j,480,62+38*j,rule,1,'3 5'))+
        l(X,52,X,219,sub,1.2,'5 4')+run(history,sub,2.1)+seq(10,i=>dot(21+i*dx,y(prev[i]),3,sub));
      {
        const both=n===3,step=value??5,marker=X+dx*step;
        art+=num(X,235,'t',sub,15,'middle')+
          [1,3,5,8].map(j=>num(X+dx*j,235,'+'+j,sub,15,'middle')).join('')+
          run('M28 80H60',blue,2.3,'6 4')+tx(72,85,t('模型','Model'),blue,16)+
          run('M28 109H60',sea,2.3)+tx(72,115,both?t('实测','Actual'):t('最近读数基线','Persistence'),sea,16)+
          (both?run(path(truth),sea,2.5)+sign(xa,y(truth[A]),sea):
            run('M264 '+y(prev.at(-1))+'H480',sea,2.2))+
          run(path(pred),blue,2.6,'6 4')+sign(xp,y(pred[P]),blue)+
          (both?l(marker,55,marker,216,hot,1.65,'3 3')+dot(marker,y(pred[step]),4.8,blue,card)+dot(marker,y(truth[step]),4.8,sea,card)+num(174,85,String(pred[step]),blue,17)+num(174,115,String(truth[step]),sea,17):'')+
          summary(both?t('实测峰值 → 预测峰值','Actual → predicted peak'):t('预测峰值','Forecast peak'),both?'t + '+A+'  →  t + '+P:t('第 5 步','Step 5'),both?hot:blue);
      }
      break;
    }
    case 'decisions':{
      // Both axes use illustrative index values, not actual plant costs or risk probabilities.
      const {baseline:baseRisk,stressed:trial,cost}=plans,limit=value??(alt?25:55);
      const risk=n>=2?trial:baseRisk;
      const X=i=>88+74*i,Y=v=>208-v*1.54,u=Y(limit);
      const best=risk.findIndex(v=>v<=limit);
      art=columns(t('风险指数 ↑','Risk index ↑'),t('成本指数 →','Cost index →'))+
        l(62,53,62,210,sub)+l(62,210,487,210,sub)+
        (n?run('M63 '+u+'H487',hot,1.75,'6 4')+num(53,u+5,String(limit),hot,16,'end'):'')+
        (!n?run('M'+risk.map((v,i)=>X(i)+' '+Y(v)).join('L'),sub,1.35,'4 5'):'')+
        [0,25,50,75,100].map(v=>n&&Math.abs(v-limit)<12?'':num(53,Y(v)+5,''+v,sub,14,'end')+l(63,Y(v),487,Y(v),rule,1,'2 6')).join('')+
        seq(6,i=>{
          const x=X(i),y=Y(risk[i]),start=Y(baseRisk[i]),picked=n>0&&n!==2&&i===best;
          const c=n&&risk[i]>limit?hot:picked?sea:blue;
          return (n===2?dot(x,start,4,'none',sub,1.6)+run('M'+x+' '+(start-4)+'V'+(y+5),c,1.5):'')+
            (picked?dot(x,y,11.5,'none',sea,1.5):'')+dot(x,y,5.7,c)+
            (picked?tx(x+(i===5?-13:13),y+18,'ABCDEF'[i]+' · '+risk[i],c,16,i===5?'end':'start',650):
              tx(x+12,y+(n>=2&&i===2?-2:6),'ABCDEF'[i],c,16,'start',650))+
            num(x,233,String(cost[i]),picked?sea:sub,15,'middle');
        })+
        summary([t('帕累托前沿','Pareto frontier'),t('最低成本方案','Least-cost option'),t('风险越界','Limit breached'),t('最低成本方案','Least-cost option')][n],
          [t('六组候选参数','Six candidates'),t('C  ·  成本 24','C  ·  Cost 24'),t('C  ·  48 → 61','C  ·  48 → 61'),best<0?t('无可行解','No feasible plan'):'ABCDEF'[best]+t('  ·  成本 ','  ·  Cost ')+cost[best]][n],n===2||best<0?hot:sea);
      break;
    }
    case 'integration':{
      // The three timelines use one clock. A dashed lead is an unknown future, not a measured delay.
      const X=i=>118+46*i,reply=n>=1&&!alt,level=n>=2&&!alt;
      const second=n>=2&&!alt?1+2*(value||0):1,ack=X(second),late=second>4,replyColor=late?hot:sea;
      const trace='M118 224H302Q324 224 338 207C365 179 391 176 420 179S465 175 486 175';
      const timeline=seq(9,i=>{
        const accent=i===0?blue:i===second&&reply?replyColor:i===4&&level?sea:sub;
        return l(X(i),45,X(i),232,rule,1,'3 5')+l(X(i),37,X(i),42,accent,1.4)+num(X(i),27,i+'s',accent,15,'middle');
      });
      const lanes=seq(3,i=>{
        const y=75+i*69;
        return tx(20,y,[t('发送','Send'),t('应答','Reply'),t('读数','Sensor')][i],sub,16)+l(118,y+11,486,y+11,rule);
      });
      const pulse=(x,y,c)=>run('M111 '+(y+31)+'H'+x+'V'+y+'h21v31H486',c,2.4)+sign(x,y,c);
      const empty=(y,c)=>l(118,y,486,y,c,1.45,'5 5');
      const aligned=level?(n===2?l(ack,133,ack,175,replyColor,1.3,'4 4'):'')+l(302,153,302,215,sea,1.4,'4 4'):'';
      art=timeline+lanes+aligned+pulse(118,55,blue)+
        (reply?pulse(ack,124,replyColor):empty(155,alt?hot:sub))+
        (level?run(trace,blue,2.4,n===3?'7 4':'')+sign(302,224,sea):
          alt?run('M118 224H486',hot,1.9):empty(224,sub));
      if(!n){
        art+=mid(330,67,t('应用发出指令','Command issued'),blue,17)+
          mid(330,135,t('控制器接收确认','Controller receipt'),sub,16)+mid(330,204,t('传感器反馈','Sensor feedback'),sub,16);
      }else if(alt){
        art+=mid(339,65,t('已确认发送','Send logged'),blue,17)+
          mid(339,133,t('未收到应答','No reply'),hot,17)+mid(339,201,t('未检测到变化','No change detected'),hot,17)+
          line('M157 148l14 14m0-14-14 14',hot,2)+l(164,46,164,143,hot,1.5,'4 4');
      }else if(n===1){
        art+=l(118,89,118,114,sea,1.2)+l(164,88,164,114,sea,1.2)+run('M118 104H164',sea,2)+
          line('M125 100l-7 4 7 4M157 100l7 4-7 4',sea,1.9)+
          tx(182,111,t('第 1 秒收到应答','Reply at 1 s'),sea,17)+
          run('M118 224H164',sub,2.2)+dot(164,224,3.5,sea)+
          mid(340,202,t('等待现场反馈','Awaiting sensor response'),sub,16);
      }else if(n===2){
        art+=dim(Math.min(ack,302),Math.max(ack,302),189,Math.abs(4-second)+' s',replyColor)+
          mid(324,65,t('按发送时刻对齐','Aligned to send time'),blue,16)+
          dot(486,175,4,blue,card,1);
      }else{
        art+=run('M118 224H302Q321 224 340 219C372 200 397 205 418 207S469 201 486 198',sea,2.7)+
          line('M374 65H393',blue,2.3,'6 4')+tx(400,71,t('模拟回放','Simulation'),blue,16)+
          run('M374 119H393',sea,2.7)+tx(400,125,t('现场复测','Field test'),sea,16)+
          dot(486,175,4,blue,card,1)+dot(486,198,4,sea,card,1)+
          l(497,175,497,198,sub,1.2)+l(493,175,501,175,sub,1.2)+l(493,198,501,198,sub,1.2)+
          end(279,197,t('同一响应起点','Same onset'),sea,16);
      }
      art+=summary([t('时间基准','Time origin'),t('通信往返','Round trip'),late?t('读数早于应答','Sensor leads by'):t('应答至读数变化','After reply'),alt?t('先查设备日志','Device logs'):t('复测结果','Field test')][n],
        [t('指令发出  0 s','Command at 0 s'),'1 s',late?'5 − 4 = 1 s':'4 − '+second+' = '+(4-second)+' s',alt?t('核对收发状态','Check receipt and reply'):t('均在第 4 秒响应','Both rise at 4 s')][n],alt||late?hot:sea);
      break;
    }
    case 'systems':case 'transfer':case 'deployment':art=systemsArt(id,n,alt,t,value);break;
    default:art=engineeringArt(id,n,alt,t,value);
  }
  return `<svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${base}${art}</svg>`;
}
const alternateStep={
 "workspace": [
  "拦截旧结果",
  "Stale result"
 ],
 "generation": [
  "请求补充",
  "Clarify"
 ],
 "retrieval": [
  "差异分析",
  "Breakdown"
 ],
 "vision": [
  "前五命中",
  "Top-5"
 ],
 "efficiency": [
  "部署取舍",
  "Trade-offs"
 ],
 "alignment": [
  "回放 11:00",
  "11:00 replay"
 ],
 "forecast": [
  "基线对照",
  "Baseline"
 ],
 "decisions": [
  "约束变化",
  "New limit"
 ],
 "assembly": [
  "干涉检查",
  "Interference"
 ],
 "graphics": [
  "拆卸净空",
  "Headroom"
 ],
 "systems": [
  "退回申请",
  "Returned"
 ],
 "integration": [
  "应答缺失",
  "No reply"
 ],
 "transfer": [
  "内容损坏",
  "Corruption"
 ],
 "deployment": [
  "回退复测",
  "Rollback"
 ],
 "immersive": [
  "区域外释放",
  "Out of bounds"
 ]
};
// Values here determine both the narrative and the drawing. These cases use illustrative inputs.
const scenarios=new Map();
function scenario(id,n,alt,t){
  if(id==='retrieval'&&n===2)return {
    label:t('可用证据','Available evidence'),
    options:t(['证据齐全','缺少日期','缺少原文'],['Complete','No date','No source']),
    explain:i=>!i?null:i===1?t(
      ['缺少适用日期时，先确认时间范围','两版规则都与问题相关，但问题没有说明业务发生日期。检索分数不能确定适用版本。先请用户补充日期，再按生效区间选择条款，保留原文位置。'],
      ['Ask for the effective date before choosing a version','Two versions match the query. The retrieval score cannot tell which rule applied at the time. Ask when the event occurred, then check the effective interval and cite the relevant passage.']):
      t(['引用无法追溯时，暂停作答','检索结果包含例外条款，却缺少它引用的基础规则。先在访问权限内补查原文。证据仍不完整时，指出缺少哪一项依据，保留人工复核入口。'],
      ['Withhold an answer when the source is missing','The retrieved exception depends on a rule missing from the evidence. Look for the original clause within the reader’s permissions. If the gap remains, identify the missing source for review.'])
  };
  if(id==='systems'&&n===2)return {
    label:t('申请保存后的再次提交','After the original request is saved'),
    options:t(['原请求重试','只读账号','旧版提交'],['Retry','Read only','Old version']),
    explain:i=>!i?null:i===1?t(
      ['在接口层校验写入权限','原申请已在待审队列。此时用只读账号直接向接口提交新申请，后端独立校验身份和写入权限，拒绝这次请求。即使跳过页面上的按钮限制，数据库里也只有原来的一份待审申请。'],
      ['Enforce write permissions at the API','A read-only account bypasses the disabled button and submits directly to the API. The service independently verifies identity and write access. It rejects the change, leaving only the original request pending.']):
      t(['识别并发编辑造成的版本冲突','另一位操作员从旧页面提交表单，接口发现表单版本与当前记录不符，要求重新加载后核对。原签字记录和待审申请均保持不变，避免旧页面上的内容覆盖后续修改。'],
      ['Detect a conflict between concurrent edits','An operator submits an older copy of the form. The API compares its revision with the current record and requests a reload. The pending request and signed entry remain intact, protecting newer edits from a stale submission.'])
  };
  if(id==='deployment'&&n===2)return {
    label:t('V2 重启后的验收结果','Result after restarting V2'),
    options:t(['引用正确','引用错误','服务未启动'],['Correct','Wrong source','Start failed']),
    explain:i=>!i?null:i===1?t(
      ['定位重启前后的引用差异','重启前，V2 引用手册 A。重启后，同一问题却指向 B。先让用户继续使用 V1，再核对 V2 实际加载的资料索引、配置和引文位置。修正后重复启动与查询过程，确认修复在重启后仍然有效。'],
      ['Trace a citation change after restart','V2 cites manual A before restart and B afterward. Keep users on V1 while checking the loaded index, configuration and citation target in V2. Correct the discrepancy, then repeat the restart and query to verify that the fix persists.']):
      t(['在旧版服务运行期间排查启动故障','V2 重启后没有返回结果。先保留 V1 服务，再从启动日志检查运行库、模型文件和访问权限。恢复进程后仍需通过浏览器重新提问、打开手册 A，以确认用户能完成原来的操作。'],
      ['Diagnose a failed restart while V1 remains available','V2 returns no result. Keep V1 available and use the startup logs to check runtime dependencies, model files and permissions. Once V2 starts, repeat the question in the browser and open manual A to verify the complete user workflow.']),
    remedy:i=>i===1?t('修正引用并复测','Correct citation and retest'):t('恢复服务并复测','Restore service and retest')
  };
  if(id==='assembly'&&n===2)return {
    label:t('尺寸组合','Tolerance case'),
    options:t(['公称尺寸','最小间隙','最大间隙'],['Nominal','Tightest','Widest']),
    explain:i=>!i?null:i===1?t(
      ['校核最小间隙与滑动要求','按示例公差，最小孔径 25.8 mm 与最大轴径 24.1 mm 组合时，单侧间隙降至 0.85 mm。若滑动要求至少留出 1 mm，即使公称间隙达标，也需调整尺寸或收紧公差。'],
      ['Check minimum clearance against the sliding requirement','The smallest bore of 25.8 mm and largest shaft of 24.1 mm leave 0.85 mm per side. If the design requires at least 1 mm, the nominal size passes but the tolerance limits call for revised dimensions or tighter tolerances.']):
      t(['核对最大游隙与允许偏差','最大孔径 26.2 mm 与最小轴径 23.9 mm 组合时，单侧间隙达到 1.15 mm。间隙增大可以降低干涉风险，也会增加径向游隙。配合设计需要同时满足滑动间隙下限和游隙上限。'],
      ['Check the maximum permitted play','A 26.2 mm bore around a 23.9 mm shaft leaves 1.15 mm per side. The larger gap reduces the chance of interference and allows more radial movement. A fit must meet both the minimum clearance and the upper limit on play.'])
  };

  if(id==='workspace'&&n===2)return {
    label:t('浏览器连接','Client connection'),
    options:t(['持续在线','断线后重连'],['Connected','Disconnect & resume']),initial:1,
    explain:i=>i?null:t(
      ['跟踪长任务的执行进度','设计版本 R1 和确认后的参数随任务保存。后台进程依次记录四条进度事件，浏览器按编号接收。切换到断线重连时，可以看到系统如何根据最后收到的事件编号恢复进度。'],
      ['Follow progress on a long-running job','The job stores the approved parameters and revision R1. A background worker records four numbered events and the browser receives them in order. Simulate a disconnect to see how the last event ID supports recovery.'])
  };
  if(id==='workspace'&&n===3)return {
    label:t('任务归属','Current job owner'),
    options:t(['原进程 A','接管进程 B'],['Original worker A','Replacement B']),
    explain:i=>!i?null:alt?t(
      ['检查版本与任务归属的双重冲突','工程师已保存 R2，任务也已转交给进程 B。进程 A 此时交回基于 R1 的结果，两个条件均不满足，服务端拒绝写入。即使改由 B 提交，也必须先按 R2 重新计算。'],
      ['Check for simultaneous revision and ownership conflicts','Worker A returns its R1 model after B has taken over and the engineer has saved R2. Both checks fail. Even the current worker B must compute against R2 before it can update the design.']):
      t(['任务接管后撤销旧进程的写入权限','进程 A 失联后，B 接管同一份 R1 任务。A 恢复后交回的结果仍与设计版本匹配，因此还要在写入时校验任务归属。只有当前进程 B 能提交，旧进程不能覆盖接管后的结果。'],
      ['Restrict writes to the current worker after handoff','B takes over the R1 job after A stops responding. When A recovers, its result still matches the design revision. Checking ownership at commit time ensures that only B can write to the active design.'])
  };
  if(id==='integration'&&n===2)return {
    label:t('应用收到应答的时刻','Reply arrival time'),
    options:[1,3,5].map(s=>t('应答 '+s+' 秒','Reply at '+s+' s')),
    explain:i=>!i?null:i===1?t(
      ['识别应答时刻对延迟测量的影响','保持发送时刻和传感器曲线不变，将应答推迟到第 3 秒。应答与首次读数变化只相隔 1 秒，从发送到读数变化仍是 4 秒。若以应答时刻开始计时，就会误以为设备响应变快。'],
      ['Measure the effect of a delayed acknowledgment','Move the reply to three seconds while keeping the command and sensor trace fixed. The gap shrinks to one second, yet the first change still occurs four seconds after transmission. Timing from the reply alone would make the same process appear faster.']):
      t(['区分消息到达顺序与设备执行顺序','第 4 秒读数发生变化，第 5 秒应用才收到应答。先后收到的消息未必反映设备端的执行顺序。还需核对设备时间戳、时钟偏差和两条采集链路，才能判断延迟发生在哪一段。'],
      ['Distinguish message arrival from execution order','The application sees a sensor change at four seconds and receives the reply at five. Arrival order alone cannot establish when the device acted. Compare device timestamps, clock offsets and both communication paths to locate the delay.'])
  };
  if(id==='generation'&&n===2)return {
    label:t('建模请求','Modeling request'),
    options:t(['参数正确','孔径偏小','尚未授权'],['Valid call','Small bore','No approval']),
    explain:i=>i===0?null:i===1?t(
      ['阻止违反设计约束的工具调用','孔径 25 mm 虽然通过单位和类型校验，与 24 mm 的轴配合后，单侧间隙却只有 0.5 mm，低于要求的 1 mm。校验器将偏差返回求解环节，暂停后续建模与制图。'],
      ['Block a tool call that violates the design constraint','The 25 mm bore passes type and unit checks, but a 24 mm shaft leaves only 0.5 mm per side against a 1 mm requirement. The validator returns the discrepancy to the solver and pauses modeling and drawing.']):
      t(['将尺寸校验与变更授权分开','26 mm 的孔径符合间隙要求。由于修改设计还需工程师确认，工作台保留计算依据和拟变更范围，等待授权。确认后，建模工具才能写入新尺寸，制图工具再按更新后的模型出图。'],
      ['Keep design approval separate from validation','A 26 mm bore meets the clearance requirement. The workspace retains the supporting calculation and proposed change for the engineer to review. Approval allows the modeling tool to write the new dimension and the drawing tool to use the updated part.']),
    remedy:i=>i===1?t('重新求解孔径','Recalculate bore'):t('确认变更','Approve change')
  };
}
const progress=new Map(),relatedSteps=new Map();
const pad=n=>String(n).padStart(2,'0');
export function diagrams(t,stories){
  const shortNames={workspace:'Workspace',generation:'LLM tools',retrieval:'Document QA',vision:'Image–text',efficiency:'Quantization',alignment:'Alignment',forecast:'Forecasting',decisions:'Optimization',assembly:'Tolerances',graphics:'3D workshop',systems:'Full stack',integration:'Integration',transfer:'File transfer',deployment:'Deployment',immersive:'VR interaction'};
  const zhNames={workspace:'大模型工作台',generation:'工具编排',retrieval:'文档检索',vision:'图文检索',efficiency:'适配器量化',alignment:'时序对齐',forecast:'多步预测',decisions:'优化与仿真',assembly:'装配与公差',graphics:'三维车间',systems:'全栈系统',integration:'现场联调',transfer:'断点续传',deployment:'离线部署',immersive:'VR 交互'};
  const options=stories.map(([id,title],i)=>'<option value="'+i+'">'+pad(i+1)+'  '+t(zhNames[id]||title[0],shortNames[id]||title[1])+'</option>').join('');
  return `<section class="flow-lab" id="project-studies" translate="no" aria-labelledby="study-head">
    <header class="flow-header">
      <div class="flow-brief"><span>${t('交互图解','Interactive workflow')}<button type="button" data-try-step></button></span><h2 id="study-head"></h2></div>
      <div class="flow-picker">
        <button type="button" data-skip="-1" aria-label="${t('上一个项目','Previous project')}">←</button>
        <select aria-label="${t('选择图解项目','Select project')}">${options}</select>
        <button type="button" data-skip="1" aria-label="${t('下一个项目','Next project')}">→</button>
      </div>
    </header>
    <div class="flow-steps" role="group" aria-label="${t('切换流程步骤','Workflow steps')}">
      ${[0,1,2,3].map(i=>'<button type="button" data-step="'+i+'"><small>'+pad(i+1)+'</small><span></span></button>').join('<i aria-hidden="true"></i>')}
    </div>
    <div class="flow-stage">
      <div class="flow-copy">
        <h3 id="step-heading"></h3>
        <p aria-live="polite" aria-atomic="true" aria-labelledby="step-heading"></p>
        <div class="flow-choices" role="group" hidden></div>
        <div class="flow-control" hidden>
          <div class="range-label"><label for="flow-parameter"><span></span></label><output for="flow-parameter"></output></div>
          <input type="range" id="flow-parameter" step="1" aria-describedby="flow-readout">
          <span class="flow-hint" id="flow-readout"></span>
        </div>
        <div class="flow-actions"><button type="button" data-advance></button><button type="button" data-compare></button></div>
      </div>
      <figure class="flow-plot"><div class="flow-art"></div><figcaption><span class="flow-note"></span><span class="flow-source"></span><button type="button" data-form-replay><span aria-hidden="true">↻</span>${t('重播','Replay')}</button></figcaption></figure>
    </div>
    <aside class="flow-result" hidden><h4></h4><p></p></aside>
    <div class="flow-extension" hidden>
      <details>
        <summary><span>${t('延伸案例','Related work')}</span><strong></strong></summary>
        <div class="index-body"><p></p><figure class="index-viz">
          <div class="trace-options" role="group" aria-label="${t('案例步骤','Example steps')}">${[0,1,2].map(i=>'<button type="button" data-sample="'+i+'"></button>').join('')}</div>
          <div class="trace-plate"></div><figcaption aria-live="polite"></figcaption>
        </figure></div>
      </details>
    </div>
  </section>`;
}
// Closing notes relate the example to adjacent engineering decisions.
const implications={
  "workspace": [
    [
      "会话、任务与设计版本的独立管理",
      "在工程设计平台中，我将设计要求、任务进度和计算依据分别记录。工程师可以在计算期间继续修改方案，也可以在断线重连后查看原任务的进度。发生任务接管时，服务端仍能判断哪些结果可以写入当前设计。"
    ],
    [
      "Manage sessions, jobs and revisions independently",
      "I track the requested change, execution history and input revision separately. Engineers can keep editing during a calculation and reconnect to the same job later. If a worker takes over, the service still knows which result can update the active design."
    ]
  ],
  "generation": [
    [
      "从工具编排到工程成果校核",
      "工程设计中，我按版本记录工具输入、输出和计算依据，让工程师能核对关联零件、图纸与物料清单。在数据分析原型中，同样的追溯机制用于只读查询，便于从汇总结果核查原始记录。"
    ],
    [
      "Trace design decisions across engineering outputs",
      "I track tool inputs, outputs and calculations by revision so engineers can check affected parts, drawings and bills of materials. In a separate analytics prototype, read-only tool calls let reviewers trace aggregates back to source records."
    ]
  ],
  "retrieval": [
    [
      "区分检索覆盖率与回答质量",
      "另一组 7 题检索实验中，补充同义词后，目标文档排第一的题目从 4 题增至 5 题，前两名覆盖全部 7 题。上图的 24 题则评估回答与引用。评审模型看不到回答来自哪套流程，结果尚未经过独立人工复核。"
    ],
    [
      "Measure retrieval and answer quality separately",
      "In a separate seven-query test, adding synonyms increased first-place hits from four to five. All seven targets ranked in the top two. The 24-case study above used a model judge blinded to the pipeline that produced each answer. The results have not undergone independent human review."
    ]
  ],
  "vision": [
    [
      "检验视觉与语言变化对排名的影响",
      "我还用简短的阶段名称分析类别混淆，并改变画面亮度和模糊程度，检查排名对措辞和图像质量的敏感性。验证跨视频泛化时，需要按完整视频划分训练集和测试集，避免相邻帧跨集。"
    ],
    [
      "Test sensitivity to wording and image quality",
      "I tested shorter phase names to identify confusable classes and varied brightness and blur to check ranking stability. Evaluating generalization requires holding out whole videos so adjacent frames cannot appear on both sides of the split."
    ]
  ],
  "efficiency": [
    [
      "从模型权重到向量索引的压缩",
      "在独立的乘积量化实验中，我把 92,289 个 512 维向量各拆成 8 段，计入共享码本后，估算存储量从 180.252 MiB 降至 1.204 MiB。这项收益仅针对向量索引，近似编码对检索排名的影响需另外验证。"
    ],
    [
      "Evaluate compression of both weights and indexes",
      "In a separate product quantization study, I divided 92,289 vectors of 512 dimensions into eight blocks each. Including shared codebooks, estimated storage fell from 180.252 MiB to 1.204 MiB for the index alone. Ranking quality needs a separate retrieval test."
    ]
  ],
  "alignment": [
    [
      "定位线上预测与离线回测的差异",
      "看到线上表现与回测不一致时，我先选定同一个预测时点，逐项比对线上输入与离线重建值。沿聚合窗口追溯原始读数、质量标记和到达时间，再判断偏差来自数据采集、特征计算还是模型本身。"
    ],
    [
      "Diagnose discrepancies between live and offline predictions",
      "I compare live and reconstructed features at the same forecast origin. Tracing discrepancies through the aggregation window, quality flags and arrival times helps distinguish collection faults and feature errors from changes in model behavior."
    ]
  ],
  "forecast": [
    [
      "在不同工况和时间尺度下验证模型",
      "我在相同数据划分下回测岭回归、树模型和最近读数基线，按工况与预测步长分析误差。遇到频繁切换的过程，还会检查峰值幅度、转向时刻与输入延迟，判断预测能否为生产调节留出足够时间。"
    ],
    [
      "Evaluate forecasts across operating regimes and horizons",
      "I backtest ridge regression, tree models and persistence on identical splits. Beyond error by regime and horizon, I examine peak magnitude, turning time and input latency to determine whether the forecast leaves enough time to act."
    ]
  ],
  "decisions": [
    [
      "从制造质量优化到公用工程调度",
      "在制造质量研究中，我留出完整批次验证预测模型，再检查扰动后哪些方案仍能满足约束。水处理与公用工程调度则侧重比较能耗、资源用量和调节频率。以上均为离线仿真。另一次现场试运行保留原有控制，仅记录建议，供工程师与实际操作对照。"
    ],
    [
      "Apply constrained optimization to quality and utility scheduling",
      "I validated a quality model on held-out batches and tested feasibility under disturbances. Offline water treatment and utility studies compared energy use, resource demand and adjustment frequency. A separate field trial logged recommendations alongside operator actions, leaving existing controls in place."
    ]
  ],
  "assembly": [
    [
      "追踪零件、装配与工程图之间的依赖",
      "我将尺寸、配合关系和关联零件组织成依赖图。变更发生后，沿关联路径检查配合面、计算书、工程图和物料清单。签审时，工程师可以同时确认改动是否完整、其余零件是否保持原样。"
    ],
    [
      "Trace dependencies from parts to drawings",
      "I link dimensions, mating constraints and related components in a dependency graph. A design review can then follow a change across mating surfaces, calculations, drawings and bills of materials, checking both the scope of the update and the parts that must stay fixed."
    ]
  ],
  "graphics": [
    [
      "兼顾大场景渲染与局部尺寸复核",
      "渲染完整厂房时，我将可合并的静态几何体分批绘制，减少绘制调用，同时保留设备、建筑结构与剖切面的独立控制。设计与现场团队可以从整体布置定位到局部冲突，用同一组坐标和测点复核尺寸。"
    ],
    [
      "Balance large-scene rendering with local inspection",
      "I batch compatible static geometry to reduce draw calls while keeping equipment, building layers and cut planes independently controllable. Design and site teams can move from the overall layout to an individual conflict and check dimensions against the same reference points."
    ]
  ],
  "systems": [
    [
      "从前端页面到数据库验证审批结果",
      "验证看板、审批和报表时，我会换账号重新读取数据，对照页面、接口响应与数据库历史。再模拟并发访问、重复提交和旧版表单提交，排查页面沿用旧数据、更正提前生效或重复写入等问题。"
    ],
    [
      "Check consistency across the UI, API and database",
      "I reopen dashboards and reports under another account, comparing what the browser shows with API responses and the approval history in storage. Concurrent reads, repeated submissions and stale forms help expose outdated views, premature changes and duplicate writes."
    ]
  ],
  "integration": [
    [
      "将现场联调问题转化为回归用例",
      "我将触发条件、操作顺序、设备状态和各段耗时写入测试用例。修复后先在模拟器中重放原工况，再与现场工程师按相同步骤复测。即使最终读数相同，也能发现通信延迟或过程响应变慢。"
    ],
    [
      "Turn field failures into regression tests",
      "I capture the trigger, operating mode, command sequence and interval timings. After a fix, I replay the scenario in simulation and repeat it with site engineers. The timing checks catch slower communication or process response even when the final readings match."
    ]
  ],
  "transfer": [
    [
      "验证大文件与多任务的独立恢复",
      "我在两台 Linux 虚拟机之间主动中断传输。500 MB 单文件用于检查长传输中的偏移恢复，包含 50 个文件的目录用于验证多任务进度是否互相独立。重连后逐文件核对内容，排查漏传、重复写入和误报成功。"
    ],
    [
      "Test recovery across file sizes and concurrent jobs",
      "I interrupted transfers between two Linux virtual machines. A 500 MB file tested recovery at large offsets. A directory of 50 files tested independent progress across jobs. After reconnecting, I checked each destination file for omissions, duplicate writes and false completion reports."
    ]
  ],
  "deployment": [
    [
      "结合功能、性能和恢复能力制定验收标准",
      "交付工业软件时，我会验证关键操作、并发响应和重启恢复。对本地 AI 服务，还要用固定问题集检查检索召回与引文准确性，分别测量启动、索引加载和模型预热耗时。现场团队按验收标准复核结果并演练恢复流程。"
    ],
    [
      "Define acceptance criteria for quality, performance and recovery",
      "I verify critical workflows, concurrent performance and restart recovery for industrial software. For local AI services, I also test retrieval and citations on a fixed set of questions and time startup, index loading and model warm-up separately. Site teams review the results and rehearse recovery."
    ]
  ],
  "immersive": [
    [
      "从实时渲染追踪到交互状态",
      "我在 OpenGL 中实现视点控制、纹理映射与层级变换，在 Unity VR 中将手柄输入关联到物体状态。复查交互问题时，固定输入序列，逐帧比对命中对象、空间位姿与最终画面，区分渲染偏差和状态更新错误。"
    ],
    [
      "Trace real-time interactions from input to frame",
      "My OpenGL work covers camera control, texture mapping and scene hierarchies. In Unity VR, I connect controller input to object state. Replaying the same inputs and comparing the selected object, pose and rendered frame helps distinguish rendering defects from incorrect state transitions."
    ]
  ]
};
const extensions={
 "workspace": [
  "工程设计工作台的任务恢复与版本控制",
  "Job recovery and revision control in engineering design",
  "intent-routing",
  "意图路由与域外请求识别",
  "Intent routing and out-of-scope detection",
  "启动任务前，系统需要确定请求应交给哪个服务，以及哪些请求应当拒绝。独立的客服路由实验比较 QLoRA 微调前后的意图分类、误拒与误接情况。",
  "A system must choose the right service and recognize requests it cannot handle. A separate customer support study compares intent classification, false rejections and false acceptances before and after QLoRA fine-tuning."
 ],
 "generation": [
  "大模型工具编排与设计成果校核",
  "LLM tool orchestration and engineering verification",
  "sft-extraction",
  "结构化信息抽取与缺失值校验",
  "Structured extraction and missing-value checks",
  "从设计参数到活动通知，自动抽取都需要区分已知信息和缺失字段。另一组微调实验同时检查单个字段、整条记录，以及模型是否会补入原文未提供的值。",
  "Extraction must distinguish supplied facts from missing information. In a separate study of event notices, I checked field accuracy, complete records and whether fine-tuned models filled in details absent from the source."
 ],
 "retrieval": [
  "文档检索、证据核验与问答评估",
  "Document retrieval, evidence checks and answer evaluation",
  "chart-vlm",
  "多模态图表理解与数值推理",
  "Chart understanding and numerical reasoning",
  "文档问答有时需要从图表中提取数值再计算。这个独立实验比较视觉语言模型微调前后的表现，分别检查坐标读数和算术推理。",
  "Some questions require both reading a chart and calculating from it. A separate study compares a vision–language model before and after fine-tuning, examining visual readings and arithmetic separately."
 ],
 "vision": [
  "视觉语言检索与候选排序评估",
  "Vision–language retrieval and ranking evaluation",
  "COSC-5455-Group-Project-Team7",
  "扩散模型的主体保持与构图控制",
  "Subject identity and composition in diffusion models",
  "视觉检索需要分辨相似画面，图像生成则要在构图变化时保留主体特征。这个扩散模型实验以相机为例，分别核对背景、位置和主体细节。",
  "Retrieval distinguishes similar scenes. Generation must preserve identity as the scene changes. This diffusion study checks the background, position and defining details of a camera independently."
 ],
 "efficiency": [
  "模型量化与推理性能评估",
  "Model quantization and inference benchmarking",
  "legalbert-kd-ner",
  "固定参数预算下的知识蒸馏",
  "Knowledge distillation at a fixed parameter budget",
  "除了降低权重精度，还可以用知识蒸馏训练更小的模型。在法律文本实体识别实验中，我固定学生模型参数量，比较两种监督方式能保留多少识别能力。",
  "Distillation offers another route to smaller models. In a legal entity recognition study, I held the student size fixed and measured how much recognition quality two forms of supervision preserved."
 ],
 "alignment": [
  "多源时序对齐与历史特征重建",
  "Time-series alignment and historical feature reconstruction",
  "industrial-data-analyst",
  "跨周期统计与 SQL 结果校验",
  "Reporting windows and SQL result validation",
  "预测需要明确读数何时可用，生产统计则要划清事件归属的时间窗口。另一组实验用跨周停机记录检验生成的 SQL 能否正确计算本周时长。",
  "Forecasting depends on when a reading becomes available. Reporting depends on which part of an event belongs to a period. This study tests generated SQL against downtime events spanning two weeks."
 ],
 "forecast": [
  "多步预测与误差分析",
  "Multi-step forecasting and error analysis",
  "Kaggle-EV-Purchase-Prediction",
  "分类任务中的交叉验证与特征编码",
  "Cross-validation and feature encoding for classification",
  "时序预测需要按时间或批次留出数据。对于独立样本的分类问题，可以按类别分层，并在每一折内重新计算特征统计量，避免验证数据泄漏。",
  "Forecasts require chronological or batch holdouts. For independent classification examples, stratified folds preserve class balance. Recomputing feature statistics inside each fold keeps validation data out of training."
 ],
 "decisions": [
  "多目标优化与工况扰动仿真",
  "Multi-objective optimization under process disturbances",
  "time-series-process-forecast-optimization",
  "多步预测与动态约束优化",
  "Multi-step forecasting with dynamic constraints",
  "目标设定值即使落在允许范围内，也未必能从当前状态一步调到位。另一项研究分别建模六步基础趋势和调节后的响应，搜索时同时限制参数范围与相邻两步的变化量。",
  "A feasible target may be unreachable in one move. This separate study models a six-step baseline and the response to adjustments. It constrains both absolute values and changes between successive steps."
 ],
 "assembly": [
  "参数化装配与公差分析",
  "Parametric assembly and tolerance analysis",
  "computer_graphics",
  "场景层级、纹理映射与视点变换",
  "Scene hierarchies, texture mapping and camera transforms",
  "尺寸关系决定零件能否配合，坐标变换决定关联部件如何移动。另一个图形学项目从层级变换、纹理坐标与视点切换检查三维场景的一致性。",
  "Dimensions govern fit and transforms govern how parts move together. A separate graphics project checks scene consistency through parent and child transforms, texture coordinates and camera movement."
 ],
 "graphics": [
  "三维布局与检修空间分析",
  "3D layout and maintenance clearance analysis",
  "hybrid-3d-human-reconstruction",
  "单视角点云与遮挡下的姿态估计",
  "Single-view point clouds and pose estimation under occlusion",
  "数字模型可以分层查看。真实相机采集的点云则缺少被遮挡表面。另一个 RGB-D 研究方案利用相邻帧和关节关系估计缺失位置，明确区分直接观测和推断。",
  "A model can expose hidden layers. A camera captures only visible surfaces. A separate RGB-D research proposal uses neighboring frames and joint relationships to estimate missing positions, distinguishing measurements from inference."
 ],
 "systems": [
  "生产数据的全栈处理与审批追溯",
  "Production data and approvals across the application stack",
  "industrial-maintenance",
  "维修工单的字段抽取与原文核验",
  "Field extraction and verification for maintenance records",
  "生产记录可与设备读数比对，维修记录则可与原始工单核对。这项公开数据实验逐项检查抽取结果，区分计划操作、已完成操作与缺失信息。",
  "Production records can be checked against device readings. A separate study of public maintenance logs verifies extracted fields against their source and distinguishes planned work, completed actions and missing information."
 ],
 "integration": [
  "工业软件联调与响应时序分析",
  "Industrial software commissioning and response timing",
  "local-inference",
  "推理服务的突发负载与排队延迟",
  "Burst traffic and queueing delay in inference services",
  "联调中使用的分段计时也能区分请求排队和模型执行的开销。这组压测固定设备、请求总量和平均速率，对比均匀流量与突发流量下的排队延迟。",
  "Timing stages separately also distinguishes queueing from model execution. This benchmark compares steady and bursty arrivals on the same hardware with the same request count and average rate."
 ],
 "transfer": [
  "文件断点续传与完整性校验",
  "Resumable transfers and file integrity checks",
  "transfer-queue",
  "多文件任务的进度与恢复",
  "Progress and recovery across multiple files",
  "批量传输中，每个文件都有独立的完成状态。示例中的三个文件分别处于已完成、部分写入和尚未开始的状态，重连后需要按文件核对进度。",
  "Each file in a batch has its own recovery point. Here, one is complete, one is partially written and one has yet to start. Reconnect and check which data each file still needs."
 ],
 "deployment": [
  "离线 AI 系统的升级、验收与回退",
  "Offline AI upgrades, acceptance testing and rollback",
  "rag-baseline",
  "问句改写对答案与引文的影响",
  "Answer and citation quality across paraphrases",
  "确认服务恢复后，还要检查不同问法能否得到一致、可核验的结论。独立的合成文档实验用成对问题评估回答完整性、引文依据和证据不足时的拒答表现。",
  "Once the service recovers, different phrasings should still produce verifiable answers. A separate study uses paired questions and synthetic documents to check completeness, citations and abstention when evidence is insufficient."
 ],
 "immersive": [
  "VR 空间交互与物体状态管理",
  "Spatial interaction and object state in VR",
  "vr-survival-crafting-game",
  "物品合成与场景寻路",
  "Crafting and navigation in a virtual environment",
  "一次抓取会改变物体状态，也会影响背包与合成结果。这个 VR 原型沿操作顺序核对材料消耗和成品数量，再通过寻路测试检验场景的可通行区域。",
  "A pickup changes object state, inventory and crafting outcomes. The VR prototype tracks material consumption and output counts, then tests navigation through the walkable areas of the scene."
 ]
};
function mountExtension(root,t){
  const section=root.querySelector('.flow-extension');
  const detail=section.querySelector('details'),intro=section.querySelector('p');
  const plate=section.querySelector('.trace-plate'),caption=section.querySelector('figcaption');
  const buttons=Array.from(section.querySelectorAll('[data-sample]'));
  let current='',scene='',frame=0;
  function paint(i){
    const view=relatedStudy(scene,i,t,plate);
    frame=i;relatedSteps.set(scene,i);
    buttons.forEach((b,j)=>{b.textContent=view.labels[j];b.setAttribute('aria-pressed',String(i===j))});
    caption.textContent=view.text;
    plot(plate,view.svg,scene,i);
  }
  detail.ontoggle=()=>{if(detail.open&&!section.hidden)paint(frame)};
  buttons.forEach((b,i)=>{
    b.onclick=()=>{if(i!==frame)paint(i)};
    b.onkeydown=e=>{
      const j={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[e.key];
      if(j===undefined)return;
      e.preventDefault();buttons[j].focus({preventScroll:true});buttons[j].click();
    };
  });
  return {
    show(id,show){
      section.hidden=!show;
      if(current===id)return;
      current=id;frame=0;detail.open=false;
      dispose(plate);
      plate.replaceChildren();caption.textContent='';
      const [zh,en,key,z,e,a,b]=extensions[id];
      scene=key;frame=relatedSteps.get(key)??0;
      root.querySelector('#study-head').textContent=t(zh,en);
      section.querySelector('summary strong').textContent=t(z,e);
      intro.textContent=t(a,b);
    },
    destroy(){detail.ontoggle=null;dispose(plate)}
  };
}

export function mountDiagrams(root,t,stories){
  const extension=mountExtension(root,t);
  const entries=examples(t),$=s=>root.querySelector(s),opts=$('select');
  const steps=Array.from(root.querySelectorAll('[data-step]'));
  let id,stage=0,alt=false;
  const slider=$('.flow-control input'),control=$('.flow-control'),output=$('.flow-control output');
  let setting,mode,option;
  const picks=$('.flow-choices');
  function options(){
    mode=scenario(id,stage,alt,t);
    picks.hidden=!mode;
    if(!mode){option=undefined;return}
    const key=id+'-'+stage;
    option=scenarios.get(key)??mode.initial??0;
    if(picks.dataset.key!==key){
      picks.dataset.key=key;
      picks.setAttribute('aria-label',mode.label);
      picks.replaceChildren(...mode.options.map((text,i)=>{
        const btn=document.createElement('button');
        btn.type='button';btn.dataset.choice=String(i);btn.textContent=text;
        btn.onclick=()=>{
          if(i===option)return;
          scenarios.set(key,i);update();
        };
        return btn;
      }));
    }
    Array.from(picks.children).forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===option)));
  }
  function adjust(value,live){
    if(!setting)return;
    const [,min,max,initial]=setting;
    const k=Math.min(max,Math.max(min,Number(value)));
    slider.value=String(k);
    progress.set(id,[stage,alt,k]);
    const shown=setting[4]?setting[4](k):String(k);
    slider.setAttribute('aria-valuetext',shown+' · '+readout(id,k,t));
    output.textContent=shown;
    $('.flow-hint').textContent=readout(id,k,t);
    if(id==='vision'){
      const [title,body]=entries[id].steps[2];
      $('.flow-copy h3').textContent=k===initial?title:k<rank?t('候选列表漏掉了正确阶段','The shortlist misses the correct phase'):t('正确阶段进入了候选列表','The shortlist includes the correct phase');
      $('.flow-copy p').textContent=k===initial?body:k<rank?t('B 排第一，正确描述 D 排第三。保留前 '+k+' 项时，D 还在列表之外。逐步增加候选数量，观察漏检从哪一步消失，以及首选判断是否发生变化。','B ranks first and the correct phase D ranks third. A shortlist of '+k+' leaves D out. Increase the cutoff to find the smallest list that includes D and check whether the first choice changes.'):
        t('正确描述 D 排第三，已进入前 '+k+' 项。复核人现在能找到 D，模型的首选仍是 B。若七项全部保留，每帧都会命中，候选覆盖率便无法反映排序质量。','Phase D is third and appears in the top '+k+'. A longer list makes D visible to a reviewer, but B is still the incorrect first choice. With all seven descriptions included, every frame counts as a hit regardless of model quality.');
    }
    if(id==='forecast'){
      const [title,body]=entries[id].steps[3];
      const {pred,truth}=sequence,err=Math.abs(pred[k]-truth[k]),base=Math.abs(truth[0]-truth[k]),win=err<base;
      $('.flow-copy h3').textContent=k===initial?title:t('第 '+k+' 步，'+(win?'模型误差更小':'最近读数更准'),(win?'The forecast is closer':'The last reading is closer')+' at step '+k);
      $('.flow-copy p').textContent=k===initial?body:t('模型预测值为 '+pred[k]+'，基线沿用起点读数 '+truth[0]+'，第 '+k+' 步的实测值为 '+truth[k]+'。'+(win?'模型在这个步长上误差较小。对照相邻几步，检查模型对变化方向的判断是否也准确。':'实测已从峰值回落，模型仍然高估。此时基线更接近实测。选择模型时还要看决策需要提前多少步。'),
        'At step '+k+', the forecast is '+pred[k]+', the persistence baseline is '+truth[0]+' and the observed value is '+truth[k]+'. '+(win?'The model is closer to the measurement at this horizon. Compare adjacent steps to see whether it also captures the turn.':'The signal has fallen from its peak and the model overestimates it. Persistence is closer here. Compare horizons to find where that changes.'));
    }
    if(id==='alignment'){
      alt=k===8;
      progress.set(id,[stage,alt,k]);
      const cmp=$('[data-compare]');
      cmp.setAttribute('aria-pressed',String(alt));
      cmp.textContent=k===4?t('快进到 11:00','Jump to 11:00'):t('返回 10:00','Back to 10:00');
      steps[3].lastElementChild.textContent=t('时间回放','Replay');
      const [head,copy]=entries[id].steps[alt?4:3];
      $('.flow-copy h3').textContent=k===4||alt?head:t('回放 '+timeMark(k)+' 的可用数据','Reconstruct the inputs at '+timeMark(k));
      $('.flow-copy p').textContent=k===4||alt?copy:t('移动预测时刻，观察哪些读数已经到达。即使样品早已采集，11:00 之前的预测也不能使用这份报告。历史回放和在线计算必须按相同的规则选取数据。','Move the cutoff to see which readings have arrived. The sample was taken at 09:00, but a forecast before 11:00 cannot use the result. Historical replay must respect the same availability rules as live predictions.');
    }
    if(id==='transfer'){
      const [head,copy]=entries[id].steps[2];
      $('.flow-copy h3').textContent=head;
      $('.flow-copy p').textContent=k===4?copy:t('前 5 块已写入。拖动滑块，观察接收端如何从第 6 块开始补写。每次恢复都要对照连续写入的长度，避免把尚未落盘的数据算进进度。','The first five blocks are on disk. Move the slider to resume from block 6. The next offset follows the contiguous bytes actually saved, so a retry will neither skip data nor append the same block twice.');
    }
    if(id==='immersive'){
      const [head,copy]=entries[id].steps[2];
      $('.flow-copy h3').textContent=head;
      $('.flow-copy p').textContent=k===initial?copy:t('保持方块的水平位置不变，只改变高度。头显中的轮廓始终重合，侧视图却能区分悬空与接触。三维交互需要同时校验空间位置和松手事件。','Keep the horizontal position fixed and vary the height. The headset view stays aligned, while the side view distinguishes contact from a gap. The interaction must check both position and release.');
    }
    const custom=id==='decisions'&&k!==55&&k!==25;
    if(id==='decisions'){
      alt=k===25;
      progress.set(id,[stage,alt,k]);
      $('[data-compare]').setAttribute('aria-pressed',String(alt));
      const [title,body]=entries[id].steps[alt?4:3];
      $('.flow-copy h3').textContent=custom?t('按风险上限重新筛选方案','Reassess feasibility under the new limit'):title;
      $('.flow-copy p').textContent=custom?t('保持工况扰动不变，调整风险上限。落在虚线下方或线上的方案都可行，其中最靠左的一项成本最低。若所有点都在虚线上方，就要扩大搜索范围，重新寻找可行参数。','Keep the disturbance fixed and vary the risk limit. Points on or below the dashed line qualify. The leftmost of these has the lowest cost. If every point lies above the line, the search needs new candidates.'):body;
      $('[data-compare]').textContent=custom||alt?t('恢复上限 55','Reset limit to 55'):entries[id].compare;
      steps[3].lastElementChild.textContent=custom?t('方案重选','Reassess'):alt?t(...alternateStep[id]):t(stories[+opts.value][5],stories[+opts.value][6])[3];
    }
    if(live){
      plot($('.flow-art'),draw(id,stage,alt,t,k),id,stage,true);
      $('.flow-plot').setAttribute('aria-label',$('.flow-copy h3').textContent+' · '+readout(id,k,t));
    }
  }
  slider.oninput=()=>adjust(slider.value,true);

  $('[data-form-replay]').onclick=()=>replay($('.flow-art'));
  function update(saved){
    extension.show(id,stage===3);
    const info=entries[id];
    const summary=$('.flow-result');
    summary.hidden=stage!==3;
    if(!summary.hidden&&summary.dataset.for!==id){
      const [heading,copy]=t(...implications[id]);
      summary.dataset.for=id;
      summary.querySelector('h4').textContent=heading;
      summary.querySelector('p').textContent=copy;
    }
    progress.set(id,[stage,alt,saved]);
    steps.forEach((el,i)=>{el.setAttribute('aria-pressed',String(i===stage));el.toggleAttribute('data-done',i<stage)});
    options();
    // A rejected tool call or failed acceptance check must be corrected before continuing.
    const blocked=(id==='generation'||id==='deployment')&&!!scenarios.get(id+'-2');
    steps[3].setAttribute('aria-disabled',String(blocked));
    const [title,body]=mode?.explain(option)??info.steps[alt?4:stage];
    $('.flow-copy h3').textContent=title;
    $('.flow-copy p').textContent=body;
    const labels=stories[+opts.value];
    const names=t(labels[5],labels[6]);
    const nextName=names[stage+1];
    if(id==='integration'&&stage===3&&!alt){
      const second=1+2*(scenarios.get('integration-2')||0);
      $('.flow-copy p').textContent=t('本次回放在第 '+second+' 秒收到应答。从指令发出时算起，模拟和现场读数都在第 4 秒开始上升，随后两条曲线逐渐分开。验收时，除了响应起点，还要分别核对变化幅度和稳定时间。','The reply arrives at '+second+' s. Both simulated and field readings begin to rise four seconds after transmission, then diverge. Acceptance testing needs separate checks for onset, magnitude and settling time.');
    }
    steps[3].lastElementChild.textContent=alt?t(...alternateStep[id]):names[3];
    $('[data-advance]').textContent=mode?.remedy&&option?mode.remedy(option):stage<3?t('下一步 · '+nextName+' →','Next · '+nextName+' →'):t('从头查看 ↺','Restart ↺');
    if(id==='immersive'&&stage===2)$('[data-advance]').textContent=t('松手验证 →','Release and check →');
    $('[data-advance]').classList.toggle('restart',stage===3);
    $('[data-compare]').hidden=stage!==3;
    $('[data-compare]').textContent=id==='workspace'?(alt?t('恢复设计 R1','Restore R1'):t('改为设计 R2','Switch to R2')):alt?t('返回原结果','Original result'):info.compare;
    if(alt&&id==='immersive')$('[data-compare]').textContent=t('移入区域再释放','Release in target');
    if(alt&&id==='systems')$('[data-compare]').textContent=t('查看批准结果','Show approval');
    if(alt&&id==='deployment')$('[data-compare]').textContent=t('查看正常交接','Show handover');
    $('[data-compare]').setAttribute('aria-pressed',String(alt));
    setting=experiment(id,stage,alt,t);
    control.hidden=!setting;
    if(setting){
      $('.flow-control label span').textContent=setting[0];
      slider.min=String(setting[1]);slider.max=String(setting[2]);
      adjust(saved??setting[3],false);
    }
    const argument=setting?Number(slider.value):id==='integration'&&stage===3?scenarios.get('integration-2'):option;
    plot($('.flow-art'),draw(id,stage,alt,t,argument),id,stage);
    $('.flow-plot').setAttribute('aria-label',steps[stage].lastElementChild.textContent+' · '+$('.flow-copy p').textContent);
    const note=id==='systems'?t('全栈系统示例 · 设备读数与签字记录','Full-stack example · Readings and signed records'):
      id==='deployment'?t('离线升级示例 · V1 原版 / V2 新版','Offline upgrade · V1 original / V2 upgrade'):
      id==='assembly'?t('装配示例 · 尺寸与公差均为示意','Illustrative dimensions and tolerances'):
      id==='vision'&&stage===3?t('SurgClip · 含训练帧的完整评估集','SurgClip · Full set including training frames'):
      id==='efficiency'?t('SurgClip · 压缩实验','SurgClip · Compression study'):
      id==='decisions'||id==='forecast'?t('离线仿真示例','Illustrative simulation'):
      id==='workspace'||id==='generation'?t('工程设计 · 示例参数','Illustrative design inputs'):
      id==='retrieval'?(stage<2?t('文档解析示意','Document example'):t('独立实验 · 合成语料','Synthetic evaluation')):
      id==='vision'?t('检索示意 · 非真实手术画面','Retrieval example · Illustrated frame'):t('示意数据','Illustrative example');
    $('.flow-note').textContent=note;
  }
  const set=(i,state=false)=>{
    if(i===stage&&state===alt)return;
    if(id==='immersive'&&i===3&&stage===2)state=Number(slider.value)>0;
    // A comparison hides the slider. Keep its value until the visitor leaves this step.
    const saved=i===3&&stage===3&&(id==='graphics'||id==='forecast')?progress.get(id)?.[2]:undefined;
    if(i===3&&steps[3].getAttribute('aria-disabled')==='true'){
      if(stage!==2){stage=2;alt=false;update()}
      $('[data-advance]').focus({preventScroll:true});
      return;
    }
    if(i===0){scenarios.delete(id+'-2');scenarios.delete(id+'-3')}
    stage=i;alt=state;update(saved);
    const prefix='#projects/'+id+'/flow';
    if(location.hash===prefix||location.hash.startsWith(prefix+'/')){
      history.replaceState(history.state,'',prefix+'/'+(i+1));
    }
  };
  steps.forEach((btn,i)=>{
    btn.onclick=()=>set(i,i===3&&alt);
    btn.onkeydown=e=>{
      const idx={Home:0,End:3,ArrowRight:(i+1)%4,ArrowLeft:(i+3)%4}[e.key];
      if(idx===undefined)return;
      e.preventDefault();steps[idx].focus({preventScroll:true});set(idx,idx===3&&alt);
    };
  });
  $('[data-advance]').onclick=()=>{
    if(mode?.remedy&&option){
      const repair=option;
      scenarios.delete(id+'-'+stage);update();
      if(id==='deployment'){
        $('.flow-copy h3').textContent=t('重启后复测，引用保持一致','The citation survives a second restart');
        $('.flow-copy p').textContent=t((repair===1?'纠正资料索引配置后，':'恢复服务后，')+'用同一问题确认引用指向手册 A。再次重启 V2 后，重复提问仍能打开 A。待其他验收项全部通过，再将现场用户切换到新版。',(repair===1?'After correcting the index configuration, ':'After restoring the service, ')+'the team repeats the question, restarts V2 and checks the citation again. Both runs open manual A. Switch users only after the remaining acceptance checks pass.');
      }else{
        $('.flow-copy h3').textContent=repair===1?t('重新求解后，孔径修正为 26 mm','The solver corrects the bore to 26 mm'):t('变更已确认，可以调用建模工具','Approval granted for the modeling call');
      }
      $('.flow-plot').setAttribute('aria-label',$('.flow-copy h3').textContent+' · '+$('.flow-copy p').textContent);
      return;
    }
    set((stage+1)%4);
  };
  $('[data-compare]').onclick=()=>{
    // Animate discrete changes. Only continuous slider input needs instant redraws.
    if(id==='alignment'){update(Number(slider.value)===4?8:4);return}
    if(id==='decisions'){update(Number(slider.value)===55?25:55);return}
    set(3,!alt);
  };
  function select(i){
    const before=root.getBoundingClientRect().top;
    const index=(i+stories.length)%stories.length;
    root.closest('.work-catalog').querySelector('[data-work="'+index+'"]').click();
    history.replaceState(history.state,'','#projects/'+stories[index][0]+'/flow');
    // Different summaries can have different heights. Keep the controls still.
    const delta=root.getBoundingClientRect().top-before;
    if(delta)scrollBy({top:delta,behavior:'instant'});
  }
  opts.onchange=()=>select(+opts.value);
  root.querySelectorAll('[data-skip]').forEach(el=>el.onclick=()=>select(+opts.value+Number(el.dataset.skip)));
  const show=(entry,index,start)=>{
    id=entry[0];
    if(start&&id===start.path){
      progress.set(id,[start.step,false]);
      scenarios.delete(id+'-2');scenarios.delete(id+'-3');
    }
    opts.value=String(index);root.dataset.project=id;
    const jump=$('[data-try-step]');
    const target=['graphics','decisions','alignment','forecast'].includes(id)?3:2;
    const action=experiment(id,target,false,t)?.[0]??scenario(id,target,false,t)?.label;
    jump.textContent=(experiment(id,target,false,t)?t('调整参数','Adjust inputs'):t('切换条件','Try scenarios'))+' ↘';
    jump.setAttribute('aria-label',t('试一试 · ','Try it · ')+action);
    jump.title=action;
    jump.onclick=()=>{
      if(stage!==target)set(target);
      else if(alt&&control.hidden&&picks.hidden)set(target);
      const field=control.hidden?picks.querySelector('button[aria-pressed="true"]'):slider;
      if(!field)return;
      field.focus({preventScroll:true});
      const wrap=root.querySelector('.flow-stage'),box=wrap.getBoundingClientRect();
      const area=field.getBoundingClientRect(),pic=$('.flow-plot').getBoundingClientRect();
      const low=Math.min(area.top-42,pic.top),high=Math.max(area.bottom+85,pic.bottom);
      const offset=high-low<innerHeight-102?low-(innerHeight-high+low+96)/2:area.top-innerHeight*.42;
      if(box.top<64||box.bottom>innerHeight-10)scrollBy({top:offset,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    };
    const prior=progress.get(id)||[0,false];
    [stage,alt]=prior;
    const labels=t(entry[5],entry[6]);
    steps.forEach((el,i)=>el.lastElementChild.textContent=labels[i]);
    update(prior[2]);
  };
  show.destroy=()=>{extension.destroy();dispose($('.flow-art'))};
  return show;
}
