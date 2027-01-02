import {mountChecks} from './checks.js?v=prism-112';
import {relatedStudy} from './archive.js?v=prism-110';
import {controlIcon} from './control-icons.js?v=prism-99';
import {plot,replay,dispose} from './ink.js?v=prism-91';
// Accuracy loss in basis points, computed before rounding displayed rates.
// Both runs used the same 184,578 frames (see the linked result files).
const int8Loss = [(95154 - 94182) * 10000 / 184578, (177535 - 176732) * 10000 / 184578];
const lossPP = i => (int8Loss[i] / 100).toFixed(2);
// Each entry pairs the current drawing with a title and interpretation.
// The fifth state explores an alternative outcome or comparison.
function examples(t){
  return {
    workspace: {compare:t(...["模拟计算期间改版","Change the design mid-run"]), steps:[
      t(...[["从规范定位待改尺寸","以原翼缘宽度为基准，图中用 100 表示原宽。大模型从规范 A 提取加宽 20% 的要求，在截面图上标出变更位置。切换到预演，核对哪些尺寸应保持不变。"],["Locate the dimension in the specification","The drawing uses an index of 100 for the original flange width. The language model finds a 20% increase in specification A and marks the affected dimension. Switch to the preview to check what should stay fixed."]]),
      t(...[["核对规范冲突，暂停建模","规范 A 要求加宽 20%，规范 B 要求加宽 40%。工作台将两份要求换算到同一基准，叠加显示轮廓并暂停建模。工程师核实适用范围并选定 A 后，系统记录目标宽度及选用依据。"],["Pause modeling when specifications conflict","Specification A calls for a 20% width increase and B calls for 40%. The workspace overlays the profiles on the same scale and pauses the build. Once an engineer confirms that A applies, the system records the target width and the reason for choosing it."]]),
      t(...[["断线后续接任务进度","后台进程按设计版本 R1 和已确认的参数持续计算。浏览器收到第 1 条进度更新后断线，重连时提交最后收到的事件编号。服务端据此补发第 2、3 条更新，浏览器便能继续跟踪原任务，无需重复提交。"],["Resume progress updates after a disconnect","The worker keeps computing with the approved inputs for revision R1. The browser disconnects after update 1. On reconnect it supplies the last event ID, so the server replays updates 2 and 3. The browser catches up without submitting the computation again."]]),
      t(...[["写入结果前核验设计版本和任务归属","进程 A 提交的模型基于当前版本 R1，且任务仍由 A 执行，因此允许写入。分别切换设计版本和任务归属，检查其中任一条件失效时，系统能否拦截这次提交。"],["Check the revision and job owner at commit time","Worker A submits a model based on the active revision R1 and still owns the job. Both checks pass, so the service accepts the result. Change the revision and job owner independently to test whether either mismatch blocks the write."]]),
      t(...[["阻止旧计算结果覆盖新设计","计算期间，工程师调整了目标宽度，保存为 R2。进程 A 仍有提交权限，但它按 R1 生成的模型已经过期。服务端拒绝写入，下一次计算使用 R2 的参数。"],["Protect a newer design from stale results","While the job runs, an engineer changes the target width and saves revision R2. Worker A still owns the job, but its model uses R1. The service rejects the stale result and retains R2 for the next calculation."]])
    ]},
    generation: {compare:t(...["移除间隙要求","Omit the clearance"]), steps:[
      t(...[["将自然语言要求转成计算约束","“保持轴径，按目标径向间隙更新模型和图纸。”大模型区分已知参数与待求量。轴径 d 来自原模型，单侧间隙 c 由工程师指定。求解器根据同轴关系计算孔径 D = d + 2c。"],["Translate a request into engineering constraints","“Keep the shaft diameter and update the model and drawing for the requested clearance.” The language model identifies the shaft diameter d from the part and the radial clearance c from the request. For concentric parts, the solver computes bore diameter D = d + 2c."]]),
      t(...[["按参数依赖编排建模与制图","读取轴径和提取间隙要求可以并行。求解器取得两项输入后计算孔径，孔径校验通过且工程师确认后，建模工具才更新零件，再按新模型出图。若间隙要求变更，沿图中的依赖关系即可确定哪些计算和文件需要更新。"],["Schedule CAD operations by dependency","Reading the shaft diameter and extracting the clearance requirement can run in parallel. The solver needs both inputs to size the bore. Once the bore passes validation and the engineer approves the change, the modeling tool updates the part and the drawing tool uses that revision. Trace the arrows to see what a new clearance would invalidate."]]),
      t(...[["分别校验几何约束与变更授权","孔径与轴径之差等于目标径向间隙的两倍，才满足设计要求。几何校验通过后，还需核对工程师的变更授权。分别试试孔径偏小和未授权，观察工作台如何处理这两类问题。"],["Check dimensions and approval independently","The difference between the bore and shaft diameters must equal twice the requested radial clearance. Even a valid result needs design approval. Try an undersized bore and a missing approval to see how the workflow handles each case."]]),
      t(...[["从导出模型复核计算与图纸","重新打开导出的零件，在剖面上独立量取孔径，与求解结果及图纸标注逐项比对。三处数值一致，才能确认参数从计算到建模、出图的过程中没有发生偏差。"],["Check exported geometry against the calculation and drawing","I reopen the exported part and measure the bore in section. Matching the measurement to both the calculated diameter and the drawing checks that the dimension survived modeling and export."]]),
      t(...[["输入不完整时暂停依赖任务","已知轴径，仍无法唯一确定孔径。工作台保留已核实的输入，向工程师追问目标间隙。依赖这项输入的求解、建模和制图任务暂缓执行。"],["Hold dependent tasks when inputs are missing","The shaft diameter alone cannot determine the bore. The workspace keeps the verified input and asks the engineer for the target clearance. Sizing, modeling and drafting wait for the missing value."]])
    ]},
    retrieval: {compare:t(...["查看 11 例差异","Review the 11 cases"]), steps:[
      t(...[["保留每条引文的原页位置","扫描件中的正文、表格和脚注可能共同限定一条规则。解析时保留文字所在页和坐标，对识别不确定的区域用视觉模型复核。检索结果按访问权限筛选，读者可沿引文返回原页，核对例外条款引用了哪条基础规则。"],["Keep citations linked to the original page","A rule may span a paragraph, a table and a footnote. The parser preserves page numbers and coordinates, and a vision model rechecks uncertain regions. Search filters results by access rights. Readers can follow a citation to the page and check which rule the exception refers to."]]),
      t(...[["按适用条件和生效时间补齐证据","查到例外条款后，还要找到它引用的基础规则，确认事发时哪一版有效。检索可以改写问句、补充关联条款，最终回答则需保留每项判断所依据的原文、版本和位置。"],["Retrieve the rule, its exceptions and the applicable revision","An exception refers to a base rule that may have changed over time. Retrieve both passages and check which revision was in force on the relevant date. Query expansion can improve coverage while citations preserve the wording, revision and location of each source."]]),
      t(...[["分离证据提取与规则计算","用合成文档比较两套问答流程，保持问题、原文和模型一致。一套直接生成答案和引用，另一套让模型提取有依据的日期与来源类型，再由程序判定版本、计算期限并核验引文。关键日期缺失时须说明原因。"],["Separate evidence extraction from rule evaluation","A synthetic study held the model, questions and passages fixed. One pipeline generated answers and citations directly. The other extracted supported dates and source types, then used code to select revisions, compute deadlines and verify citations. Missing dates required an explanation."]]),
      t(...[["用成对问句评估回答与引文","在合成文档实验中，12 个问题各有两种问法。评审模型在不知道答案来源的情况下检查完整性、引文和拒答依据。直接生成通过 13 例，结构化流程通过 24 例。两套流程的提示词和后处理均有差异，结果只能用于比较两套完整流程。"],["Evaluate answers and citations across paraphrases","A blinded model judge assessed completeness, citations and grounds for abstention across two phrasings of 12 synthetic questions. Direct generation passed 13 of 24 cases and the structured pipeline passed all 24. Both prompting and postprocessing changed, so the gain cannot be attributed to one step."]]),
      t(...[["按误差来源组织回归测试","在两套流程评审结果不同的 11 个用例中，8 例涉及日期和版本，2 例需要同时引用规则与例外，1 例缺少有效日期。按原因保留样例，后续调整检索、提示词或模型时，就能逐类检查哪些判断受到影响。"],["Build regression tests around failure modes","Of the 11 cases with different outcomes, eight involved dates and revisions, two required both the rule and its exception, and one lacked a valid date. Grouping them by cause reveals which decisions change after a retrieval, prompt or model update."]])
    ]},
    vision: {compare:t(...["改看前五名","Show top-five results"]), steps:[
      t(...[["用时间戳对齐视频帧与阶段标注","相邻手术阶段可能使用同一器械。评估 SurgClip 时，先按时间戳为每帧匹配人工标注，再让模型仅根据画面为七条描述排序。图中选中帧对应阶段 D，用它检查模型能否从相似画面中找出正确阶段。"],["Align each frame with its reference label","Adjacent surgical phases can involve the same instruments. For evaluation, SurgClip matches each frame to a human annotation by timestamp. The model ranks seven descriptions from the image alone. The selected frame is labeled D, which serves as the reference for scoring."]]),
      t(...[["比较领域适配前后的图文排序","冻结 CLIP 的图像与文本编码器，训练一个共享的轻量适配器来调整两种特征。适配前后使用相同的视频帧和候选描述，按归一化图文向量的余弦相似度排序。逐帧比较正确描述的排名，判断哪些手术阶段从适配中受益。"],["Compare rankings after domain adaptation","I kept the CLIP encoders frozen and trained a lightweight adapter shared by both modalities. Both versions rank the same descriptions for the same frame by cosine similarity between normalized embeddings. Comparing the rank of the correct description frame by frame shows which surgical phases benefit from adaptation."]]),
      t(...[["用候选数量衡量漏检与复核成本","模型将 B 排在首位，正确描述 D 排在第三。只取首项会误判，展示前五项时复核人能找到 D。调整候选数量，观察列表最短需要保留几项，以及为减少漏检要增加多少阅读量。"],["Balance shortlist coverage against review effort","B ranks first and the correct description D ranks third. A single prediction is wrong, but a reviewer with five candidates can find D. Vary the cutoff to see the shortest list that includes D and the extra reading needed to recover it."]]),
      t(...[["评估首选结果的准确率","在完整索引的 184,578 帧中，正确描述排在首位的比例从 17.77% 升至 51.55%。这 33.78 个百分点的提升反映领域适配在该索引上的效果。由于索引包含训练帧，新视频上的表现仍需独立评估。"],["Measure first-choice accuracy on the full index","Across 184,578 frames, adaptation raised Top-1 accuracy from 17.77% to 51.55%, a gain of 33.78 percentage points. This index includes training frames. Performance on unseen videos requires a separate evaluation."]]),
      t(...[["评估候选列表的覆盖率","固定保留七条描述中的前五条，适配前后的覆盖率分别为 83.96% 和 96.18%。适配后仍有 3.82% 的帧需要到列表外寻找答案。决定复核界面展示多少结果时，要同时权衡漏检率和人工阅读量。"],["Measure shortlist coverage","With the shortlist fixed at five of seven descriptions, adaptation raises coverage from 83.96% to 96.18%. For 3.82% of frames, reviewers still need to look beyond the shortlist. Its length determines both the miss rate and the review workload."]])
    ]},
    efficiency: {compare:t(...["并排比较部署代价","Compare the trade-offs"]), steps:[
      t(...[["隔离适配器量化的影响","固定 CLIP 主干、评估索引和候选描述，仅切换同一适配器的 FP32 与动态 INT8 版本。分别测量文件体积、检索质量和单次 CPU 调用耗时，判断量化改善了哪项部署指标，又在哪些方面付出了代价。"],["Isolate the effect of adapter quantization","Keep the CLIP backbone, evaluation index and candidate descriptions fixed. Switch only the adapter between FP32 and dynamic INT8. Measuring file size, retrieval quality and CPU latency per call separately shows where quantization saves resources and where it adds cost."]]),
      t(...[["估算适配器压缩对安装体积的影响","FP32 适配器文件为 2.006 MiB，INT8 为 0.507 MiB，每份节省约 1.5 MiB。未量化的主干大小不变。估算实际分发体积时，还要考虑随应用交付的适配器数量和其他组件所占空间。"],["Estimate how adapter compression affects package size","The adapter shrinks from 2.006 MiB to 0.507 MiB, saving about 1.5 MiB per copy. The backbone stays the same size. Overall savings depend on how many adapters ship with the application and how much space other components occupy."]]),
      t(...[["按使用场景设置精度容差","在包含训练帧的同一索引上，量化后 Top-1 少命中 972 帧，Top-5 少命中 803 帧。以全部 184,578 帧计算，准确率分别下降 "+lossPP(0)+" 和 "+lossPP(1)+" 个百分点。调整容差，比较只取首项与保留前五项时能否达标。"],["Set an accuracy budget for the use case","Quantization cost 972 Top-1 hits and 803 Top-5 hits across the same 184,578 frames, including training frames. The corresponding drops, calculated before rounding, are "+lossPP(0)+" and "+lossPP(1)+" percentage points. Vary the budget to compare a single prediction with a five-item shortlist."]]),
      t(...[["测量适配器的单次调用延迟","在同一台 CPU 上，每版适配器预热 10 次后各计时 500 次。FP32 平均每次耗时 0.0474 ms，INT8 为 0.1605 ms，约为前者的 3.39 倍。量化节省了存储空间，却增加了这一步的耗时。判断用户等待时间还需计入图像编码与检索。"],["Measure latency per adapter call","After 10 warm-up calls per adapter on the same CPU, I timed 500 calls each. Mean latency was 0.0474 ms in FP32 and 0.1605 ms in INT8, about 3.39 times as long. Quantization reduced storage and increased latency here. User-facing timing also needs to include image encoding and search."]]),
      t(...[["按目标设备选择部署精度","存储预算紧张时，INT8 能减小安装体积。在这台 CPU 上，FP32 的调用耗时更短，首选准确率也更高。迁移到其他硬件时，需要在目标环境重新计时，再按检索质量要求取舍。"],["Choose precision for the target device","INT8 fits a tighter storage budget. On this CPU, FP32 delivers faster calls and higher first-choice accuracy. For another processor, repeat the benchmark on the target hardware and weigh the results against the required retrieval quality."]])
    ]},
    alignment: {compare:t(...["推进到 11:00","Advance to 11:00"]), steps:[
      t(...[["区分采样时间与结果可用时间","样品在 09:00 采集，化验报告到 11:00 才送达。复盘工况时，化验值应归到 09:00。回测预测模型时，11:00 前必须排除这个值。数据模型同时保留两个时间戳，让同一条记录支持这两种查询。"],["Distinguish event time from availability","A sample collected at 09:00 reaches the system as a lab result at 11:00. Process analysis attributes the value to 09:00. A backtest must exclude it until 11:00. Storing both timestamps lets the same record support both queries."]]),
      t(...[["按采样周期识别重复与缺测","仪表 A 每 15 分钟采样，B 每 30 分钟采样。按各自的周期核对，B 在 09:30 有两条记录，10:30 缺一条。直接求均值会让 09:30 获得双倍权重。先保留原始记录，分别标记重复与缺测，再决定如何处理。"],["Detect duplicate and missing observations","Meter A samples every 15 minutes and B every 30. Checking each against its schedule reveals two records for B at 09:30 and none at 10:30. A simple average would count one slot twice. Preserve the raw records and flag each issue before deciding how to handle it."]]),
      t(...[["对齐不同采样频率的信号","先核实 09:30 两条记录来自同一次采样，只计入一次。10:30 的缺测保留为空。化验结果关联到 09:00 的样品，并从 11:00 起参与计算。这样既能联合分析多路信号，也能追溯每条记录的来源。"],["Align sources with different sampling rates","The duplicate records at 09:30 describe one observation and count once. The 10:30 gap remains empty. The lab result links back to its 09:00 sample and enters calculations at 11:00. The aligned timeline retains the origin of each value."]]),
      t(...[["重建预测时点的特征窗口","将回放时钟停在 10:00，已经送达的仪表记录可以参与特征计算，09:00 的样品仍在等待报告。若只按采样时间关联数据，回测就会比现场提前一小时看到结果，模型评估也会受到影响。"],["Reconstruct the feature window at prediction time","At 10:00, features can use meter readings already received. The 09:00 sample still awaits its report. Joining by sample time alone would give the backtest an hour of advance information that the live model could never use."]]),
      t(...[["检验补录数据是否改变历史输入","时钟推进到 11:00，新预测可以使用刚送达的报告。此时重建 10:00 的输入，仍应排除这份报告。将两次查询纳入同一回归测试，可以发现数据补录、特征重算或关联规则变更引入的时间泄漏。"],["Test for leakage after a backfill","At 11:00, a new forecast can use the report. Reconstructing the 10:00 inputs must still exclude it. Running both queries in one regression test exposes leakage introduced by backfills, feature rebuilds and changes to join logic."]])
    ]},
    forecast: {compare:t(...["与基线比较","Compare with baseline"]), steps:[
      t(...[["按预测目标划定训练边界","先留出连续时段或完整批次，检验模型对未来时段或新批次的预测能力。再逐个核对训练窗口中的八个预测目标。下方窗口的输入虽在训练段内，部分目标却落入留出段，因此整个窗口都要排除。"],["Check every target against the training cutoff","Hold out contiguous periods or whole batches to test future periods or unseen batches. Then inspect all eight targets in each training window. In the lower example the inputs precede the cutoff, but some targets fall in the holdout. Exclude the entire window to prevent leakage."]]),
      t(...[["用历史信号刻画响应滞后","图中输入信号先上升，过程读数随后才变化。用不同时刻的历史输入构造滞后特征，刻画这种延迟。滚动统计量概括各路信号近期的水平与波动。两类特征都只使用预测起点已经收到的读数。"],["Model delayed responses across signals","The input rises before the process reading changes. Lagged inputs let the model relate earlier readings to the delayed response. Rolling statistics summarize the recent level and variability of each signal. Both use only readings available at the forecast origin."]]),
      t(...[["在同一起点比较模型与基线","从相同的历史读数出发，模型预测信号将在第 5 步见顶，基线则将最近一次读数保持八步不变。实测值到齐后，再按步长比较两者的误差，检验哪些预测时段值得引入模型。"],["Compare forecasts from the same starting point","Both forecasts start from the same observations. The model predicts a peak at step five. The persistence baseline holds the last reading constant for eight steps. Once observations arrive, compare the errors at each horizon to see where the model adds value."]]),
      t(...[["衡量转折点误差对调节方向的影响","实测信号在第 3 步见顶，预测峰值却出现在第 5 步。这两步内，实测值已经下降，模型仍预测上升。调整预测步长，对照模型和基线的绝对误差，检查哪些时刻的趋势偏差可能影响调节方向。"],["Check whether a late peak changes the decision","The measured signal peaks at step 3, while the model predicts a peak at step 5. For two steps, the forecast rises as the signal falls. Change the horizon to compare absolute errors against persistence and see when following the predicted trend could lead to the wrong adjustment."]]),
      t(...[["按决策所需的提前量比较误差","前四步中，模型的平均绝对误差为 7，基线为 23。后四步则分别为 22.75 和 5。这组示例中，两者的优势随预测步长反转。选模时需按实际决策所需的提前量，在更多批次中验证差异。"],["Compare errors at the lead time a decision requires","Mean absolute error over steps 1–4 is 7 for the model and 23 for persistence. Over steps 5–8 it is 22.75 and 5. The preferred method reverses on this trace. Model selection needs evidence across batches at the lead time the operation requires."]])
    ]},
    decisions: {compare:t(...["收紧风险上限","Tighten the limit"]), steps:[
      t(...[["比较质量风险与调节成本","用差分进化搜索候选参数，筛出风险与调节成本的帕累托最优解。图中的六个点代表六套制造工艺参数，横轴是调节成本指数，纵轴是质量风险指数。从 A 到 F，每次降低风险都需要付出更高的调节成本。"],["Map the trade-off between quality risk and adjustment cost","Differential evolution searches for candidate settings. Six options lie on the Pareto frontier in this manufacturing example. The horizontal axis shows the adjustment cost index and the vertical axis shows the risk index. Each reduction in risk from A to F costs more."]]),
      t(...[["按风险上限筛选最低成本方案","将风险指数上限设为 55，成本最低的 A、B 均超限。剩余方案中，C 的成本指数最低，为 24。它的风险指数为 48，距上限还有 7 点。下一步检验这 7 点余量能否承受工况扰动。"],["Find the least-cost feasible plan","At a risk limit of 55, the two cheapest options, A and B, exceed the limit. C is the least expensive feasible option at a cost index of 24. Its risk index of 48 leaves seven points of headroom. The next test checks whether that margin can absorb a disturbance."]]),
      t(...[["固定参数，模拟工况扰动","对六套候选参数施加相同的工况扰动。空心点表示原始估计，实心点表示扰动后的结果。C 的风险指数从 48 升至 61，超出上限 6 点。原来的成本最优方案失效，需要重新筛选。"],["Test each candidate under the same disturbance","Hold the settings fixed and apply the same disturbance to each candidate. Hollow markers show the original risk estimates and solid markers show the new ones. C rises from 48 to 61, six points above the limit. The original least-cost choice is no longer feasible."]]),
      t(...[["扰动后重选成本最低的可行方案","扰动后，D、E、F 仍满足风险上限 55。D 的成本指数最低，比原方案 C 高 6 点，风险指数为 45，留有 10 点余量。调整风险上限，观察哪些方案仍可行，以及达到新要求的最低成本如何变化。"],["Select the least-cost plan after a disturbance","After the disturbance, D, E and F still meet the limit of 55. D costs the least, six index points more than C. Its risk of 45 leaves ten points of headroom. Change the risk limit to see which options remain feasible and how much it costs to meet the new constraint."]]),
      t(...[["量化收紧约束的成本","保持扰动不变，风险上限从 55 降至 25。D 和 E 退出，只剩 F，最低可行成本指数从 30 升至 42。增加的 12 点是当前候选集下的代价，可据此判断是否值得扩大参数搜索范围。"],["Quantify the cost of a tighter constraint","With the same disturbance, reducing the risk limit from 55 to 25 eliminates D and E. Only F qualifies, raising the minimum cost index from 30 to 42. That twelve-point premium applies to these candidates and can justify a wider search."]])
    ]},
    assembly: {compare:t(...["模拟孔径小于轴径","Make bore smaller than shaft"]), steps:[
      t(...[["从滑动要求确定装配基准","轴与套筒共用一条轴线。原设计的孔径 D 与轴径 d 相等，公称间隙为零。为了留出滑动空间，新方案只调整孔径，保留轴径和装配基准。"],["Translate the sliding requirement into a fit","The shaft and sleeve share an axis. In the initial design, bore diameter D equals shaft diameter d, leaving zero nominal clearance. To allow sliding, change the bore while preserving the shaft diameter and assembly datum."]]),
      t(...[["调整目标参数，核对关联约束","目标单侧间隙为 c，孔径需要增加 2c。两张端视图共用同一比例和定位基准。核对轴线、轴的外轮廓和套筒内壁，检查关联约束是否导致其他零件意外移动或变形。"],["Check how a parameter change propagates","A radial gap c requires an increase of 2c in bore diameter. The end views share the same scale and datum. Check the centerline, shaft outline and sleeve wall to see whether the change shifted or resized another part."]]),
      t(...[["用极限尺寸校核径向间隙","同轴时，径向间隙为 (D − d) / 2。公称尺寸只能给出设计值。将最小孔径与最大轴径配对，检查滑动所需的最小间隙。反向组合则用于核对允许的最大游隙。"],["Check radial clearance at both tolerance limits","For concentric parts, radial clearance is (D − d) / 2. Nominal dimensions give only the design value. Pair the smallest bore with the largest shaft to check the minimum sliding gap, then reverse the extremes to check maximum play."]]),
      t(...[["从剖视图复核设计变更","沿端视图中的 A–A 线剖开装配体。纵剖面上的孔径应为 d + 2c，轴径仍为 d。将变更项和固定项一并核对，有助于发现过期标注和关联件被意外修改的问题。"],["Verify changed and fixed dimensions in section","Section A–A cuts through the assembly axis. The bore should now read d + 2c and the shaft should still read d. Checking both catches outdated annotations and unintended changes to the mating part."]]),
      t(...[["识别尺寸变化引起的装配干涉","孔径小于轴径时，计算出的间隙为负。剖面高亮区域显示两件材料相互重叠。即使模型能够重建，这种配合也不满足自由滑动的要求。"],["Detect interference after regeneration","With a bore smaller than the shaft, the calculated gap is negative. The highlighted band shows overlapping material. The model can regenerate successfully even though the parts cannot slide freely."]])
    ]},
    graphics: {compare:t(...["检查上方净空","Check headroom"]), steps:[
      t(...[["从空间布局确定检修约束","评估设备布置时，除了安装位置，还要考虑部件如何拆出和运走。以中间机组为例，屋面和立柱限定可用空间，也遮住部分通道。需要从同一模型中量取两侧通道净宽和上方拆卸净空。"],["Define the space needed for maintenance","Layout reviews need to account for removal and transport as well as installation. The roof and columns define the available space and obscure parts of the route. For the middle unit, both aisle widths and overhead clearance must come from the same model."]]),
      t(...[["分层查看设备与通行路径","隐藏厂房外壳，保留每台设备的原始坐标和朝向。此时可以看清 02 号机组两侧的通道。斜视图适合辨认设备与路线，比较净宽还需固定测量位置，消除视角和遮挡造成的误判。"],["Isolate equipment and access routes","Hide the building shell while preserving equipment positions and orientations. The oblique view reveals an aisle on each side of unit 02. Comparing their widths requires a common measurement plane to remove ambiguity from perspective and occlusion."]]),
      t(...[["在模型坐标中固定测量基准","俯视图的 A–A 剖切线穿过三台设备。沿线提取设备轮廓和底座边界，两侧通道便可在同一截面上比较。剖切面固定在模型坐标中，旋转视图或恢复建筑图层后，仍能回到相同位置复核。"],["Anchor the measurement plane in model coordinates","In plan view, A–A crosses all three units. The equipment profiles and base edges along this line give both aisles a common reference. Anchoring the plane in model coordinates lets reviewers repeat the measurements after rotating the view or restoring building layers."]]),
      t(...[["按运输宽度筛选通道","在 A–A 剖面，02 与 03 号机组之间的右侧通道约为左侧的 2.1 倍宽。调整斜线框代表的运输宽度，比较哪侧满足要求。要确认整条路线可用，还需逐段核对部件外形、沿途最窄处和转弯空间。"],["Screen both aisles for the required width","At section A–A, the aisle between units 02 and 03 is about 2.1 times as wide as the left aisle. Adjust the hatched boxes to test the required transport width. To validate the full route, check the part envelope against every bottleneck and the space needed to turn."]]),
      t(...[["核对垂直行程与上方净空","保持剖切面不变，恢复屋面结构。02 号机组上方的净空最小。部件必须先抬升到能够横移的高度，因此还要比较所需拆卸行程与梁底净空，才能判断这条路径是否可用。"],["Check vertical travel against overhead clearance","Restoring the roof at the same section shows the least headroom above unit 02. The part must rise before it can move sideways. Compare the required lift with clearance under the lowest beam to determine whether removal is possible."]])
    ]},
    systems: {compare:t(...["改为退回申请","Return for revision"]), steps:[
      t(...[["按批次和权限合并并发查询","交班时，两个看板同时请求同一批次的设备读数。接口确认查询条件和访问权限一致，且首个查询仍在执行，便让两个请求共用一次数据库查询。两个浏览器都收到读数 68。"],["Coalesce concurrent reads by batch and access scope","At shift change, two dashboards request readings for the same batch. The API checks that both requests have the same query parameters and access scope. With the first query still running, the API shares its result. Both browsers receive 68 from one database read."]]),
      t(...[["保留签字原件，提交更正申请","设备日志显示 68，已签记录却写成 86。前端将设备日志和签字记录并排显示，操作员填写更正理由，申请改为 68。接口校验写入权限与记录版本，数据库新增待审申请，原始读数和签字保持不变。"],["Submit a correction while preserving the signed record","The device log shows 68 and the signed entry reads 86. The form displays both values so the operator can propose 68 and explain the change. The API checks write permissions and the revision before storing a pending request. The signed original remains intact."]]),
      t(...[["验证断线重试的幂等性","数据库已保存更正申请，但浏览器在收到确认前断线。重连后沿用请求编号 A，接口返回原申请的状态，待审队列仍只有一项。切换到只读账号或旧版表单，分别检查接口能否拦截无写入权限或版本过期的请求。"],["Verify that a retry creates no duplicate request","The browser disconnects after the database saves the correction request but before confirmation arrives. Retrying with request ID A returns the original status and leaves one item pending. Try a read-only account and an outdated form to test the permission and revision checks separately."]]),
      t(...[["核对审批后的报表与原始签字记录","更正获批后，当前有效值变为 68。下一班打开报表时，接口从数据库读取更正后的值，浏览器显示 68。复核人仍能查到原签字记录中的 86、更正理由和审批人，核实读数变更的依据。"],["Verify the approved value and its audit trail","Approval makes 68 the current reading. When the next shift opens the report, the API retrieves that value from the database and the browser displays 68. Reviewers can still trace the signed value of 86, the reason for the correction and who approved it."]]),
      t(...[["确认退回申请不改变有效记录","复核人退回申请后，数据库保存审批决定，已签记录继续生效。重新打开报表，浏览器仍显示 86。设备日志中的 68 保留为独立依据，操作员可以补充说明后再次提交。"],["Verify the signed value after a reviewer sends a correction back","When the reviewer returns a request, the database records the decision and leaves the signed value in effect. Reopening the report still shows 86. The device log retains 68 as independent evidence for a revised submission."]])
    ]},
    integration: {compare:t(...["模拟无应答、无读数变化","Simulate a missing reply and no sensor change"]), steps:[
      t(...[["将三路日志对齐到同一时间基准","联调前，分别记录应用发出指令、应用收到控制器应答和传感器首次检测到变化的时刻。将三路日志对齐，以发送时刻为零点，分别测量通信往返时间与首次读数变化所需时间。"],["Align three event logs to a common clock","Align the command log, controller replies and sensor readings on a single timeline. Using the send time as zero makes it possible to compare the round-trip delay with the time to the first measurable change."]]),
      t(...[["区分通信应答与实际执行","发送指令后第 1 秒，应用收到控制器应答。这个往返时间包含通信和控制器处理耗时。按本例的接口约定，应答只确认接收。判断动作是否完成，还要核对执行状态与传感器读数。"],["Separate acknowledgment from execution","The reply arrives one second after transmission. The round trip includes communication and controller processing. Under this interface contract, the reply confirms receipt. Execution status and subsequent readings indicate whether the action completed."]]),
      t(...[["用模拟回放分解响应延迟","指令发出后，第 1 秒收到应答，第 4 秒读数首次上升。相隔的 3 秒可能包括动作执行、过程变化和传感器采样。回放时只移动应答时刻，观察从发送指令和从收到应答算起，到读数首次上升各需多久。"],["Isolate the effect of reply timing in a simulator","The command is sent at 0 s, the acknowledgment arrives at 1 s and the sensor reading first rises at 4 s. The three-second gap may include actuation, process dynamics and sampling. Move only the acknowledgment and compare delays measured from the command and from the acknowledgment."]]),
      t(...[["对照现场与模拟曲线核验动态响应","本图用两条示意曲线演示复测方法。以发送时刻为起点，两条曲线都在第 4 秒开始上升，随后两条曲线逐渐分开。响应起点一致，还要分别核对变化幅度和稳定时间，才能判断整段响应是否达到验收要求。"],["Compare field and simulated response traces","These illustrative traces show how to compare a field test with a simulation. Both begin to rise four seconds after the command and then diverge. Matching the onset establishes one part of the response. Magnitude and settling time each need a separate check against acceptance tolerances."]]),
      t(...[["应答缺失时追溯指令状态","应用只留下发送记录，没有收到应答，读数也没有变化。仅凭这些信息，无法区分请求未送达和应答丢失。先核对设备端接收与发送日志，确认指令状态，再决定复现哪一段，避免重复执行。"],["Trace a command when the reply is missing","The application logged a send but saw no reply or sensor change. Either the request or the acknowledgment could have been lost. Checking device logs for receipt and transmission narrows the fault and prevents accidental repetition of a command that already ran."]])
    ]},
    transfer: {compare:t(...["改变第 9 块内容","Alter block 9"]), steps:[
      t(...[["区分发送进度与写入进度","多线程 TCP 服务将 12 KiB 的文件分为 12 块。连接中断时，发送端已发出第 6、7 块，但接收端只确认连续写入了前 5 块。若直接按发送端的进度续传，尚未确认的内容可能被跳过。"],["Distinguish bytes sent from bytes written","A multithreaded TCP service sends a 12 KiB file in twelve blocks. When the connection drops, blocks 6 and 7 have left the sender. The receiver has confirmed only the first five blocks on disk. Resuming from the sender’s counter could skip unconfirmed data."]]),
      t(...[["以接收端确认的连续长度恢复传输","接收端确认已从头连续写入 5 KiB，即 5,120 字节。重连后，发送端和接收端都将文件偏移量设为 5,120，从第 6 块恢复。已确认的前 5 块可以保留，避免从头重传。"],["Resume at the receiver’s confirmed offset","The receiver confirms a contiguous prefix of 5 KiB, or 5,120 bytes. On reconnect, both endpoints seek to offset 5,120 from the start of the file. Transfer resumes at block six, preserving the first five blocks."]]),
      t(...[["检查续传边界的重复与遗漏","补写第 6 至第 9 块后，接收端累计写入 9 KiB，还剩 3 KiB。对照源文件检查第 5 块末尾和第 6 块开头，再核对累计长度。调整续传块数，检查下次中断后应从哪个字节继续。"],["Check the resume boundary for gaps and duplicates","After writing blocks 6 through 9, the receiver has 9 KiB and needs 3 KiB more. Compare the end of block 5 and the start of block 6 against the source, then verify the length. Vary the number of resumed blocks to find the correct byte offset for the next retry."]]),
      t(...[["统一正常传输与续传的完成条件","接收端写满 12 KiB 后，先核对总长度，再校验源文件与目标文件的内容。图中两行对应两个文件，12 块全部匹配。无论中途是否断线，任务都应通过相同的完整性检查才能标记成功。"],["Apply the same completion checks to resumed transfers","After writing 12 KiB, the receiver verifies the total length and compares contents with the source. All twelve blocks match across the two rows. The service requires the same integrity checks for resumed and uninterrupted jobs."]]),
      t(...[["检测等长文件中的内容差异","保持文件长度为 12 KiB，改动目标文件的第 9 块，观察任务能否识别内容不一致。图中标出的是测试时主动改动的位置。整文件校验能发现差异，精确定位还需要分块比对。"],["Detect a mismatch between equal-length files","Change block 9 at the destination while keeping the file at 12 KiB. The highlighted block marks where the test introduced the change. Whole-file verification detects the mismatch. Locating the affected data requires a finer comparison."]])
    ]},
    deployment: {compare:t(...["模拟上线后回退","Simulate rollback"]), steps:[
      t(...[["以关键业务流程定义升级验收条件","离线升级前，在 V1 上选定一条可复测的业务流程。示例中，用户询问启动设备前的检查项，系统回答并引用手册 A。将问题与预期出处写入验收清单，保留通过这项检查的 V1，供升级异常时回退。"],["Define an acceptance test before the upgrade","Choose a repeatable workflow on V1 before upgrading offline. In this example, a user asks about startup checks and the assistant cites manual A. Record the question and expected source as an acceptance test. Keep the verified V1 installation available for rollback."]]),
      t(...[["隔离安装 V2，保留 V1 服务","目标主机无法访问互联网。按现场环境打包应用、模型、资料索引和运行库，独立安装 V2。启动后对照清单检查各组件实际加载的版本。通过测试入口验证 V2，正式入口继续由 V1 提供服务。"],["Install V2 separately while V1 serves users","The target host has no internet access. Package the application, model, document index and runtime for that environment, then install V2 separately. Check the versions loaded at startup against the manifest. Test V2 through its own endpoint while the regular endpoint continues to serve V1."]]),
      t(...[["重启后验证用户能否查到正确资料","重启 V2 前后，从浏览器提交同一问题，两次都能沿引文打开手册 A。这验证了该查询在重启后仍可用。分别模拟引用错误和服务未启动，检查能否保留 V1 服务，修复 V2 后再执行同一项验收测试。"],["Retest the citation after restarting V2","Repeat the same query in the browser before and after restarting V2. Both citations open manual A, confirming recovery for this workflow. Simulate a wrong citation or a failed startup. Keep V1 available as you diagnose V2 and rerun the acceptance test."]]),
      t(...[["切换正式入口并完成现场交接","验收通过后，将用户入口切换到 V2。现场人员用自己的账号重新提问，通过日常使用的入口打开手册 A。交接清单包含生效版本、配置、验收结果和回退步骤，维护团队可独立复测与恢复服务。"],["Verify the cutover with site users","After acceptance, the regular user address switches to V2. A site user signs in, repeats the question and opens manual A. The handover records the active release, configuration, acceptance results and rollback procedure so the maintenance team can repeat the checks independently."]]),
      t(...[["回退后从用户端确认恢复","若切换后打开了错误的手册，将入口切回保留的 V1。用同一账号重新提问，确认手册 A 能正常打开，再通知用户恢复使用。保留 V2 的日志与版本清单，供定位问题、修复和重新验收。"],["Confirm recovery from the user’s account","If the regular address opens the wrong manual after cutover, route it back to V1. Repeat the query with the same account and verify that manual A opens before resuming use. Retain V2 logs and its version manifest for diagnosis and retesting."]])
    ]},
    immersive: {compare:t(...["在空中松手","Release above target"]), steps:[
      t(...[["核对射线命中与输入事件的接收对象","在 Unity VR 原型中，手柄射线命中方块，按下扳机后抓取状态绑定到方块，旁边的圆环保持原位。让两个可交互物体同时出现在场景中，可以检查选中对象是否与实际接收输入的对象一致。"],["Match the input event to the selected object","In the Unity VR prototype, the controller ray hits a block. Pressing the trigger binds the grab to that block while the ring stays on the bench. Two interactive objects reveal whether the input reaches the intended target."]]),
      t(...[["逐步核对抓取点的坐标变换","保持手柄朝向不变，向右平移。方块应随手柄移动相同距离，抓取点相对手柄的位置应保持不变。若方块滑移，依次核对手柄位姿、抓取点的局部偏移和物体的世界坐标，找到最早出现偏差的变换。"],["Trace the grip through coordinate transforms","Move the controller right without rotating it. The block should travel the same distance and preserve its grip offset. If it slips, compare the controller pose, local grip offset and object position in world space to locate the first transform that introduces drift."]]),
      t(...[["用侧视图验证三维落点","头显中，方块的投影与目标区域重合，侧视图却显示方块仍悬在台面上方。调整方块高度，再松开手柄。保持水平位置不变，可以单独验证高度如何影响合成判定。"],["Test placement in three dimensions","In the headset, the block appears aligned with the target. The side view reveals a gap above the bench. Adjust the height and release the block. Keeping its horizontal position fixed isolates the effect of height on whether crafting succeeds."]]),
      t(...[["检验合成后的物体与交互状态","方块接触目标面后松手，方块和圆环合成为一个部件。再次抓取时，只有成品应当响应。通过这次操作，可以检查原材料消失后是否仍有碰撞体或输入绑定留在场景中。"],["Check interaction state after crafting","Releasing the block in contact with the target combines it with the ring. Only the new part should respond to the next grab. This second action exposes consumed objects that disappeared visually but retained an active collider or input binding."]]),
      t(...[["验证失败操作能否安全重试","方块仍在目标面上方，松手时只解除抓取，两件材料都保留。再次抓取方块，降至目标面后松手，检查上次操作是否误耗材料或留下了阻碍下一次输入的选中状态。"],["Verify that an invalid action can be retried","Releasing the block above the target ends the grab and preserves both materials. Grab it again, lower it to the surface and release. This checks that the failed attempt neither consumed a part nor left a stale selection that blocks the next input."]])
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
    // Shared radii for the comparison, tolerance detail and A–A projection.
    const nominalBore=52,nominalShaft=48;
    const offset=n===2?[0,-1,1][value||0]:0;
    const c=alt?hot:sea,subscript=offset<0?['min','max']:offset>0?['max','min']:['',''];
    const bore='D'+subscript[0],shaftDia='d'+subscript[1];
    const bolts=(x,y,R,k,r)=>many(8,i=>{
      const a=(i+.5)*Math.PI/4,X=x+k*R*Math.cos(a),Y=y+R*Math.sin(a);
      return ring(X,Y,r*k,r,'none',slate,1.5);
    });
    if(n===1){
      // Both faces share their scale and center datum. Only the inner sleeve radius changes.
      const faceAt=(X,isNew)=>{
        const hole=isNew?nominalBore:nominalShaft,C=isNew?sea:blue;
        return ring(X,141,88,88,'none',slate,1.9)+bolts(X,141,74,1,5)+
          ring(X,141,59,59,'none',slate,1.3)+
          dot(X,141,nominalShaft,blue,blue,1.3)+
          ring(X,141,hole,hole,'none',C,2.4)+
          path('M'+(X-99)+' 141h198M'+X+' 44v194',sub,1,'none',axis)+
          label(X,31,t('孔径','Bore')+(isNew?'  d + 2c':'  d'),C)+
          label(X,268,t('轴径','Shaft')+'  d',ink);
      };
      return finish(faceAt(127,false)+faceAt(393,true)+
        signal('M230 141H290',sea,2)+path('M281 136L290 141L281 146',sea,2)+
        label(260,119,'+2c',sea));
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
        leader('M116 132L94 89H37',116,132,blue)+label(35,79,t('轴','Shaft')+'  d',blue,'start',17)+
        leader('M303 190L361 238H479',303,190,sea)+
        label(481,261,t('孔','Bore')+'  d',sea,'end',17));
    }
    const x=125,y=149,R=94,s=nominalShaft-.2*offset,h=alt?44:nominalBore+.4*offset;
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
        leader('M89 186L49 231V254',89,186,sea)+label(40,277,t('孔','Bore')+'  d + 2c',sea,'start')+
        leader('M383 193L403 235V254',383,193,blue)+label(402,277,t('轴','Shaft')+'  d',blue));
    }
    // Local radial detail, with a physical overlap replacing the air gap on interference.
    const datum=alt?46:50;
    const boreY=147-(h-datum)*11.5,shaftY=147-(s-datum)*11.5;
    const top=Math.min(boreY,shaftY),bottom=Math.max(boreY,shaftY);
    return finish(flange+
      ring(125,alt?103:99,16,16,'none',c,2)+path('M136 '+(alt?91:87)+'L276 52M141 '+(alt?106:102)+'L276 237',c,1,'none',dash)+
      label(381,32,t('径向剖面','Radial detail'),sub)+
      hatch(276,52,210,top-52)+rect(276,bottom,210,237-bottom,blue,blue)+
      rect(276,top,210,bottom-top,alt?hot:'none',c,0,1.25)+
      signal('M276 '+boreY+'H486',c,2)+signal('M276 '+shaftY+'H486',c,2)+vdim(296,top,bottom,c)+
      label(381,93,t('孔','Bore')+'  '+bore,ink)+
      label(381,210,t('轴','Shaft')+'  '+shaftDia,ink)+label(390,154,alt?'D &lt; d':offset<0?'cmin':offset>0?'cmax':'c',c,'middle',19)+
      label(125,276,alt?t('发生干涉','Interference'):offset<0?t('最小间隙','Minimum gap'):offset>0?t('最大间隙','Maximum gap'):t('公称间隙','Nominal gap'),c)+
      label(366,276,'('+bore+' − '+shaftDia+') / 2'+(alt?' &lt; 0':''),ink));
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
    if(alt){
      // Freeze the instant of release. Keep the horizontal grip coordinates from step 2.
      const gap=value||50,base=208-gap;
      return finish(title(t('悬空释放','Released above target'),t('保留两件材料','Both parts retained'))+
        bench+zone+ringPart+controller(20,79)+
        line([278,base],[278,208],hair,1.25,dash)+line([340,base],[340,208],hair,1.25,dash)+
        part(278,base-62,hot)+
        line([253,base],[275,base],sub,1.3)+line([253,208],[275,208],sub,1.3)+
        (gap>12?vdim(258,base,208,hot):signal('M258 '+base+'V208',hot,2))+
        label(244,207-gap/2,gap+' mm',hot,'end',18)+
        foot(t('未接触目标面，重新抓取后下移','Grab again and lower to the surface'),hot));
    }
    return finish(title(t('接触后释放','Released on target'),t('合成为一件','One new part'))+
      bench+controller(20,79)+result+signal('M119 124L284 167',sea,2)+dot(284,167,4.5,sea,white,1.35)+
      leader('M321 118L347 83H372',321,118,sea)+label(384,89,t('成品','New part'),sea,'start')+
      foot(t('仅成品响应下一次抓取','Only the new part accepts a grab')));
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
  if(id==='efficiency')return k<int8Loss[1]?t('两项都超出容差。保留 FP32，或重新评估压缩方案。','Both losses exceed the budget. Keep FP32 or revisit compression.'):k<int8Loss[0]?t('Top-5 达标，Top-1 超出容差。是否可用，取决于系统只取首项还是展示候选。','Only Top-5 passes. The decision depends on whether the application uses the first match or shows a shortlist.'):t('两项都满足容差。部署前还需复测目标设备的延迟。','Both meet the budget. Check latency on the target hardware next.');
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
    return t(count+' 个方案达标。'+('ABCDEF'[best])+' 的成本最低，风险余量为 '+(k-plans.stressed[best])+'。',count+(count===1?' feasible plan. ':' feasible plans. ')+('ABCDEF'[best])+' has the lowest cost, with '+(k-plans.stressed[best])+(k-plans.stressed[best]===1?' point':' points')+' of risk headroom.');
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
      // Keep the web and extrusion fixed. The two flange tips move equally about the centerline.
      const face=w=>{
        const left=58-w/2,right=58+w/2;
        return 'M'+left+' 0H'+right+'V18H67V105H'+right+'V123H'+left+'V105H49V18H'+left+'Z';
      };
      const beam=(x,y,z,w=116)=>{
        const a=58-w/2,b=58+w/2;
        const top=h=>'M'+a+' '+h+'l78 -39h'+w+'l-78 39Z';
        const sideFace=h=>'M'+b+' '+h+'l78 -39v18l-78 39Z';
        return at(x,y,
          line(top(0)+top(105),'#6386a6',1,'',metal)+
          line(sideFace(0)+sideFace(105)+'M67 18L145 -21V66L67 105Z','#3d5f86',1,'',side)+
          line(face(w),blue,1.7,'',pale)+line(face(w),blue,1,'',hatch)+
          l(58,-9,58,133,sub,1,'6 3 1 3'),z);
      };
      if(n<2){
        const preview=!n&&value===1,showA=n||preview,w=showA?120:100;
        const cx=344,a=cx-w/2,b=cx+w/2;
        const doc=(y,k,v,c)=>at(23,y,rect(0,0,173,64,card,5,c,1.4)+tx(13,23,t('规范 ','Spec ')+k,c,16)+seq(3,j=>l(91,11+j*7,156-j*8,11+j*7,rule,1.65))+num(13,50,v,ink,20));
        const strip=(x,y)=>rect(x,y,10,18,sea,0,sea,1.6);
        art=columns(n?t('设计依据','Specifications'):t('引用条款','Cited requirement'),
          n?t('建模已暂停','Modeling paused'):preview?t('只读预演','Read-only preview'):t('原设计','Original design'))+
          doc(61,'A','+20%',blue)+(n?doc(156,'B','+40%',hot):
          tx(24,166,t('保持不变','Unchanged'),sub,16)+tx(24,198,t('截面高度与板厚','Height and thickness'),ink,17))+
          beam(cx-58,113,1,w)+
          run('M196 94C242 94 222 122 '+a+' 122',blue,2)+
          l(a,89,a,111,blue,1,'3 3')+l(b,89,b,111,blue,1,'3 3')+dim(a,b,86,String(w),blue)+
          (n?run('M196 189C235 189 238 227 274 227',hot,2)+
            at(cx-58,113,line(face(140),hot,1.8,'4 4'))+end(496,234,'140',hot,16,650):
            preview?strip(a,113)+strip(b-10,113)+strip(a,218)+strip(b-10,218):sign(a,122,blue))+
          (n?summary(t('宽度指数差','Index difference'),'140 − 120 = 20',hot):
            preview?summary(t('尚未写入','Not saved'),t('宽度增加 20%','Width +20%')):
              summary(t('基准宽度指数','Width index'),'100',blue));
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
          beam(29,113,.59)+mid(89,221,'R1 · +20%',blue,16,630)+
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
            end(497,y,['d','c','D = ?'][i],[blue,sea,hot][i],18,620)})+
          summary(t('关联文件','Affected files'),t('三维模型与图纸','3D model + drawing'));
      }else if(n===1){
        const block=(x,y,k,v,c,w=118)=>rect(x,y,w,60,card,5,c)+mid(x+w/2,y+23,k,c,16,620)+mid(x+w/2,y+46,v,sub,15);
        art=columns(t('工具调用依赖','Tool dependencies'),t('输入 → 求解 → 出图','Inputs → sizing → files'))+
          run('M143 92C176 92 160 143 199 143',sea)+run('M143 194C176 194 160 143 199 143',blue)+
          run('M317 143C355 143 336 92 371 92',blue)+run('M430 122V164',sea)+
          block(25,62,t('设计约束','Constraint'),'c',sea)+block(25,164,t('几何读取','Geometry'),'d',blue)+
          block(199,113,t('参数求解','Sizing'),'D = d + 2c',blue)+block(371,62,t('三维建模','Model'),'3D',blue)+block(371,164,t('工程图纸','Drawing'),'2D',sea)+
          summary(t('执行条件','Execution gate'),t('校验通过且已授权','Validated and approved'));
      }else if(n===2){
        const wrong=value===1,hold=value===2,shade=wrong?hot:sea,bore=wrong?'d + c':'d + 2c',radius=wrong?76:80;
        art=columns(t('工具调用参数','Tool arguments'),t('轴径 d','Shaft diameter d'))+
          dot(122,143,91,pale,blue,1.3)+dot(122,143,91,hatch,blue,1.2)+
          dot(122,143,radius,wash,shade,2)+dot(122,143,72,metal,blue,1.35)+
          l(25,143,217,143,sub,1,'6 3')+l(122,49,122,237,sub,1,'6 3')+
          seq(8,j=>{const a=j*Math.PI/4;return dot(122+84.5*Math.cos(a),143+84.5*Math.sin(a),3.7,card,blue,1.1)})+
          run('M177 93L219 62H239',shade)+sign(177,93,shade)+
          seq(3,i=>{const y=79+i*43;return tx(249,y,[t('提议孔径','Bore'),t('单侧间隙','Radial gap'),t('工程师确认','Approval')][i],sub,16)+
            end(496,y,[bore,wrong?'c / 2':'c',wrong?'—':hold?t('等待确认','Pending'):t('已确认','Granted')][i],i<2?shade:wrong?sub:hold?hot:sea,18,620)})+
          l(249,183,496,183)+num(496,217,wrong?'(D − d) / 2 &lt; c':'(D − d) / 2 = c',shade,19,'end')+
          summary(t('建模调用','Modeling call'),wrong?t('退回求解','Return to solver'):hold?t('等待授权','Await approval'):t('允许执行','Ready to run'),wrong||hold?hot:sea);
      }else if(!alt){
        art=columns(t('孔径复核','Bore diameter'),t('三处尺寸一致','All three match'))+
          wheel(25,145,.9)+
          seq(3,i=>{const y=85+i*57;return tx(278,y,[t('计算值','Calculated'),t('剖面实测','Measured'),t('图纸标注','Drawing')][i],sub,17)+num(497,y,'d + 2c',sea,18,'end')})+
          run('M171 137L202 65H246',sea,1.7)+sign(171,137,sea)+end(251,58,'D',sea,14,600)+
          summary(t('复核方法','Verification'),t('测量导出模型','Measure exported part'));
      }else{
        art=columns(t('缺失约束','Missing constraint'),t('执行计划暂停','Plan suspended'))+
          seq(4,i=>{const x=70+126*i,c=i===0?sea:i===1?hot:sub;return (i<3?line('M'+(x+26)+' 133h74',i===0?sea:sub,1.7,i?'4 5':'','none',!i):'')+
            dot(x,133,26,i===1?hatch:card,c)+mid(x,140,['d','?','—','—'][i],c,18,630)+mid(x,87,[t('轴径','Shaft'),t('径向间隙','Clearance'),t('计算','Sizing'),t('建模','Model')][i],ink,16)+mid(x,193,[t('已确认','Known'),t('待确认','Missing'),t('阻止','Blocked'),t('未执行','On hold')][i],c,16)})+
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
        art=columns(t('新增通过的 11 例','Eleven additional passes'),t('按失败类型','Failure class'))+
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
              const y=i?211:127,loss=int8Loss[i],span=loss/60*302,threshold=478-(value??50)*302/60,score=loss<=(value??50)?sea:hot;
              return tx(24,y+5,'−'+lossPP(i)+t(' 个百分点',' pp'),score,16)+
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
    case 'schedule':{
      // Independent, normalized offline example. Both runs are half-open intervals.
      const {runs,samples,limit,peak}=scheduleFrame(n);
      const X=m=>69+6.93*m,Y=v=>182-1.09*v;
      const start=samples[0],timeline='M'+X(0)+' '+Y(start.load)+samples.slice(1).map(p=>'H'+X(p.minute)+'V'+Y(p.load)).join('');
      const lane=(i,y,c)=>{
        const [begin,stop]=runs[i],x=X(begin),width=X(stop)-x;
        return tx(25,y+6,i?'B':'A',c,18,'start',650)+l(X(0),y,X(60),y,rule,1)+
          rect(x,y-13,width,26,'none',3,c,1.8)+
          run('M'+x+' '+(y-13)+'h'+width,c,2.3)+mid(x+width/2,y+6,begin+'–'+stop,c,17,600);
      };
      art=columns(t('负荷指数','Load index'),t('采样峰值 ','Sampled peak ')+peak)+
        seq(5,j=>{const x=X(j*15);return l(x,54,x,182,rule,1,'3 4')+mid(x,204,String(j*15),sub,16)})+
        [0,45,limit].map(v=>l(X(0),Y(v),X(60),Y(v),v===limit?hot:rule,v===limit?1.6:1,v===limit?'6 4':'')+
          end(56,Y(v)+5,String(v),v===limit?hot:sub,16,610)).join('')+
        run(timeline,blue,2.1)+
        samples.map(({minute,load})=>load>limit?
          run('M'+X(minute)+' '+Y(load)+'H'+X(minute+5),hot,3)+sign(X(minute),Y(load),hot):
          dot(X(minute),Y(load),4,blue,card,1.3)).join('')+
        tx(22,204,t('分','min'),sub,15)+lane(0,233,blue)+lane(1,273,sea);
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
          mid(330,135,t('应用收到应答','Reply received by app'),sub,16)+mid(330,204,t('传感器反馈','Sensor feedback'),sub,16);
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
  return `<svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${id==='schedule'?'':base}${art}</svg>`;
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
  "悬空释放",
  "Above target"
 ]
};
// Values here determine both the narrative and the drawing. These cases use illustrative inputs.
const scenarios=new Map();
function scenario(id,n,alt,t){
  if(id==='retrieval'&&n===2)return {
    label:t('可用证据','Available evidence'),
    options:t(['证据齐全','缺少日期','缺少原文'],['Complete','No date','No source']),
    explain:i=>!i?null:i===1?t(
      ['先确认事件发生日期，再选择适用版本','两版规则都与问题相关，但问题没有说明业务发生日期。检索分数不能确定适用版本。先请用户补充日期，再按生效区间选择条款，保留原文位置。'],
      ['Ask when the event occurred before choosing a revision','Two versions match the query. The retrieval score cannot tell which rule applied at the time. Ask when the event occurred, then check the effective interval and cite the relevant passage.']):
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
      ['校核最小间隙与滑动要求','用最小孔径 Dmin 减去最大轴径 dmax，再除以二，得到最小径向间隙。若结果低于滑动所需的下限，应重新分配公差或调整公称尺寸，再复核极限组合。'],
      ['Check the minimum sliding clearance','Subtract the largest shaft diameter dmax from the smallest bore Dmin and divide by two. If this gap falls below the sliding requirement, revise the nominal dimensions or tolerance allocation and test the limiting pair again.']):
      t(['核对最大游隙与允许偏差','将最大孔径 Dmax 与最小轴径 dmin 配对，计算可能出现的最大径向游隙。放宽间隙能降低干涉风险，也会增加径向窜动，需要同时核对游隙上限。'],
      ['Check the maximum permitted play','Pair the largest bore Dmax with the smallest shaft dmin. The larger gap reduces interference risk but allows more radial movement. Check this combination against the upper limit on play.'])
  };

  if(id==='workspace'&&n===0)return {
    label:t('截面变更预演','Section width preview'),
    options:t(['原设计','只读预演'],['Original design','Read-only preview']),
    explain:i=>!i?null:t(
      ['预演变更，保留原模型','沿截面中心线对称加宽翼缘，宽度指数由 100 变为 120。高亮区域显示两侧新增的截面。截面高度、板厚以及已保存的模型与图纸都保持不变。'],
      ['Preview the change without updating the model','Widen the flange symmetrically about the centerline. The width index rises from 100 to 120. The highlights show the added area on each side. Height, thickness and the saved design remain unchanged.'])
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
      ['阻止违反设计约束的工具调用','如果只给孔径增加 c，实际单侧间隙就只有目标的一半。即使类型和单位校验通过，工作台仍会把偏差返回求解器，暂停后续建模和制图。'],
      ['Block a tool call that violates the design constraint','Setting the bore to d + c leaves half the requested radial gap. Type and unit checks pass, but the geometric constraint fails. The workspace sends the discrepancy back to the solver and pauses modeling and drafting.']):
      t(['将尺寸校验与变更授权分开','孔径 D = d + 2c 满足间隙要求。由于修改设计还需工程师确认，工作台保留计算依据和拟变更范围，等待授权。确认后，建模工具才能写入新尺寸，制图工具再按更新后的模型出图。'],
      ['Keep design approval separate from validation','The proposed bore D = d + 2c meets the clearance requirement. The workspace retains the supporting calculation and proposed change for the engineer to review. Approval allows the modeling tool to write the new dimension and the drawing tool to use the updated part.']),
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
        <button type="button" data-skip="-1" aria-label="${t('上一个项目','Previous project')}">${controlIcon('previous')}</button>
        <select aria-label="${t('选择图解项目','Select project')}">${options}</select>
        <button type="button" data-skip="1" aria-label="${t('下一个项目','Next project')}">${controlIcon('next')}</button>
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
      <figure class="flow-plot"><div class="flow-art"></div><figcaption><span class="flow-note"></span><span class="flow-source"></span><button type="button" data-form-replay>${controlIcon('replay',16)}${t('重播','Replay')}</button></figcaption></figure>
    </div>
    <aside class="flow-result" hidden><h4></h4><p></p></aside>
    <section id="engineering-check" class="engineering-check" aria-labelledby="check-title" hidden></section>
    <section class="schedule-review" aria-labelledby="schedule-title" hidden>
      <div>
        <span>${t('离线调度复核 · 独立示例','Offline scheduling · Separate example')}</span>
        <h4 id="schedule-title">${t('采样间隔会掩盖短时越限吗？','Can a sampling interval hide an overload?')}</h4>
        <p>${t('模拟两台机组在一小时内的启停。基础负荷指数为 20，机组 A、B 运行时分别增加 45 和 40，上限为 90。切换采样间隔，再比较错峰启动的效果。','Simulate two units over one hour. The base load index is 20. Units A and B add 45 and 40 respectively while running. The limit is 90. Compare sampling intervals, then stagger the starts.')}</p>
      </div>
      <figure class="index-viz">
        <div class="trace-options" role="group" aria-label="${t('采样与启停方案','Sampling and start times')}">
          ${t(['每 15 分钟','每 5 分钟','错峰复核'],['15 min','5 min','Stagger starts']).map((s,i)=>'<button type="button" data-schedule="'+i+'">'+s+'</button>').join('')}
        </div>
        <div class="trace-plate"><div data-schedule-plot></div></div>
        <figcaption aria-live="polite" aria-atomic="true"></figcaption>
      </figure>
    </section>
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
      "把任务恢复与设计写入分开处理",
      "浏览器断线影响的是进度接收。保留任务编号和事件记录，重连后便能继续跟踪原任务。计算结果能否写入则由服务端在提交时判断，既要核对输入对应的设计版本，也要确认当前由哪个进程执行任务。"
    ],
    [
      "Separate progress recovery from permission to write",
      "A lost connection interrupts progress updates. Job IDs and event histories let the browser resume tracking the same calculation. Before accepting a result, the service separately checks which design revision supplied the inputs and which worker currently owns the job."
    ]
  ],
  "generation": [
    [
      "让每次工具调用都能追溯到输入依据",
      "在工程设计中，按版本保留工具输入、输出和计算依据，便能沿一次尺寸变更复核零件、图纸和物料清单。另一套数据分析原型把同一原则用于只读查询，让使用者能从汇总结果回查原始记录。"
    ],
    [
      "Trace tool outputs back to their inputs",
      "Recording tool inputs, outputs and calculations by revision lets engineers trace a dimension change across parts, drawings and bills of materials. In a separate analytics prototype, read-only queries let reviewers follow aggregate results back to individual records."
    ]
  ],
  "retrieval": [
    [
      "核验回答是否有原文依据",
      "对合成文档中的 12 个问题各换一种问法，共测试 24 次。直接生成的答案有 13 例通过模型盲评，先提取证据、再执行规则并核验引文的流程有 24 例通过。两套流程的提示词和后处理均有变化，结果反映整体差异，尚未经人工复核。"
    ],
    [
      "Check whether the source supports the answer",
      "Each of 12 questions about synthetic documents was asked two ways. A blinded model judge accepted 13 of 24 direct answers and all 24 after evidence extraction, rule checks and citation verification. Both prompts and postprocessing changed. These results compare the complete workflows and have not been reviewed by a human."
    ]
  ],
  "vision": [
    [
      "区分排序稳定性与跨视频泛化",
      "缩短阶段名称、改变画面亮度和模糊程度，分别检查措辞与图像质量对类别混淆和排序的影响。若要检验模型能否迁移到新视频，需按完整视频划分训练集和测试集，防止相邻帧分散到两侧。"
    ],
    [
      "Separate ranking stability from generalization",
      "I tested shorter phase names and varied brightness and blur to identify which classes the model confused and how rankings shifted. Testing performance on new videos requires holding out entire recordings so adjacent frames cannot appear in both training and evaluation."
    ]
  ],
  "efficiency": [
    [
      "单独估算向量索引的存储成本",
      "适配器与向量索引占用的空间需要分开核算。另一次乘积量化实验选取索引中的一半向量（92,289 个），将每个 512 维向量拆成 8 段。计入共享码本后，索引的估算存储量从 180.252 MiB 降至 1.204 MiB。近似编码对排序质量的影响仍需独立验证。"
    ],
    [
      "Account for index storage separately",
      "The adapter and the index have separate storage costs. In a product quantization study, I split each 512-dimensional vector into eight blocks. For half the index (92,289 vectors), estimated storage fell from 180.252 MiB to 1.204 MiB including the shared codebooks. Ranking quality requires a separate retrieval test."
    ]
  ],
  "alignment": [
    [
      "追溯线上预测与离线回测的差异",
      "线上表现偏离回测时，先固定预测时点，逐项比较线上输入与离线重建值。对有差异的特征，沿聚合窗口核查原始读数、质量标记和到达时间。确认输入一致后，再比较模型输出。"
    ],
    [
      "Trace differences between live and offline predictions",
      "When live performance diverges from a backtest, I compare both feature sets at the same forecast time. For each mismatch, I trace the aggregation window back to the readings, quality flags and arrival times. Once inputs agree, I compare model outputs."
    ]
  ],
  "forecast": [
    [
      "按实际调节所需的提前量验证模型",
      "使用相同的数据划分回测岭回归、树模型和最近读数基线，按工况与步长比较误差。对频繁切换的工况，还要核对峰值幅度、转向时刻与输入延迟，判断预测结果送达时能否留出足够的调节时间。"
    ],
    [
      "Evaluate forecasts at the lead time operators need",
      "I backtest ridge regression, tree models and persistence on the same splits, comparing errors by operating regime and horizon. When conditions change quickly, peak magnitude, timing and input delays determine how much time operators have to respond."
    ]
  ],
  "decisions": [
    [
      "从离线优化到现场建议验证",
      "制造质量研究按完整批次留出验证数据，再仿真工况变化对可行性的影响。水处理与公用工程调度侧重比较能耗、资源用量和调节频率。两类研究均为离线仿真。另一次现场试运行保留既有控制逻辑，仅记录建议供工程师与实际操作对照。"
    ],
    [
      "Test feasibility offline and compare recommendations on site",
      "The manufacturing study held out entire batches for validation and simulated how disturbances changed feasibility. Water treatment and utility studies compared energy use, resource demand and adjustment frequency. Both studies ran offline. A separate field trial logged recommendations for comparison with operator actions while existing controls remained in place."
    ]
  ],
  "assembly": [
    [
      "沿零件依赖关系核验变更范围",
      "尺寸、配合关系和关联零件共同构成依赖图。修改尺寸后，沿关联路径检查受影响的配合面、计算书、工程图与物料清单。签审时，工程师既能确认变更已经传递到全部关联文件，也能核对本应固定的零件是否保持原样。"
    ],
    [
      "Verify the scope of a design change",
      "A dependency graph links dimensions, mating constraints and components. Following those links through mating surfaces, calculations, drawings and bills of materials lets reviewers check that every required update propagated and that unrelated parts remained unchanged."
    ]
  ],
  "graphics": [
    [
      "兼顾渲染效率与局部尺寸复核",
      "渲染完整厂房时，批量绘制可合并的静态几何体以减少绘制调用。同时保留设备、建筑图层和剖切面的独立控制。设计与现场团队可以从总图定位到局部冲突，再用相同的模型坐标和测点复核尺寸。"
    ],
    [
      "Preserve local inspection in a large scene",
      "Batching compatible static geometry reduces draw calls for the full facility. Equipment, building layers and section planes remain independently controllable so design and site teams can isolate a conflict and repeat measurements at the same points."
    ]
  ],
  "systems": [
    [
      "从浏览器到数据库核对审批状态",
      "验证更正流程时，换一个账号重新打开看板和报表，对照页面、接口响应和数据库中的审批历史。通过并发读取、重复提交和旧版表单提交，排查页面数据过期、重复写入和更正未经批准便生效等问题。"
    ],
    [
      "Verify approval state across the UI, API and database",
      "I reopen dashboards and reports under another account and compare the displayed values with API responses and approval history in the database. Concurrent reads, retries and stale form submissions help reveal out-of-date views, duplicate writes and changes that take effect before approval."
    ]
  ],
  "integration": [
    [
      "将现场联调问题转化为回归用例",
      "将触发条件、操作顺序、设备状态与分段耗时一并写入测试用例。修复后先在模拟器中重放原工况，再与现场工程师按相同步骤复测。即使最终读数相符，也能从分段计时中发现通信或过程响应变慢。"
    ],
    [
      "Turn commissioning faults into regression tests",
      "Each test records the trigger, command sequence, equipment state and interval timings. After a fix, I replay the scenario in simulation and repeat it with site engineers. Comparing the intervals reveals slower communication or physical response even when final readings agree."
    ]
  ],
  "transfer": [
    [
      "分别验证大文件续传与多任务恢复",
      "在两台 Linux 虚拟机之间主动中断传输。用 500 MB 单文件检查大偏移量下能否准确续传，用含 50 个文件的目录检查各任务能否独立恢复。重连后逐文件核对内容与完成状态，排查漏传、重复写入和误报成功。"
    ],
    [
      "Test recovery for large files and concurrent jobs",
      "I interrupted transfers between two Linux virtual machines. A 500 MB file tested resumption at large offsets. A directory of 50 files tested independent recovery across jobs. After reconnecting, I compared file contents and completion states to detect omissions, duplicate writes and false reports of success."
    ]
  ],
  "deployment": [
    [
      "将恢复能力纳入现场验收",
      "工业软件交付时，验收覆盖关键操作、并发响应和重启恢复。对本地 AI 服务，使用固定问题集检验检索召回与引文准确性，分别记录服务启动、索引加载和模型预热耗时。现场团队依照同一清单复测并演练恢复流程。"
    ],
    [
      "Make recovery part of site acceptance",
      "Acceptance tests cover critical workflows, concurrent requests and recovery after a restart. For local AI services, I check retrieval recall and citations against a fixed question set and time startup, index loading and model warm-up separately. Site teams use the same checklist to retest and rehearse recovery."
    ]
  ],
  "immersive": [
    [
      "逐帧区分状态错误与渲染偏差",
      "在 OpenGL 中实现视点控制、纹理映射和层级变换，在 Unity VR 中将手柄输入关联到物体状态。复现交互异常时，固定输入序列，逐帧比较选中对象、空间位姿与最终画面，判断偏差发生在状态更新还是渲染阶段。"
    ],
    [
      "Trace interactions from input to the rendered frame",
      "My OpenGL work covers camera control, texture mapping and hierarchical transforms. In Unity VR, I connect controller input to object state. Replaying the same inputs and comparing the selected object, pose and rendered frame helps distinguish rendering defects from errors in state updates."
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
  "启动任务前，系统需要确定请求应交给哪个服务，以及哪些请求应当拒绝。在客服请求分流中，比较 QLoRA 微调前后的意图分类、误拒与误接情况。",
  "A system must choose the right service and recognize requests it cannot handle. The routing benchmark compares intent classification, false rejections and false acceptances before and after QLoRA fine-tuning."
 ],
 "generation": [
  "大模型工具编排与设计成果校核",
  "LLM tool orchestration and engineering verification",
  "sft-extraction",
  "结构化信息抽取与缺失值校验",
  "Structured extraction and missing-value checks",
  "把自然语言请求转成参数时，系统需要区分已知值和缺失项。下方以中文通知为测试材料，分别检查单个字段和整条记录，并核对模型是否填入原文没有的值。",
  "Extraction must distinguish supplied facts from missing information. Using event notices as test inputs, I checked field accuracy, complete records and whether fine-tuned models filled in details absent from the source."
 ],
 "retrieval": [
  "文档检索、证据核验与问答评估",
  "Document retrieval, evidence checks and answer evaluation",
  "chart-vlm",
  "多模态图表理解与数值推理",
  "Chart understanding and numerical reasoning",
  "当答案来自没有标出数值的图表时，读错刻度和算错结果需要不同的改进方法。分别评估微调前后的读数和计算，定位模型在哪一步出错。",
  "When a chart has no printed values, an error can start at the axis or in the arithmetic. Scoring the two steps separately shows which one improved after fine-tuning."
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
  "预测需要明确读数何时可用，生产统计则要划清事件归属的时间窗口。用跨周停机记录检验生成的 SQL 能否正确计算本周时长。",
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
  "目标设定值即使落在允许范围内，也未必能从当前状态一步调到位。分别预测未来六步的自然变化和调节后的响应，搜索时同时限制参数范围与相邻两步的变化量。",
  "A feasible target may be unreachable in one move. The optimizer models a six-step baseline and the response to adjustments. It constrains both absolute values and changes between successive steps."
 ],
 "assembly": [
  "参数化装配与公差分析",
  "Parametric assembly and tolerance analysis",
  "computer_graphics",
  "场景层级、纹理映射与视点变换",
  "Scene hierarchies, texture mapping and camera transforms",
  "尺寸关系决定零件能否配合，坐标变换决定关联部件如何移动。切换观察视角，检查部件的相对位置和表面纹理是否随模型正确移动。",
  "Dimensions govern fit and transforms govern how parts move together. Switch viewpoints to check whether components and their textures move together."
 ],
 "graphics": [
  "三维布局与检修空间分析",
  "3D layout and maintenance clearance analysis",
  "hybrid-3d-human-reconstruction",
  "单视角点云与遮挡下的姿态估计",
  "Single-view point clouds and pose estimation under occlusion",
  "数字模型可以分层查看。真实相机采集的点云则缺少被遮挡表面。RGB-D 方案利用相邻帧和关节关系估计缺失位置，明确区分直接观测和推断。",
  "A model can expose hidden layers. A camera captures only visible surfaces. A separate RGB-D research proposal uses neighboring frames and joint relationships to estimate missing positions, distinguishing measurements from inference."
 ],
 "systems": [
  "生产数据的全栈处理与审批追溯",
  "Production data and approvals across the application stack",
  "industrial-maintenance",
  "维修工单的字段抽取与原文核验",
  "Field extraction and verification for maintenance records",
  "生产记录可与设备读数比对，维修记录则可与原始工单核对。这项公开数据实验逐项检查抽取结果，区分计划操作、已完成操作与缺失信息。",
  "Production records can be checked against device readings. The evaluation uses public maintenance logs to verify extracted fields against their source and distinguish planned work, completed actions and missing information."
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
  "确认服务恢复后，还要检查不同问法能否得到一致、可核验的结论。用合成文档和成对问题评估回答完整性、引文依据和证据不足时的拒答表现。",
  "Once the service recovers, different phrasings should still produce verifiable answers. The test uses paired questions and synthetic documents to check completeness, citations and abstention when evidence is insufficient."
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
function scheduleFrame(i){
  const interval=i===0?15:5,delay=i===2?5:0;
  const runs=[[0,25,45],[20+delay,45+delay,40]];
  const samples=Array.from({length:60/interval+1},(_,j)=>{
    const minute=j*interval;
    const load=runs.reduce((sum,[start,end,amount])=>sum+(minute>=start&&minute<end?amount:0),20);
    return {minute,load};
  });
  return {runs,samples,limit:90,peak:Math.max(...samples.map(s=>s.load))};
}
function mountSchedule(root,t){
  const section=root.querySelector('.schedule-review');
  // A 520-unit chart uses the full-size particle format; .trace-plate itself is for 300-unit compact scenes.
  const plate=section.querySelector('[data-schedule-plot]'),caption=section.querySelector('figcaption');
  const buttons=Array.from(section.querySelectorAll('[data-schedule]'));
  const notes=t([
    '原计划中 A 在第 25 分钟停机，B 在第 20 分钟启动。每 15 分钟取一次值，最高只读到 65，漏掉了两台机组同时运行的 5 分钟。',
    '保持启停计划不变。每 5 分钟取一次值，第 20 分钟的负荷指数达到 105，比上限高 15。两台机组的运行时段在第 20 至 25 分钟重叠。',
    '将 B 的启动和停机时间各推迟 5 分钟，保持运行时长不变。仍按 5 分钟复核，两台机组不再同时运行，采样峰值降至 65。'
  ],[
    'A stops at minute 25 and B starts at minute 20. Sampling every 15 minutes gives a peak of 65 and misses the five minutes when both units run.',
    'With the same schedule, five-minute sampling catches a load of 105 at minute 20. The two units overlap from minute 20 to 25, exceeding the limit by 15.',
    'Moving both the start and stop of B five minutes later preserves its run time. The units no longer overlap. At the same five-minute interval, the sampled peak falls to 65.'
  ]);
  let frame=-1;
  function paint(i){
    if(i===frame)return;
    frame=i;
    buttons.forEach((button,j)=>button.setAttribute('aria-pressed',String(i===j)));
    caption.textContent=notes[i];
    plot(plate,draw('schedule',i,false,t),'decisions',i);
  }
  buttons.forEach((button,i)=>{
    button.onclick=()=>paint(i);
    button.onkeydown=e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
      const j={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[e.key];
      if(j===undefined)return;
      e.preventDefault();buttons[j].focus();paint(j);
    };
  });
  function destroy(){
    dispose(plate);plate.replaceChildren();frame=-1;
  }
  return {
    show(visible){
      if(section.hidden===!visible)return;
      section.hidden=!visible;
      if(visible)paint(0);else destroy();
    },
    destroy
  };
}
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
      if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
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
  const extension=mountExtension(root,t),schedule=mountSchedule(root,t);
  const checks=mountChecks(root.querySelector('#engineering-check'),t);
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
    schedule.show(id==='decisions'&&stage===3);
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
    const advance=$('[data-advance]'),remedy=mode?.remedy&&option;
    advance.textContent=remedy?mode.remedy(option):stage===3?t('从头查看','Restart'):
      id==='immersive'&&stage===2?t('松手验证','Release and check'):t('下一步 · '+nextName,'Next · '+nextName);
    if(!remedy)advance.insertAdjacentHTML('beforeend',controlIcon(stage===3?'replay':'next',16));
    advance.classList.toggle('restart',stage===3);
    $('[data-compare]').hidden=stage!==3;
    $('[data-compare]').textContent=id==='workspace'?(alt?t('恢复设计 R1','Restore R1'):t('改为设计 R2','Switch to R2')):alt?t('返回原结果','Original result'):info.compare;
    if(alt&&id==='immersive')$('[data-compare]').textContent=t('降至目标面再松手','Lower and release');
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
    const argument=setting?Number(slider.value):
      id==='integration'&&stage===3?scenarios.get('integration-2'):
      id==='immersive'&&stage===3?saved:option;
    plot($('.flow-art'),draw(id,stage,alt,t,argument),id,stage);
    $('.flow-plot').setAttribute('aria-label',steps[stage].lastElementChild.textContent+' · '+$('.flow-copy p').textContent);
    const note=id==='systems'?t('全栈系统示例 · 设备读数与签字记录','Full-stack example · Readings and signed records'):
      id==='deployment'?t('离线升级示例 · V1 原版 / V2 新版','Offline upgrade · V1 original / V2 upgrade'):
      id==='assembly'?t('装配示例 · 尺寸与公差均为示意','Illustrative dimensions and tolerances'):
      id==='vision'&&stage===3?t('SurgClip · 含训练帧的完整评估集','SurgClip · Full set including training frames'):
      id==='efficiency'?t('SurgClip · 压缩实验','SurgClip · Compression study'):
      id==='decisions'||id==='forecast'?t('离线仿真示例','Illustrative simulation'):
      id==='workspace'||id==='generation'?t('工程设计 · 示例参数','Illustrative design inputs'):
      id==='retrieval'?(stage<2?t('文档解析示意','Document example'):t('问答评测 · 合成语料','Synthetic evaluation')):
      id==='vision'?t('检索示意 · 非真实手术画面','Retrieval example · Illustrated frame'):t('示意数据','Illustrative example');
    $('.flow-note').textContent=note;
  }
  function resetScenarios(){
    steps.forEach((_,i)=>scenarios.delete(id+'-'+i));
  }
  const set=(i,state=false)=>{
    if(i===stage&&state===alt)return;
    // Retain the actual release height for the illustrated outcome and its comparison.
    let saved;
    if(id==='immersive'&&i===3){
      if(stage===2)state=Number(slider.value)>0;
      saved=state?(stage===2?Number(slider.value):progress.get(id)?.[2])||50:0;
    }else if(id==='immersive'&&i===2&&stage===3){
      saved=progress.get(id)?.[2];
    }else if(i===3&&stage===3&&(id==='graphics'||id==='forecast')){
      saved=progress.get(id)?.[2];
    }
    if(i===3&&steps[3].getAttribute('aria-disabled')==='true'){
      if(stage!==2)set(2);
      $('[data-advance]').focus({preventScroll:true});
      return;
    }
    if(i===0)resetScenarios();
    stage=i;alt=state;update(saved);
    const prefix='#projects/'+id+'/flow';
    if(location.hash===prefix||location.hash.startsWith(prefix+'/')){
      history.replaceState(history.state,'',prefix+'/'+(i+1));
    }
  };
  steps.forEach((btn,i)=>{
    btn.onclick=()=>set(i,i===3&&alt);
    btn.onkeydown=e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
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
        $('.flow-copy h3').textContent=repair===1?t('重新求解后，孔径修正为 d + 2c','The solver corrects the bore to d + 2c'):t('变更已确认，可以调用建模工具','Approval granted for the modeling call');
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
      resetScenarios();
    }
    opts.value=String(index);root.dataset.project=id;
    checks.show(id);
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
  show.destroy=()=>{checks.destroy();extension.destroy();schedule.destroy();dispose($('.flow-art'))};
  return show;
}
