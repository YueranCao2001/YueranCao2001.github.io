import {plot,replay,dispose} from './ink.js?v=prism-36';
// Each entry pairs the current drawing with a title and interpretation.
// The fifth state explores an alternative outcome or comparison.
function examples(t){
  return {
    workspace: {compare:t(...["任务执行中改版","Revise mid-run"]), steps:[
      t(...[["从自然语言需求提取可校核的参数","工程师在对话中提出设计变更，模型提取尺寸、单位和适用条款，交给工程工具校核。这个示例中，规范 A 给出的型材宽度为 120 mm。草图上的尺寸关联到原文，工程师可在计算前复核依据。"],["From a design request to a traceable input","The language model extracts a dimension, unit and governing clause from the engineer’s request and reference material. In this example, specification A sets the section width at 120 mm. The sketch links the proposed dimension to that clause so an engineer can verify the input before calculation."]]),
      t(...[["单位归一化后识别规范冲突","校核工具先统一计量单位，再判断两份资料能否共同作为设计依据。规范 B 中的 0.14 m 换算为 140 mm，仍比 A 大 20 mm。工作台暂停计算，工程师核对适用范围并确认采用 A 的 120 mm 后，任务才进入队列。"],["A conflict that survives unit conversion","The validation tool converts both dimensions to the same unit. Specification B calls for 0.14 m, or 140 mm, leaving a 20 mm discrepancy. The workspace holds the calculation until an engineer checks the scope of both clauses and confirms that A governs this design."]]),
      t(...[["后台任务持续运行，进度订阅可恢复","提交任务时，系统记录设计修订号 R1，几何计算交给独立进程。浏览器收到第一条进度消息后断线，后台仍继续建模。重连时，客户端携带最后收到的事件编号，通过 SSE 补收进度，无需再次提交计算。"],["Restoring progress without restarting a job","The job captures design revision R1 at submission. A separate worker builds the geometry even after the browser disconnects following the first progress event. On reconnect, the client sends the last event ID and receives the missing updates over Server-Sent Events (SSE) without submitting another job."]]),
      t(...[["提交结果时核验修订号与任务租约","几何计算结束后，服务端核对任务引用的设计版本，并检查当前进程是否仍有权写入。本次任务依据 R1 执行，设计仍停留在 R1，执行进程持有的租约也仍然有效，模型因此可以保存到这一版设计。"],["Two independent checks before commit","Before accepting a model, the service checks whether the design has changed and whether the submitting worker still owns the job. Here the input revision R1 matches the active design, and the worker holds a valid lease. Both conditions permit the write."]]),
      t(...[["设计改版后拒绝过期结果","计算期间若工程师已将设计从 R1 更新到 R2，原进程即使仍持有有效租约，返回的几何模型也只对应 R1。提交校验会阻止旧结果写入当前设计，保留 R2 的参数，供后续重新计算使用。"],["A valid worker can return an obsolete model","An engineer updates the design to R2 while the worker is still using R1. The worker’s lease remains valid, but its geometry describes the earlier design. The revision check rejects the write, preserving R2 and its inputs for a new calculation."]])
    ]},
    generation: {compare:t(...["移除设计约束","Omit a constraint"]), steps:[
      t(...[["将设计要求拆成可执行的任务","工程师提出调整装配间隙，并要求同步更新三维模型和图纸。大模型先区分固定尺寸和可调参数，标明数值的来源与单位，再列出需要更新的文件。工程师可以在调用工具前检查系统对要求的理解。"],["Turn a design request into a structured task","An engineer asks to change the assembly clearance and update the 3D model and drawing. The LLM separates fixed dimensions from adjustable parameters, records each value’s source and unit, and lists the files affected. The engineer can review that interpretation before any tool runs."]]),
      t(...[["按数据依赖安排工具调用","平台可以同时查阅设计要求、从现有模型读取轴径。只有两项输入都通过校验，求解器才能计算孔径。建模工具据此更新零件，制图工具再从更新后的模型生成图纸。"],["Make tool dependencies explicit","The platform can retrieve the clearance requirement and read the shaft diameter from the existing model in parallel. The solver needs both inputs to size the bore. Once the diameter is verified, the modeling tool updates the part and the drawing tool generates a new drawing from that geometry."]]),
      t(...[["调用建模工具前校验参数和权限","轴径为 24 mm，两侧各需留出 1 mm 间隙，因此孔径应为 26 mm。如果大模型给出 25 mm，尺寸校验就能发现它只计入了一侧间隙。平台还会核对参数单位和操作权限，再调用建模工具。"],["Validate dimensions and permissions at the tool boundary","A 24 mm shaft needs 1 mm of clearance on each side, giving a 26 mm bore. A proposed diameter of 25 mm would fail the check because it counts the gap only once. The platform also verifies units and permissions before calling the modeling tool."]]),
      t(...[["重新打开导出的模型，复测孔径","直接在导出模型的剖面上量取孔径，再与求解器的计算值和图纸标注比对。这里三处都是 26 mm。独立复测能发现参数传递、建模或导出时引入的偏差，即使工具报告执行成功，这一步也不能省略。"],["Measure the exported geometry independently","Reopen the exported model and measure the bore in section. Here the measured diameter, solver output and drawing should all read 26 mm. A successful tool call confirms completion. Independent measurement catches discrepancies introduced during parameter transfer, geometry construction or export."]]),
      t(...[["约束不完整时暂停下游调用","撤去目标间隙后，轴径本身不足以确定孔径。保留已经确认的几何输入，把缺失约束交回工程师确认。计算、建模和出图都依赖这个值，任何一项都不应使用模型猜测的默认值继续运行。"],["Stop dependent calls when a constraint is missing","Without the target clearance, the shaft diameter leaves the bore underdetermined. The existing geometry remains available, but sizing, modeling and drawing all depend on the missing value. The workflow asks the engineer to supply it before those tools can proceed."]])
    ]},
    retrieval: {compare:t(...["按错误类型拆解","Break down errors"]), steps:[
      t(...[["限定可见范围，再评估召回","技术文档中，旧版条款和当前条款往往共享大量词汇。先按可见范围构建候选集，保留原文位置，再检索相关来源。图中是独立实验的七道定向查询。限定同义词替换后，首位命中由 4 道升至 5 道，前两位覆盖了全部七道。"],["Measure recall inside the permitted corpus","Older and current rules often share vocabulary. Access scope determines the eligible sources, and each passage retains its original location. In a separate seven-query retrieval diagnostic, targeted synonym substitution raised first-rank hits from four to five and placed every target in the top two."]]),
      t(...[["从单条命中扩展到完整证据","一条例外条款可能依赖基础规则，单独引用它会丢失适用条件。涉及修订时，还要同时取得相邻版本的原文和生效区间。检索可以扩展查询词，最终引文仍回到未经改写的原文快照，便于复核位置和适用范围。"],["Recover dependencies between passages","An exception can depend on a base rule. Quoting it alone loses part of the condition. A revision question may also require both adjacent versions and their effective dates. Query expansion helps retrieval, while citations point back to the unchanged source snapshots."]]),
      t(...[["把模型判断与规则执行分开","同一个模型读取问题和候选原文。自由生成方案直接写出答复，结构化方案只允许模型选择来源类型和有依据的日期，程序负责版本判断、期限计算及引文核验。证据不全时保留空值，并说明还缺少什么条件。"],["Separate model judgment from rule execution","Both paths use the same model, questions and retrieved passages. One generates a complete answer. The other selects a source type and a supported date, then code resolves versions, computes deadlines and verifies citations. Insufficient evidence leaves a field empty and triggers an explanation of what is missing."]]),
      t(...[["用不同问法检验回答和引文","最终一批合成问题中，每个问题都有两种问法，共 24 题。逐题检查答案是否完整、引文是否齐全，以及证据不足时能否说明拒答原因。自由生成通过 13 题，结构化流程通过 24 题。两种流程的提示词、任务分工和后处理均有差异，结果只反映这组测试中两套完整流程的表现。"],["Evaluate paired paraphrases end to end","The final synthetic batch contains 12 pairs of paraphrases. Review covered completeness, required citations and the reasons for abstaining. Free generation passed 13 of 24 cases and the structured pipeline passed all 24. Prompts, tasks and postprocessing differed, so the comparison applies to whole pipelines."]]),
      t(...[["按故障类型拆解评测差异","逐题对照，两种流程的差异集中在三处。8 题需要完整解释日期与适用版本，2 题需要同时引用基础规则和例外，1 题缺少有效日期。这样的拆分能区分适用范围、引文组合与拒答问题，复测时也能检查修复是否伤及其他类型。"],["Account for the eleven additional passes","Eight additional passes involved dates and applicable versions. Two required an exception and its base rule together. One lacked the necessary date. This breakdown separates scope resolution, citation completeness and abstention, and gives each failure class its own regression cases."]])
    ]},
    vision: {compare:t(...["比较 Top-5 覆盖率","Show Top-5"]), steps:[
      t(...[["把阶段识别转化为图文检索","相邻阶段可能使用同一件器械，单看物体类别很难判断画面所处的阶段。我按时间戳关联视频帧与人工标注，让每一帧查询同一组七条描述。示例中 D 是参考答案，只在评判排名时使用。"],["Framing phase recognition as retrieval","The same instrument can appear in adjacent phases. I aligned video frames with human annotations by timestamp and used each frame to query a fixed set of seven descriptions. In this example, D is the reference label. It enters the evaluation after the model ranks the candidates."]]),
      t(...[["在共享特征空间比较领域适配效果","保留 CLIP 的图像与文本编码器，用轻量适配器调整特征。将图像向量和七条文本向量分别归一化，再按余弦相似度比较每一对图文。两版模型共用相同输入，便于追查适配对排序的影响。"],["Measuring adaptation in a shared space","I retained CLIP’s image and text encoders and trained a lightweight adapter to adjust their features. Normalizing the embeddings makes it straightforward to rank the seven descriptions by cosine similarity. Both versions receive identical inputs, so changes in rank can be traced frame by frame."]]),
      t(...[["区分首选误判与候选遗漏","保留正确描述的完整排名，就能判断错误发生在首位选择还是候选覆盖。本帧的标注 D 排在第三，作为单一答案时判错，作为五项候选时仍可供审核人选取。两个指标对应不同的检索用途。"],["Separating a wrong first choice from a miss","Recording the rank of the reference description distinguishes an incorrect first choice from a missing candidate. Here D ranks third. A system returning a single phase gets the frame wrong, while a reviewer examining five suggestions would still find the correct phase."]]),
      t(...[["首位准确率提高 33.78 个百分点","以正确描述排在首位的帧数占比衡量 Top-1。对同一组 184,578 帧，适配前后准确率从 17.77% 提升至 51.55%。该索引包含训练帧，这个增幅反映两版模型在同一批样本上的排名差异。"],["A 33.78-point gain in Top-1 accuracy","Top-1 counts frames where the correct description ranks first. On the same 184,578 frames, accuracy rose from 17.77% to 51.55% after adaptation. The evaluation index includes training frames, so the difference measures the change in ranking on this particular set."]]),
      t(...[["按候选覆盖率评估人工复核场景","若检索结果用于辅助复核，关键是候选列表会遗漏多少正确描述。保留七条描述中的前五条，适配前后覆盖率从 83.96% 提高到 96.18%。这个口径允许首选错误，不能替代单一答案的准确率。"],["Coverage when a reviewer sees five options","For a reviewer choosing among five suggestions, the key failure is a missing description. Keeping five of seven candidates, coverage rose from 83.96% to 96.18% after adaptation. A wrong first choice can still count as a hit under this criterion."]])
    ]},
    efficiency: {compare:t(...["切换到存储开销","Compare size"]), steps:[
      t(...[["区分模型参数和检索索引的存储成本","模型侧只量化适配器，CLIP 主干保持原精度。检索侧单独估算 92,289 个图像向量的存储量。两种方法分别改变权重和特征表示，计算总收益时要按各组件实际占用汇总，直接相乘会高估节省的空间。"],["Accounting for weights and index storage","The model experiment quantizes the adapter while preserving the CLIP backbone. The retrieval experiment covers 92,289 image embeddings. One changes the weights, the other the stored feature representation. Estimating total savings requires adding the component sizes, since the two compression ratios apply to separate objects."]]),
      t(...[["用文件实测验证权重量化收益","将 FP32 适配器换成动态 INT8 版本，文件大小从 2.006 MiB 降到 0.507 MiB，缩小 74.7%。这一结果只计算适配器。未量化的主干仍占用相同空间，运行时内存和推理速度还需要独立测量。"],["The storage impact of quantization","Dynamic INT8 quantization reduced the adapter file from 2.006 MiB to 0.507 MiB, a 74.7% reduction. That percentage applies to the adapter alone. The backbone occupies the same space as before, and runtime memory and inference speed require independent measurements."]]),
      t(...[["连同共享码本估算向量压缩比","乘积量化把每个 512 维向量拆成 8 段，每段保存一个码本编号。编码与共享码本合计约 1.204 MiB，原始向量为 180.252 MiB，估算存储量降至约 1/150。近似编码对检索排名的影响还需另行评估。"],["Counting the codes and the codebooks","Product quantization splits each 512-dimensional vector into eight segments and stores a code for each one. The codes and shared codebooks together require an estimated 1.204 MiB, down from 180.252 MiB for the original vectors. The ranking impact of this approximation needs a separate retrieval test."]]),
      t(...[["在目标 CPU 上定位推理开销","固定硬件和计时范围，单独测量适配器调用。FP32 每次耗时 0.0474 ms，INT8 为 0.1605 ms，后者约为前者的 3.39 倍。这个计时区间不含图像编码与检索，不能直接推算整次查询的等待时间。"],["A smaller file with a higher CPU cost","On the same CPU, one adapter call took 0.0474 ms in FP32 and 0.1605 ms in INT8. The quantized version took about 3.39 times as long. Timing the adapter in isolation excludes image encoding and vector search, both of which contribute to user-visible latency."]]),
      t(...[["按部署瓶颈重新比较精度方案","以安装空间为约束，INT8 的 0.507 MiB 文件更有优势。以这台 CPU 上的适配器耗时为约束，FP32 更快。若验收目标是查询响应时间，就要把图像编码、适配器和检索放在同一条请求路径上计时。"],["Choosing a format for a specific constraint","At 0.507 MiB, INT8 is preferable for a tight disk budget. FP32 completes an adapter call faster on this CPU. If the acceptance criterion is query latency, the benchmark needs to cover the entire request, from image encoding through adaptation to vector search."]])
    ]},
    alignment: {compare:t(...["纳入迟到数据","Include late data"]), steps:[
      t(...[["区分观测发生时间与结果可用时间","同一条化验记录涉及两个业务时刻。采样时间决定这份数据对应的工况，报告可用时间决定哪些预测可以使用它。本例中，09:00 的样品到 11:00 才有结果，两个时刻之间的两小时延迟需要完整保留。"],["Two timestamps serve different decisions","The sampling time links a lab value to operating conditions. The availability time determines which forecasts may use it. A sample collected at 09:00 and reported at 11:00 carries a two-hour delay that has to survive any subsequent join or aggregation."]]),
      t(...[["在聚合之前标记采样异常","对照每台仪表的采样周期检查记录，09:30 出现重复读数，10:30 留下缺口。两种异常都会改变窗口内的样本分布。保留原值并标记位置，后续可以复查某个滚动均值是否受到重复计数或缺测的影响。"],["Detecting defects before aggregation","Checking the readings against each instrument’s schedule reveals a duplicate at 09:30 and a gap at 10:30. Both can change the distribution of samples in a window. Retaining the readings with quality flags makes it possible to examine their effect on any rolling statistic."]]),
      t(...[["按原始时间戳对齐多频信号","仪表 A 每 15 分钟采集一次，B 每 30 分钟采集一次。将两路观测放在同一时间轴上，保留各自的实际采样点，再依据报告可用时间引入化验数据。这样既能关联同一工况，也能复原各数据源的到达顺序。"],["Aligning streams at different rates","Instrument A samples every 15 minutes and B every 30. I place both streams on a common timeline while retaining their original observation times. Adding the lab value according to its availability preserves the order in which each source could inform a forecast."]]),
      t(...[["用预测时点截断输入，排查时间泄漏","回放历史预测时，对每个数据源应用相同的可用时间上限。10:00 的输入只能包含当时已收到的仪表数据。若按采样时间关联化验结果，模型就会提前一小时看到报告，离线表现可能因此偏高。"],["Replaying a forecast without future data","The replay applies the same availability cutoff to every source. At 10:00 only instrument readings already received can enter the forecast. A join based on sampling time alone would expose the lab result an hour early and could inflate the apparent accuracy of the backtest."]]),
      t(...[["验证迟报数据的生效范围","推进至 11:00，化验结果进入可用数据。此时重新计算 10:00 的特征，结果应与报告到达前一致。用两个时点做对照，可以检查迟报或补录是否意外改变了历史预测使用的输入。"],["A late report and an unchanged past","The 11:00 forecast can now use the lab result. Recomputing the 10:00 features should still reproduce the values available before the report arrived. Comparing both cutoffs tests whether a new report or a manual correction has inadvertently changed historical inputs."]])
    ]},
    forecast: {compare:t(...["回看预测时点","Forecast only"]), steps:[
      t(...[["按目标时间划分训练与验证样本","滑动窗口可能跨过训练集与验证集的时间边界。划分时先留出连续的验证时段，再逐个检查训练样本的最后一个预测目标。即使输入全部来自历史，一旦目标落入验证段，训练过程就会提前看到验证结果。"],["Splitting windows by target time","A sliding window can straddle the training and validation periods. After reserving a continuous interval for validation, I check the last target in each training example. A window with entirely historical inputs can still leak information if one of its targets falls inside the held-out interval."]]),
      t(...[["用历史窗口刻画工艺响应延迟","选定预测起点后，从可用的多路读数计算滞后特征和滚动统计量。前者保留过去各时刻的信号，后者刻画近期水平与波动。预测起点每推进一步，特征窗口随之更新，回测只使用当时具备的信息。"],["Representing process delays in the inputs","Lagged readings preserve the timing of individual signals. Rolling statistics summarize their recent level and variability. At each forecast origin, I recompute both from the observations available in the lookback window, keeping the backtest consistent with the inputs available during live inference."]]),
      t(...[["按预测起点保存完整的多步轨迹","从同一起点预测未来八步，曲线在第 5 步达到峰值。保存整条轨迹及其起点，实测值返回后就能逐个预测步长计算误差，分别比较峰值高度和出现时刻，避免不同提前量的预测混在一起。"],["Keeping each forecast tied to its origin","The eight-step forecast peaks at step five. Storing the complete trajectory with its origin makes it possible to score each horizon once observations arrive. Peak height and timing can then be assessed independently, without mixing forecasts made at different lead times."]]),
      t(...[["从平均误差中分离转折滞后","叠加实测曲线，信号在第 3 步见顶，预测峰值却出现在第 5 步。这两步内，现场读数已经下降，预测趋势仍在上升。对于依赖提前调节的操作，方向判断错误的持续时间也需要单独评估。"],["Isolating a two-step delay at the peak","The measured signal peaks at step three, two steps before the forecast. During that interval the signal falls while the prediction still rises. For an operator who must act in advance, the duration of that directional error can matter as much as the average deviation."]]),
      t(...[["检验趋势延续是否造成系统性偏差","隐藏后续实测值，预测曲线延续了起点前的上升趋势。要区分偶发偏差和系统性滞后，可以在相似工况下对齐多个转折事件，统计峰值时间差，再检查这些时段的输入延迟和缺测情况。"],["Testing whether the delay recurs","With later observations hidden, the forecast extends the recent rise. To distinguish an isolated miss from systematic lag, I would align turning points under comparable conditions, measure the distribution of peak delays and inspect the same periods for late or missing sensor readings."]])
    ]},
    decisions: {compare:t(...["收紧风险约束","Tighten the limit"]), steps:[
      t(...[["将调节成本与质量风险分别建模","在相同工况下比较六种调节方案。横轴记录调节成本，纵轴记录质量风险。保留两个独立目标，就能判断哪些方案可以同时改善两项指标，哪些方案必须付出更高成本才能进一步降低风险。"],["Keeping cost and quality risk separate","Six candidate adjustments face the same operating conditions. The horizontal axis measures adjustment cost and the vertical axis measures quality risk. Keeping the objectives separate reveals where both can improve together and where reducing risk requires a more expensive adjustment."]]),
      t(...[["用硬约束界定可行域","将风险上限设为必须满足的质量要求。A、B 成本较低却都超限，剩余四个可行解中 C 最便宜。比较 C 的风险与上限之差，可以估计它还能承受多少额外风险，再决定如何设置扰动试验。"],["The risk limit defines the feasible set","A and B cost less but breach the quality risk limit. Among the four feasible options, C has the lowest adjustment cost. The gap between its estimated risk and the limit measures the margin available before a change in operating conditions makes it infeasible."]]),
      t(...[["扰动仿真检验方案的鲁棒性","固定质量约束，改变仿真中的运行条件，跟踪每个候选方案在扰动前后的风险变化。C 从达标变为超限。只按初始工况求得的最低成本解，在这次扰动下已经无法满足质量要求。"],["Stress-testing the least-cost option","Holding the quality constraint fixed, I vary the simulated operating conditions and track how each candidate’s risk changes. C crosses the limit. The option that minimized cost under the initial conditions would fail the quality requirement under this simulated disturbance."]]),
      t(...[["在扰动后的可行域内重新寻优","扰动后，D、E、F 仍满足质量要求，其中 D 的调节成本最低。选择结果取决于当前约束和扰动范围。要判断它能否适应更广的运行条件，还需在其他工况下检查风险余量和成本排序。"],["Recomputing the least-cost feasible choice","D, E and F still satisfy the quality constraint after the disturbance. D costs the least of the three. Its advantage is conditional on this limit and this scenario. Extending that conclusion to other operating regimes requires checking feasibility margins and costs again."]]),
      t(...[["量化质量约束收紧后的成本变化","保持扰动条件不变，只下调风险上限，使 D、E 也超出可行范围，仅 F 仍达标。F 与 D 在成本轴上的距离给出了这一组候选方案中，满足更严格质量要求必须增加的调节成本。"],["The incremental cost of a tighter limit","Under the same disturbance, a stricter risk limit eliminates D and E. Only F remains feasible. The horizontal distance between F and D measures the extra adjustment cost of meeting the tighter quality requirement within this set of candidate plans."]])
    ]},
    assembly: {compare:t(...["切换到过盈工况","Test interference"]), steps:[
      t(...[["用装配约束确定配合基准","分解视图把零件沿共同轴线展开，便于辨认影响配合的两个圆柱面。轴外径和套筒孔径都为 24 mm，按公称尺寸计算，配合面恰好重合。若要求轴能自由滑动，就需要为径向间隙留出空间。"],["Identifying the surfaces that govern fit","An exploded view separates the parts along their shared axis and exposes the two cylindrical mating surfaces. Both the shaft and the bore have a nominal diameter of 24 mm. Their surfaces coincide at those dimensions, leaving no nominal clearance for sliding."]]),
      t(...[["固定装配基准，验证参数联动","模型保持轴径和同轴约束不变，只把套筒孔径从 24 mm 调整到 26 mm。几何更新后，对照轴线位置和配合面，可以确认间隙变化来自孔径参数，排除零件移动或装配约束失效的影响。"],["Isolating the effect of a dimension change","The shaft diameter and concentric constraint stay fixed while the bore increases from 24 to 26 mm. Checking the axis and mating surfaces after regeneration distinguishes the intended change in clearance from an unintended shift in part position or a broken assembly constraint."]]),
      t(...[["从剖面核验径向间隙与公差边界","同轴条件下，径向间隙等于孔径与轴径之差的一半。26 mm 的孔与 24 mm 的轴形成 1 mm 的单侧公称间隙。进一步判断实物装配时，还需用允许的最小孔径和最大轴径复核最小间隙。"],["From nominal geometry to tolerance limits","For concentric parts, radial clearance is half the difference between bore and shaft diameters. A 26 mm bore around a 24 mm shaft gives 1 mm per side. Assessing the minimum manufactured clearance requires the smallest permitted bore and the largest permitted shaft."]]),
      t(...[["跨视图复核设计变更的一致性","将同一修订版的端视图、A–A 剖面和模型尺寸放在一起复核。孔径应更新为 26 mm，轴径仍为 24 mm，剖面与计算所得的间隙一致。这样既能检查变更是否传递到图纸，也能发现被意外改动的关联尺寸。"],["Checking the revision across views","The end view, section A–A and model should agree on a 26 mm bore, a 24 mm shaft and the calculated clearance. Reviewing both changed and unchanged dimensions under one revision catches stale drawing annotations as well as unintended edits to related parts."]]),
      t(...[["以干涉量判断变更是否可接受","将孔径缩小到 22 mm，24 mm 的轴与套筒形成 1 mm 的径向过盈。两件零件仍满足同轴约束，配合状态却已改变。若设计目标是自由滑动，这次变更即使能正常生成几何，也无法通过装配复核。"],["Detecting interference after regeneration","Reducing the bore to 22 mm creates 1 mm of radial interference with the 24 mm shaft. Both parts remain concentric and their geometry regenerates successfully. An assembly intended to slide freely would still fail this mechanical fit review."]])
    ]},
    graphics: {compare:t(...["评估顶部检修空间","Check headroom"]), steps:[
      t(...[["从总体布局界定空间检查范围","评审既要考虑人员和工具的通行路径，也要考虑检修时部件拆出的完整行程。三台设备之间形成两条通道，屋顶和立柱遮挡了部分边界。先确定需要比较的设备和结构，才能选择合适的测量视图。"],["Defining the space an operation requires","A layout review covers both everyday access and the path a component takes during removal. Three machines form two aisles, with the roof and columns obscuring some boundaries. Identifying the equipment and structures that constrain each operation determines which views will support a useful measurement."]]),
      t(...[["按图层隔离设备，保留空间基准","隐藏屋顶和围护结构后，设备坐标、朝向和相对位置保持不变。两条通道的边界和中间机组的高度差随之显现。后续从整体布局切换到局部剖面，仍可沿用同一套空间基准核对净距。"],["Isolating equipment in a shared coordinate system","Hiding the roof and enclosure layers exposes both aisles and the height of the middle unit. The machines keep their coordinates, orientations and relative positions. A local section and the overall view can therefore be checked against the same spatial reference."]]),
      t(...[["用同一剖切面消除视角偏差","透视图中，相同宽度的间隙会随观察距离改变视觉大小。在俯视图中选取穿过三台设备的 A–A 剖切线，沿同一位置提取横截面。两侧净距由此可以在相同的纵向位置上直接比较。"],["Comparing both aisles in one section","Perspective can make two equally wide gaps look different at different distances from the camera. A cutting line through all three machines in plan view defines section A–A. The section compares both clear widths at the same position along the aisles."]]),
      t(...[["沿通行路径核查局部瓶颈","A–A 剖面显示左侧净宽更小。将这一位置的净距与人员、工具和待拆部件所需的通行空间比较，再沿整条路线检查其他收窄位置。局部测量能定位需要复核的区域，整条路径的最小净宽才决定通行能力。"],["Finding the limiting clearance along a route","The left aisle is narrower at A–A. This section identifies a location to check against the width required by people, tools and removed parts. Other points along the route may narrow further. The minimum clearance along the complete path determines whether the load can pass."]]),
      t(...[["将维护动作纳入垂直净空分析","在同一 A–A 剖面恢复屋顶，中间机组上方的净空最小。若检修要求向上拆出部件，还需将拆卸过程所需的最大高度与这段净空比较。通道宽度和垂直行程可能分别限制同一次维护操作。"],["Checking the vertical removal path","Restoring the roof reveals the least headroom above the middle unit. A part removed vertically needs room for its entire lift. Comparing the maximum required height with the available space checks a second constraint on the same maintenance operation, independent of aisle width."]])
    ]},
    systems: {compare:t(...["退回复核申请","Return request"]), steps:[
      t(...[["从批记录追溯原始观测","批记录中的一个数值需要能追溯到对应设备、采集时刻和生产批次。本例中，09:00 的仪表与设备日志均记录 68。先锁定同一次观测，后续才能区分设备读数发生变化和记录在填报过程中发生偏差。"],["Linking a batch entry to its source","Each batch value needs a traceable connection to the equipment, collection time and production batch. Here the instrument and log both show 68 at 09:00. Matching the observation first distinguishes a change in physical conditions from a discrepancy introduced during entry."]]),
      t(...[["跨系统比对定位已签记录差异","同一次采集在设备日志中为 68，在已签批记录中却为 86。确认设备和时间一致后，排查范围缩小到填报环节。由于原记录已有签字，后续需要沿正式更正流程处理，保留原值以及当时的签核记录。"],["Reconciling a signed record with the log","The log shows 68 and the signed batch entry shows 86 for the same observation. Matching equipment and time narrows the investigation to data entry. The original signature still belongs to the original value, so any correction needs a separate review history."]]),
      t(...[["将拟议变更与当前生效值分开管理","操作员确认录入时颠倒了两位数字，提交从 86 改为 68 的申请并注明原因。受影响的记录重新进入复核流程。此时复核人可以对照原值、拟改值与设备日志，申请本身不会提前改变生效数据。"],["Separating proposed and effective values","The operator confirms a transposition and requests a change from 86 to 68, recording the reason. The affected entry returns for review. The reviewer can compare the proposed value with the signed value and equipment log while the existing record remains in effect."]]),
      t(...[["签核生效后保留完整的变更历史","复核人核对原始观测并签字，68 才成为生效值。历史记录仍保留 86、填报差异的原因和两次签字分别对应的内容。下一班人员既能查到当前结果，也能还原这次变更的依据与审批顺序。"],["Applying the correction with its history intact","The reviewer verifies the source observation and signs the correction. Only then does 68 take effect. The history retains 86, the reason for the change and the entry covered by each signature. The next shift can reconstruct the evidence and sequence of approvals."]]),
      t(...[["用退回路径验证审批权限边界","如果复核人认为依据不足并退回更正申请，生效值仍为 86，拟改值 68 留在申请中。对照批准和退回两种结果，可以验证只有获准的变更会更新业务记录，未获批准的申请也有完整轨迹可查。"],["Testing the authorization boundary","Returning the request for insufficient evidence leaves 86 in effect and 68 on the request. Comparing both review outcomes checks that only an authorized change can update the business record and that an unsuccessful request still leaves a complete history."]])
    ]},
    integration: {compare:t(...["检查应答缺失","No reply"]), steps:[
      t(...[["按事件顺序拆分端到端响应时间","现场读数未按预期变化时，先根据接口记录对齐指令、应答和传感器反馈的时间基准。以指令发出为零点，分别测量通信往返耗时与应答后到信号变化的间隔，判断偏差最早出现在哪一段。"],["Breaking down end-to-end response time","When a reading fails to change as expected, I align the command, acknowledgment and sensor feedback on one clock. Taking transmission as time zero separates the communication round trip from the interval before the first measured change and identifies where the discrepancy begins."]]),
      t(...[["从通信应答区分接收与执行状态","第 1 秒收到设备应答，说明指令已送达，此时传感器读数仍保持原值。接收确认、动作完成和工艺信号变化是三个不同的事件。判断等待是否异常，还需要与正常工况下的响应时序对照。"],["Distinguishing receipt from execution","An acknowledgment arrives at one second while the sensor reading stays flat. It confirms receipt of the command. Completion of the action and a measurable change in the process are separate events. The expected response sequence determines whether the interval warrants investigation."]]),
      t(...[["用模拟回放建立响应基准","本地模拟器按原顺序重放操作，分别显示设备应答和延迟响应。第 1 秒收到应答，第 4 秒读数开始上升，相隔 3 秒。将两个时刻分别保留，现场复测时就能独立比较通信和工艺响应。"],["Establishing a reference in simulation","The local simulator replays the original sequence and shows the acknowledgment separately from the delayed sensor response. The reply arrives at one second and the signal rises at four seconds. Keeping both timestamps allows an independent field comparison of the round trip and the three-second response lag."]]),
      t(...[["按相同触发条件验证现场响应","将现场与模拟曲线按指令发送时刻对齐，两条曲线均在第 4 秒开始上升，响应起点符合本次复测预期。若验收还涉及变化幅度和稳定时间，需分别核对这些指标，避免仅凭起点一致就判定整段响应合格。"],["Verifying the field response against the replay","The field and simulation traces both begin rising four seconds after the command. Their onset times agree for this test. If acceptance also depends on response magnitude or settling time, each requires a separate comparison across the remainder of the traces."]]),
      t(...[["沿双端日志定位消息中断位置","既无设备应答也无传感器变化时，发送端无法独立判断是指令未送达，还是返回的应答丢失。沿应用与设备两端的日志逐项核对收发事件，定位最后一条可确认的记录，再决定下一步的复现条件。"],["Locating the last confirmed message","With no acknowledgment and no sensor change, the sender alone cannot distinguish a lost command from a lost reply. Comparing events in the application and device logs identifies the last confirmed transmission or receipt and determines which part of the exchange to reproduce."]])
    ]},
    transfer: {compare:t(...["模拟文件等长损坏","Test corruption"]), steps:[
      t(...[["以接收端写入状态确定恢复依据","连接中断时，发送端交给 TCP 的数据可能仍在途中，也可能已到达接收端但尚未写入文件。图中将 12 KiB 文件按每块 1 KiB 展示。接收端已连续写入前 5 KiB，这一段才是应用恢复时可沿用的数据。"],["Choosing the source of truth for recovery","When a connection drops, bytes handed to TCP may still be in flight or waiting to be written at the destination. The example divides a 12 KiB file into 1 KiB blocks. The receiver confirms a contiguous 5 KiB prefix that the application can retain on reconnect."]]),
      t(...[["将断点转换为可复核的字节偏移量","重连时，接收端确认已经写入的连续长度为 5,120 字节。发送端从源文件偏移量 5,120 处继续读取，接收端从同一位置继续写入。双方对下一字节位置达成一致，续传才不会跳过未保存的数据。"],["Agreeing on the next byte","On reconnect, the receiver confirms a contiguous length of 5,120 bytes. The sender seeks to offset 5,120 in the source and the receiver continues at the corresponding position in the destination. Agreeing on the next byte prevents recovery from skipping data that never reached the file."]]),
      t(...[["跨连接检查数据连续性","恢复后从第 6 块开始传输，新写入 4 KiB，累计达到 9 KiB，还剩 3 KiB。将断点两侧的字节与源文件对照，再核算累计长度，可以识别重连时重复写入或遗漏数据的边界错误。"],["Checking continuity across connections","The transfer resumes at block six. Another 4 KiB bring the saved total to 9 KiB, leaving 3 KiB outstanding. Comparing the bytes around the boundary with the source and checking the accumulated length can expose a repeated or missing segment after reconnection."]]),
      t(...[["把传输结束与文件验收分开","接收完 12 块后，先核对文件长度是否为 12 KiB，再验证目标内容与源文件一致。中断恢复和一次传完的任务采用相同的完成条件。即使进度已达终点，内容仍需通过校验才能确认成功。"],["Verifying the completed file","After the receiver writes all twelve blocks, it checks the expected 12 KiB length and verifies the contents against the source. A resumed transfer and an uninterrupted one have the same completion criteria. Reaching the expected byte count satisfies only the first check."]]),
      t(...[["用等长错误样本验证完整性检查","在保持文件长度不变的条件下，单独改变第 9 块的内容。接收端仍得到 12 KiB，长度检查会通过，内容校验却应报告不一致。这个对照能够检验服务是否会把损坏的文件误记为传输成功。"],["Detecting corruption at the expected length","Changing the contents of block nine preserves the 12 KiB file length. The size check passes, but the contents differ from the source. This controlled failure tests whether the service can reject a damaged result even when the progress counter reaches its expected total."]])
    ]},
    deployment: {compare:t(...["验证依赖缺失","Omit a library"]), steps:[
      t(...[["从运行环境识别交付风险","部署前将目标主机的硬件配置、运行环境与软件依赖逐项比对。现场无法从外网补装文件，已有组件、缺失组件和版本冲突需要提前区分，才能确定随包交付的范围和必须在安装前解决的问题。"],["Identifying deployment risks before installation","I compare the target host’s hardware and runtime with the application requirements. The site cannot download missing files from the internet. Distinguishing compatible components, missing libraries and version conflicts determines what to include in the package and which issues need resolving before installation."]]),
      t(...[["锁定跨组件版本，建立安装基准","应用、模型、检索索引和运行库分别记录交付版本，随离线包提供清单。安装时据此核对实际环境，升级或迁移后也能比较前后两份清单，把行为变化追溯到具体组件及其版本差异。"],["A reproducible installation baseline","The offline package records the application build, model, retrieval index and library versions in one manifest. I check the installed environment against it. Comparing manifests across an upgrade or migration identifies which components changed and where to investigate a difference in behavior."]]),
      t(...[["用相同业务流程验证中断恢复","现场安装后先核对各组件版本，与用户完成一次关键业务操作，记录输入和预期结果。模拟服务中断并恢复，再按相同步骤重复操作，检查依赖加载、服务初始化和业务结果是否与中断前一致。"],["Verifying recovery through a real workflow","After checking the installed versions, I run a core workflow with users and record the inputs and expected outcome. We interrupt and restart the service, then repeat the operation. The comparison checks dependency loading, service initialization and the result the user actually receives."]]),
      t(...[["让维护团队独立复现验收结果","交接材料记录现场实际版本、验收结果和遗留问题，为待复测项保留复现条件、操作步骤与最近一次验证结果。维护团队在升级或迁移后，可以沿用相同用例判断关键功能是否受到影响。"],["Giving maintainers a repeatable acceptance test","The handover captures the versions in use, acceptance results and open issues. For anything awaiting verification, it records the preconditions, reproduction steps and latest outcome. Maintainers can reuse those cases after a migration or upgrade to determine which workflows have changed."]]),
      t(...[["依赖修复后重新确认验收范围","清单比对发现运行库缺失。现场从离线包补装匹配版本并复核配置，再重新执行核心功能和中断恢复测试。更新后的环境、复测过程与结果一并归档，确保维护人员拿到的记录对应最终交付版本。"],["Retesting a corrected environment","The manifest check identifies a missing runtime library. Installing the matching version from the offline package changes the environment under test. After checking the configuration, I repeat the workflow and recovery tests and record the results against the versions actually handed over."]])
    ]},
    immersive: {compare:t(...["验证无效放置","Test missed drop"]), steps:[
      t(...[["将输入事件绑定到命中对象","在包含多个可交互物体的场景中，射线命中决定当前目标，扳机事件触发抓取。蓝色方块被选中后，另一块材料应留在原位。对照两个对象的响应，可以检验输入是否只改变了预期目标的状态。"],["Routing input to the selected object","In a scene with several interactive objects, the controller ray identifies the target and the trigger initiates the grab. The blue block is selected while the other material stays on the bench. Comparing both responses checks whether the input changes only the intended object."]]),
      t(...[["以相对位姿检验坐标变换","抓取后保持手柄朝向不变并向右平移，物体应等距移动，抓取点相对手柄的位置保持稳定。如果出现偏移，可以沿手柄位姿、抓取点和物体在场景中的坐标逐段核对，定位误差从哪一次变换开始。"],["Checking the transform at the grip point","With controller orientation fixed, a translation to the right should move the block by the same distance while preserving the grip offset. If the block drifts, comparing the controller pose, grab point and object coordinates reveals where the spatial discrepancy first appears."]]),
      t(...[["对照头显画面与实际交互区域","头显视角决定使用者如何判断落点，场景中的有效区域决定放置能否触发合成。将悬在台面上方的方块、另一块材料和有效区域对照，可以排查画面看似对准、松手后却无法完成操作的原因。"],["Matching the headset view to the drop zone","The user judges placement from the headset view, while the scene evaluates release against an active region. Comparing the held block, the other material and the drop zone helps explain a failure where an apparently correct placement does not trigger crafting."]]),
      t(...[["验证渲染结果与物体状态同步","在有效区域释放方块后，两件材料应由一个可抓取的成品替代。确认成品显示后，再测试原材料是否仍能响应抓取。这样既检查画面是否更新，也能发现已经消耗的物体仍在接受输入的状态错误。"],["Keeping rendered and interactive state in sync","A valid release should replace both materials with one grabbable object. After verifying that the product appears, I check whether either consumed material still accepts a grab. The second check catches stale interaction state that a visually correct frame could conceal."]]),
      t(...[["通过失败重试检查状态恢复","在台面外松开扳机，合成条件未满足，两件材料都应保留。重新抓取方块并移入有效区域，再次释放。完整重试可以验证上一次失败是否留下错误的选中状态，或影响下一次抓取与合成。"],["Checking recovery after a missed drop","Releasing outside the bench leaves both materials available. The user should be able to select the block again, move it into the valid region and complete the operation. Repeating the whole interaction reveals whether the failed release left a stale selection or blocked the next grab."]])
    ]},
  };
}

