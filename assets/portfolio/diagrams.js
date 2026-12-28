import {relatedStudy} from './archive.js?v=prism-46';
import {plot,replay,dispose} from './ink.js?v=prism-44';
// Each entry pairs the current drawing with a title and interpretation.
// The fifth state explores an alternative outcome or comparison.
function examples(t){
  return {
    workspace: {compare:t(...["模拟计算期间改版","Change the design mid-run"]), steps:[
      t(...[["将规范条款关联到草图尺寸","工程师要求按规范 A 调整型材宽度，保留其余截面尺寸。大模型从规范中找到宽度应为 120 mm 的条款，将原文关联到草图中的宽度参数。工程师可以对照条款，核实哪些尺寸会变、哪些应保持不变。"],["Map the specification to a sketch dimension","An engineer asks the workspace to set a section’s width to specification A while preserving the rest of its profile. The LLM locates the 120 mm requirement and links the passage to the width in the sketch. The engineer can review the source and the proposed edit together."]]),
      t(...[["核对两份规范中的尺寸差异","同一项目中，另一份规范把宽度写成 0.14 m。换算成毫米后，两份要求仍差 20 mm。工作台在同一张草图上标出两种宽度，暂停建模。工程师核对适用范围后选定规范 A，系统将这一决定记入任务记录。"],["Resolve a 20 mm discrepancy between specifications","A second specification calls for 0.14 m. Converting both dimensions to millimeters exposes a 20 mm difference. The workspace holds the modeling job and shows both widths on the sketch. The engineer confirms that A applies, and the job records that choice."]]),
      t(...[["重连后恢复建模进度更新","确认后的参数随设计版本 R1 一起提交。浏览器收到第 1 条进度后断线，计算进程仍在运行。重连时，浏览器发回最后收到的事件编号，服务端据此补发第 2、3 条进度。工程师可以接着查看原任务，无需重新计算。"],["Resume progress updates after reconnecting","The engineer submits revision R1. The browser disconnects after the first update, but a background worker continues building the model. When the browser reconnects, it sends the last event ID and receives updates 2 and 3 without restarting the job."]]),
      t(...[["写入前校验设计版本与任务归属","进程 A 提交了基于 R1 计算的模型。当前设计仍是 R1，任务也仍归 A 执行，服务端接受这次提交。切换任务归属或设计版本，就能看到两项检查各自拦截哪类冲突。"],["Check the design revision and job owner before saving","Worker A returns geometry for R1. The design is still on R1, and A still owns the job, so the service accepts the result. Hand the job to B or change the design mid-run to see which check prevents a stale write."]]),
      t(...[["拦截过期任务提交的模型","假设计算时工程师已把宽度改为 150 mm，并保存为 R2。原进程仍负责这项任务，但它按 R1 计算出的宽度是 120 mm。版本检查会拒绝这次写入，保留 R2 的参数，供下一次计算使用。"],["Reject results from an outdated job","While R1 is running, the engineer changes the width to 150 mm and saves R2. The worker still owns the job, but its 120 mm model belongs to R1. The service refuses the write and leaves the new inputs intact for the next calculation."]])
    ]},
    generation: {compare:t(...["移除间隙要求","Omit the clearance"]), steps:[
      t(...[["从设计要求中提取已知量与待求量","“保留这根轴，把单侧间隙调到 1 mm，更新模型和图纸。”大模型需要从现有零件读取轴径，把 1 mm 识别为间隙要求，并把孔径留给求解器计算。三类参数各有来源，工程师可以在执行前逐项确认。"],["Identify known dimensions and unknowns","“Keep the shaft, allow 1 mm of clearance on each side, and update the model and drawing.” The LLM reads the shaft diameter from the part, takes the clearance from the request and leaves the bore diameter for the solver. The engineer can check each input before the tools run."]]),
      t(...[["按依赖关系编排工具调用","读取轴径和提取间隙要求可以并行。求解器需要两项输入，建模工具需要经过校验的孔径，制图工具则依赖更新后的零件。把先后关系写入执行计划后，某个输入变化时就能追踪哪些结果需要重算。"],["Order tool calls by dependency","Reading the shaft and retrieving the clearance requirement can run in parallel. The solver needs both inputs. The modeling tool needs a verified diameter, and the drawing depends on the updated part. This dependency graph also identifies which outputs a later change invalidates."]]),
      t(...[["校验装配间隙与建模授权","执行前，平台核对单位和尺寸关系，再检查工程师是否确认了变更。按 24 mm 轴径与 26 mm 孔径反算，单侧间隙恰好是 1 mm。两项检查都通过后，建模工具才会收到请求。"],["Verify clearance and approval before modeling","The platform checks the units and geometry, then verifies approval. A 26 mm bore around a 24 mm shaft leaves the specified 1 mm on each side. The modeling tool receives the request only when the dimensions and authorization both check out."]]),
      t(...[["实测导出模型，复核计算尺寸","建模工具报告执行成功后，重新打开导出文件，在剖面上独立测量孔径。实测值、求解结果和图纸标注在这里都是 26 mm。这个检查能发现参数传递、几何构造或文件导出时引入的差异。"],["Verify calculated dimensions on the exported part","A successful tool call tells us the job finished. Reopening the exported geometry and measuring the bore in section checks what it produced. Here the measured diameter, solver result and drawing all read 26 mm. A discrepancy would point to a problem in parameter transfer, modeling or export."]]),
      t(...[["缺少间隙要求时的执行边界","轴径仍能从零件中读取，但只知道 24 mm 无法确定配合关系。工作台保留已经核实的输入，向工程师追问目标间隙。求解、建模和出图都等待这个值，避免模型自行补出一个看似合理的尺寸。"],["Which tools can run without a clearance value?","The platform can still read the shaft diameter, but 24 mm alone cannot specify the fit. It preserves the verified measurement and asks the engineer for the missing clearance. Sizing, modeling and drawing wait for that decision."]])
    ]},
    retrieval: {compare:t(...["查看 11 题的差异","Review the 11 cases"]), steps:[
      t(...[["从检索结果定位原始条款","检索从一份多次修订的文件中找到了一条例外规定。怎样判断它是否适用？我先把扫描页的文字、表格和条款位置关联起来，对识别不确定的区域做视觉复核。检索只返回允许访问的内容，每条引文都能定位到原页。"],["Trace a retrieved passage to its source","A search finds an exception in a document with several revisions. Does it apply here? I link recognized text and tables to their locations on the scanned page and recheck ambiguous regions with a vision model. Search respects access permissions and preserves a path back to the original passage."]]),
      t(...[["核对基础规则与例外条款的生效日期","例外条款引用了基础规则，适用日期还可能跨越两次修订。检索需要补齐两组证据，分别回答“哪些条件可以例外”和“当时哪一版有效”。查询可以改写，引文必须保留原文及其位置。"],["Check effective dates for the rule and its exception","The exception refers to a base rule, and a revision may have changed the rule before the date in question. Retrieve both clauses and compare the effective dates of the two versions. Queries may be expanded, but citations must point to the original wording."]]),
      t(...[["用程序校验适用日期与文档版本","在一项独立实验中，我用合成文档比较两种问答流程，固定问题、原文和所用模型。一条直接生成答案与引文。另一条让模型选出有依据的日期和来源类型，再由程序确定版本、计算期限并核验引用。缺少关键日期时，答复须说明缺口。"],["Validate dates and document revisions in code","In a separate synthetic study, both pipelines received the same questions, passages and model. One generated answers and citations directly. In the other, the model selected supported dates and source types. Code applied version rules, computed deadlines and checked citations. A missing date required an explanation."]]),
      t(...[["用成对问句检验回答与引用","12 个问题各有两种问法，共 24 题。评审核对答案完整性、必要引用，以及证据不足时的拒答理由。直接生成有 13 题通过评审，结构化流程有 24 题通过。两条流程的提示词和后处理也不同，差异反映的是整套方案的表现。"],["Test answers and citations across paraphrases","Each of 12 questions had two phrasings. Review covered completeness, required citations and reasons for abstaining. Direct generation passed 13 of 24 cases. The structured pipeline passed all 24. Prompts and postprocessing also differed, so this comparison measures the complete pipelines."]]),
      t(...[["对比两套流程中结果不同的 11 道题","逐题复查后，8 题涉及日期与适用版本，2 题要求同时引用基础规则和例外，另 1 题缺少有效日期。按原因保留回归样例，后续更换模型或调整检索时，就能看出哪种判断受到了影响。"],["Review the 11 cases where the pipelines differed","Eight cases turned on dates and applicable versions. Two needed both the exception and the base rule. One lacked a required date. Keeping these cases grouped by cause lets a regression test reveal which decision changed after a model or retrieval update."]])
    ]},
    vision: {compare:t(...["改看前五名","Show top-five results"]), steps:[
      t(...[["将手术画面与阶段标注对齐","相邻阶段经常出现相同的器械。为检验模型能否分清这些画面，我按时间戳把关键帧与人工标注关联起来。推理时只输入画面和七条候选描述，再用人工标注核对排名。选中帧对应的正确描述是 D。"],["Align the frame with its surgical phase","Adjacent phases often share the same instruments. I matched keyframes to annotations by timestamp. At inference the model sees the frame and seven candidate descriptions. The annotation is used to score the ranking. Here the reference answer is D."]]),
      t(...[["在相同输入下比较 CLIP 适配前后的排序","我保留 CLIP 的图像和文字编码器，训练轻量适配器调整特征。原模型和适配后的模型使用同一帧、同一组阶段描述。把向量归一化后，逐一计算图文余弦相似度，就能比较适配前后的排序。"],["Compare CLIP rankings before and after adaptation","I kept the CLIP image and text encoders and trained a lightweight adapter. Both versions receive the same frame and the same seven descriptions. I normalized the image and text vectors, then ranked each description by cosine similarity to compare the two models frame by frame."]]),
      t(...[["按 Top-1 和 Top-5 判定检索命中","这帧的首选是 B，人工标注 D 排第三。如果系统只能返回一个阶段，这次判断就错了。如果把前五个候选交给人复核，正确答案仍在其中。保留完整排名，才能把首选错误和候选遗漏分开分析。"],["Evaluate the ranking at Top-1 and Top-5","B ranks first, while the annotated phase D ranks third. A system returning a single answer gets this frame wrong. A reviewer offered five candidates can still find D. Saving the complete ranking separates a wrong first choice from an omission."]]),
      t(...[["比较完整索引上的 Top-1 准确率","在同一组 184,578 帧上，正确描述位列第一的比例从 17.77% 升至 51.55%，提高 33.78 个百分点。这项指标衡量系统只返回一个答案时的准确率。索引含训练帧，因此不能据此推断模型在新视频上的表现。"],["Measure Top-1 accuracy on the full index","On the same 184,578 frames, the correct phase ranked first 51.55% of the time after adaptation, up from 17.77%. That gain of 33.78 percentage points measures single-answer accuracy on an index that includes training frames. It does not establish performance on new videos."]]),
      t(...[["评估前五名候选的漏检率","七条描述中保留五条，正确阶段的覆盖率从 83.96% 升至 96.18%。换句话说，适配后的模型仍有 3.82% 的帧没把正确答案放进前五名。这个指标衡量候选列表的覆盖能力，不能当作首选准确率。"],["Measure the Top-5 miss rate","With five of seven candidates retained, coverage increases from 83.96% to 96.18%. The adapted model still leaves the correct phase off the shortlist for 3.82% of frames. Coverage answers a different question from first-choice accuracy."]])
    ]},
    efficiency: {compare:t(...["并排比较部署代价","Compare the trade-offs"]), steps:[
      t(...[["固定 CLIP 主干，对比 FP32 与 INT8 适配器","我把同一个轻量适配器分别以 FP32 和动态 INT8 两种精度运行，保持 CLIP 主干、评估索引和候选描述不变。实验分别测量适配器文件大小、检索质量和单次 CPU 调用耗时，区分组件性能与整个应用的表现。"],["Compare FP32 and INT8 adapters with the same CLIP backbone","I compared FP32 and dynamic INT8 versions of the same lightweight adapter, keeping the CLIP backbone, evaluation index and candidate descriptions fixed. I measured the adapter’s file size and CPU latency separately from retrieval accuracy across the full pipeline."]]),
      t(...[["测量适配器文件的压缩幅度","导出的 FP32 权重文件为 2.006 MiB，INT8 文件为 0.507 MiB。每份适配器节省约 1.5 MiB。未量化的主干仍占用原来的空间，整个安装包能节省多少取决于适配器在其中的占比。"],["Measure the reduction in adapter file size","The exported FP32 adapter occupies 2.006 MiB. Dynamic INT8 brings it down to 0.507 MiB, saving about 1.5 MiB per copy. The backbone stays at full size, so the reduction as a share of the whole installation is smaller."]]),
      t(...[["评估量化前后的检索准确率","在包含训练帧的同一评估索引上，Top-1 从 51.55% 降至 51.03%，Top-5 从 96.18% 降至 95.75%。首位准确率下降 0.52 个百分点，前五覆盖率下降 0.43 个百分点。是否接受这项损失，取决于产品返回单个答案还是候选列表。"],["Compare retrieval accuracy before and after quantization","On the same index, which includes training frames, Top-1 falls from 51.55% to 51.03% and Top-5 from 96.18% to 95.75%. That is a loss of 0.52 and 0.43 percentage points respectively. The relevant tolerance depends on whether the product returns a single prediction or a shortlist."]]),
      t(...[["在同一台 CPU 上测量推理延迟","单独计时，FP32 适配器每次调用耗时 0.0474 ms，INT8 为 0.1605 ms，约为前者的 3.39 倍。这次测试中，压缩节省了磁盘空间，却增加了计算时间。要知道用户能否感受到差异，还要计入图像编码与检索。"],["Measure inference latency on the same CPU","An FP32 call took 0.0474 ms. INT8 took 0.1605 ms, about 3.39 times as long. The smaller file saves disk space at the cost of more time per adapter call on this CPU. Measuring the effect on a user request would also require timing image encoding and search."]]),
      t(...[["权衡目标设备的存储与延迟要求","设备存储空间有限时，INT8 能减小安装体积。在这台 CPU 上，FP32 调用更快，首位准确率也更高。换硬件时需要重新计时，再根据可接受的质量损失决定采用哪种精度。"],["Weigh storage and latency on the target device","INT8 wins on disk footprint. FP32 wins on both first-choice accuracy and call time on this CPU. A different processor could change that balance. I would rerun the timing on the target hardware and compare the measured accuracy loss with the product’s tolerance."]])
    ]},
    alignment: {compare:t(...["推进到 11:00","Advance to 11:00"]), steps:[
      t(...[["区分采样时间与报告时间","样品采自 09:00，报告在 11:00 才送达。分析生产过程时，化验值应当关联 09:00 的工况。回放预测时，系统却要等到 11:00 才能使用它。我在数据模型中保留这两个时间，分别回答“测的是什么时候”和“什么时候才知道”。"],["Distinguish sample time from reporting time","The sample describes operating conditions at 09:00, but its result arrived at 11:00. I keep both timestamps on the record. One links the measurement to the process that produced it. The other determines when a forecast could first use it."]]),
      t(...[["聚合前排查重复与缺失读数","仪表 A 每 15 分钟采一次，仪表 B 每 30 分钟采一次。按各自的采样周期检查，B 在 09:30 有两条记录，10:30 缺了一条。直接求均值会让重复时刻占双份权重。我保留原始记录，并把重复与缺测分别标记。"],["Check for duplicate and missing readings before averaging","Meter A samples every 15 minutes and B every 30. Checking each against its own schedule reveals two records for B at 09:30 and none at 10:30. A simple mean would give one time slot twice the weight. I flag both defects and retain the source readings for review."]]),
      t(...[["对齐不同采样频率的信号","对齐时，先核对 09:30 两条记录是否来自同一次采样。图中两条记录经核实属于同一次采样，只计一次。10:30 的缺测位置保留为空。化验结果从 11:00 收到报告时起才可使用，同时保留与 09:00 原始样品的关联。"],["Align signals with different sampling rates","In this example the two 09:30 entries describe the same observation, so only one counts. The missing 10:30 slot stays empty. The lab value becomes available at 11:00 and retains a link to its 09:00 sample. All three sources now share a timeline without losing their original sampling rates."]]),
      t(...[["重建 10 点预测时可用的输入","将回放时钟停在 10:00。此前已到达的仪表记录可以参与特征计算，09:00 的样品仍在等待报告。如果只按采样时间连接两张表，离线模型就会比现场提前一小时看到结果。"],["Reconstruct the inputs available at 10:00","At the 10:00 cutoff, the feature window contains the meter readings already received. The sample exists, but its result is still pending. Joining on sample time alone would give the backtest an hour of advance knowledge unavailable to the live model."]]),
      t(...[["比较补录前后两次预测的输入","11:00 收到报告后，下一次预测就能使用化验值。此时重新构建 10:00 的输入，仍应排除这份报告。把这两次查询放进同一项回归测试，就能在补录、重算或调整关联规则后发现时间泄漏。"],["Compare inputs before and after the lab report arrives","The 11:00 forecast can use the report. Rebuilding the 10:00 feature window now must still exclude it. I test both queries together so that a backfill, a feature rebuild or a change to a join cannot silently introduce future information."]])
    ]},
    forecast: {compare:t(...["与基线比较","Compare with baseline"]), steps:[
      t(...[["按时间划分数据，避免预测目标跨越验证边界","要评估预测能为生产调节预留多少时间，验证时就要按现场的时间顺序回放数据。我留出连续时段或完整批次，再按目标时刻检查训练窗口。只要八个预测目标中有一个进入留出段，整个窗口就不能用于训练。"],["Set the training cutoff for an eight-step forecast","An operator needs time to act. To test how much warning a model can provide, I hold out complete runs or consecutive periods. A training window must end before that boundary, including its last target. Even one of eight targets crossing the split would expose part of the evaluation period."]]),
      t(...[["用滞后特征描述输入与响应的时间差","在这个示例中，输入信号先上升，过程读数随后才跟上。我保留多路信号的滞后值和滚动统计量，让模型区分“刚开始变化”和“变化已经传到下游”。所有特征都只用预测起点之前或当时已到达的读数。"],["Model the delay between input and response","The input rises before the measured response follows. Lagged values show when the change began, while rolling statistics capture the recent level and variation of each signal. Features at the forecast origin use only readings already available at that time."]]),
      t(...[["从同一时点比较未来八步的预测","模型预测信号将在第 5 步达到峰值。作为参照，最简单的基线将起点的最后一次读数保持八步不变。将两组预测与实测值逐步对照，就能看出在哪些预测步长上，模型的误差小于基线。"],["Compare eight steps from the same forecast origin","The forecast rises to a peak at step five. A persistence baseline holds the last reading constant for all eight steps. Comparing both forecasts with the observed values at each step shows where the model beats the baseline."]]),
      t(...[["对照实测曲线，定位峰值偏差","实测信号在第 3 步见顶，预测直到第 5 步才转向。两步之间现场读数已经下降，模型仍预示上升。若提前调节依赖变化方向，这段时间的误判比一个全程平均误差更值得复盘。"],["Compare the timing of the forecast and observed peaks","The signal peaks at step three. The forecast keeps rising until step five. For two steps it points in the opposite direction to the measured process. An adjustment based on the predicted trend would be particularly sensitive to this interval."]]),
      t(...[["分段比较模型与基线的平均绝对误差","用图中示例序列计算平均绝对误差，前四步模型为 7，基线为 23。后四步模型升至 22.75，基线降至 5。选模时需要把业务要求的提前量单独拿出来评估，再用更多批次确认这一差异能否复现。"],["Compare mean absolute error across short and long horizons","On this illustrative trace, mean absolute error is 7 for the model and 23 for persistence over steps 1–4. Over steps 5–8 it is 22.75 and 5 respectively. Model selection should reflect the lead time an operation needs and check that advantage across many runs."]])
    ]},
    decisions: {compare:t(...["收紧风险上限","Tighten the limit"]), steps:[
      t(...[["比较质量风险与调节成本","制造质量优化需要同时考虑质量风险和调节成本。我用差分进化搜索候选参数，保留帕累托前沿上的方案。六个点分别代表一套示例参数，横轴是调节成本指数，纵轴是质量风险指数。从 A 到 F，降低风险需要付出更高的调节成本。"],["Compare quality risk and adjustment cost","I use differential evolution to search for operating settings and retain the Pareto frontier of quality risk and adjustment cost. Six illustrative candidates show the trade-off in relative units. Moving right reduces risk, but each reduction requires a more expensive adjustment."]]),
      t(...[["按风险上限筛选可行方案","风险指数上限设为 55。A 和 B 成本较低，但均超限。可行方案中，C 的成本指数最低，为 24。它的风险指数为 48，距上限只剩 7 点。下一步要检验工况变化后这部分余量是否足够。"],["Filter plans by the risk limit","At a risk limit of 55, A and B are too risky. C has the lowest feasible cost index at 24. Its risk of 48 leaves just seven points of headroom. The next test asks whether that margin survives a change in operating conditions."]]),
      t(...[["固定控制方案，改变仿真工况","对六组参数施加相同的工况扰动。C 的风险指数从 48 上升到 61，超过上限 6 点。空心点标出原始估计，实心点表示扰动后结果。这意味着原先成本最低的可行方案在扰动后已不满足要求。"],["Simulate a disturbance with fixed control settings","Each candidate faces the same disturbance. Hollow markers show the original risk estimates and solid markers show the new ones. C rises from 48 to 61, six points above the limit. Its original cost advantage no longer makes it a feasible choice."]]),
      t(...[["扰动后重新选择成本最低的可行方案","扰动后仍达标的是 D、E、F。若目标是在满足质量要求的前提下尽量降低调节成本，应选择 D。与原方案 C 相比，成本指数增加 6 点，风险指数回到 45，距上限还有 10 点余量。"],["Identify the least-cost feasible plan after the disturbance","D, E and F remain feasible under the disturbance. D has the lowest cost of the three. Compared with the original selection C, its cost index increases by six points and its risk is 45, leaving ten points of headroom under the limit."]]),
      t(...[["评估收紧风险上限的成本","保持扰动不变，将风险上限从 55 下调到 25。此时 D 和 E 都无法满足要求，只剩 F。成本指数从 30 升至 42。这个差额反映当前候选集下收紧约束的代价，也提示何时值得扩大搜索范围。"],["Measure the cost of a stricter risk limit","With the disturbance unchanged, lowering the limit from 55 to 25 eliminates D and E. Only F remains. The cost index rises from 30 to 42. That twelve-point premium applies to this set of candidates and can justify a wider search for alternatives."]])
    ]},
    assembly: {compare:t(...["缩小孔径至 22 mm","Set bore to 22 mm"]), steps:[
      t(...[["确定孔轴配合的基准与间隙","将轴和套筒沿共同轴线展开，先定位决定配合的两个圆柱面。图中轴径和孔径均为 24 mm，公称间隙为零。即便装配约束全部满足，设计仍未给滑动留出余量。下一步要改变孔径，同时保持轴径和轴线位置不变。"],["Establish the assembly axis and radial clearance","Separating the shaft and sleeve along their common axis exposes the two mating surfaces. A 24 mm shaft in a 24 mm bore leaves zero nominal clearance. All assembly constraints can be satisfied while the sliding requirement remains unresolved. The next change must open the bore without moving the axis or resizing the shaft."]]),
      t(...[["保持装配基准，调整孔径","在参数化模型中，将孔径从 24 mm 改为 26 mm。两张端视图使用相同的比例和定位基准。对比轴心、轴的外轮廓和套筒内壁，既能确认目标尺寸已经更新，也能排查关联约束是否带动了本应固定的零件。"],["Change the bore diameter while preserving the assembly axis","The parametric model increases the bore from 24 to 26 mm. Both end views use the same scale and datum. Compare the centerlines and mating surfaces to confirm that the bore expanded while the shaft retained its diameter and position."]]),
      t(...[["计算公差范围内的最小与最大径向间隙","孔径 26 mm、轴径 24 mm，同轴时单侧间隙为 1 mm。假设孔径允许偏差为 ±0.2 mm，轴径为 ±0.1 mm。分别组合两者的极限尺寸，检查滑动所需的最小间隙和可能出现的最大游隙。"],["Calculate minimum and maximum radial clearance","A 26 mm bore around a 24 mm shaft leaves 1 mm per side. Allow ±0.2 mm on the bore and ±0.1 mm on the shaft in this example. Pair the extreme dimensions to check the smallest working gap and the greatest possible play."]]),
      t(...[["在剖面图上复核孔径与轴径","从端视图沿 A–A 剖开，在纵剖面上复核套筒内壁和轴的外缘。孔径应更新为 26 mm，轴径仍为 24 mm。把变更项和固定项一起检查，才能识别图纸标注未更新、关联件被意外修改等问题。"],["Check bore and shaft diameters in section","Section A–A cuts through the center of the assembly. The sleeve bore should now read 26 mm and the shaft should still read 24 mm. Checking both the changed and unchanged dimensions exposes stale drawing annotations and unintended edits to related parts."]]),
      t(...[["识别尺寸变化引起的装配干涉","将孔径改为 22 mm，轴径仍为 24 mm。此时径向间隙为 −1 mm，剖面高亮区域表示材料重叠。几何重建能够完成，但自由滑动的功能要求已经失效，设计应退回修改。"],["Detect interference after a dimension change","A 22 mm bore around the unchanged 24 mm shaft gives a signed clearance of −1 mm. The highlighted band shows the overlap. The geometry can regenerate, but the intended sliding fit fails and the design needs revision."]])
    ]},
    graphics: {compare:t(...["检查上方净空","Check headroom"]), steps:[
      t(...[["确定设备拆卸所需的检修空间","从整座车间开始，屋面和立柱提供了建筑边界，也遮住了设备之间的通道。假设要从中间机组取出部件，先要核对两侧通道的净宽，再看上方有没有足够的拆卸行程。两次检查都应使用同一个三维模型。"],["Identify clearance requirements for equipment removal","The workshop shell defines the building envelope but obscures the spaces between machines. Removing a part from the middle unit raises two questions. Which aisle provides more room for transport, and is there enough headroom to lift the part clear? Both checks should use the same model."]]),
      t(...[["隐藏厂房外壳，查看设备间的通道","切换图层后，三台设备仍使用原来的坐标和方向。中间的 02 号机组两侧各有一条通道。斜视图便于识别设备和路径，但透视与遮挡可能误导宽度判断，需要固定测量位置后再比较。"],["Isolate the aisles between equipment","Hiding the building shell leaves all three machines in their original coordinates and orientations. An aisle runs along each side of unit 02. The oblique view identifies the routes, but the viewing angle and occlusion make direct width estimates unreliable."]]),
      t(...[["在俯视图中确定剖切位置","在俯视图上选定穿过三台设备的 A–A 剖切线，沿线提取设备外轮廓与底座边界。这样，两条通道的测量位置一致。后续视角和图层可以继续变化，测点仍固定在模型坐标上。"],["Locate the section plane in plan view","In plan view, the A–A line crosses the footprints of all three machines. Extracting the profiles along that line places both aisle measurements at the same station. The plane stays anchored in model coordinates as the camera and visible layers change."]]),
      t(...[["在同一剖面比较两条通道的净宽","在 A–A 剖面上，02 与 03 号机组之间的右侧通道，净宽约为左侧的 2.1 倍。可以优先检查右侧路线，再沿途逐段核对最窄处能否容纳部件，以及转弯时是否有足够的空间。"],["Compare clear aisle widths at section A–A","At A–A, the aisle between units 02 and 03 is about 2.1 times as wide as the left aisle. That makes it the first route to investigate. Confirming passage still requires checking the narrowest points, the part envelope and the space needed to turn along the entire route."]]),
      t(...[["恢复屋面，检查垂直拆卸行程","保持剖切面不动，恢复屋面结构。02 号机组上方的净空最小。即使右侧通道足够宽，部件也必须先抬升到能够横移的高度。将所需行程和梁底净空放在一起检查，才能判断这条拆卸路径是否成立。"],["Check vertical clearance under the roof","Restoring the roof at the same section reveals the smallest overhead clearance above unit 02. Even a wide aisle is of little use if the part cannot first rise high enough to move sideways. The required lift needs to fit below the lowest overhead structure."]])
    ]},
    systems: {compare:t(...["改为退回申请","Return for revision"]), steps:[
      t(...[["合并看板的并发查询","交班时，两名查看权限相同的用户同时打开同一批次的看板。第二个请求到达时，后端发现相同的查询仍在执行，就把这次数据库查询的结果返回给两个浏览器。两个看板都显示设备读数 68。"],["Coalesce concurrent dashboard queries","At shift change, two people with the same access rights open the same batch. Each browser sends a request. The API sees that an identical query is already running and shares the result with both clients. Both dashboards show the device reading of 68."]]),
      t(...[["提交更正并保留已签字的原始读数","设备日志显示 68，操作员却把读数写成了 86 并签字。更正页面并排列出两项记录，操作员填写原因，申请将 86 更正为 68。后端核对操作权限和记录版本，向数据库新增一份待审申请。原记录和签字保持不变。"],["Submit a correction and preserve the signed reading","The operator entered 86 instead of 68 and signed the record. The form shows the signed entry alongside the device log. The operator proposes 68 and gives a reason. After checking permissions and the record version, the API saves a pending request. The original entry and signature remain intact."]]),
      t(...[["断线重试时避免重复创建申请","数据库已保存申请，网络却在响应返回前中断。浏览器用同一请求编号重试，后端找到已有申请，直接返回它的状态。操作员看到了提交结果，复核人也只收到一份申请。"],["Prevent duplicate submissions after a disconnect","The database saves the correction request, but the connection drops before the browser receives confirmation. The browser retries with the same request ID. The API finds the existing request and returns its status. The operator gets confirmation and the reviewer sees just one item in the queue."]]),
      t(...[["核对审批后的跨班次报表","复核人批准更正后，数据库保留原签字记录 86，将 68 作为当前有效值。下一班重新打开报表，后端从数据库读出 68 并返回浏览器。打开变更历史，还能查到原值、更正理由和审批人。"],["Verify the approved reading across shifts","After approval, 68 becomes the current value. The database preserves the original signed entry of 86. When the next shift opens the report, the API reads 68 from the database and sends it to the browser. The history still identifies the original entry, the reason for the change and the reviewer."]]),
      t(...[["确认退回申请未改变报表读数","如果复核人退回申请，数据库只记录这次决定，原签字记录仍然有效。重新打开报表，浏览器从接口读到 86。设备日志中的 68 始终保留，供操作员补充依据后再次申请。"],["Verify that a returned request leaves the report unchanged","If the reviewer returns the request, the database records that decision and keeps the signed entry in effect. Reopening the report fetches 86 through the API. The device log still shows 68, so the operator can supply more evidence and resubmit."]])
    ]},
    integration: {compare:t(...["模拟无应答、无读数变化","Simulate a missing reply and no sensor change"]), steps:[
      t(...[["对齐指令、应答与传感器时间戳","联调时，我先和现场工程师核对三类事件的定义，分别记录应用发出指令、控制器确认接收和传感器首次检测到变化的时刻。将日志对齐到同一时钟，以发送时刻为起点，逐段测量响应耗时。"],["Align command, reply and sensor timestamps","I map three signals with the site team before analyzing a delayed response. The application logs transmission, the controller acknowledges receipt and a sensor records a physical change. Aligning all three clocks to the command gives each interval a clear meaning."]]),
      t(...[["区分控制器应答与设备动作","应用发出指令后，第 1 秒收到控制器的接收确认。这个往返时间包含通信和控制器处理的时间。按照本例的接口约定，应答只确认收到指令。还要结合执行状态和传感器读数判断动作是否完成。"],["Distinguish acknowledgment from physical motion","The application receives a reply one second after sending the command. That interval includes communication and controller processing. Here the reply confirms receipt. Execution status and subsequent readings tell us whether the action finished."]]),
      t(...[["回放并测量应答与读数变化的时间差","我在本地模拟器中重现相同的操作顺序。第 1 秒收到应答，第 4 秒读数开始上升，间隔为 3 秒。这段时间可能包括执行、过程变化和采样延迟，单凭两条时间戳还不能归因给某一台设备。"],["Measure the delay from acknowledgment to sensor response","In the simulator, the reply arrives at one second and the sensor reading starts rising at four. The remaining three seconds can include actuation, process dynamics and sampling delay. These timestamps isolate the interval worth investigating without assigning it to a particular device."]]),
      t(...[["对照回放曲线复核现场响应","以发送时刻为起点，现场与模拟读数均在第 4 秒开始上升，说明响应起点符合预期。随后两条曲线逐渐分开。若验收要求覆盖变化幅度与稳定时间，还需分别对照允许偏差，才能判断整段响应是否合格。"],["Compare the field trace with the replay","Both traces begin to rise at four seconds, meeting the onset criterion. Their amplitudes then diverge. If the acceptance test also specifies response magnitude or settling time, each needs its own tolerance check before the team can sign off."]]),
      t(...[["应答缺失时核查指令接收状态","应用只留下发送记录，既没有应答，也没有可见的读数变化。此时不能判断是请求未送达，还是应答丢失。先核对设备端的接收与发送日志，再决定复现哪一段，避免盲目重发导致重复执行。"],["Check command receipt when a reply is missing","The application logged a send, but there is neither a reply nor a sensor change. The command may have failed to arrive, or the reply may have been lost. Checking the device logs for receipt and transmission narrows the fault and avoids blindly repeating a command that may already have run."]])
    ]},
    transfer: {compare:t(...["改变第 9 块内容","Alter block 9"]), steps:[
      t(...[["核对中断时已发送与已写入的字节数","多线程 TCP 文件服务需要在连接中断后恢复进度。图中将 12 KiB 文件拆成 12 块，第 6、7 块仍在传输，接收端只连续写入了前 5 块。若按发送进度续传，文件中间就可能留下缺口。"],["Compare bytes sent with bytes saved at disconnect","In this example, a multithreaded TCP service sends a 12 KiB file in twelve blocks. Blocks six and seven are in flight when the connection drops. Only five blocks have been written in sequence at the destination. Resuming from the sender’s counter could leave a gap."]]),
      t(...[["按接收端写入进度确定续传位置","接收端报告连续写入了 5 KiB，即 5,120 字节。双方以文件起点为零，将下一次读取与写入的偏移量都设为 5,120。第 6 块是恢复传输的起点，前 5 块可以直接保留。"],["Resume from the receiver’s saved offset","On reconnect, the receiver reports a contiguous prefix of 5 KiB, or 5,120 bytes. Both machines seek to byte offset 5,120 from the start of the file. Transfer can resume at block six without sending the first five blocks again."]]),
      t(...[["在续传边界排查重复与遗漏","第 6 至第 9 块补写后，接收端累计写入 9 KiB，剩余 3 KiB。对照源文件检查第 5 块末尾和第 6 块开头，再核对累计长度，就能判断续传时有没有重复写入或漏掉字节。"],["Check for skipped or repeated bytes at the resume point","Writing blocks six through nine brings the total to 9 KiB, with 3 KiB left. I compare the end of block five and the start of block six with the source and check the running length. This exposes repeated or skipped bytes specific to reconnection."]]),
      t(...[["传输完成后校验文件内容","接收端收到完整的 12 KiB 后，先核对总长度，再比对源文件与目标文件的内容。图中两行分别表示源和目标，12 块均相符。中断恢复的任务与一次传完的任务必须满足相同的成功条件。"],["Verify file contents after the transfer","The destination has all 12 KiB. The service checks the final size and then compares contents with the source. The two rows show matching data across all twelve blocks. A resumed job must satisfy the same completion criteria as an uninterrupted transfer."]]),
      t(...[["识别文件长度相同但内容不一致的情况","测试时，故意改动目标文件第 9 块的内容，保持总长度为 12 KiB。整文件校验能发现两端内容不一致。图中标出的是测试时改动的位置，校验结果本身无法定位损坏发生在哪一块。"],["Detect a content mismatch in files of equal length","For this test I changed block 9 at the destination while keeping the file at 12 KiB. The whole-file check detects a mismatch. The diagram highlights block 9 because I changed it for this test. The whole-file check alone cannot locate the error."]])
    ]},
    deployment: {compare:t(...["模拟上线后回退","Simulate rollback"]), steps:[
      t(...[["记录升级前的回答与引用来源","现场人员在浏览器里向内网 AI 助手提问：“设备启动前要检查哪些项目？”旧版 V1 能引用正确的手册 A。升级前，先把这个问题和预期出处记入验收清单，保留可用的 V1，以便新版出现异常时恢复服务。"],["Record the original answer and its source","On the site network, an operator asks the AI assistant, “What checks are needed before startup?” V1 cites the correct manual, A. Before the upgrade, the team records the question and expected source and keeps V1 available for rollback."]]),
      t(...[["并行安装 V2，保持 V1 在线","工厂内网不能访问互联网。我按目标主机的配置打包应用、模型、资料索引和运行库，在现场单独安装 V2，再对照清单核实各组件实际加载的版本。测试人员通过独立入口验证新版，现场用户仍使用 V1。"],["Install V2 alongside the active V1 service","The host has no internet access. I package the application, model, document index and runtime for offline installation. On site, I install V2 separately and check the loaded versions against the manifest. Testers use a separate address while staff continue working on V1."]]),
      t(...[["重启后复核回答与手册引用","用同一个问题测试 V2，沿回答中的引用打开手册 A。重启服务，再从浏览器提问一次，仍能打开 A。两次结果一致，说明这条检索路径能在重启后恢复。若引用错误或服务未启动，用户入口就要继续指向 V1。"],["Verify the answer and manual citation after restart","Ask V2 the baseline question and open the cited manual. Restart the service, repeat the question in the browser and follow the citation again. Both attempts open manual A. This verifies recovery for one known query. If V2 fails to start or cites the wrong source, staff continue using V1."]]),
      t(...[["切换至 V2，由现场人员独立复测","验收通过后，把原有入口从 V1 切到 V2。现场人员用自己的账号再次提问，打开手册 A，确认日常使用路径可用。交接清单记录当前版本、配置、验收结果和回退步骤，维护人员可以据此复测。"],["Switch to V2 and verify the handover on site","After acceptance, the team routes the existing user address to V2. A site user signs in, repeats the question and opens manual A. The handover records the active version, configuration, test results and rollback steps so the maintenance team can repeat the check independently."]]),
      t(...[["引用异常时回退至 V1","如果现场用户从正式入口打开了错误的手册，先将入口切回保留的 V1。用相同账号重问，确认引用重新指向手册 A，再通知用户恢复使用。保留 V2 的运行日志和版本清单，修复后重新验收。"],["Roll back to V1 on a citation error","If the regular address opens the wrong manual after cutover, route it back to V1. Repeat the question with the same account and verify that manual A opens before resuming use. Keep V2 out of service and retain its logs and version manifest for diagnosis and retesting."]])
    ]},
    immersive: {compare:t(...["在区域外松手","Release outside"]), steps:[
      t(...[["核对射线选取与实际抓取的对象","在 Unity VR 原型里，手柄射线命中方块，按下扳机后将抓取状态绑定到这个对象。旁边的圆环保持原位。用两个可交互物体做对照，能检查射线选中的对象与实际接收输入的对象是否一致。"],["Check the selection ray against the grabbed object","In the Unity VR prototype, a controller ray hits the block. Pressing the trigger binds the grab to that object. The ring stays on the bench. Two interactive objects make it possible to check that the ray target and the object receiving input are the same."]]),
      t(...[["检查手柄移动时抓取点的稳定性","保持朝向不变，将手柄向右平移。方块应移动相同距离，抓取点相对手柄的位置不变。若画面中的方块滑动，我会依次核对手柄位姿、抓取偏移和物体的世界坐标，找出从哪一次变换开始出现偏差。"],["Check grip stability as the controller moves","Move the controller to the right without rotating it. The block should travel the same distance and retain its grip offset. If it slips, I compare the controller pose, local grip offset and object position in world space to isolate the transform that introduced the drift."]]),
      t(...[["在三维空间中验证物体落点","从头显看，方块的投影已落在台面的目标区域内，但它仍悬在上方。切到侧视图才能看清高度差。松开扳机时，需要在场景坐标中判定落点，不能只依据屏幕上的重叠。"],["Validate the drop position in 3D","In the headset, the block appears aligned with the target on the bench. A side view reveals that it is still above the active region. On release, the interaction needs a world-space test because overlap in the projected view alone cannot establish placement."]]),
      t(...[["核验物品合成后的可交互状态","方块进入有效区域后松手，方块和圆环合成为一个新部件。再次发出抓取事件，只有成品应当响应。这个检查能够发现原材料已经从画面消失，却仍保留碰撞体或输入绑定的问题。"],["Check which objects remain interactive after crafting","Releasing inside the target combines the block and ring into one part. On the next grab, only the new part should respond. This check catches consumed materials that disappeared from view but retained an active collider or input binding."]]),
      t(...[["在目标区域外释放并重新抓取","改在目标区域外松手。两件材料都应保留，手柄与方块的抓取关系应解除。重新选中方块、移入区域并释放，验证上一次失败没有消耗材料，也没有留下会阻碍下一次操作的选中状态。"],["Release outside the target and retry the grab","Release outside the target. Both materials should remain available and the controller should let go. Selecting the block again and completing the placement tests whether a failed attempt consumed an object or left a stale selection that blocks the next action."]])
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
    const gap=aisles.map(([a,b],i)=>{
      const x=project(a),X=project(b),c=lanes[i];
      return path(`M${x} 145V236M${X} 145V236`,c,1.2,'none',dash)+dim(x,192,X,c);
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
      gap+leader('M201 168V111L154 79H104',201,168,hot)+label(106,68,t('左侧 1.0×','Left   1.0×'),hot)+
      leader('M352 163V125L394 97H439',352,163,sea)+label(410,86,t('右侧 2.1×','Right   2.1×'),sea))+
      label(258,276,t('A–A 剖面','Section A–A'),sub));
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
      return finish(title(t('头显投影','Headset projection'),t('侧视图','Side view'))+
        line([256,62],[256,228],hair,1)+
        path('M24 116Q29 82 62 82H194Q228 82 232 116V171Q230 198 202 198H160L145 181Q128 169 111 181L96 198H54Q27 195 24 171Z',ink,1.85)+
        rect(61,107,84,61,'none',sea,2,1.8)+rect(73,112,60,51,'none',blue,1.5,2)+
        ring(181,135,22,16,'none',sub,1.6)+ring(181,135,11,7,'none',sub,1.2)+
        rect(282,211,211,12,'none',sub,1.5,1.4)+rect(301,188,91,23,'none',sea,1.5,1.6)+
        rect(316,77,61,61,'none',blue,2,1.9)+line([316,138],[316,188],hair,1,dash)+line([377,138],[377,188],hair,1,dash)+
        vdim(396,138,188,hot)+label(409,169,t('高度差','Gap'),hot,'start')+
        rect(422,194,47,17,'none',sub,2,1.4)+foot(t('投影重叠，仍在有效区域上方','Aligned in view, still above the zone'),hot));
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
    const saved=[5,5,9,12][n],x=i=>26+i*39.4;
    const chunk=(j,y,source=false)=>{
      const missing=!source&&j>=saved,bad=!source&&alt&&j===8;
      const tone=missing?hair:bad?hot:source||n<3&&j<5?blue:sea;
      const bits=(j+1)*53+(bad?29:0);
      return rect(x(j),y,34,44,missing?paper:tone===sea?wash:pale,tone,4,1.3)+
        txt(x(j)+17,y+20,String(j+1),missing?sub:tone,15)+
        (missing?'':many(6,k=>line([x(j)+7+k*4,y+37],[x(j)+7+k*4,y+((bits>>k)&1?26:32)],tone,2.1)));
    };
    const active=n===3?12:n===2?9:5;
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
      n===2?label(433,143,t('剩余 3 块','3 left'),sub):'';
    const c=alt?hot:n===1?blue:sea;
    return finish(
      label(26,32,t('源文件','Source'),blue,'start')+label(494,32,'12 × 1 KiB',sub,'end')+
      source+receiver+transport+resume+middle+
      label(26,249,t('接收端已写入','Saved at destination'),ink,'start')+
      label(494,249,saved+' / 12 KiB',ink,'end',17)+
      label(260,282,[t('第 6、7 块尚未写入','Blocks 6 and 7 still in flight'),
        t('下一字节偏移量  5,120 B','Next byte offset  5,120 B'),
        t('保留 5 KiB，续传 4 KiB','5 KiB retained + 4 KiB resumed'),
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
function experiment(id,n,alt,t){
  if(id==='decisions'&&n===3)return [t('风险指数上限','Risk limit'),10,100,alt?25:55];
  if(id==='forecast'&&n===3&&!alt)return [t('预测步长','Forecast horizon'),1,8,5];
  if(id==='vision'&&n===2)return [t('保留候选数','Shortlist size'),1,7,5];
}
function readout(id,k,t){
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
              const y=i?211:127,span=(i?0.43:0.52)/.60*302;
              return tx(24,y+5,t(i?'−0.43 个百分点':'−0.52 个百分点',i?'−0.43 pp':'−0.52 pp'),hot,16)+
                l(176,y,478,y,rule,1.1,'5 5')+
                seq(7,j=>l(176+j*302/6,y-6,176+j*302/6,y+6,rule,1.15))+
                (i?num(176,236,'−0.6',sub,14,'middle')+num(327,236,'−0.3',sub,14,'middle')+num(478,236,'0',sub,14,'middle'):'')+
                run('M478 '+y+'h-'+span,hot,2.3)+
                dot(478,y,4,'none',sub)+sign(478-span,y,hot);
            })+
            summary(t('相同评估集','Same index'),t('含训练帧','Includes training frames')):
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
      const x=i=>120+i*44,cut=n===3&&!alt?4:8,cutX=x(cut);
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
        const lane=(row,y)=>{
          const z=row?sea:blue;
          return tx(20,y+6,row?t('仪表 B','Meter B'):t('仪表 A','Meter A'),ink,16)+
            l(x(0),y,x(8),y,rule,1.1,'3 5')+
            (row&&cut>4?run('M120 '+y+'H'+x(4),z,1.65)+l(x(4)+5,y,x(8)-5,y,rule,1,'2 7'):run('M120 '+y+'H'+cutX,z,1.65))+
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
          const pending=cut===4;
          art+=tx(20,208,t('化验','Lab'),ink,16)+dot(x(0),202,6,'none',blue,2)+
            run('M127 202H'+(cutX-10),pending?hot:sea,2.2,'5 4')+
            (pending?sign(296,202,hot)+l(308,202,464,202,rule,1,'3 5')+
              dot(472,202,6,'none',sub,1.3)+mid(208,186,t('等待报告','Pending'),hot,16)+
              mid(388,186,t('尚不可用','Unavailable'),sub,16):
              sign(472,202,sea)+end(455,188,t('收到报告','Report arrives'),sea,16))+
            summary(n===2?t('清洗后','After cleaning'):t('化验结果','Lab result'),
              n===2?t('去重，保留缺口','Gap preserved'):pending?t('10:00  不可用','10:00   Excluded'):t('11:00  可用','11:00   Included'),pending?hot:sea);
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
      art=columns(t('多步预测','Forecast horizon'),t('未来 8 步','8 steps ahead'))+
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
          [t('六组候选参数','Six candidates'),t('C  ·  风险 48','C  ·  Risk 48'),t('C  ·  48 → 61','C  ·  48 → 61'),best<0?t('无可行解','No feasible plan'):'ABCDEF'[best]+'  ·  '+cost[best]][n],n===2||best<0?hot:sea);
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
  if(id==='systems'&&n===2)return {
    label:t('申请保存后的再次提交','After the original request is saved'),
    options:t(['原请求重试','只读账号','旧版提交'],['Retry','Read only','Old version']),
    explain:i=>!i?null:i===1?t(
      ['验证接口对只读账号的写入限制','原申请已进入待审队列。用只读账号直接向接口提交新申请时，后端会独立校验账号身份和写入权限，拒绝这次请求。数据库中仍只有原来的一份待审申请。'],
      ['Test API write restrictions for a read-only account','A read-only account sends a new request directly to the API, bypassing the disabled button on the page. The service checks write permissions and refuses the change. Only the original request is pending.']):
      t(['拦截基于旧版本的表单提交','同事在另一页打开了较早版本的记录。再次提交时，后端发现表单版本与当前版本不符，要求刷新后重新核对。现有申请和已签数据都保持原状，旧页面上的内容不会覆盖后续变动。'],
      ['Reject a submission based on a stale revision','Another operator has an older copy of the record open. The API compares the submitted revision with the current one and asks the operator to reload. The existing request and the signed entry remain intact.'])
  };
  if(id==='deployment'&&n===2)return {
    label:t('V2 重启后的验收结果','Result after restarting V2'),
    options:t(['引用正确','引用错误','服务未启动'],['Correct','Wrong source','Start failed']),
    explain:i=>!i?null:i===1?t(
      ['排查服务重启后的引用偏差','重启前，V2 引用手册 A。重启后，同一问题返回了手册 B。先让现场用户继续使用 V1，再比对 V2 实际加载的资料索引、配置和引用位置。修正后重新启动 V2，复测原问题。'],
      ['Investigate citation drift after a restart','Before the restart, V2 cites manual A. Afterward, the same question points to B. Keep users on V1 while checking the index, configuration and citation loaded by V2. Correct the mismatch and repeat the restart test.']):
      t(['在 V2 启动失败时维持 V1 服务','新版没有返回任何结果。先查看启动日志，核对运行库、模型文件和访问权限。排除启动故障后，还要再从浏览器提问并打开手册 A，才能确认整条使用路径恢复。'],
      ['Keep V1 available if V2 fails to restart','V2 returns no result. Check the startup log, runtime libraries, model files and permissions. Once the service starts, repeat the question in the browser and open manual A to verify that the entire workflow has recovered.']),
    remedy:i=>i===1?t('修正引用并复测','Correct citation and retest'):t('恢复服务并复测','Restore service and retest')
  };
  if(id==='assembly'&&n===2)return {
    label:t('尺寸组合','Tolerance case'),
    options:t(['公称尺寸','最小间隙','最大间隙'],['Nominal','Tightest','Widest']),
    explain:i=>!i?null:i===1?t(
      ['用最小孔径与最大轴径校核最小间隙','示例中孔径允许偏差为 ±0.2 mm，轴径为 ±0.1 mm。取最小孔径 25.8 mm 和最大轴径 24.1 mm，单侧间隙降至 0.85 mm。若滑动要求至少留出 1 mm，公称尺寸合格也无法保证每套零件都满足要求。'],
      ['Check minimum clearance at the tightest fit','With tolerances of ±0.2 mm on the bore and ±0.1 mm on the shaft, the smallest bore is 25.8 mm and the largest shaft is 24.1 mm. That leaves 0.85 mm per side. A nominal gap of 1 mm cannot guarantee a minimum of 1 mm across all parts.']):
      t(['用最大孔径与最小轴径校核最大间隙','取最大孔径 26.2 mm 和最小轴径 23.9 mm，单侧间隙达到 1.15 mm。孔越大越不容易干涉，却可能带来额外的径向游隙。评审时要同时核对最小滑动间隙和允许的最大游隙。'],
      ['Check maximum clearance at the loosest fit','The largest bore of 26.2 mm and the smallest shaft of 23.9 mm leave 1.15 mm per side. Increasing the gap reduces interference risk but allows more radial movement. Check the upper limit on play as well as the minimum clearance.'])
  };

  if(id==='workspace'&&n===2)return {
    label:t('浏览器连接','Client connection'),
    options:t(['持续在线','断线后重连'],['Connected','Disconnect & resume']),initial:1,
    explain:i=>i?null:t(
      ['跟踪后台任务的进度更新','确认后的尺寸和设计版本 R1 随任务一起提交。计算进程依次记录四条进度事件，浏览器按编号接收。断线时，可以用最后收到的编号定位漏掉的进度，避免重复提交任务。'],
      ['Track progress on a background job','The job stores the approved dimensions and revision R1. As the worker runs, it records four numbered events. The browser receives them in order. If the connection drops, the last event ID tells the service which updates to replay without restarting the job.'])
  };
  if(id==='workspace'&&n===3)return {
    label:t('任务归属','Current job owner'),
    options:t(['原进程 A','接管进程 B'],['Original worker A','Replacement B']),
    explain:i=>!i?null:alt?t(
      ['同时核验设计版本与任务接管状态','工程师已改用 R2，进程 B 也已接管任务。这时进程 A 才交回 R1 的结果。服务端拒绝本次写入。即使随后由 B 提交，基于 R1 计算的模型也不能覆盖 R2。'],
      ['Check both the revision and the worker after handoff','Worker A returns its R1 model after B has taken over and the engineer has moved on to R2. The service rejects the write. Even B would have to compute against the new revision before its geometry could replace the active design.']):
      t(['限制任务接管后的写入权限','进程 A 失联后，B 接管了同一份 R1 任务。A 恢复后也交回了结果，单看设计版本，两份结果都符合条件。服务端再核对当前任务归属，拒绝 A 的写入，只允许 B 提交。'],
      ['Restrict writes to the new worker after handoff','Worker B takes over after A stops responding. When A recovers, both workers have a result for R1. A revision check alone would let either one write. Checking ownership at commit time prevents A from overwriting B’s work.'])
  };
  if(id==='integration'&&n===2)return {
    label:t('应用收到应答的时刻','Reply arrival time'),
    options:[1,3,5].map(s=>t('应答 '+s+' 秒','Reply at '+s+' s')),
    explain:i=>!i?null:i===1?t(
      ['区分应答延迟与设备响应延迟','保持发送时刻和传感器曲线不变，把应答推迟到第 3 秒。应答与首次读数变化只相隔 1 秒，但从发送到观测到变化仍为 4 秒。仅用应答作为计时起点，会把通信时延误判为设备性能的变化。'],
      ['Separate a late reply from a delayed physical response','Move the reply to three seconds and keep the sensor trace fixed. The gap shrinks to one second, yet the first change still comes four seconds after the command. Starting the clock at acknowledgement would make the same process appear faster.']):
      t(['核对传感器读数与应答的先后顺序','传感器在第 4 秒出现变化，应用到第 5 秒才收到应答。两条消息的到达顺序不能证明设备的执行顺序。排查时应核对设备侧时间戳、采集链路和时钟偏差，避免把晚到的应答当作执行失败。'],
      ['Trace a sensor update that precedes the reply','The application sees a change at four seconds and receives the reply at five. Message arrival order does not establish execution order. Check device timestamps, clock offsets and the two communication paths before treating a late reply as a failed command.'])
  };
  if(id==='generation'&&n===2)return {
    label:t('建模请求','Modeling request'),
    options:t(['参数正确','孔径偏小','尚未授权'],['Valid call','Small bore','No approval']),
    explain:i=>i===0?null:i===1?t(
      ['拦截径向间隙不足的建模请求','传入的孔径是 25 mm，单位和数据类型都正确。按实际轴径反算，单侧间隙只有 0.5 mm，低于要求的 1 mm。校验器将偏差返回求解环节，阻止这次调用继续生成模型和图纸。'],
      ['Reject a bore diameter with insufficient clearance','The proposed 25 mm bore passes the type and unit checks. Subtracting the shaft diameter and halving the difference gives 0.5 mm of clearance per side. The validator sends the discrepancy back to the solver and blocks the modeling and drawing tools.']):
      t(['在尺寸校验后等待设计授权','26 mm 的孔径满足间隙要求，但修改当前设计还需要工程师确认。工作台保留计算结果和变更范围，暂停写入。确认后，建模工具才能据此更新零件，制图工具再根据新模型出图。'],
      ['Require approval after validating the dimensions','A 26 mm bore meets the clearance requirement. The workspace keeps the calculation and the scope of the proposed change available for review. Writing to the active design waits for the engineer’s approval. The drawing depends on that update.']),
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
      <div class="flow-brief"><span>${t('交互图解','Interactive workflow')}</span><h2 id="study-head"></h2></div>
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
      "把会话、计算和设计版本分开管理",
      "对话记录保留工程师的意图，任务记录保存执行进度，设计版本确定计算依据。把这三类状态分开后，用户可以在重连时恢复进度，也可以在计算尚未结束时修改设计，无需等旧任务退出。"
    ],
    [
      "Separate the conversation, the job and the design revision",
      "Conversation history captures the engineer’s intent, the job log records progress and the design revision identifies the inputs. Separating them lets engineers reconnect to a running job or keep editing while a previous calculation finishes."
    ]
  ],
  "generation": [
    [
      "设计变更的可追溯性",
      "我把工具调用的输入、输出和设计依据保存在一起。对于已支持的设计类型，工程师可以比较不同方案，追踪受影响的零件，并在交付前核对计算书、三维模型、图纸和物料清单是否对应同一版设计。"
    ],
    [
      "Traceability across design revisions",
      "I keep tool inputs and outputs with their design sources. For supported designs, reviewers can compare alternatives, identify affected parts and confirm that calculations, geometry, drawings and the parts list refer to the same revision."
    ]
  ],
  "retrieval": [
    [
      "分别评估检索命中率与回答质量",
      "在另一组 7 题检索测试中，补充同义词后，目标文档排第一的题目从 4 道增加到 5 道，前两名覆盖全部 7 道。上图比较的是回答质量。评审模型按同一标准检查两套流程对 24 道题的回答，评审时不显示回答来自哪套流程。结果尚未经过独立人工复核。"
    ],
    [
      "Retrieval accuracy and answer quality",
      "In a separate seven-query test, adding targeted synonyms raised first-place hits from four to five. All seven targets appeared in the top two. The answer test above used 24 prompts per pipeline and a model judge blinded to the method. There was no independent human review."
    ]
  ],
  "vision": [
    [
      "按应用场景选择评估方法",
      "我还用简短的阶段名称检查哪些类别容易混淆，再调整画面亮度和模糊程度，观察排名是否稳定。要检验新视频上的泛化能力，需要按整段视频划分训练和测试集，避免相邻帧跨集。"
    ],
    [
      "Match the evaluation to the intended use",
      "I also tested short phase names to identify confusable classes and examined how brightness changes and blur affected ranking. Evaluating unseen procedures requires holding out entire videos so adjacent frames cannot appear on both sides of the split."
    ]
  ],
  "efficiency": [
    [
      "单独评估向量索引的压缩收益",
      "在独立的乘积量化实验中，我把 92,289 个 512 维向量各拆为 8 段。计入共享码本后，存储估算从 180.252 MiB 降至 1.204 MiB。这个估算只适用于向量索引，近似编码对排名的影响需单独验证。"
    ],
    [
      "Storage savings from index compression",
      "In a separate product quantization experiment, I split each of 92,289 vectors into eight blocks of 64 dimensions. Including shared codebooks, estimated storage fell from 180.252 MiB to 1.204 MiB. This estimate applies only to the index. Its effect on ranking needs a separate retrieval test."
    ]
  ],
  "alignment": [
    [
      "区分数据处理偏差与模型误差",
      "现场结果和历史回测出现差距时，我会选取同一个预测时点，逐项比对线上输入和离线重建值。沿特征窗口追到原始读数、质量标记和到达时间，可以判断该修正采集逻辑、特征计算，还是模型本身。"
    ],
    [
      "Data processing errors and model errors",
      "I compare live and reconstructed features for the same forecast. Tracing each difference through the aggregation window, quality flags and arrival times helps separate collection faults and feature bugs from errors in the model itself."
    ]
  ],
  "forecast": [
    [
      "按现场调节所需的提前量选择模型",
      "我用同一批历史数据回测岭回归、树模型和最近读数基线，按工况和预测步长比较误差。对于切换频繁的过程，还会单独检查峰值偏差、转向时刻与输入延迟，判断模型能否及时支持现场决策。"
    ],
    [
      "Choose a model for the lead time operators need",
      "I backtest ridge regression, tree models and persistence on the same splits. Alongside error by operating regime and horizon, I check peak height, turning time and input delay to see whether a forecast arrives early enough to support the decision."
    ]
  ],
  "decisions": [
    [
      "离线优化与独立现场试验",
      "制造质量研究中，我用完整留出批次验证预测模型，再检查扰动下的可行域。水处理与公用工程调度沿用相同的约束分析，比较能耗、资源用量和调节频率。这些结果来自离线仿真。另一次现场试运行中，原有控制保持不变，系统只记录建议，供工程师与实际操作对照。"
    ],
    [
      "Offline studies and a separate field trial",
      "I validated the quality model on held-out batches and tested feasibility under disturbances. In offline studies of water treatment and utility scheduling, the same approach compared energy use, resource demand and adjustment frequency. A separate field trial kept existing controls in place and logged recommendations for comparison with operator actions."
    ]
  ],
  "assembly": [
    [
      "追踪装配变更对图纸和物料清单的影响",
      "我把尺寸、装配约束和关联零件组织成依赖关系。设计变更后，沿这条关系检查受影响的配合面、计算书、工程图和物料清单。签审时，工程师能核实哪些参数发生了变化，哪些零件应保持原样。"
    ],
    [
      "Track a design change through drawings and parts lists",
      "I link dimensions, assembly constraints and related parts so a change can be traced into mating surfaces, calculations, drawings and bills of materials. Reviewers can verify both what changed and what should have stayed fixed."
    ]
  ],
  "graphics": [
    [
      "从整厂布局定位到部件间的空间冲突",
      "渲染整座厂房时，我将静态几何体分批合并，减少绘制调用，同时保留对设备、建筑结构和剖切面的独立控制。现场人员和设计团队可以从总体布局定位到局部冲突，再用同一套坐标和测点复核尺寸。"
    ],
    [
      "Inspect individual components in a full workshop model",
      "I batch compatible static geometry to reduce draw calls across the workshop, while keeping equipment, structure and cut planes independently controllable. Design and site teams can move from the overall layout to a local conflict without losing the spatial reference used for review."
    ]
  ],
  "systems": [
    [
      "核对页面、接口与数据库中的审批结果",
      "我从另一个账号重新打开报表，对照页面显示、接口返回值和数据库里的审批历史。在审批前重复提交，检查复核队列中只有一份申请。这样能同时发现页面沿用旧数据、后台提前改值和网络重试导致的重复写入。"
    ],
    [
      "Verify the same decision across the UI, API and database",
      "I reopen the report under a different account and compare the displayed value with the API response and the review history in storage. Before approval, retrying a submission should leave just one pending request. These checks expose stale views, premature updates and duplicate writes."
    ]
  ],
  "integration": [
    [
      "把现场故障转化为可复现的回归测试",
      "我把触发条件、操作顺序、设备状态和各段耗时写入回归用例。修复后先在模拟器中复现原工况，再与现场工程师按相同流程复测。即使最终读数相同，也能发现新版中的应答延迟或响应变慢。"
    ],
    [
      "Preserve the failure as a regression test",
      "I capture the trigger, operating mode, command sequence and timing of each interval. After a fix, I replay the scenario in simulation and repeat it with site engineers. Repeating the test on each release catches delayed replies and slower responses even when the final reading is unchanged."
    ]
  ],
  "transfer": [
    [
      "分别验证大文件续传与多文件恢复",
      "我在两台 Linux 虚拟机之间主动断开连接。500 MB 单文件用于检查长传输中的偏移恢复，包含 50 个文件的目录用于验证多个任务的独立进度。重连后逐项核对文件内容，确认没有漏传、重写或误报成功。"
    ],
    [
      "Test large-file and batch transfer recovery",
      "I deliberately interrupted transfers between two Linux virtual machines. I used a 500 MB file to test recovery at a large offset. A directory of 50 files tested independent progress across jobs. I then checked each destination file for omissions, duplicate writes and false completion reports."
    ]
  ],
  "deployment": [
    [
      "离线部署的验收与交接标准",
      "用一个问题复测，只能确认一条使用路径已经恢复。我还用固定问题集检查检索召回和引用准确性，分别计时服务启动、索引加载与模型预热，再观察并发请求下的响应时间。现场团队按约定标准确认结果，并实际走一遍恢复流程。"
    ],
    [
      "Acceptance criteria for offline deployment",
      "One question checks a single path. I also use a fixed test set to evaluate retrieval and citations, time startup, index loading and model warm-up separately, and measure response times under concurrent requests. The site team reviews the results against agreed criteria and rehearses recovery."
    ]
  ],
  "immersive": [
    [
      "从输入事件追查到渲染结果",
      "我用 OpenGL 实现视点控制和层级变换，在 Unity VR 原型中将手柄输入与物体的交互状态关联起来。复查故障时，先固定输入序列，再逐帧比对命中对象、空间位姿和最终画面。这样能把视觉偏差与状态更新错误分开定位。"
    ],
    [
      "Trace an interaction from input to frame",
      "My OpenGL work covers camera control and scene hierarchies. In Unity VR, I connect those spatial relationships to interaction state. Replaying the same input and comparing the selected object, its pose and the resulting frame helps distinguish rendering errors from incorrect state transitions."
    ]
  ]
};
const extensions={
 "workspace": [
  "建模任务恢复与设计版本校验",
  "Modeling job recovery and revision checks",
  "intent-routing",
  "意图路由与域外请求识别",
  "Intent routing and out-of-scope detection",
  "系统需要在启动任务前识别超出支持范围的请求。这个独立实验同时评估已知任务的分类表现，以及系统误接未知请求的风险。",
  "Before launching a job, a system has to decide whether it can handle the request. This separate study compares classification quality with the risk of accepting out-of-scope requests."
 ],
 "generation": [
  "大模型工具编排与几何尺寸校验",
  "LLM tool orchestration and dimensional checks",
  "sft-extraction",
  "微调后的结构化信息抽取",
  "Structured extraction after fine-tuning",
  "工程参数缺少依据时应当留空。在另一组信息抽取实验中，我分别评估字段和整条记录的准确性，并检查模型是否填入了原文未提供的值。",
  "An extraction model should leave unsupported fields blank. In a separate study, I checked individual fields and complete records for accuracy and looked for values the source never supplied."
 ],
 "retrieval": [
  "文档问答中的引文与版本核验",
  "Citation and revision checks in document QA",
  "chart-vlm",
  "多模态模型的图表读数与推理",
  "Chart reading and reasoning with vision–language models",
  "对图表而言，坐标刻度读错一步，后续计算就会沿用错误的数值。这组实验把图表读数和最终问答分开检查。",
  "A misread axis can corrupt every calculation that follows. This experiment examines how reading a chart contributes to answer quality."
 ],
 "vision": [
  "视频帧与七条候选描述的匹配排序",
  "Ranking seven descriptions for a video frame",
  "COSC-5455-Group-Project-Team7",
  "扩散模型的主体保持与构图迁移",
  "Subject preservation in image generation",
  "视觉检索要求模型分辨相似画面，图像生成则考验模型能否在改变构图时保留主体特征。这个实验以相机为例，逐项检查机身、镜头和取景器。",
  "In retrieval, visual features distinguish similar scenes. In this generation study, the test is whether a change in composition preserves the subject’s defining features."
 ],
 "efficiency": [
  "适配器量化对精度、体积与延迟的影响",
  "Adapter quantization, accuracy and latency",
  "legalbert-kd-ner",
  "固定参数量下的蒸馏策略对比",
  "Distillation strategies at a fixed model size",
  "量化改变权重精度。另一个压缩方向是训练更小的模型，在相同参数预算下比较不同监督信号带来的质量差异。",
  "Quantization changes the precision of the weights. This separate study compares two distillation strategies using student models of the same size."
 ],
 "alignment": [
  "预测时点的输入数据重建",
  "Reconstructing inputs at forecast time",
  "industrial-data-analyst",
  "跨周事件的统计窗口与计算规则",
  "Weekly reporting windows in generated SQL",
  "预测要核对数据何时可用，经营统计要核对事件落在哪个窗口。两项工作都要求时间边界在数据和计算规则里保持一致。",
  "Forecasting depends on when a value became available. Reporting depends on which part of an event belongs in the reporting window. Both require explicit time boundaries."
 ],
 "forecast": [
  "多步预测中的峰值时间误差",
  "Peak timing error in multi-step forecasts",
  "Kaggle-EV-Purchase-Prediction",
  "分类模型的分层交叉验证",
  "Stratified cross-validation for classification",
  "时序预测按时间切分，独立样本的分类则可以按类别分层。这个公开项目展示如何在每一折里计算特征，避免验证数据提前参与训练。",
  "Time-series forecasts need chronological splits. For independent classification examples, stratified folds preserve the class balance. This study derives feature statistics from each training fold to keep validation data out of training."
 ],
 "decisions": [
  "多目标优化与工况扰动仿真",
  "Multi-objective optimization under process disturbances",
  "time-series-process-forecast-optimization",
  "多步预测与连续调节优化",
  "Multi-step forecasting and control optimization",
  "实际调节还要考虑上一时刻的状态。独立研究把六步预测与调节响应分开建模，并同时限制参数范围和每一步的变化量。",
  "A feasible setting may be unreachable in a single move. This separate study models six-step forecasts and responses to adjustments, limiting both absolute values and changes between steps."
 ],
 "assembly": [
  "孔轴公差对径向间隙的影响",
  "Bore and shaft tolerances in a sliding fit",
  "computer_graphics",
  "三维场景中的层级变换",
  "Scene hierarchies and transforms",
  "尺寸决定零件能否配合，坐标变换决定它们如何一起运动。下面用图形学项目中的层级结构区分整体移动和局部调整。",
  "Dimensions govern fit. Transforms govern how parts move together. This graphics study separates a change to a shared parent from a local edit."
 ],
 "graphics": [
  "车间布局与检修空间校核",
  "Maintenance clearance in a 3D workshop",
  "hybrid-3d-human-reconstruction",
  "单视角点云与遮挡恢复",
  "Single-view point clouds and occlusion",
  "在三维模型里可以隐藏外壳，真实相机却看不到被遮住的表面。这个独立项目展示了如何区分直接观测和时序估计。",
  "A digital model can hide a wall. A camera cannot see through it. A separate RGB-D study distinguishes directly observed surfaces from estimates made over time."
 ],
 "systems": [
  "电子批记录的更正、审批与报表核验",
  "Batch record corrections, approvals and reporting",
  "industrial-maintenance",
  "维修工单字段与原文核验",
  "Source verification for maintenance work orders",
  "生产记录需要追溯到设备读数。另一项公开数据实验把同样的核对方法用于维修工单，检查每个提取字段是否有原文依据。",
  "A batch entry can be checked against a device log. In this separate study of public maintenance records, each extracted field has to be supported by the original text."
 ],
 "integration": [
  "指令应答与设备响应的分段计时",
  "Command acknowledgment and device response timing",
  "local-inference",
  "推理服务的排队与执行耗时",
  "Queue time and execution time in inference services",
  "把分段计时用到推理服务，同样能分清排队和执行的开销。这次压测固定平均请求率，只改变请求到达的节奏。",
  "The timing approach also separates queueing delay from inference time. This independent benchmark keeps the average request rate fixed and changes how requests arrive."
 ],
 "transfer": [
  "文件断点续传与完整性校验",
  "Resumable transfers and file integrity checks",
  "transfer-queue",
  "多文件传输的断点管理",
  "Resume points for concurrent file transfers",
  "一批文件的传输进度各不相同。示例中的三个文件长度不同，重连时需要逐项核对文件标识、预期长度和接收端已写入的位置。",
  "Each entry in the transfer queue has its own identity, expected length and confirmed offset. The three files in this example have progressed at different rates."
 ],
 "deployment": [
  "隔离网络中的 AI 助手升级与回退",
  "AI assistant upgrades and rollback on an isolated network",
  "rag-baseline",
  "问题改写对引用准确性的影响",
  "Citation accuracy across paraphrased questions",
  "上面的演示验证服务恢复。下面用合成文档和成对问题检验回答与引文，说明如何把单条验收用例扩展成可重复的质量测试。",
  "The upgrade example checks service recovery. This separate study uses synthetic documents and paired questions to show how a single acceptance case can grow into a repeatable test of answers and citations."
 ],
 "immersive": [
  "VR 场景中的选取、抓取与物品合成",
  "Object selection, grabbing and crafting in VR",
  "vr-survival-crafting-game",
  "虚拟现实中的物品合成与寻路",
  "Crafting and navigation in VR",
  "抓取物体后，背包和合成系统能否读到正确的状态？这个 VR 原型沿同一组操作检查物品状态与合成结果，并在同一场景中测试导航。",
  "A pickup affects inventory and crafting. The VR prototype follows the state change through game rules and tests navigation in the same scene."
 ]
};
function mountExtension(root,t){
  const section=root.querySelector('.flow-extension');
  const detail=section.querySelector('details'),intro=section.querySelector('p');
  const plate=section.querySelector('.trace-plate'),caption=section.querySelector('figcaption');
  const buttons=Array.from(section.querySelectorAll('[data-sample]'));
  let current='',scene='',frame=0;
  function paint(i){
    const view=relatedStudy(scene,i,t);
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
    slider.setAttribute('aria-valuetext',String(k)+' · '+readout(id,k,t));
    output.textContent=String(k);
    $('.flow-hint').textContent=readout(id,k,t);
    if(id==='vision'){
      const [title,body]=entries[id].steps[2];
      $('.flow-copy h3').textContent=k===initial?title:k<rank?t('候选列表漏掉了正确阶段','The shortlist misses the correct phase'):t('正确阶段进入了候选列表','The shortlist includes the correct phase');
      $('.flow-copy p').textContent=k===initial?body:k<rank?t('模型把 B 排在首位，正确的 D 排第三。只保留前 '+k+' 项，复核人就看不到 D。要区分检索遗漏和首选错误，可以逐步扩大候选列表，观察正确答案何时出现。','The model ranks B first and the correct phase D third. With a cutoff of '+k+', a reviewer never sees D. Raise the cutoff to find the smallest list that includes the correct phase.'):
        t('正确的 D 排第三，在前 '+k+' 项之内。扩大列表可以让复核人看到 D，却不会改善首选 B 的判断。若保留全部七项，每帧都会命中，候选覆盖率也就无法区分模型优劣。','Phase D is third and appears in the top '+k+'. A longer list makes D visible to a reviewer, but B is still the incorrect first choice. With all seven descriptions included, every frame counts as a hit regardless of model quality.');
    }
    if(id==='forecast'){
      const [title,body]=entries[id].steps[3];
      const {pred,truth}=sequence,err=Math.abs(pred[k]-truth[k]),base=Math.abs(truth[0]-truth[k]),win=err<base;
      $('.flow-copy h3').textContent=k===initial?title:t('第 '+k+' 步，'+(win?'模型误差更小':'最近读数更准'),(win?'The forecast is closer':'The last reading is closer')+' at step '+k);
      $('.flow-copy p').textContent=k===initial?body:t('在同一个预测起点，模型给出 '+pred[k]+'，最近读数基线始终为 '+truth[0]+'，第 '+k+' 步实测为 '+truth[k]+'。'+(win?'这一步的预测值更接近实测值。对照相邻几步，还可以检查模型是否跟上了趋势变化。':'实测已经从峰值回落，模型仍估得偏高。沿用起点读数反而更接近实测。'),
        'At step '+k+', the forecast is '+pred[k]+', the persistence baseline is '+truth[0]+' and the observed value is '+truth[k]+'. '+(win?'The model is closer to the measurement at this horizon. Compare adjacent steps to see whether it also captures the turn.':'The observations have fallen from their peak. The model is still too high, so the last reading is closer.'));
    }
    const custom=id==='decisions'&&k!==55&&k!==25;
    if(id==='decisions'){
      alt=k===25;
      progress.set(id,[stage,alt,k]);
      $('[data-compare]').setAttribute('aria-pressed',String(alt));
      const [title,body]=entries[id].steps[alt?4:3];
      $('.flow-copy h3').textContent=custom?t('约束变化后，重新筛选可行方案','Recompute the feasible set'):title;
      $('.flow-copy p').textContent=custom?t('保持工况扰动不变，只调整风险上限。横轴表示调节成本，纵轴表示风险。虚线以下及线上的方案都满足要求，其中最靠左的一项成本最低。若所有方案都越界，就需要重新搜索参数。','Hold the disturbance fixed and vary the risk limit. Each point on or below the dashed line meets the constraint. The leftmost feasible point has the lowest cost. If no point qualifies, the search needs new candidates.'):body;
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
    progress.set(id,[stage,alt]);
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
      $('.flow-copy p').textContent=t('本次回放在第 '+second+' 秒收到应答。以发送时刻为零点，模拟与现场读数均在第 4 秒开始上升，随后两条曲线逐渐分开。要判断是否满足验收要求，还需分别核对变化幅度和稳定时间。','The reply arrives at '+second+' s in this replay. Both the simulated and measured traces rise four seconds after the command, then diverge. Response magnitude and settling time each need a separate check against the acceptance criteria.');
    }
    steps[3].lastElementChild.textContent=alt?t(...alternateStep[id]):names[3];
    $('[data-advance]').textContent=mode?.remedy&&option?mode.remedy(option):stage<3?t('下一步 · '+nextName+' →','Next · '+nextName+' →'):t('从头查看 ↺','Restart ↺');
    $('[data-advance]').classList.toggle('restart',stage===3);
    $('[data-compare]').hidden=stage!==3;
    $('[data-compare]').textContent=id==='workspace'?(alt?t('恢复设计 R1','Restore R1'):t('改为设计 R2','Switch to R2')):alt?t('返回原结果','Original result'):info.compare;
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
    if(i===3&&steps[3].getAttribute('aria-disabled')==='true'){
      if(stage!==2){stage=2;alt=false;update()}
      $('[data-advance]').focus({preventScroll:true});
      return;
    }
    if(i===0){scenarios.delete(id+'-2');scenarios.delete(id+'-3')}
    stage=i;alt=state;update();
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
        $('.flow-copy h3').textContent=t('复测通过，重启前后均引用手册 A','Retest passed. Both checks open manual A.');
        $('.flow-copy p').textContent=t((repair===1?'纠正资料索引配置后，':'恢复服务启动后，')+'重新提交同一问题，打开手册 A。再次重启 V2，重复检查，引用仍然正确。其余验收项也通过后，才能将现场用户切换到新版。',(repair===1?'After correcting the index configuration, ':'After restoring the service, ')+'the team repeats the question, restarts V2 and checks the citation again. Both runs open manual A. Switch users only after the remaining acceptance checks pass.');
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
    const prior=progress.get(id)||[0,false];
    [stage,alt]=prior;
    const labels=t(entry[5],entry[6]);
    steps.forEach((el,i)=>el.lastElementChild.textContent=labels[i]);
    update(prior[2]);
  };
  show.destroy=()=>{extension.destroy();dispose($('.flow-art'))};
  return show;
}