function engineeringArt(id,n,alt,t){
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
    const bore=alt?22:n?26:24,c=alt?hot:sea;
    const bolts=(x,y,R,k,r)=>many(8,i=>{
      const a=(i+.5)*Math.PI/4,X=x+k*R*Math.cos(a),Y=y+R*Math.sin(a);
      return ring(X,Y,r*k,r,bevel,slate,.75)+ring(X+.65,Y,r*k*.65,r*.65,navy,'none');
    });
    if(n<2){
      const axle=grad('axle','2565a0 4892cd bce6ff 5298d0 165996 0c366b 153f76 4086be',true);
      const metal=grad('lip','213f5c 092a44 234768 7295aa c1d9e9',true);
      // Oblique shaft axis. The far flange and the counterbores stay registered as the bore changes.
      const tube=(x,l,r,f,g=face)=>path(`M${x} ${150-r}h${l}a${r*.44} ${r} 0 0 1 0 ${r*2}h-${l}Z`,slate,1,f)+
        line([x+1,150-r*.66],[x+l+1,150-r*.66],sun,.65)+
        ring(x,150,r*.44,r,g,slate,1.05);
      const collar=(x,r)=>path(`M${x} ${150-r}a${r*.44} ${r} 0 0 1 0 ${2*r}`,slate,.95)+
        path(`M${x+2} ${150-r}a${r*.44} ${r} 0 0 1 0 ${2*r}`,sun,.8);
      const hole=bore*2;
      const shaft=tube(57,136,48,axle,face)+collar(178,48)+collar(76,48)+
        tube(54,5,46,steel,face)+many(5,i=>ring(54,150,7+i*3.2,16+i*7.2,'none','#7196af',.52))+
        ring(54,150,4.2,9,bevel,slate,.7)+ring(55,150,2,6,navy,'none');
      const hub=tube(421,14,68,edge)+tube(333,90,64,steel)+many(3,i=>collar(400+i*6,64))+
        tube(323,23,72,edge)+tube(300,31,94,steel)+collar(326,94)+
        ring(300,150,40,91.5,'none',sun,1.4)+ring(300,150,38.8,88,'none','#7095ab',.8)+
        ring(300,150,29.5,67,'none',slate,.8)+bolts(300,150,78,.44,5.9)+
        tube(294,6,61,steel)+ring(294,150,25.8,58.7,'none',sun,1)+
        ring(294,150,hole*.44,hole,metal,slate,1.25)+
        ring(294,150,hole*.44,hole,'none',sea,2.15)+
        (n?`<ellipse cx="294" cy="150" rx="21.12" ry="48" fill="none" stroke="${sun}" stroke-dasharray="3 4"/>`:'');
      const view=group('transform="rotate(-12 260 150)"',hub+shaft);
      const lip=Math.round(294+hole*.208),lipY=Math.round(143+hole*.978);
      return finish(view+
        path('M20 201L500 99',sub,1,'none',axis)+
        signal('M204 162L269 148',blue,1.9)+path('M258 145L269 148 260 155',blue,2)+
        leader('M116 132L94 89H37',116,132,blue)+label(35,79,t('轴','Shaft')+'  Ø24 mm',ink,'start',17)+
        leader(`M${lip} ${lipY}L361 238H479`,lip,lipY,sea)+
        label(481,261,t('孔','Bore')+(n?'  Ø24 → Ø26':'  Ø24')+' mm',sea,'end',17)+
        (n?signal('M305.4 193.8A22.88 52 -12 0 0 283.8 92.2',sea,2.4):''));
    }
    const x=125,y=149,R=94,s=48,h=bore*2;
    const flange=dot(x,y,R,face,slate,1.35)+dot(x,y,R-3,'none',sun,1.4)+
      dot(x,y,88,'none','#7493ae',.9)+bolts(x,y,78,1,6.1)+
      dot(x,y,65,steel,slate)+dot(x,y,61,face,slate)+dot(x,y,57,'none',sun,1.2)+
      dot(x,y,Math.max(h,s),alt?'#fc9245':wash,c,1.25)+
      dot(x,y,Math.min(h,s),cobalt,c,1.2)+dot(x,y,Math.min(h,s)-3,'none','#bee9ff',.8)+
      dot(x,y,9,bevel,navy,.8)+dot(x,y,4.5,navy)+
      path('M19 149H231M125 45V253',sub,.9,'none',axis);
    const hatch=(X,Y,W,H)=>rect(X,Y,W,H,face)+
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
        rect(257,101,209,96,cobalt,slate,2)+rect(260,104,203,90,'none',sun,1,.8)+
        path('M245 149H493',sub,1,'none',axis)+
        signal('M274 97H450',sea,2)+signal('M274 201H450',sea,2)+vdim(482,97,201,sea)+
        leader('M89 186L49 231V254',89,186,sea)+label(40,277,t('孔','Bore')+'  Ø26 mm',sea,'start')+
        leader('M383 193L403 235V254',383,193,blue)+label(402,277,t('轴','Shaft')+'  Ø24 mm',blue));
    }
    // Local radial detail, with a physical overlap replacing the air gap on interference.
    const boreY=alt?170:124,shaftY=alt?124:170;
    return finish(flange+
      ring(125,alt?103:99,16,16,'none',c,2)+path(`M136 ${alt?91:87}L276 52M141 ${alt?106:102}L276 237`,c,1,'none',dash)+
      label(381,32,t('径向剖面','Radial detail'),sub)+
      hatch(276,52,210,boreY-52)+rect(276,shaftY,210,237-shaftY,cobalt)+
      rect(276,124,210,46,alt?'#ffb268':wash,c,0,1.25)+
      signal(`M276 ${boreY}H486`,c,2)+signal(`M276 ${shaftY}H486`,c,2)+vdim(296,124,170,alt?'#72350b':sea)+
      rect(332,72,98,29,paper,'none',2)+label(381,92,t('孔','Bore')+'  Ø'+bore,ink)+
      `<text x="381" y="210" font-size="16" font-weight="560" text-anchor="middle" fill="${sun}">${t('轴','Shaft')}  Ø24</text>`+
      `<text x="389" y="154" text-anchor="middle" font-size="19" font-weight="650" fill="${alt?'#65380b':sea}">1 mm</text>`+
      label(125,276,alt?t('过盈配合','Interference fit'):t('间隙配合','Clearance fit'),c)+
      label(381,276,`(${bore} − 24) / 2 = ${alt?'−':''}1 mm`,ink));
  }

  if(id==='graphics'){
    // A shared world model drives the oblique view, reflected plan and section.
    const units=[[30,86,69],[145,78,116],[284,55,83]];
    const aisles=[[116,145],[223,284]],lanes=[hot,sea];
    const q=(x,d,z=0)=>[34+x+.64*d,218+.12*x-.32*d-z];
    const quad=(x1,x2,d1,d2,z,f,c,w)=>shape([q(x1,d1,z),q(x2,d1,z),q(x2,d2,z),q(x1,d2,z)],f,c,w);
    const project=x=>42+1.22*x;
    const bright=grad('vessel','375775 6c8ba4 c1d5df f1f9ff 8ba8be 55738f 24445e');
    const enamel=grad('enamel','0f3e76 1d649d 2f9ddd 7bc3ec 2985c2 145186 0c3862');
    const fan=(x,y,r)=>dot(x,y,r,edge)+dot(x,y,r*.87,navy,'#96b8cf',1)+
      many(9,k=>group(`transform="rotate(${40*k} ${x} ${y})"`,path(`M${x} ${y}q-10-10-4-15l6 4Z`,'none',0,'#a5c1d3')))+dot(x,y,4,steel);
    function machine(i,ax){
      const [,w,H]=units[i];
      const casework=(x,y,W,h,d,f=face)=>{
        const a=ax ? .64*d : 0,b=-a*.62;
        return (ax?
          shape([[x,y],[x+a,y+b],[x+W+a,y+b],[x+W,y]],'#d9e8f0',slate,.85)+
          shape([[x+W,y],[x+W+a,y+b],[x+W+a,y+h+b],[x+W,y+h]],'#587895',slate,.85):'')+
          rect(x,y,W,h,f,slate,.5,.9);
      };
      let art=casework(0,-8,w,8,88,edge)+many(2,j=>rect(4+(w-14)*j,-4,10,4,steel));
      if(i===0){
        art+=casework(2,-64,w-4,56,84)+casework(7,-69,35,5,24,edge)+
          rect(7,-59,45,45,'#7797af',slate,2)+fan(29.5,-36.5,19)+
          many(4,j=>dot(10+39*(j%2),-56+39*(j>>1),1.3,sun,slate,.7))+
          rect(56,-59,23,45,slate,navy,1)+many(10,j=>rect(58,-56+4*j,19,1.75,'#b5cbd9','none'))+
          (ax?many(6,j=>path(`M${89+j*8} ${-58-j*4.96}v38`,'#98aebf',.9)):'');
      }else if(i===1){
        if(ax)art+=many(2,j=>casework(4+j*55,-93,6,85,48,edge));
        const pipe='M19 -96v-11q0-6 6-6H53q6 0 6 6v11';
        art+=path(pipe,navy,6)+path(pipe,'#bccfdf',3.7)+rect(35,-116,8,6,cobalt)+
          many(2,j=>{
            const X=19+j*40;
            return rect(X-11,-22,22,14,edge,navy,1)+rect(X-8,-20,16,10,bright)+
              rect(X-16,-105,32,88,j?bright:enamel,navy,15)+
              many(2,k=>rect(X-17,-85+k*47,34,4,bright,slate,1,.7))+
              line([X-6,-96],[X-6,-89],sun,1)+dot(X,-63,7,edge)+dot(X,-63,5,sun,slate,.65)+
              line([X,-63],[X+2,-66],navy,1.15)+dot(X,-63,.9,navy);
          })+path('M19-29v13h40v-13',navy,4)+path('M19-29v13h40v-13','#b4ccdd',2);
      }else{
        art+=casework(2,-83,w-4,75,84)+rect(7,-78,41,64,'none','#7593aa',1,.85)+
          rect(11,-74,33,22,edge,navy,1)+path('M14-61h4l3-8 5 11 3-7 4 4h7','#9be9ef',1.2)+
          many(3,j=>dot(16+j*11,-46,2.5,['#87e5c8','#f9c16d',sun][j],navy,.7))+
          many(5,j=>rect(14,-38+4.5*j,27,2.1,'#4a6881','none'));
      }
      return art;
    }
    if(n<2){
      const floor=quad(0,352,0,156,-5,edge)+quad(0,352,0,156,0,pale)+
        many(10,i=>line(q(16+35*i,0),q(16+35*i,156),hair,.85))+
        many(5,i=>line(q(0,22+i*30),q(352,22+i*30),hair,.85));
      const aisles3=aisles.map(([x,X],i)=>
        quad(x,X,6,150,.25,i?wash:paper,lanes[i],1)+
        many(2,k=>many(8,j=>quad((k?X-5:x),(k?X:x+5),9+17*j,17+17*j,.5,lanes[i],'none',0)))+
        signal('M'+point(q((x+X)/2,8))+'L'+point(q((x+X)/2,147)),lanes[i],1.55,dash)
      ).join('');
      const bay=(x,d,s)=>group(`transform="translate(${point(q(x,d))}) skewY(6.84277)"`,s);
      const rear=bay(0,156,rect(0,-137,352,137,face)+
        many(16,i=>rect(3+21.8*i,-119,18,26,'#698faf',slate,0,.6))+
        many(4,i=>rect(114*i,-137,7,137,steel))+
        path('M0-91H352M0-122H352',slate,2));
      const scene=[2,1,0].map(i=>bay(units[i][0],32,machine(i,true))).join('');
      const shell=bay(0,0,
        many(4,i=>rect(114*i,-137,8,137,bright,navy,0,.8)+rect(114*i-2,-7,12,7,edge)+
          (i<3?path(`M${114*i+5}-96l34-41h41l34 41`,slate,4)+path(`M${114*i+5}-96l34-41h41l34 41`,'#bcced9',2):''))+
        rect(0,-145,352,10,edge)+rect(0,-143,352,2,'#b6cfdb','none'))+
        shape([q(352,0),q(352,156),q(352,156,145),q(352,0,145)],'#547996')+
        many(11,i=>line(q(352,7+14*i),q(352,7+14*i,144),'#a1bdce',.8))+
        many(6,i=>shape([q(352,3+25*i,88),q(352,24+25*i,88),q(352,24+25*i,116),q(352,3+25*i,116)],'#a8d4f1',navy,.8))+
        quad(0,352,0,156,145,face)+
        many(27,i=>line(q(4+i*13,0,145),q(4+i*13,156,145),'#6d91a7',.8)+line(q(5.5+i*13,0,145),q(5.5+i*13,156,145),sun,1))+
        many(3,i=>quad(12+115*i,103+115*i,55,85,145.3,'#769eba')+many(5,k=>line(q(16+115*i+18*k,55,145.3),q(16+115*i+18*k,85,145.3),sun,1.3)));
      if(!n)return finish(floor+rear+scene+shell+
        signal('M'+point(q(0,0,145))+'L'+point(q(0,156,145))+'L'+point(q(352,156,145))+'L'+point(q(352,0,145)),sea,1.5)+
        leader('M203 72L244 30H351',203,72,sea)+label(359,35,t('屋顶','Roof'),sea,'start')+
        leader('M152 210L129 249H89',152,210,blue)+label(41,272,t('承重柱','Columns'),ink,'start'));
      const lines=units.map(([x,w,h],i)=>{
        const [u,v]=q(x+w*.5,i===1?32:55,h);
        return leader(`M${u} ${v}V${v-30}`,u,v,blue)+label(u,v-38,'0'+(i+1),ink);
      }).join('');
      return finish(floor+aisles3+scene+lines+
        leader('M172 227L148 256H81',172,227,hot)+label(61,278,t('左侧通道','Left aisle'),hot,'start')+
        leader('M299 243L326 264H395',299,243,sea)+label(406,269,t('右通道','Right aisle'),sea,'start',15));
    }
    if(n===2){
      const plan=rect(42,44,429.44,190.32,pale)+
        many(11,i=>line([project(16+i*32),44],[project(16+i*32),234],hair,.75))+
        many(4,i=>line([42,68+46*i],[471,68+46*i],hair,.75))+
        many(2,j=>many(4,i=>rect(40+140*i,39+190*j,11,11,edge,navy,.5)))+
        aisles.map(([x,X],i)=>rect(project(x),55,(X-x)*1.22,168,i?wash:white,lanes[i],0,1)+
          dim(project(x),212,project(X),lanes[i])).join('')+
        units.map(([x,w],i)=>{
          const X=project(x),W=w*1.22;
          return rect(X,88,W,107,edge)+rect(X+3,91,W-6,101,face)+
            (i===1?many(2,j=>dot(X+23+48.8*j,141.5,20,steel)+dot(X+23+48.8*j,141.5,14,edge)+dot(X+23+48.8*j,141.5,8,cobalt))+
              rect(X+21,138,53,7,steel):i===0?fan(X+31,141,19)+
              many(7,j=>rect(X+59,104+j*11,33,7,steel)):many(7,j=>rect(X+13,104+j*11,40,7,steel)))+
            label(X+W/2,77,'0'+(i+1));
        }).join('');
      return finish(plan+path('M24 142H493',white,4)+signal('M24 142H493',blue,1.9,axis)+
        path('M24 156v-27l-4 7m4-7 4 7M493 156v-27l-4 7m4-7 4 7',blue,1.7)+
        label(24,119,'A',blue)+label(493,119,'A',blue)+label(258,272,t('俯视图','Plan view'),sub));
    }
    const base=236,limit=base-137*1.22;
    const profile=rect(42,base,429.44,12,face)+many(34,i=>line([43+12.4*i,247],[53+12.4*i,237],slate,.85))+
      units.map(([x],i)=>local(project(x),base,machine(i,false),1.22)).join('');
    const gap=aisles.map(([a,b],i)=>{
      const x=project(a),X=project(b),c=lanes[i];
      return faint(.12,rect(x,164,X-x,71,c,'none'))+
        path(`M${x} 145V236M${X} 145V236`,c,1.2,'none',dash)+dim(x,192,X,c);
    }).join('');
    const roof=rect(42,42,429.44,8,edge)+rect(42,limit-4,429.44,4,edge)+
      many(13,i=>path(`M${42+33*i} 50l16.5 13 16.5-13`,slate,2.35))+
      many(2,i=>rect(42+i*420,67,9,169,bright));
    const headroom=roof+units.map(([x,w,h],i)=>{
      const X=project(x+w/2),y=base-1.22*h,c=i===1?hot:sub;
      return path(`M${X-12} ${y}h24`,c,1.5)+vdim(X,limit,y,c);
    }).join('');
    return finish(profile+(alt?headroom+
      leader('M277 81H349l9 13',277,81,hot)+label(358,113,t('最小净空','Tightest'),hot):
      gap+leader('M201 168V111L154 79H104',201,168,hot)+label(106,68,t('最窄处','Narrower aisle'),hot)+
      leader('M352 163V125L394 97H439',352,163,sea)+label(410,86,t('右侧通道','Right aisle'),sea))+
      label(258,276,t('A–A 剖面','Section A–A'),sub));
  }

  if(id==='immersive'){
    // Keep a single grip transform and the same two materials across the world and headset views.
    const lens=grad('lens','6f95b7 325273 172d48 102942 081827 1c4568',true);
    const black=grad('black','264261 132942 091a30 08172a',true);
    const shell=grad('shell','365274 a6bbc7 f3fbff c6deed 82a2bd 436479');
    const cyan='#72ebe0';
    const prism=(x,y,w,h,d,on=false)=>{
      const z=d*.52;
      return shape([[x,y],[x+d,y-z],[x+w+d,y-z],[x+w,y]],on?'#78c2fc':face,slate,.9)+
        shape([[x+w,y],[x+w+d,y-z],[x+w+d,y-z+h],[x+w,y+h]],on?'#153e78':edge,slate,.95)+
        rect(x,y,w,h,on?cobalt:edge,slate,1)+
        path(`M${x+1} ${y+1}h${w-1}l${d-1} ${-z}`,on?'#bcf1ff':sun,1.3);
    };
    const tabs=(x,y,w,h,c)=>path(`M${x} ${y+10}v-10h10M${x+w-10} ${y}h10v10M${x+w} ${y+h-10}v10h-10M${x+10} ${y+h}h-10v-10`,c,1.9);
    const cube=(x,y)=>prism(x,y,58,58,24,true)+
      rect(x+6,y+6,46,46,'none','#9ad4ed',3,.9)+rect(x+10,y+10,38,38,'none','#164984',2,.85)+
      many(3,i=>line([x+64+i*5,y+4-i*2.6],[x+64+i*5,y+17-i*2.6],'#367fb8',2.2))+
      many(4,i=>dot(x+7+44*(i%2),y+7+44*(i>>1),1.7,sun));
    const bench=(x,y,w)=>many(2,i=>prism(x+8+(w-25)*i,y+16,19,17,9))+
      prism(x,y,w,17,40)+path(`M${x+3} ${y+4}h${w-6}`,cyan,1.25)+
      many(12,i=>line([x+9+6*i,y+10],[x+9+6*i,y+(i%4===0?16:13)],sun,.95))+
      many(3,i=>dot(x+w-14-8*i,y+10,1.8,i?slate:cyan));
    const washer=(x,y)=>ring(x+5,y+4,36,13,'#17385044','none')+
      path(`M${x-30} ${y-14}a30 12 0 0 1 60 0v14a30 12 0 0 1-60 0Z`,slate,1,shell)+
      ring(x,y-14,30,12,face,slate)+ring(x,y-14,25,10,'none',sun)+
      ring(x,y-14,17,7,edge,slate)+ring(x,y-12,13,4,'#a7c4d6',navy,.8);
    const zone=(x,y,c)=>path(`M${x} ${y}h73l30-16h-73Z`,c,1.65,'none',dash);
    if(n<2){
      const x0=16,y0=73,s=n?98:0,B=201+s;
      const handle='M43 84Q40 59 66 46L91 38Q127 36 124 64Q122 84 89 105L69 170Q64 188 42 187Q24 184 30 159L48 106Q50 95 43 84Z';
      const loop='M16 71C-4 44 29 13 74 7C128 0 157 32 133 60C101 99 37 98 16 71Z';
      const grip=path(loop,slate,14,'none')+path(loop,face,11)+
        path('M94 79Q119 81 101 105L80 119Z',slate,1.4,edge)+
        path(handle,slate,1.4,shell)+path('M38 166L54 112Q58 96 72 104L52 176Q39 182 38 166Z',slate,.85,edge)+
        path('M34 159L52 103Q61 85 72 98L88 107',slate,.9)+
        many(9,k=>line([54-k*1.6,120+k*5.2],[62-k*1.6,117+k*5.2],'#92b1c9',.9))+
        path('M52 77C48 58 76 35 104 42C126 48 116 74 93 86Q62 99 52 77Z',slate,1.2,black)+
        ring(74,63,11,9,steel,navy)+ring(74,59,10,7,edge,navy)+
        dot(99,55,4.5,face,navy)+dot(95,70,4.5,face,navy)+dot(81,79,2.2,cyan)+
        path('M12 61C25 99 112 101 139 48',slate,11)+path('M12 61C25 99 112 101 139 48',steel,8)+
        many(5,j=>dot(25+24*j,[78,88,89,84,70][j],2.4,navy));
      const start=n?faint(.74,local(x0,y0,path(handle,sub,1.4,'none',dash)+path(loop,sub,1.4,'none',dash))+
        path('M201 108l24-12h58v58l-24 12h-58Z M201 108h58v58M259 108l24-12',sub,1.5,'none',dash)):'';
      const arrow=(x,y)=>signal(`M${x} ${y}h98`,blue,1.6)+path(`M${x+90} ${y-5}l8 5-8 5`,blue,1.9);
      const ray=`M${154+s} 121L${B} 137`;
      return finish(bench(275,218,172)+zone(294,216,sea)+washer(418,206)+start+
        local(x0+s,y0,grip)+cube(B,108)+tabs(B-7,89,96,84,blue)+
        signal(ray,sea,2.15)+dot(B,137,4.4,sea,white,1.5)+dot(154+s,121,3,sea,white,1)+
        (n?arrow(82,56)+arrow(243,56)+label(181,33,t('等距平移','Equal travel')):
          leader('M111 172L148 206H197',111,172,sea)+label(154,229,t('扳机','Trigger'),sea)+
          leader('M241 96L274 61H325',241,96,blue)+label(328,49,t('选中','Selected'),blue))+
        leader('M418 188L434 157H480',418,188,sub)+label(484,145,t('固定位置','Stationary'),ink,'end'));
    }
    const outer='M24 120Q27 63 84 50Q250 21 433 49Q497 59 497 119V190Q493 248 438 255L318 255Q301 255 279 230Q260 208 240 230Q218 255 198 255L83 255Q25 250 24 190Z';
    const inner='M40 121Q41 76 91 65Q251 40 427 64Q481 73 481 120V186Q476 233 433 239L321 239Q303 238 286 215Q261 191 235 214Q211 239 194 239L87 239Q43 234 40 186Z';
    const visor=path(outer,slate,1.6,steel)+path(inner,navy,6,lens)+
      rect(232,30,56,12,edge,navy,6)+dot(260,36,2.5,cyan)+
      many(2,j=>ring(67+j*386,66,6,4,navy,'#86a2b9',1.1))+
      faint(.2,many(4,i=>path(`M${67+i*8} ${98-i*3}Q260 ${8-i*2} ${453-i*8} ${98-i*3}`,'#aad5f0',.65)))+
      faint(.29,many(10,i=>line([72+i*41,193],[157+i*23,145],'#80bfdd',.75))+
        many(5,i=>line([60+i*18,193-i*11],[455-i*18,193-i*11],'#80bfdd',.75)))+
      tabs(65,89,390,116,'#6f9cb4');
    defs+=`<clipPath id="${uid}lens-clip"><path d="${inner}"/></clipPath>`;
    const table=group(`clip-path="url(#${uid}lens-clip)"`,bench(254,201,170));
    const completed=prism(290,117,74,72,26,true)+
      many(4,i=>dot(299+56*(i%2),126+54*(i>>1),4,steel,navy,.9))+
      ring(327,153,28,28,shell,navy)+ring(323,154,28,28,steel,navy)+
      ring(323,154,24,24,face,slate)+dot(323,154,18,edge,navy,.8)+dot(323,154,13,bevel,slate)+
      dot(323,154,10,navy)+tabs(283,97,114,98,cyan);
    const caption=alt?t('台外释放 · 可重试','Missed drop · retry available'):
      n===2?t('头显视角 · 放置区域','Headset view · drop zone'):t('合成后 · 一个可抓取对象','One part · one grab target');
    return finish(visor+table+
      (n===2||alt?
        washer(398,189)+zone(273,198,cyan)+
        (alt?
          cube(110,122)+tabs(103,103,96,84,'#ffbe6e')+
          signal('M193 117Q240 59 307 174',cyan,1.7,dash)+path('M295 168L307 174 307 162',cyan,2):
          cube(268,87)+signal('M304 152V184',cyan,2)+path('M297 176L304 184 311 176',cyan,2)+
          signal('M81 170L268 116',cyan,1.5,dash)+dot(268,116,4,cyan)):
        completed+signal('M82 178L292 154',cyan,1.7)+dot(292,154,4,cyan))+
      label(260,282,caption,alt?hot:sea));
  }
  return '';
}

function systemsArt(id,n,alt,t){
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

  const mint='#6cf0c8',amber='#ffae52';
  const steelX=grad('metal','2c4b65 83a3b6 dbe7f3 f6faff bbcfdf 566f86 2e5269');
  const lcd=grad('lcd','21425b 112f44 091d2e',true);
  const txt=(x,y,s,c,size=16,w=600)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${w}" text-anchor="middle" style="font-variant-numeric:tabular-nums">${s}</text>`;
  const pin=(x,y,r=3)=>dot(x,y,r,bevel,navy,.65)+path(`M${x-r/2} ${y+r/2}l${r}-${r}`,navy,.8);
  const arrow=(x,y,c)=>path(`M${x-7} ${y-4}l7 4-7 4`,c,1.8);
  const check=(x,y,c=sea)=>dot(x,y,10,white,c,1.6)+path(`M${x-5} ${y}l3 4 7-8`,c,2);
  const cross=(x,y,c=hot)=>dot(x,y,10,white,c,1.6)+path(`M${x-4} ${y-4}l8 8m0-8-8 8`,c,2);
  const clock=(x,y)=>dot(x,y,10,white,blue,1.6)+path(`M${x} ${y-6}v6l4 3`,blue,1.8);
  const chip=(x,y,w,h)=>rect(x,y,w,h,edge,navy,1)+many(2,i=>many(5,j=>rect(x+2+j*(w-5)/4,y-2+(h+1)*i,1.5,3,'#bad0de','none')))+dot(x+3,y+3,1,'#bbd0dd');
  const lock=(x,y,c)=>path(`M${x-5} ${y+1}v-5a5 5 0 0 1 10 0v5`,c,2.3)+rect(x-8,y-1,16,12,c,'none',2)+dot(x,y+4,1.8,white)+path(`M${x} ${y+4}v3`,white,1.5);

  if(id==='systems'){
    // Device time is fixed. Only the status of the proposed correction can change.
    const probe=()=>{
      const dial=(a,r)=>[83+Math.cos(a)*r,102+Math.sin(a)*r];
      return rect(8,197,150,25,steel,slate,2)+
        many(2,j=>rect(16+112*j,190,15,39,steel,slate,2)+rect(21+112*j,190,3,39,edge,navy,0,.7)+
          many(2,k=>rect(13+112*j,187+41*k,21,4,steelX,slate,.75,.7)))+
        rect(61,181,44,33,steelX,slate,4)+rect(68,142,30,47,steelX)+
        many(3,i=>rect(66,164+i*6,34,5,steel,slate,1,.65))+
        rect(54,145,58,19,steelX,slate,3)+
        rect(122,90,38,24,steel,slate,2)+many(3,i=>rect(138+6*i,88,4,28,edge,navy,1,.6))+
        dot(83,102,64,steel,navy,1.2)+dot(83,102,60,face,slate)+dot(83,102,53,bevel,navy)+dot(83,102,50,lcd,navy)+
        many(8,i=>pin(...dial((i+.5)*Math.PI/4,56.7),2.7))+
        many(31,i=>{const a=(.77+1.46*i/30)*Math.PI;return line(dial(a,i%5===0?35:39),dial(a,44),i<=20?mint:'#7899b3',i%5===0?2.2:1.15)})+
        path('M49 112H117M57 116H109','#557e97',.8)+txt(83,108,'68',sea,33,650)+txt(83,134,'09:00',ink,15,500);
    };
    const trace='M197 133l13-2 11-15 16 9 12-7 16 20 10-5 13 6 16-21 15 8 13-13 15-20 14 15 15-6 17 15 12-7 15 4 11-24 13-3 17-15 10 10 17-5';
    const sample=local(14,11,probe(),.99);
    const log=label(92,278,t('现场仪表','Instrument'),sub);
    const sign=(x,y,c)=>local(x,y,path('M0 9Q13-9 11-6Q3 18 12 12L23 0Q16 15 28 4Q26 12 42 5Q47 4 53 5',c,1.75)+line([0,15],[55,15],hair,1));
    if(!n){
      const area=grad('trend','61b5e9 a7dcf7 d1f6ff',true);
      return finish(sample+log+signal('M173 112H184Q192 112 192 120V133H197',sea,1.75)+
        many(5,i=>line([197,63+30*i],[488,63+30*i],hair,.8,dash))+
        many(7,i=>line([197+48*i,63],[197+48*i,183],hair,.7,dash))+
        faint(.18,path(trace+'V183H197Z','none',0,area))+signal(trace,blue,2.2)+
        line([197,183],[488,183],sub,.9)+line([347,93],[347,200],sea,1.5,dash)+
        dot(347,93,6,white,sea,2.5)+leader('M347 93L370 55H398',347,93,sea)+label(406,60,'68',sea,'start',21)+
        label(347,222,'09:00',ink,'middle',19)+
        path('M197 247v8h291v-8',hair,1.2)+label(343,278,t('设备日志','Equipment log'),ink));
    }
    if(n===1){
      const keys=(x,y,a,b,c)=>many(2,j=>rect(x+j*46,y,41,49,white,c,4,1.2)+txt(x+20+46*j,y+34,j?b:a,c,29));
      return finish(sample+log+signal('M173 112H196Q205 112 205 102V84H244',sea,1.8)+arrow(244,84,sea)+
        label(304,35,t('设备日志','Equipment log'),sea)+
        keys(261,52,'6','8',sea)+
        signal('M281 106C281 145 327 144 327 182',blue,2.2)+
        path('M327 106C327 145 281 144 281 182',paper,7)+signal('M327 106C327 145 281 144 281 182',hot,2.2)+
        keys(261,188,'8','6',hot)+
        label(304,270,t('批记录已签字','Signed record'),hot)+
        line([352,77],[434,77],hair,1,dash)+line([352,212],[434,212],hair,1,dash)+path('M433 77V212',sub,1.2)+
        dot(433,77,4,sea)+dot(433,212,4,hot)+label(433,149,'09:00',ink,'middle',18)+
        sign(403,227,sub)+lock(474,226,sub));
    }
    const approved=n===3&&!alt,live=approved?sea:blue;
    const badge=(x,y,num,c)=>dot(x,y,28,white,c,1.75)+txt(x,y+9,num,c,24);
    return finish(local(8,39,probe(),.86)+label(79,269,t('原始读数','Source log'),sub)+
      signal('M145 127H159Q172 127 172 141V197Q172 212 187 212H252',sea,1.8)+arrow(251,212,sea)+
      path('M228 106V143Q228 154 240 154H269Q284 154 284 166V182',sub,1.45,'none',dash)+
      signal('M256 79H419',approved?sub:blue,1.8,approved?dash:'')+
      arrow(418,79,approved?sub:blue)+
      badge(228,79,'86',sub)+label(227,34,t('原签记录','Signed entry'),ink)+sign(201,119,sub)+
      badge(451,79,approved?'68':'86',live)+label(452,34,t('生效值','In effect'),live)+
      badge(284,212,'68',alt?hot:sea)+label(281,269,approved?t('更正值','Correction'):t('拟改值','Proposed'),ink)+
      signal('M314 212H372',alt?hot:approved?sea:blue,1.8)+
      (approved?
        signal('M392 212H433Q451 212 451 194V110',sea,2)+path('M446 118L451 110 456 118',sea,2)+
        sign(376,177,sea)+check(382,212)+label(414,269,t('复核签字','Approved'),sea):
        alt?cross(382,212)+signal('M382 200V167Q382 154 369 154H290',hot,1.85)+
          path('M298 149L290 154 298 159',hot,1.85)+label(391,269,t('已退回','Returned'),hot):
          clock(382,212)+label(382,269,t('待复核','Pending'),blue)));
  }

  // Front and service sides of a rack share the same pitch.
  const bay=(x,y,w,i,on=true)=>{
    const clear=w-16;
    return rect(x,y,w,21,face,navy,1,.8)+rect(x+4,y+2,w-8,17,edge,navy,1,.6)+
      many(2,j=>rect(x+8+j*clear*.25,y+4,clear*.23,13,bevel,navy,1,.55)+
        rect(x+10+j*clear*.25,y+5,clear*.23-4,10,lcd,navy,1,.5)+
        rect(x+12+j*clear*.25,y+7,clear*.23-8,3,on?'#517b9c':'#344a5c','none')+
        dot(x+13+j*clear*.25,y+13,1.1,on?mint:amber))+
      many(10,j=>line([x+w*.53+j*w*.022,y+5],[x+w*.53+j*w*.022,y+15],navy,1.1))+
      many(2,j=>dot(x+w-18+j*6,y+10,1.85,on?j||i%2?mint:'#85bdf1':amber,navy,.5))+
      many(2,j=>pin(x+2+j*(w-4),y+10,1.35));
  };
  const rack=(x,y,w,count=3,on=true,d=24)=>{
    const h=22*count,z=d/2;
    return shape([[x,y],[x+d,y-z],[x+w+d,y-z],[x+w,y]],face,slate)+
      shape([[x+w,y],[x+w+d,y-z],[x+w+d,y+h-z],[x+w,y+h]],edge,slate)+
      many(4,i=>line([x+w+5,y+h-9-i*5],[x+w+d-5,y+h-z-4-i*5],navy,1.5))+
      many(3,i=>line([x+w*.2+i*4,y-3],[x+w*.2+d-12+i*4,y-z+3],slate,.8))+
      rect(x,y,w,h,lcd,navy,1)+
      many(count,i=>bay(x,y+i*22,w,i,on))+
      rect(x-2,y-2,w+4,3,steel,slate,1,.7)+many(2,j=>rect(x+3+j*(w-15),y+h,12,4,edge,navy,1));
  };
  if(id==='transfer'){
    // The same ordinal and bit pattern are used on both disks, except for the altered ninth block.
    const saved=[5,5,9,12][n],warn=n===1||alt,c=warn?hot:sea;
    const payload=(j,y,kind)=>{
      const x=24+j*39.5,bad=kind==='received'&&alt&&j===8;
      const empty=kind==='progress'&&j>=saved;
      const tone=bad?hot:kind==='source'||kind==='progress'&&j<5?blue:sea;
      const bits=(j+1)*53+(bad?29:0);
      return rect(x,y,35,38,empty?paper:bad?white:tone===blue?pale:wash,empty?hair:tone,3,1.1)+
        (empty?txt(x+17.5,y+23,String(j+1),sub,15,450):
          txt(x+17.5,y+18,String(j+1),tone,16)+
          many(7,k=>rect(x+5+k*3.7,y+24,((bits>>k)&1)?2.4:.85,9,tone,'none')));
    };
    const wire=(y,c=blue)=>path(`M142 ${y}H382`,hair,4)+signal(`M142 ${y}H382`,c,1.65)+arrow(380,y,c);
    const block=(x,y,s)=>rect(x-16,y-12,32,24,wash,sea,3,1.2)+txt(x,y+6,s,sea,16);
    const peers=rack(25,57,97)+rack(374,57,97)+
      label(84,32,t('发送端','Sender'),blue)+label(432,32,t('接收端','Receiver'),sea);
    if(n===3){
      const captions=label(246,71,t('长度','Size')+'  12 KiB',sea)+check(320,65)+
        label(246,112,alt?t('内容不符','Mismatch'):t('内容一致','Identical'),c)+(alt?cross(320,106):check(320,106));
      return finish(peers+wire(85,c)+captions+
        many(12,j=>payload(j,147,'source')+payload(j,213,'received')+
          (alt&&j===8?cross(357.5,199):line([41.5+j*39.5,188],[41.5+j*39.5,210],sea,1,dash)))+
        signal('M24 141H493',blue,1.45)+
        (alt?signal('M340 260H375',hot,2.35):signal('M24 260H493',sea,1.45))+
        label(260,282,alt?t('第 9 块内容已改变','Block 9 differs'):t('12 块逐一匹配','All 12 blocks match'),c));
    }
    const focus=24+5*39.5-2.25;
    const bounds=(j,k,y,c)=>path(`M${24+39.5*j} ${y-7}v7h${(k-j)*39.5-4.5}v-7`,c,1.3);
    const end=24+saved*39.5-2.25;
    let network;
    if(!n)network=wire(91)+block(224,91,7)+block(280,91,6)+
      label(254,63,t('传输中','In flight'),blue)+
      path('M304 86l5 5-5 5m10-10 5 5-5 5',blue,1.8);
    if(n===1)network=path('M142 84H204M303 102H382',navy,7)+
      signal('M142 84H204',hot,2)+signal('M382 102H303',hot,2)+
      rect(192,75,33,18,steel,slate,2)+rect(225,78,14,12,face)+rect(282,93,31,18,steel,slate,2)+
      many(4,i=>line([228,80+i*2.5],[238,80+i*2.5],'#b27a32',1.3))+
      path('M259 73l-8 18h12l-10 21',hot,2.7)+label(255,52,t('连接中断','Disconnected'),hot);
    if(n===2)network=wire(91)+many(4,j=>block(193+42*j,91,9-j))+
      label(257,58,t('续传 4 KiB','Resume · 4 KiB'),sea);
    return finish(peers+network+
      label(24,163,t('已写入','Saved')+'  '+saved+' / 12 KiB',ink,'start')+
      label(494,163,n===1?t('偏移','Offset')+'  5,120 B':t('每块 1 KiB','1 KiB per block'),sub,'end')+
      many(12,i=>payload(i,186,'progress'))+
      signal(`M24 180H${end}`,n===2?sea:blue,1.75)+
      (n?path(`M${focus} 173V247`,hot,1.9,'none',dash)+
        path(`M${focus-5} 171h10l-5 7Z`,hot,1,hot):'')+
      bounds(0,5,243,blue)+label(120,269,'5 KiB',blue)+
      (n===2?bounds(5,9,243,sea)+label(298,269,'+ 4 KiB',sea)+bounds(9,12,243,sub)+label(438,269,t('剩余 3 KiB','3 KiB left'),sub):
        n===1?signal(`M${focus} 251q0 12 12 12h37`,hot,1.8)+arrow(268,263,hot)+label(281,269,t('从第 6 块续传','Resume at block 6'),hot,'start'):
          bounds(5,12,243,sub)+label(361,269,t('尚未写入','Not yet written'),sub)));
  }

  if(id==='deployment'){
    const vent=(x,y,r)=>dot(x,y,r,edge,'#7f9cb4')+dot(x,y,r*.88,lcd,navy)+
      many(9,j=>group(`transform="rotate(${j*40} ${x} ${y})"`,path(`M${x} ${y}q-${r*.49}-${r*.38} -${r*.25}-${r*.76}l${r*.41} ${r*.22}Z`,navy,.55,'#5c819c')))+dot(x,y,r*.28,steel,navy,.8);
    const board=()=>{
      const pcb=grad('pcb','245761 124350 0d3645',true);
      const card=rect(0,0,186,127,pcb,navy,2,1.5)+
        many(6,i=>path(`M${6+i*3} 42v${35+i*2}l22 22h${123-i*3}`,i%3?'#70a9b7':'#d2ad6c',.85))+
        many(4,i=>pin(6+i%2*174,6+(i>>1)*115,3))+
        many(5,i=>chip(22+i*29,13,18,12))+
        rect(22,33,59,55,steel,slate,2)+rect(25,36,53,49,edge,navy,2)+vent(51,60,22)+
        many(4,j=>rect(90+j*10,31,7,57,'#0b202c',slate,1)+rect(92+j*10,29,3,56,j===1?'#d6ae67':'#8fbdc8','none'))+
        chip(139,37,32,29)+chip(139,76,32,17)+
        many(2,j=>rect(27+j*56,105,51,5,'#ffe9ae',navy,.5,.5))+
        many(6,i=>dot(144+i*5,106,2,'#a7c4ca',navy,.75));
      return shape([[0,44],[55,4],[246,4],[246,146],[190,184],[0,184]],edge,navy)+
        shape([[4,45],[58,7],[242,7],[188,45]],face)+
        group('transform="matrix(1 0 -.388 .279 56 8)"',card)+
        shape([[188,45],[242,7],[242,145],[188,184]],steel)+
        many(8,j=>line([201,95+j*7],[230,75+j*7],navy,2))+
        rect(0,44,190,140,lcd,navy,2)+rect(3,47,184,134,face,slate,1)+
        many(4,i=>bay(11,54+i*22,168,i))+
        rect(11,146,168,28,edge,slate,1)+many(2,j=>vent(31+j*32,160,12))+
        many(12,j=>rect(90+6*j,151,3,18,lcd,'none',.65))+
        many(2,i=>rect(10+i*151,183,22,5,edge,navy,1));
    };
    const module=(x,y,i,missing=false)=>{
      const cols=[blue,sea,blue,sea],c=missing?hot:cols[i];
      const icon=[
        path('M-6 -6l-5 6 5 6m12-12 5 6-5 6M2 -8l-4 16',sun,1.7),
        path('M-8 6L0-7 8 6ZM-8 6L0 0 8 6M0-7V0',mint,1.5)+many(3,j=>dot(-8+j*8,j===1?-7:6,2.65,mint)),
        many(3,j=>path(`M-11 ${j*5-4}l11 -5 11 5-11 5Z`,sun,1.15,'#335f81')),
        rect(-7,-7,14,14,'none',mint,1,1.3)+many(3,j=>path(`M${j*5-5}-7v-4m0 18v4M-7 ${j*5-5}h-4m18 0h4`,mint,1.15))
      ];
      const title=[t('应用','App'),t('模型','Model'),t('检索索引','Index'),t('运行库','Runtime')][i];
      if(missing)return path(`M${x} ${y}h146v36h-146Z`,hot,1.5,'none',dash)+cross(x+19,y+18)+txt(x+89,y+24,title,hot);
      return local(x,y,shape([[0,0],[14,-7],[158,-7],[144,0]],face)+shape([[144,0],[158,-7],[158,29],[144,36]],edge)+
        rect(0,0,144,36,white,slate,1.5)+rect(0,0,35,36,lcd,navy,1)+
        local(17,18,icon[i])+txt(84,24,title,ink,16)+dot(132,18,3,c)+
        path('M2 34H142',c,1.5));
    };
    if(!n){
      const available=label(367,89,t('已有版本可用','Compatible'),sea)+check(292,84)+
        label(383,155,t('版本不匹配','Wrong version'),hot)+
        path('M281 151h20l-5-5m5 12h-20l5 5',hot,1.75)+
        label(361,224,t('缺少依赖','Missing'),hot)+cross(292,219);
      return finish(local(22,47,board(),.9)+
        signal('M202 86L229 84H279',sea,1.5)+signal('M203 151H274',hot,1.5)+signal('M185 193H240L263 219H279',hot,1.5,dash)+
        available+path('M457 133h9v105h-9',hot,1.6)+
        leader('M466 185H483V253H440',466,185,hot)+
        label(112,265,t('离线服务器','Offline host'),ink)+label(387,275,t('随包交付','Bundle both'),hot));
    }
    if(n===1){
      const rows=many(4,i=>{
        const y=55+i*56;
        return module(30,y,i)+(i<3?signal(`M189 ${y+15}H268`,i%2?sea:blue,1.55):path(`M189 ${y+15}H268`,sea,1.55))+
          dot(268,y+15,3.25,white,sub,1.2)+
          many(13,k=>rect(283+k*4,y+6,(i*k+k*7)%3?2.5:1.1,18,sub,'none'))+
          lock(352,y+14,i%2?sea:blue);
      });
      return finish(label(116,30,t('离线包','Offline bundle'))+label(329,30,t('版本清单','Manifest'))+
        path('M268 70V238',sub,1.3)+rows+
        path('M378 53h9v204h-9',sub,1.25)+signal('M387 154H418',sea,1.9)+arrow(416,154,sea)+
        local(421,124,rack(0,0,94,4),.63)+label(458,209,t('安装','Install'),sea));
    }
    if(n===2){
      const x=182;
      const lane=(y,caption)=>label(x,y-19,caption,ink,'start')+
        signal(`M${x} ${y+19}h56v-15h48v15h40v-15h53v15h77`,sea,2)+
        many(4,j=>dot(x+[0,80,177,274][j],y+[19,4,4,19][j],3.9,white,sea,1.7))+check(480,y+18);
      return finish(local(26,77,rack(0,0,114,6),.94)+label(85,245,t('本地服务','Local service'),ink)+
        path('M149 116H163V67H181M149 173H163V225H181',sub,1.25)+
        many(4,j=>line([x+[0,80,177,274][j],79],[x+[0,80,177,274][j],200],hair,1,dash))+
        lane(48,t('正常运行','First run'))+lane(206,t('恢复后复测','Repeat after recovery'))+
        path('M182 133H494',hair,1.25)+cross(210,133)+label(233,139,t('中断','Stop'),hot,'start')+
        signal('M294 133H353',blue,1.7)+arrow(352,133,blue)+label(372,139,t('服务恢复','Restart'),blue,'start')+
        label(338,272,t('相同操作 · 核对结果','Same test · compare results'),sea));
    }
    if(alt){
      return finish(local(25,14,rack(0,30,143,3),1.04)+
        label(108,144,t('缺少运行库','Library missing'),hot)+module(35,165,3,true)+
        module(35,245,3)+signal('M109 237V207',hot,2)+path('M104 214L109 206 114 214',hot,2)+
        signal('M189 183H226V57H256',blue,1.8)+arrow(256,57,blue)+
        label(282,63,t('核对安装版本','Verify installation'),ink,'start')+
        signal('M266 71V220',sea,1.7)+
        check(266,57)+check(266,143)+check(266,220)+
        label(288,149,t('重测关键操作','Repeat workflow'),ink,'start')+
        label(288,226,t('重测服务恢复','Retest recovery'),ink,'start')+
        path('M288 111h45l10-9 8 9h32l11-12 10 12h46',blue,1.5)+path('M288 189h40v-12h31v12h12m21 0h14v-12h30v12h30',sea,1.6)+
        label(359,274,t('补装后重新验收','Retest the updated host'),sea));
    }
    const display=rect(33,45,210,135,edge,navy,6)+rect(41,53,194,119,lcd,slate,1)+
      rect(43,55,190,17,slate,'none')+many(3,j=>dot(51+j*9,63,2,[mint,'#a8c8e9',amber][j]))+
      many(4,j=>rect(53,83+j*19,55,13,'#2b4b63','none',1)+
        dot(60,89+j*19,2.7,j===3?amber:mint)+rect(68,87+j*19,32-j*3,4,'#a2b8c4','none'))+
      many(4,j=>line([121,92+j*18],[221,92+j*18],slate,.7))+
      path('M121 133h15v-21h21v21h23v-21h22v21h19',mint,1.9)+
      path('M122 102h24l9-14 10 14h33l9-12 10 12','#72bcff',1.55)+
      shape([[115,180],[163,180],[169,206],[109,206]],steelX)+rect(84,206,112,6,steel,slate,2);
    return finish(display+label(137,32,t('维护复测','Maintenance tests'))+
      many(3,i=>{
        const y=74+i*41;
        return signal(`M243 ${y}H296`,i===2?hot:sea,1.5)+dot(296,y,4,white,i===2?hot:sea,1.4)+
          label(312,y+5,[t('实际版本','Installed versions'),t('验收结果','Test results'),t('遗留问题','Open issues')][i],i===2?hot:ink,'start');
      })+
      path('M313 189H471v46H227Q215 235 215 221V192',sub,1.35,'none',dash)+
      path('M210 199l5-7 5 7',sub,1.65)+
      label(346,221,t('迁移或升级','Move or upgrade'),blue)+
      label(261,274,t('条件 → 复测步骤 → 预期结果','Setup → procedure → expected result'),ink));
  }
  return '';
}

function draw(id,n,alt,t){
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
        const doc=(y,k,v,c)=>at(22,y,rect(0,0,183,75,card,6,rule)+rect(0,0,4,75,c,2)+tx(15,25,t('规范 ','Spec ')+k,c,17)+seq(3,j=>l(91,13+j*6,167-j*6,13+j*6,rule,2))+num(14,59,v,ink,19)+end(168,57,t('宽度','Width'),sub,15));
        art=doc(22,'A','120 mm',blue)+(n?doc(123,'B','0.14 m',hot):tx(24,146,t('参数来源','Source field'),sub)+num(24,178,'w  =  120 mm',blue,21))+
          run('M205 60H233Q248 60 248 75V95Q248 110 263 110H298',blue)+(n?run('M205 163H233Q248 163 248 148V125Q248 110 263 110',hot):'')+
          beam(301,101,.94)+dim(301,410,53,'w',blue)+l(301,66,301,101,blue,1,'3 3')+l(410,66,410,101,blue,1,'3 3')+sign(295,110,n?hot:blue)+
          summary(n?t('统一为毫米','In millimetres'):t('草图约束','Sketch constraint'),n?'120 ≠ 140':'w = 120 mm',n?hot:sea);
      }else if(n===2){
        art=columns(t('建模任务','Modeling job'),'R1  /  SSE')+
          tx(24,91,t('计算进程','Worker'),ink)+tx(24,199,t('浏览器','Browser'),ink)+
          rect(218,75,127,140,hatch,2)+run('M122 85H488',blue,2.5)+run('M122 193H203M360 193H488',sea,2.6)+
          seq(4,i=>{const x=156+i*97;return dot(x,85,6,blue,card)+num(x,69,'0'+(i+1),blue,15,'middle')+run('M'+x+' 92C'+x+' 143 '+[156,368,409,458][i]+' 138 '+[156,368,409,458][i]+' 186',i===1||i===2?hot:sub,1.6,'5 4')+dot([156,368,409,458][i],193,5,sea,card)})+
          mid(256,158,t('离线','Offline'),hot,16,650)+summary(t('重连从上条事件继续','Last received event'),'Last-Event-ID = 1');
      }else{
        art=columns(t('计算结果','Worker output'),t('当前设计','Active design'))+beam(42,100,.83)+beam(316,100,.83)+
          mid(120,228,'R1',blue,19,650)+mid(393,228,alt?'R2':'R1',alt?hot:sea,19,650)+run('M205 143H250',blue)+
          (alt?line('M248 131L271 154M248 154L271 131',hot,3)+l(278,143,310,143,sub,1.5,'3 4'):run('M250 143H302L294 137M302 143L294 149',sea,2.5))+
          mid(259,112,alt?'R1 ≠ R2':'R1 = R1',alt?hot:sea,16,650)+summary(t('租约有效','Worker lease valid'),alt?t('拒绝写入','Write refused'):t('提交模型','Model committed'),alt?hot:sea);
      }
      break;
    }
    case 'generation':{
      const wheel=()=>{
        const mech=engineeringArt('assembly',1,false,t);
        return mech.slice(0,mech.indexOf('</defs>')+7)+at(237,29,mech.match(/<g transform="rotate\(-12 260 150\)">.*?<\/g>/)?.[0]||'',.57);
      };
      if(!n){
        art=columns(t('设计变更请求','Change request'),t('任务参数','Task inputs'))+
          rect(22,99,154,85,pale,6,blue)+mid(99,131,t('调整装配间隙','Adjust fit'),blue,18,630)+mid(99,162,t('更新模型和图纸','Model + drawing'),ink,16)+
          seq(4,i=>{const y=73+i*47,c=[blue,sea,sub,sub][i];return run('M176 141C235 141 210 '+y+' 266 '+y,c,1.65)+dot(266,y,4,c)+tx(279,y+6,[t('轴径','Shaft'),t('径向间隙','Clearance'),t('待求孔径','Bore'),t('输出','Output')][i],sub,16)+end(496,y+6,['24 mm','1 mm',t('待计算','Unknown'),'3D + 2D'][i],c,17,620)})+
          summary(t('进入执行前','Before execution'),t('确认输入与约束','Check inputs'));
      }else if(n===1){
        const block=(x,y,k,v,c,w=118)=>rect(x,y,w,60,card,5,c)+mid(x+w/2,y+23,k,c,16,620)+mid(x+w/2,y+46,v,sub,15);
        art=columns(t('工具调用依赖','Tool dependencies'),t('输入 → 计算 → 产物','Inputs → sizing → files'))+
          run('M143 92C176 92 160 143 199 143',sea)+run('M143 194C176 194 160 143 199 143',blue)+
          run('M317 143C355 143 336 92 371 92',blue)+run('M430 122V164',sea)+
          block(25,62,t('设计约束','Constraint'),'1 mm',sea)+block(25,164,t('几何读取','Geometry'),'Ø24 mm',blue)+
          block(199,113,t('参数求解','Sizing'),'Ø26 mm',blue)+block(371,62,t('三维建模','Model'),'3D',blue)+block(371,164,t('工程图纸','Drawing'),'2D',sea)+
          summary(t('执行条件','Execution gate'),t('上游结果通过校验','Validated inputs'));
      }else if(n===2){
        art=columns(t('参数校验','Parameter validation'),t('径向间隙 → 孔径','Clearance → bore'))+
          dot(122,143,85,pale,blue,1.3)+dot(122,143,73,wash,sea,1.5)+dot(122,143,64,metal,blue,1.2)+l(29,143,214,143,sub,1,'6 3')+l(122,55,122,232,sub,1,'6 3')+
          run('M178 102L209 72H240',sea)+dot(178,102,3,sea)+
          tx(251,79,t('单侧间隙','Radial gap'),sub,16)+num(494,79,'1 mm',sea,18,'end')+
          tx(251,122,t('轴径','Shaft'),sub,16)+num(494,122,'24 mm',ink,18,'end')+
          l(248,142,498,142)+num(250,176,'24 + 2 × 1',blue,22)+num(496,214,'= 26 mm',blue,26,'end')+
          summary(t('建模调用','Modeling call'),t('校验通过 · 已授权','Valid · authorized'));
      }else if(!alt){
        art=columns(t('孔径复核','Bore diameter'),t('三处尺寸一致','All three match'))+
          wheel()+seq(3,i=>{const y=83+i*54;return tx(25,y,[t('计算值','Calculated'),t('剖面实测','Measured'),t('图纸标注','Drawing')][i],sub,17)+num(232,y,'Ø26 mm',sea,18,'end')+
            run('M240 '+(y-5)+' Q268 '+(y-5)+' 286 135',sea,1.4)})+
          dim(329,437,217,'Ø26 mm',blue)+summary(t('复核方法','Verification'),t('重新打开导出模型','Reopen the export'));
      }else{
        art=columns(t('缺失约束','Missing constraint'),t('执行计划暂停','Plan suspended'))+
          seq(4,i=>{const x=70+126*i,c=i===0?sea:i===1?hot:sub;return (i<3?line('M'+(x+26)+' 133h74',i===0?sea:sub,1.7,i?'4 5':'','none',!i):'')+
            dot(x,133,26,i===1?hatch:card,c)+mid(x,140,['Ø24','?','—','—'][i],c,18,630)+mid(x,87,[t('轴径','Shaft'),t('径向间隙','Clearance'),t('计算','Sizing'),t('建模','Model')][i],ink,16)+mid(x,193,[t('已确认','Known'),t('待确认','Missing'),t('阻止','Blocked'),t('未执行','On hold')][i],c,16)})+
          summary(t('请求补充参数','Required input'),t('目标径向间隙','Radial clearance'),hot);
      }
      break;
    }
    case 'retrieval':{
      if(n===0){
        art=columns(t('检索对照 · 7 道定向查询','Retrieval diagnostic'),'BM25   /   n = 7')+
          seq(2,i=>{
            const y=93+i*92;
            return tx(23,y,i?t('定向同义替换','Targeted synonyms'):t('原始查询','Original query'),ink,17,'start',610)+
              seq(2,j=>{const v=[[4,6],[5,7]][i][j],c=j?sea:blue;return num(202,y+26*j,'Top-'+(j+1),sub,15)+seq(7,h=>rect(266+h*26,y-13+26*j,21,16,h<v?c:pale,2))+
                num(496,y+j*26,v+'/7',c,17,'end')})})+
          run('M25 143H495',rule,1)+summary(t('统计目标','Unit of analysis'),t('命中指定段落','Target passage'));
      }else if(n===1){
        art=columns(t('原文快照','Source snapshots'),t('联合证据','Evidence set'))+
          seq(4,i=>{const y=77+i*45,c=i<2?blue:sea;return rect(24,y-15,184,33,card,4,rule)+tx(37,y+7,[t('基础条款','Base rule'),t('例外条款','Exception'),t('原适用版本','Earlier revision'),t('新适用版本','Later revision')][i],c,16)+
            run('M208 '+y+'C262 '+y+' 268 '+(100+(i>1?90:0))+' 321 '+(100+(i>1?90:0)),c,1.8)})+
          seq(2,i=>{const y=100+i*90;return rect(321,y-30,176,60,i?wash:pale,5)+mid(409,y-4,i?t('日期适用性','Effective dates'):t('规则依赖','Rule dependency'),i?sea:blue,16,610)+mid(409,y+19,i?t('比较生效区间','Compare intervals'):t('两条引文','Cite both'),sub,15)})+
          summary(t('引文定位','Citation anchor'),t('原文与偏移量','Source + offset'));
      }else if(n===2){
        art=columns(t('同一问题与证据','Same query and evidence'),'Qwen3 8B')+
          rect(22,105,105,77,pale,6)+mid(74,137,'LLM',blue,21,670)+mid(74,163,t('本地推理','Local'),sub,16)+
          run('M127 143C168 143 143 88 189 88',sub,2)+run('M127 143C168 143 143 194 189 194',sea,2)+
          rect(189,59,304,58,card,5,rule)+mid(341,94,t('直接生成结论与引文','Generate answer and citations'),ink,17)+
          rect(189,154,128,77,wash,5,sea)+mid(253,184,t('字段选择','Select fields'),sea,17,630)+mid(253,208,t('类型与日期','Type + date'),sub,15)+
          run('M318 194H366',sea,2)+rect(366,154,127,77,wash,5,sea)+mid(429,184,t('规则执行','Apply rules'),sea,17,630)+mid(429,208,t('版本与引文','Check cites'),sub,15)+
          summary(t('对照变量','Comparison'),t('端到端问答流程','Entire pipeline'));
      }else if(!alt){
        art=columns(t('合成问题 · 最终批次','Final synthetic batch'),t('12 对同义问题','12 pairs'))+
          seq(2,i=>{const y=88+i*90,c=i?sea:blue,v=i?24:13;return tx(24,y,i?t('结构化决策','Structured decision'):t('自由生成','Free generation'),ink,18,'start',610)+num(494,y,v+' / 24',c,22,'end')+
          seq(24,j=>rect(25+19.6*j,y+14,16.5,23,j<v?c:hatch,2,j<v?'none':rule))+run('M26 '+(y+37)+'h'+(v*19.6-4),c,1.2)})+
          summary(t('新增通过 / 退化','Gains / regressions'),'+11  /  0');
      }else{
        art=columns(t('新增通过的 11 题','Eleven additional passes'),t('按失败类型','Failure class'))+
          seq(3,i=>{const y=84+i*58,v=[8,2,1][i],c=[blue,sea,hot][i];return tx(22,y+5,[t('日期与版本','Date and version'),t('例外与基础规则','Linked rules'),t('缺少适用日期','Missing date')][i],ink,16)+
          bar(211,y-11,29*v,20,c)+run('M211 '+(y-1)+'h'+29*v,c,1)+num(496,y+6,v,c,20,'end')})+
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
        const film=at(24,70,rect(0,0,132,108,'#112f49',7)+seq(12,i=>rect(5+i*10.5,5,6,5,'#9fb7ce',1)+rect(5+i*10.5,98,6,5,'#9fb7ce',1))+
          rect(7,14,118,80,'#254665',2)+seq(16,i=>line('M9 '+(63+i*1.7)+' Q38 '+(20+i*2.5)+' 73 '+(54+i*.8)+'T123 '+(35+i*3),i===7?'#9bffe5':'#67abca',i===7?1.9:.6))+
          line('M7 17L57 48L62 56L51 52Z','#d4eef7',1,'','#89abc7')+line('M125 80L91 62L80 64M91 62L84 54','#a4f1ed',3));
        const codes=[8,18,5,13,24,16,12,9,6,15,9,20,13,7,6,21,19,7];
        const labels=n===2?'BFDACEG':'ABCDEFG';
        art=film+(n===2?run('M157 124C185 124 163 93 190 93',sea,1.6):'')+mid(90,53,t('视频帧','Video frame'),sub,16)+mid(90,206,t('人工标注 D','Reference D'),sea,17,610);
        if(n===1)art+=bars(188,124,codes,blue)+run('M156 124H184',blue);
        art+=seq(7,i=>{
          const y=29+32*i,tag=labels[i],c=tag==='D'?sea:i===0&&n===2?blue:sub;
          return (n===1?line('M283 124Q324 '+y+' 365 '+y,c,tag==='D'?2.5:1,'','none',tag==='D'):n===0?line('M156 124C240 124 230 '+y+' 303 '+y,c,tag==='D'?2:1,'','none',tag==='D'):'')+
            (n===2?num(204,y+6,'0'+(i+1),c,16):'')+mid(n===2?246:n===1?385:326,y+6,tag,c,18,650)+
            (n===1?bars(405,y,codes.map((v,j)=>2+(v*(i+j+2))%9),c):n===2?bar(271,y-6,[216,191,164,142,111,87,48][i],12,i===0||i===2?c:rule):
            seq(2,j=>rect(346,y-8+9*j,140-(i*31+j*23)%65,3,c,1)))
        })+summary([t('同一候选集','Candidate set'),t('共享特征空间','Shared embedding'),t('标注 D 位列第三','D ranks third')][n],
          [t('7 条阶段描述','7 phase descriptions'),t('余弦相似度','Cosine similarity'),'Top-1 ×   Top-5 ✓'][n]);
      }
      break;
    }
    case 'efficiency':{
      if(!n){
        art=columns(t('模型参数','Model weights'),t('向量索引','Vector index'))+l(259,63,259,222)+
          seq(5,i=>at(43+i*6,112-i*10,line('M0 0L114 0L161 24H47Z',i===4?blue:sub,1,'',i===4?pale:card)+
            seq(6,j=>l(13+j*17,0,60+j*17,24,i===4?blue:rule))))+
          run('M66 72H181L228 96',blue)+mid(139,173,t('仅量化适配器','Adapter only'),blue,18,620)+mid(139,207,'FP32  →  INT8',sub,16)+
          seq(12,i=>seq(24,j=>rect(301+j*7.2,66+i*6.2,5.4,4.7,[sea,pale,rule,sub][(i*11+j*3+i*j)%4],.7)))+
          mid(391,173,'92,289 × 512',sea,19,620)+mid(391,207,t('向量 → PQ 编码','Vectors → PQ codes'),sub,16)+
          summary(t('统计边界','Measurement scope'),t('分开核算','Separate totals'));
      }else if(n===2){
        art=columns(t('乘积量化','Product quantization'),'512 = 8 × 64')+
          seq(8,i=>{const x=26+59.4*i;return seq(8,j=>rect(x+j*6,67,4.5,28,[blue,rule,sub,pale,sea][(i*j+j+3*i)%5],1))+
            line('M'+(x+23)+' 101v22',sea,1.7,'','none',i%2===0)+rect(x+6,125,35,29,wash,3,sea)+num(x+23,145,'c'+(i+1),sea,15,'middle')})+
          tx(25,188,t('原始向量','Raw vectors'),sub,16)+num(497,189,'180.252 MiB',ink,18,'end')+tx(25,223,t('编码与共享码本','Codes + codebooks'),sub,16)+num(497,223,'1.204 MiB',sea,18,'end')+
          summary(t('估算存储体积','Estimated size'),t('约为原来的 1/150','≈ 1 / 150'));
      }else{
        const speed=n===3&&!alt,values=speed?['0.0474','0.1605']:['2.006','0.507'],best=speed?0:1;
        art=columns(speed?t('仅适配器计时','Adapter call'):t('适配器文件','Adapter file'),speed?'CPU  /  ms':'MiB')+
          seq(2,i=>{let y=89+i*91,c=i===best?sea:blue,w=325*values[i]/values[1-best];return num(22,y+15,i?'INT8':'FP32',c,20)+
            seq(22,j=>rect(122+j*11.6,y-20,9,2,rule,1))+
            bar(122,y,Math.max(3,w),20,i===best?'url(#wf-sea)':'url(#wf-blue)')+
            run('M122 '+(y+10)+'h'+w,c,1)+num(498,y-4,values[i],ink,20,'end')})+
          summary(speed?t('单次调用','Per call'):t('文件缩小','File reduction'),speed?t('INT8 耗时约 3.39 倍','INT8 takes 3.39×'):'74.7%',speed?hot:sea);
      }
      break;
    }
    case 'alignment':{
      const x=i=>120+i*44;
      const limit=n===3&&!alt?4:8;
      art=seq(5,j=>{const z=x(2*j);return num(z,34,(j<2?'09':j===4?'11':'10')+(j%2?':30':':00'),sub,15,'middle')+l(z,50,z,226,rule,1,'4 4')});
      if(n===0){
        art+=tx(21,104,t('采样','Sample'),ink)+tx(21,196,t('出报告','Report'),ink)+
          run('M120 98H277Q296 98 296 119V171Q296 190 316 190H472',blue,2.6)+sign(120,98,blue)+sign(472,190)+
          mid(205,85,t('送检','Collected'),blue,16)+mid(381,174,t('可用','Available'),sea,16)+
          summary(t('化验延迟','Reporting lag'),t('2 小时','2 hours'));
      }else{
        art+=rect(119,52,44*limit,171,wash,3)+
          (limit===4?rect(296,52,176,171,hatch,2)+l(296,44,296,229,blue,1.8):'');
        const lane=(y,i)=>tx(22,y+5,i===0?t('仪表 A','Meter A'):t('仪表 B','Meter B'),ink,16)+
          l(x(0),y,x(8),y,sub,1)+seq(i===0?9:5,j=>{const k=i===0?j:j*2,z=x(k),issue=i===1&&k===6;
            return issue?dot(z,y,7,card,hot,1.8)+line('M'+(z-4)+' '+(y-4)+'l8 8',hot,1.4):i===1&&k===2?dot(z,y-6,5,hot,card)+dot(z,y+6,5,hot,card):dot(z,y,5.5,k<=limit?blue:paper,k<=limit?card:sub)});
        art+=lane(79,0)+lane(136,1);
        if(n===1)art+=tx(22,203,t('异常','Flags'),sub,16)+l(208,150,208,173,hot)+l(384,147,384,173,hot)+
          mid(208,201,t('重复','Duplicate'),hot,16)+mid(384,201,t('缺失','Missing'),hot,16)+
          run('M120 79H472',blue,1.3);
        else art+=tx(22,202,t('化验','Lab'),ink,16)+dot(120,196,6,card,blue)+run('M127 196H464',limit===8?sea:sub,1.8,'4 5')+
          sign(472,196,limit===8?sea:hot)+mid(300,184,limit===8?t('报告已到','Reported'):t('当时尚未出报告','Not yet reported'),limit===8?sea:hot,16);
        art+=summary([null,t('数据质量','Data quality'),t('采样间隔','Sample periods'),t('预测输入','Forecast input')][n],
          n===1?t('两处待核查','2 flags'):n===2?'15 min  /  30 min':alt?t('11:00  纳入报告','11:00   Included'):t('10:00  排除报告','10:00   Excluded'),n===1||limit===4?hot:sea);
      }
      break;
    }
    case 'forecast':{
      const prev=[16,21,17,23,35,33,27,39,42,53],truth=[53,65,75,86,78,63,57,53,47],pred=[53,61,68,77,86,90,84,72,65];
      const path=values=>wave(values,267,221,27,1.52);
      const history=wave(prev,24,221,27,1.52);
      art=columns(n===0?t('连续时段留出','Time split'):n===1?t('历史输入','Lookback window'):t('多步预测','Forecast horizon'),n<2?t('时间 →','Time →'):t('未来 8 步','8 steps ahead'))+
        rect(n===1?132:24,59,n===1?135:243,162,pale,1)+grid(24,59,483,221,4,17)+
        l(267,50,267,229,blue,1.5,'5 4')+run(history,blue,2.5)+seq(10,i=>dot(24+i*27,221-1.52*prev[i],3,blue));
      if(n<2){
        art+=mid(n?199:143,96,n?t('输入窗口','Input'):t('训练集','Training'),blue,17,600)+
          (n===0?run(path(truth),sea,2.6)+mid(388,196,t('验证集','Validation'),sea,17,600):rect(269,59,214,162,hatch,1)+mid(375,141,t('未来不可见','Future hidden'),sub,16,600))+
          summary(n?t('特征计算','Feature window'):t('划分依据','Split by'),n?t('截至预测起点','Past only'):t('预测目标时间','Target time'));
      }else{
        const both=n===3&&!alt;
        art+=(both?rect(348,60,54,160,hatch,1)+run(path(truth),sea,2.5)+sign(348,90,sea)+end(334,88,t('实测','Actual'),sea,16,620):'')+
          run(path(pred),blue,2.4,'6 5')+sign(402,84.2,blue)+tx(415,80,t('预测','Forecast'),blue,16,'start',600)+
          num(267,238,'t',sub,14,'middle')+seq(4,j=>num(267+27*[1,3,5,8][j],238,'+'+[1,3,5,8][j],sub,14,'middle'))+
          summary(both?t('预测峰值滞后','Peak delay'):t('预测峰值','Forecast peak'),both?t('2 个时间步','2 steps'):t('第 5 步','Step 5'),both?hot:blue);
      }
      break;
    }
    case 'decisions':{
      const shifted=n>=2,level=alt?187:127;
      const x=[72,138,211,293,379,465],orig=[76,101,142,171,196,218],after=[62,85,111,147,169,202];
      const best=n===0?-1:n===1?2:n===2?-1:alt?5:3;
      art=tx(23,30,t('质量风险 ↑','Quality risk ↑'),sub,16)+end(498,30,t('调节成本 →','Adjustment cost →'),sub,16)+
        (n?rect(39,level,453,232-level,wash,1):'')+grid(39,48,492,232,4,6)+
        (n?run('M39 '+level+'H492',hot,1.5,'6 5')+tx(47,level-8,t('上限','Limit'),hot,15):'')+
        (!n?run('M72 76L138 101L211 142L293 171L379 196L465 218',sub,1.4,'4 5'):'')+
        seq(6,i=>{const X=x[i],Y=(shifted?after:orig)[i],c=n&&Y<level?hot:i===best?sea:blue;
          return (shifted?dot(X,orig[i],4,card,sub)+run('M'+X+' '+(orig[i]-5)+'V'+(Y+6),c,1.5)+line('M'+(X-3)+' '+(Y+11)+'l3 -5 3 5',c,1.5):'')+
            (i===best?dot(X,Y,13,'none',sea):'')+dot(X,Y,6,c,card)+mid(X+17,Y-4,'ABCDEF'[i],c,17,660)})+
        summary([t('比较范围','Alternatives'),t('最低可行成本','Least cost feasible'),t('工况扰动','Disturbance'),t('最低可行成本','Least cost feasible')][n],
          [t('六种调节方案','Six plans'),t('方案 C','Plan C'),t('C 超限','C over limit'),alt?t('方案 F','Plan F'):t('方案 D','Plan D')][n],n===2?hot:sea);
      break;
    }
    case 'integration':{
      const showReply=n>=1&&!alt,showLevel=n>=2&&!alt,X=i=>124+45*i;
      art=seq(9,i=>l(X(i),45,X(i),226,rule,1,'3 4')+num(X(i),31,i+'s',sub,15,'middle'))+
        seq(3,i=>{let y=80+i*65;return tx(20,y,[t('指令','Command'),t('应答','Reply'),t('读数','Sensor')][i],sub,16)+l(120,y+6,484,y+6,rule)})+
        run('M114 86H124V55H148V86H484',blue,2.3)+dot(124,55,4,blue)+
        (showReply?run('M115 151H169V120H193V151H484',sea,2.3)+dot(169,120,4,sea):run('M115 151H484',alt?hot:sub,1.5,'3 4'))+
        (showLevel?run('M115 216H304Q320 216 342 201C389 170 419 194 484 178',blue,2.5,'6 4')+
          (n===3?run('M115 220H304Q323 220 347 203C395 176 425 199 484 188',sea,2.6):'')+
          dim(169,304,181,'3 s',sea)+sign(304,216,sea):l(115,216,484,216,alt?hot:sub,1.7,'5 4'))+
        (n===3&&!alt?end(488,111,t('虚线  仿真','Dashed · replay'),blue,15)+end(488,136,t('实线  现场','Solid · field'),sea,15):'')+
        summary([t('时间基准','Time origin'),t('通信往返','Round trip'),t('应答至读数变化','Response lag'),t('复测结果','Field check')][n],
          [t('指令发出  0 s','Command at 0 s'),'1 s','4 − 1 = 3 s',alt?t('未收到应答','No reply'):t('均在第 4 秒响应','Onset at 4 s')][n],alt?hot:sea);
      break;
    }
    case 'systems':case 'transfer':case 'deployment':art=systemsArt(id,n,alt,t);break;
    default:art=engineeringArt(id,n,alt,t);
  }
  return `<svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${base}${art}</svg>`;
}
const alternateStep={
 "workspace": [
  "版本过期",
  "Stale job"
 ],
 "generation": [
  "缺少约束",
  "Missing"
 ],
 "retrieval": [
  "误差归因",
  "Errors"
 ],
 "vision": [
  "前五命中率",
  "Top-5"
 ],
 "efficiency": [
  "文件大小",
  "File size"
 ],
 "alignment": [
  "回放十一点",
  "At 11:00"
 ],
 "forecast": [
  "仅看预测",
  "Forecast only"
 ],
 "decisions": [
  "收紧上限",
  "Tighter limit"
 ],
 "assembly": [
  "干涉检查",
  "Interference"
 ],
 "graphics": [
  "顶部净空",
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
  "校验失败",
  "Mismatch"
 ],
 "deployment": [
  "缺少组件",
  "Missing library"
 ],
 "immersive": [
  "落在台外",
  "Off target"
 ]
};
const progress=new Map();
const pad=n=>String(n).padStart(2,'0');
export function diagrams(t,stories){
  const shortNames={workspace:'LLM workspace',generation:'LLM tool use',retrieval:'Retrieval & RAG',vision:'Visual retrieval',efficiency:'Compression',alignment:'Data alignment',forecast:'Forecasting',decisions:'Simulation',assembly:'Assembly checks',graphics:'3D workshop',systems:'Batch records',integration:'Integration',transfer:'File transfer',deployment:'Deployment',immersive:'Graphics & VR'};
  const options=stories.map(([id,title],i)=>'<option value="'+i+'">'+pad(i+1)+'  '+t(title[0],shortNames[id]||title[1])+'</option>').join('');
  return `<section class="flow-lab" id="project-studies" translate="no" aria-labelledby="study-head">
    <header class="flow-header">
      <h2 id="study-head">${t('交互图解','Interactive workflow')}</h2>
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
        <div class="flow-actions"><button type="button" data-advance></button><button type="button" data-compare></button></div>
      </div>
      <figure class="flow-plot"><div class="flow-art"></div><figcaption><span class="flow-note"></span><span class="flow-source"></span><button type="button" data-form-replay><span aria-hidden="true">↻</span>${t('重播','Replay')}</button></figcaption></figure>
    </div>
    <aside class="flow-result" hidden><h4></h4><p></p></aside>
  </section>`;
}
// Closing notes relate the example to adjacent engineering decisions.
const implications={
  "workspace": [
    [
      "重试、改版和任务接管各有失效条件",
      "幂等写入防止网络重试产生重复记录。修订号识别计算期间发生的设计变更。若两个进程先后处理同一版设计，修订号完全相同，租约校验才能拦住已失去写入资格的原进程。"
    ],
    [
      "Retries, revisions and worker handoffs",
      "Idempotent writes prevent a retried request from creating a duplicate record. A revision check catches changes to the design. If a replacement worker takes over the same revision, only the lease check distinguishes the current worker from its predecessor."
    ]
  ],
  "generation": [
    [
      "设计变更如何影响交付",
      "对支持的设计类型，系统把修改前后的方案并排展示，标出受影响的部件及关联文件。交付前核对计算书、三维模型、图纸与物料清单，确保四者对应同一版设计。超出已验证范围的方案交由工程师进一步评审。"
    ],
    [
      "What changes when a design changes",
      "For supported designs, a side-by-side comparison identifies affected components and files. Before handover, reviewers verify that the calculations, 3D model, drawings and parts list all refer to the same design revision. Work outside the validated scope requires further engineering review."
    ]
  ],
  "retrieval": [
    [
      "检索指标与业务验收分开报告",
      "命中目标段落并不保证结论适用。七题检索诊断和二十四题生成评测使用不同任务，分母不能合并。后者来自一组有限的合成条款，采用隐藏方案标签的模型审查，尚未经过独立人工复核。"
    ],
    [
      "Separate retrieval diagnostics from acceptance tests",
      "The seven retrieval probes and the 24 answer evaluations test different tasks. Their denominators cannot be combined. The latter used a bounded synthetic corpus and a model reviewer blinded to the method. Independent human review is still outstanding."
    ]
  ],
  "vision": [
    [
      "区分领域适配、文本变化与跨视频泛化",
      "把完整描述换成阶段短名称，改变了候选文本，混淆分析需要单独报告。检验对新视频的泛化能力还要按完整视频划分训练与测试样本，避免同一次手术的相邻帧分散在两个集合里。"
    ],
    [
      "Three sources of variation in a retrieval test",
      "Adapter comparisons hold the text fixed. Short phase names change the candidates and warrant a separate confusion analysis. Testing generalization to unseen procedures requires a split by complete video so neighboring frames from one recording stay on the same side of the split."
    ]
  ],
  "efficiency": [
    [
      "压缩方案还要满足检索质量要求",
      "同一评估索引上，适配器量化后 Top-1 从 51.55% 降至 51.03%，Top-5 从 96.18% 降至 95.75%。这组质量变化与文件压缩、调用耗时一起，才构成选择部署精度的依据。向量压缩的存储估算另计。"
    ],
    [
      "The quality cost of reducing precision",
      "On the same evaluation index, adapter quantization moved Top-1 from 51.55% to 51.03% and Top-5 from 96.18% to 95.75%. These changes belong alongside file size and CPU timing in the precision decision. The vector storage estimate comes from a separate experiment."
    ]
  ],
  "alignment": [
    [
      "从模型偏差回溯数据生成过程",
      "当预测误差集中在某段工况时，我会从当时的特征值查回聚合窗口、原始读数和实际到达时间。对照异常标记和补录记录，可以区分采样延迟、信号中断和模型本身的偏差，再用同一时段复测。"
    ],
    [
      "Tracing a forecast error back to its inputs",
      "When errors cluster in one operating period, I trace the features back to their windows, source readings and arrival times. Quality flags and backfill history help distinguish late sampling and signal loss from a modeling error. Replaying the same interval tests the correction."
    ]
  ],
  "forecast": [
    [
      "用现场所需的提前量比较模型",
      "我将每个预测步长的误差与最近读数基线对照，重点检查现场调整所需的时间范围。若总体误差下降，工况切换时却连续错过转折，仍需回放原始信号，重新评估特征和模型选择。"
    ],
    [
      "Evaluating the horizons operators can use",
      "I compare each horizon against the last-value baseline, especially over the interval needed to make an adjustment. Lower average error can coexist with missed turning points during a change in operating conditions. Those intervals warrant a closer look at the inputs and model choice."
    ]
  ],
  "decisions": [
    [
      "从仿真结果到现场决策边界",
      "离线优化中，我交叉核对 Python 和浏览器端的计算结果。在另一项现场试运行中，设备沿用原控制方式，系统只记录建议。将建议与实际操作对照，可以识别设备限制、信号异常和需要人工复核的工况。"
    ],
    [
      "From simulation to field review",
      "I cross-checked the offline optimization results in Python and the browser. In a separate field trial, the existing controls stayed in place while the system logged recommendations. Comparing them with operator actions helped identify equipment constraints, signal issues and cases that called for human review."
    ]
  ],
  "assembly": [
    [
      "几何更新如何进入交付审查",
      "我按修订号汇总变更差异，沿配合关系核对关联件，再将计算书中的输入与图纸尺寸、物料清单逐项比对。工程师据此确认哪些文件应随模型更新，哪些参数应保留原值。"
    ],
    [
      "Following a change into release review",
      "I group differences by revision, follow mating relationships to affected parts and compare the calculation inputs with drawings and the bill of materials. Reviewers can then verify which documents need updates and which parameters should retain their previous values."
    ]
  ],
  "graphics": [
    [
      "批量绘制与交互粒度的取舍",
      "将静态零件合并绘制可以降低复杂场景中的绘制调用次数。我按评审需要保留可独立控制的设备与结构图层，让整厂浏览的性能优化不影响隐藏外壳、局部剖切和净空复核。"
    ],
    [
      "Balancing rendering cost and inspection detail",
      "Batching static parts reduces draw calls in a large scene. I keep equipment and structural layers independently controllable where the review requires it, so the same rendering strategy supports a plant overview, an isolated section and a local clearance check."
    ]
  ],
  "systems": [
    [
      "并发访问下的读写一致性",
      "监控读请求可以合并，带有业务含义的写入则需要幂等处理，防止网络重试产生重复记录。我通过断线重连和并发更新测试，对照历史快照与当前版本，检查恢复后的状态和审批依据是否一致。"
    ],
    [
      "Consistency under retries and concurrent updates",
      "Monitoring reads can share a query. Writes need idempotency so a network retry cannot create another record. I test reconnection and concurrent changes against historical snapshots and current versions to verify that the recovered state still matches the evidence behind each decision."
    ]
  ],
  "integration": [
    [
      "把试运行故障转成可复现的回归测试",
      "记录触发条件、操作顺序、设备状态和各段预期耗时，先在模拟器中复验修复，再与现场团队按原步骤复测。后续版本即使最终读数一致，也能识别应答变慢或工艺响应推迟等回归问题。"
    ],
    [
      "Turning a field issue into a regression test",
      "I record the trigger, operation sequence, device state and expected intervals. After verifying a fix in simulation, I repeat the sequence with the site team. The same test can detect a slower acknowledgment or delayed response in a later release, even when the final reading still matches."
    ]
  ],
  "transfer": [
    [
      "从单文件断点到目录级一致性",
      "我用 500 MB 单文件检查长传输中的恢复偏移，再用含 50 个文件的目录验证多文件任务。主动断开连接后，既要核对受影响文件的续传位置，也要逐个复查目录中的最终结果。"
    ],
    [
      "Testing both file and directory recovery",
      "I used a 500 MB file to test offsets during a long transfer and a directory of 50 files to exercise multi-file recovery. After deliberately disconnecting the machines, I checked the interrupted file’s resume point and verified the final files in the directory."
    ]
  ],
  "deployment": [
    [
      "将模型质量和负载表现纳入交付验证",
      "除功能验收外，我分别测量应用冷启动、检索服务初始化和模型预热耗时，用固定问题集复测召回率，再在多个 OCR 任务并发时检查 P95 延迟，识别平均响应时间可能掩盖的性能问题。"
    ],
    [
      "Testing quality and latency under load",
      "I time application startup, retrieval initialization and model warm-up separately. A fixed query set checks recall, and concurrent OCR jobs expose changes in P95 latency. These measurements distinguish startup costs, retrieval regressions and long waits under load."
    ]
  ],
  "immersive": [
    [
      "从手柄输入追到最终画面",
      "我用相同的操作序列复查交互故障。选中对象错误时先查输入与命中关系，物体跟随偏移时查空间变换，位置正确却未触发动作时核对交互规则。这个方法同样适用于游戏状态切换和场景导航。"
    ],
    [
      "Tracing an interaction through the graphics pipeline",
      "I replay the same input sequence to isolate the first mismatch. A wrong selection points to targeting, motion drift to transforms and a failed action at a valid position to interaction rules. The same approach helps diagnose navigation and game-state transitions."
    ]
  ]
};
export function mountDiagrams(root,t,stories){
  const entries=examples(t),$=s=>root.querySelector(s),opts=$('select');
  const steps=Array.from(root.querySelectorAll('[data-step]'));
  let id,stage=0,alt=false;
  $('[data-form-replay]').onclick=()=>replay($('.flow-art'));
  function update(){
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
    const [title,body]=info.steps[alt?4:stage];
    $('.flow-copy h3').textContent=title;
    $('.flow-copy p').textContent=body;
    const labels=stories[+opts.value];
    const names=t(labels[5],labels[6]);
    const nextName=names[stage+1];
    steps[3].lastElementChild.textContent=alt?t(...alternateStep[id]):names[3];
    $('[data-advance]').textContent=stage<3?t('下一步 · '+nextName+' →','Next · '+nextName+' →'):t('从头查看 ↺','Restart ↺');
    $('[data-advance]').classList.toggle('restart',stage===3);
    $('[data-compare]').hidden=stage!==3;
    $('[data-compare]').textContent=alt?t('返回原结果','Original result'):info.compare;
    $('[data-compare]').setAttribute('aria-pressed',String(alt));
    plot($('.flow-art'),draw(id,stage,alt,t),id,stage);
    $('.flow-plot').setAttribute('aria-label',steps[stage].lastElementChild.textContent+' · '+$('.flow-copy p').textContent);
    const note=id==='vision'&&stage===3?t('SurgClip · 含训练帧的完整评估集','SurgClip · Full set including training frames'):
      id==='efficiency'?t('SurgClip · 压缩实验','SurgClip · Compression study'):
      id==='decisions'||id==='forecast'?t('离线仿真示例','Illustrative simulation'):
      id==='workspace'||id==='generation'?t('工程设计 · 示例参数','Illustrative design inputs'):
      id==='retrieval'?t('独立实验 · 合成语料','Synthetic evaluation'):
      id==='vision'?t('检索示意 · 非真实手术画面','Retrieval example · Illustrated frame'):t('示意数据','Illustrative example');
    $('.flow-note').textContent=note;
  }
  const set=(i,state=false)=>{if(i===stage&&state===alt)return;stage=i;alt=state;update()};
  steps.forEach((btn,i)=>{
    btn.onclick=()=>set(i,i===3&&alt);
    btn.onkeydown=e=>{
      const idx={Home:0,End:3,ArrowRight:(i+1)%4,ArrowLeft:(i+3)%4}[e.key];
      if(idx===undefined)return;
      e.preventDefault();steps[idx].focus({preventScroll:true});set(idx,idx===3&&alt);
    };
  });
  $('[data-advance]').onclick=()=>set((stage+1)%4);
  $('[data-compare]').onclick=()=>set(3,!alt);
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
  const show=(entry,index)=>{
    id=entry[0];opts.value=String(index);root.dataset.project=id;
    [stage,alt]=progress.get(id)||[0,false];
    const labels=t(entry[5],entry[6]);
    steps.forEach((el,i)=>el.lastElementChild.textContent=labels[i]);
    update();
  };
  show.destroy=()=>dispose($('.flow-art'));
  return show;
}
