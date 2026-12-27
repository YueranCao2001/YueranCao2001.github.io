import {relatedStudy} from './archive.js?v=prism-39';
import {plot,replay,dispose} from './ink.js?v=prism-39';
// Each entry pairs the current drawing with a title and interpretation.
// The fifth state explores an alternative outcome or comparison.
function examples(t){
  return {
    workspace: {compare:t(...["模拟计算期间改版","Change the design mid-run"]), steps:[
      t(...[["一句修改要求，哪些内容该变？","工程师在工作台里提出“按规范 A 调整型材宽度，保留其余截面尺寸”。大模型从规范中找到 120 mm，把这条依据关联到草图的宽度参数。工程师能同时看到原文、准备修改的尺寸和保持不变的部分。"],["A design edit with a precise scope","An engineer asks the workspace to set a section’s width to specification A while preserving the rest of its profile. The LLM locates the 120 mm requirement and links the passage to the width in the sketch. The engineer can review the source and the proposed edit together."]]),
      t(...[["先解决两份规范的冲突","同一项目中，另一份规范把宽度写成 0.14 m。换算成毫米后，两份要求仍差 20 mm。工作台把冲突放到同一张草图上，暂停建模。工程师核对适用范围，确认采用 A，系统随任务保存这次选择。"],["Two specifications disagree by 20 mm","A second specification calls for 0.14 m. Converting both dimensions to millimetres exposes a 20 mm difference. The workspace holds the modeling job and shows both widths on the sketch. The engineer confirms that A applies, and the job records that choice."]]),
      t(...[["浏览器断开，建模继续","确认后的参数随设计版本 R1 一起提交。浏览器收到第 1 条进度后断线，计算进程仍在运行。重连时，工作台从已收到的事件编号继续订阅，补齐第 2、3 条进度。工程师回到原任务，无需重新发起计算。"],["One job survives a dropped connection","The engineer submits revision R1 and loses the connection after the first progress update. Modeling continues on a separate worker. On reconnect, the browser sends its last event ID and receives the missing updates, 2 and 3, over the same job’s event stream."]]),
      t(...[["版本和任务归属同时匹配，才允许写入","进程 A 提交了基于 R1 计算的模型。当前设计仍是 R1，任务也仍归 A 执行，服务端接受这次提交。切换任务归属或设计版本，就能看到两项检查各自拦截哪类冲突。"],["Two checks before a model can be saved","Worker A returns geometry for R1. The design is still on R1, and A still owns the job, so the service accepts the result. Hand the job to B or change the design mid-run to see which check prevents a stale write."]]),
      t(...[["旧模型不能覆盖新设计","假设计算时工程师已把宽度改为 150 mm，并保存为 R2。原进程即使仍有写入权，算出的也是 R1 的 120 mm 模型。版本检查会拒绝这次写入，保留 R2 的参数，供下一次计算使用。"],["A valid worker can return an obsolete model","While R1 is running, the engineer changes the width to 150 mm and saves R2. The worker still owns the job, but its 120 mm model belongs to R1. The service refuses the write and leaves the new inputs intact for the next calculation."]])
    ]},
    generation: {compare:t(...["移除间隙要求","Omit the clearance"]), steps:[
      t(...[["从对话中分清已知量和待求量","“保留这根轴，把单侧间隙调到 1 mm，更新模型和图纸。”大模型需要从现有零件读取轴径，把 1 mm 识别为间隙要求，并把孔径留给求解器计算。三类参数各有来源，工程师可以在执行前逐项确认。"],["What should the model decide?","“Keep the shaft, allow 1 mm of clearance on each side, and update the model and drawing.” The LLM identifies a dimension to read from the part, a constraint supplied by the engineer and an unknown for the solver. Each input has a source the engineer can inspect."]]),
      t(...[["让工具按依赖关系协作","读取轴径和查询设计要求可以并行。求解器需要两项输入，建模工具需要经过校验的孔径，制图工具则依赖更新后的零件。把先后关系写入执行计划后，某个输入变化时就能追踪哪些结果需要重算。"],["Build the execution plan around dependencies","Reading the shaft and retrieving the clearance requirement can run in parallel. The solver needs both inputs. The modeling tool needs a verified diameter, and the drawing depends on the updated part. This dependency graph also identifies which outputs a later change invalidates."]]),
      t(...[["把设计约束落实到每次工具调用","执行前，平台核对单位和尺寸关系，再检查工程师是否确认了变更。按 24 mm 轴径与 26 mm 孔径反算，单侧间隙恰好是 1 mm。两项检查都通过后，建模工具才会收到请求。"],["Check the proposed call against the design","The platform checks the units and geometry, then verifies approval. A 26 mm bore around a 24 mm shaft leaves the specified 1 mm on each side. The modeling tool receives the request only when the dimensions and authorization both check out."]]),
      t(...[["用导出的模型复核计算结果","建模工具报告执行成功后，重新打开导出文件，在剖面上独立测量孔径。实测值、求解结果和图纸标注在这里都是 26 mm。这个检查能发现参数传递、几何构造或文件导出时引入的差异。"],["Measure the exported part independently","A successful tool call tells us the job finished. Reopening the exported geometry and measuring the bore in section checks what it produced. Here the measured diameter, solver result and drawing all read 26 mm. A discrepancy would point to a problem in parameter transfer, modeling or export."]]),
      t(...[["缺了间隙要求，哪些步骤还能做？","轴径仍能从零件中读取，但只知道 24 mm 无法确定配合关系。工作台保留已经核实的输入，向工程师追问目标间隙。求解、建模和出图都等待这个值，避免模型自行补出一个看似合理的尺寸。"],["Stop only the dependent calls","The platform can still read the shaft diameter, but 24 mm alone cannot specify the fit. It preserves the verified measurement and asks the engineer for the missing clearance. Sizing, modeling and drawing wait for that decision."]])
    ]},
    retrieval: {compare:t(...["查看 11 题的差异","Inspect the 11 differences"]), steps:[
      t(...[["从一条例外规定追到原页","一份多次修订的文件中，检索命中了例外条款。它对当前问题适用吗？我先把扫描页的文字、表格和条款位置关联起来，对识别不确定的区域做视觉复核。检索只返回允许访问的内容，每条引文都能定位到原页。"],["Start with a passage a reader can inspect","A search finds an exception in a document with several revisions. Does it apply here? I link recognized text and tables to their locations on the scanned page and recheck ambiguous regions with a vision model. Search respects access permissions and preserves a path back to the original passage."]]),
      t(...[["一条命中还不足以作答","例外条款引用了基础规则，适用日期还可能跨越两次修订。检索需要补齐两组证据，分别回答“哪些条件可以例外”和“当时哪一版有效”。查询可以改写，引文必须保留原文及其位置。"],["Recover the rule behind the exception","The exception refers to a base rule, and a revision may have changed the rule before the date in question. Retrieve both clauses and compare the effective dates of the two versions. Queries may be expanded, but citations must point to the original wording."]]),
      t(...[["把日期和版本判断交给程序复核","在独立的合成文档实验中，我给两条流程相同的问题、原文和模型。一条直接生成答案与引文。另一条让模型选出有依据的日期和来源类型，再由程序确定版本、计算期限并核验引用。缺少关键日期时，答复须说明缺口。"],["Which decisions should be deterministic?","In a separate synthetic study, both pipelines received the same questions, passages and model. One generated answers and citations directly. In the other, the model selected supported dates and source types. Code applied version rules, computed deadlines and checked citations. A missing date required an explanation."]]),
      t(...[["同一问题换种问法，再查一遍依据","12 个问题各有两种问法，共 24 题。评审核对答案完整性、必要引用，以及证据不足时的拒答理由。自由生成通过 13 题，结构化流程通过 24 题。两条流程的提示词和后处理也不同，差异反映的是整套方案的表现。"],["Test the claim twice, in different words","Each of 12 questions had two phrasings. Review covered completeness, required citations and reasons for abstaining. Direct generation passed 13 of 24 cases. The structured pipeline passed all 24. Prompts and postprocessing also differed, so this comparison measures the complete pipelines."]]),
      t(...[["多通过的 11 题，难在哪里？","逐题复查后，8 题涉及日期与适用版本，2 题要求同时引用基础规则和例外，另 1 题缺少有效日期。按原因保留回归样例，后续更换模型或调整检索时，就能看出哪种判断受到了影响。"],["What explains the eleven extra passes?","Eight cases turned on dates and applicable versions. Two needed both the exception and the base rule. One lacked a required date. Keeping these cases grouped by cause lets a regression test reveal which decision changed after a model or retrieval update."]])
    ]},
    vision: {compare:t(...["改看前五名","Allow five candidates"]), steps:[
      t(...[["把视频变成可逐帧复查的检索任务","相邻阶段会出现相同器械，仅凭物体类别很难区分。我按时间戳把关键帧与人工标注关联起来，让每帧在七条阶段描述中查找最匹配的一条。图中选中的帧属于 D，评分前模型看不到这个答案。"],["Give each frame a reference answer","Adjacent phases can show the same instrument. I matched keyframes to annotations by timestamp and asked the model to rank seven phase descriptions for every frame. The selected frame belongs to phase D. That annotation is reserved for scoring."]]),
      t(...[["用相同画面和文字比较两版模型","我保留 CLIP 的图像和文字编码器，训练轻量适配器调整特征。原模型和适配后的模型使用同一帧、同一组阶段描述。把向量归一化后，逐一计算图文余弦相似度，就能比较适配前后的排序。"],["Keep the inputs fixed while adapting CLIP","I kept the CLIP image and text encoders and trained a lightweight adapter. Both versions receive the same frame and the same seven descriptions. After normalization, cosine similarity gives each candidate a score, so any change in rank can be traced back to the same frame."]]),
      t(...[["正确描述排第三，算命中吗？","这帧的首选是 B，人工标注 D 排第三。如果系统只能返回一个阶段，这次判断就错了。如果把前五个候选交给人复核，正确答案仍在其中。保留完整排名，才能把首选错误和候选遗漏分开分析。"],["Does third place count as a hit?","B ranks first, while the annotated phase D ranks third. A system returning a single answer gets this frame wrong. A reviewer offered five candidates can still find D. Saving the complete ranking separates a wrong first choice from an omission."]]),
      t(...[["适配后，更多正确描述排到首位","在同一组 184,578 帧上，正确描述位列第一的比例从 17.77% 升至 51.55%，提高 33.78 个百分点。这个口径最接近只返回一个答案的场景。索引含训练帧，因此不能据此推断模型在新视频上的表现。"],["More correct descriptions reach first place","On the same 184,578 frames, the correct phase ranked first 51.55% of the time after adaptation, up from 17.77%. That gain of 33.78 percentage points measures single-answer accuracy on an index that includes training frames. It does not establish performance on new videos."]]),
      t(...[["保留五项候选后，仍有多少遗漏？","七条描述中保留五条，正确阶段的覆盖率从 83.96% 升至 96.18%。换句话说，适配后的模型仍有 3.82% 的帧没把正确答案放进前五名。这个指标衡量候选列表的覆盖能力，不能当作首选准确率。"],["How often is the answer missing from the shortlist?","With five of seven candidates retained, coverage increases from 83.96% to 96.18%. The adapted model still leaves the correct phase off the shortlist for 3.82% of frames. Coverage answers a different question from first-choice accuracy."]])
    ]},
    efficiency: {compare:t(...["并排比较部署代价","Compare the trade-offs"]), steps:[
      t(...[["只替换适配器，固定其余条件","要评估 INT8 量化值不值得，先确定改动发生在哪里。我保留 CLIP 主干、相同的评估索引和候选描述，只替换轻量适配器。文件大小、检索质量和 CPU 调用时间分别测量，避免把一个组件的变化当成整条链路的收益。"],["Change one component at a time","I kept the CLIP backbone, evaluation index and candidate descriptions fixed. Only the lightweight adapter changes between FP32 and dynamic INT8. I measured the adapter file, retrieval quality and CPU call time separately to see which deployment constraints quantization actually improves."]]),
      t(...[["适配器文件缩小了 74.7%","以相同单位比较导出的权重文件，FP32 占 2.006 MiB，INT8 占 0.507 MiB。每份适配器节省约 1.5 MiB。未量化的主干仍占用原来的空间，整个安装包能节省多少取决于适配器在其中的占比。"],["A 74.7% smaller adapter file","The exported FP32 adapter occupies 2.006 MiB. Dynamic INT8 brings it down to 0.507 MiB, saving about 1.5 MiB per copy. The backbone is unchanged, so the saving across an installation depends on how much of it the adapter accounts for."]]),
      t(...[["复测量化后丢失的检索质量","在相同的评估索引上，Top-1 从 51.55% 降至 51.03%，Top-5 从 96.18% 降至 95.75%。首位准确率下降 0.52 个百分点，前五覆盖率下降 0.43 个百分点。是否接受这项损失，取决于产品返回单个答案还是候选列表。"],["Measure what the smaller file costs in accuracy","On the same evaluation index, Top-1 falls from 51.55% to 51.03% and Top-5 from 96.18% to 95.75%. That is a loss of 0.52 and 0.43 percentage points respectively. The relevant tolerance depends on whether the product returns a single prediction or a shortlist."]]),
      t(...[["文件更小，这台 CPU 上却更慢","单独计时，FP32 适配器每次调用耗时 0.0474 ms，INT8 为 0.1605 ms，约为前者的 3.39 倍。这次测试中，压缩节省了磁盘空间，却增加了计算时间。要知道用户能否感受到差异，还要计入图像编码与检索。"],["The smaller adapter runs slower on this CPU","An FP32 call took 0.0474 ms. INT8 took 0.1605 ms, about 3.39 times as long. The smaller file saves disk space at the cost of more time per adapter call on this CPU. Measuring the effect on a user request would also require timing image encoding and search."]]),
      t(...[["把部署选择放回实际约束","若安装空间最紧张，INT8 有明确的体积优势。若优先考虑这台 CPU 上的调用时间和首位准确率，FP32 两项都占优。换硬件时需要重新计时，再根据可接受的质量损失决定采用哪种精度。"],["Choose precision against the actual bottleneck","INT8 wins on disk footprint. FP32 wins on both first-choice accuracy and call time on this CPU. A different processor could change that balance. I would rerun the timing on the target hardware and compare the measured accuracy loss with the product’s tolerance."]])
    ]},
    alignment: {compare:t(...["推进到 11:00","Advance to 11:00"]), steps:[
      t(...[["10 点的模型能看到 9 点的化验结果吗？","样品采自 09:00，报告在 11:00 才送达。分析生产过程时，化验值应当关联 09:00 的工况。回放预测时，系统却要等到 11:00 才能使用它。我在数据模型中保留这两个时间，分别回答“测的是什么时候”和“什么时候才知道”。"],["Could a 10:00 forecast use the 09:00 sample?","The sample describes operating conditions at 09:00, but its result arrived at 11:00. I keep both timestamps on the record. One links the measurement to the process that produced it. The other determines when a forecast could first use it."]]),
      t(...[["先查采集链路，再做窗口统计","仪表 A 每 15 分钟采一次，仪表 B 每 30 分钟采一次。按各自的采样周期检查，B 在 09:30 有两条记录，10:30 缺了一条。直接求均值会让重复时刻占双份权重。我保留原始记录，并把重复与缺测分别标记。"],["Audit the readings before averaging","Meter A samples every 15 minutes and B every 30. Checking each against its own schedule reveals two records for B at 09:30 and none at 10:30. A simple mean would give one time slot twice the weight. I flag both defects and retain the source readings for review."]]),
      t(...[["把不同采样频率的信号对齐","对齐时，先核对 09:30 两条记录是否来自同一次采样。图中按确认后的重复记录去重，10:30 仍保留缺口。化验结果则从收到报告的时刻起才可使用，同时保留回查原采样时刻的关联。"],["Align streams without inventing readings","In this example the two 09:30 entries describe the same observation, so only one counts. The missing 10:30 slot stays empty. The lab value becomes available at 11:00 and retains a link to its 09:00 sample. All three sources now share a timeline without losing their original sampling rates."]]),
      t(...[["按预测时刻重建一次真实输入","将回放时钟停在 10:00。此前已到达的仪表记录可以参与特征计算，09:00 的样品仍在等待报告。如果只按采样时间连接两张表，离线模型就会比现场提前一小时看到结果。"],["Rebuild the inputs available at 10:00","At the 10:00 cutoff, the feature window contains the meter readings already received. The sample exists, but its result is still pending. Joining on sample time alone would give the backtest an hour of advance knowledge unavailable to the live model."]]),
      t(...[["补录可以更新现在，不能改写过去","到 11:00，报告进入新一轮预测。此时再次回算 10:00 的输入，化验值仍应缺席。把这两次查询放进同一项回归测试，就能在补录、重算或调整关联规则后发现时间泄漏。"],["Late data belongs to a later forecast","The 11:00 forecast can use the report. Rebuilding the 10:00 feature window now must still exclude it. I test both queries together so that a backfill, a feature rebuild or a change to a join cannot silently introduce future information."]])
    ]},
    forecast: {compare:t(...["与基线比较","Compare with baseline"]), steps:[
      t(...[["怎样判断预测能提前多久发挥作用？","生产调节需要提前量，验证集也要模拟真实的预测顺序。我留出连续时段或完整批次，再按目标时刻检查训练窗口。只要八个预测目标中有一个进入留出段，整个窗口就不能用于训练。"],["How much warning does a forecast provide?","An operator needs time to act. To test how much warning a model can provide, I hold out complete runs or consecutive periods. A training window must end before that boundary, including its last target. Even one of eight targets crossing the split would expose part of the evaluation period."]]),
      t(...[["把输入变化和过程响应放在一起看","在这个示例中，输入信号先上升，过程读数随后才跟上。我保留多路信号的滞后值和滚动统计量，让模型区分“刚开始变化”和“变化已经传到下游”。所有特征都只用预测起点之前或当时已到达的读数。"],["Represent the delay between input and response","The input rises before the measured response follows. Lagged values show when the change began, while rolling statistics capture the recent level and variation of each signal. Features at the forecast origin use only readings already available at that time."]]),
      t(...[["从同一起点比较八个提前量","模型预测信号将在第 5 步达到峰值。作为参照，最简单的基线将起点的最后一次读数保持八步不变。两条预测共用同一份历史输入，后续实测返回后，就能判断复杂模型在哪些提前量上确有增益。"],["Compare eight horizons from the same origin","The forecast rises to a peak at step five. A persistence baseline holds the last reading constant for all eight steps. Saving both trajectories at the same origin makes it possible to measure the value of the model at each lead time as observations arrive."]]),
      t(...[["峰值晚了两步，调节方向也会改变","实测信号在第 3 步见顶，预测直到第 5 步才转向。两步之间现场读数已经下降，模型仍预示上升。若提前调节依赖变化方向，这段时间的误判比一个全程平均误差更值得复盘。"],["Two steps late at the turning point","The signal peaks at step three. The forecast keeps rising until step five. For two steps it points in the opposite direction to the measured process. An adjustment based on the predicted trend would be particularly sensitive to this interval."]]),
      t(...[["拆开预测区间，模型优势发生反转","用图中示例序列计算平均绝对误差，前四步模型为 7，基线为 23。后四步模型升至 22.75，基线降至 5。选模时需要把业务要求的提前量单独拿出来评估，再用更多批次确认这一差异能否复现。"],["The better forecast changes with the horizon","On this illustrative trace, mean absolute error is 7 for the model and 23 for persistence over steps 1–4. Over steps 5–8 it is 22.75 and 5 respectively. Model selection should reflect the lead time an operation needs and check that advantage across many runs."]])
    ]},
    decisions: {compare:t(...["收紧风险上限","Tighten the limit"]), steps:[
      t(...[["降低质量风险要付出多少调节成本？","制造质量优化需要同时考虑质量风险和调节成本。我用差分进化搜索候选参数，保留帕累托前沿上的方案。六个点分别代表一套示例参数，横轴是调节成本指数，纵轴是质量风险指数。从 A 到 F，降低风险需要付出更高的调节成本。"],["How much does it cost to reduce risk?","I use differential evolution to search for operating settings and retain the Pareto frontier of quality risk and adjustment cost. Six illustrative candidates show the trade-off in relative units. Moving right reduces risk, but each reduction requires a more expensive adjustment."]]),
      t(...[["先排除越界方案，再比较成本","将风险指数上限定为 55，A 和 B 虽然便宜，却都超限。C 以 24 的成本成为可行方案中最便宜的一个，但风险指数已达 48，距离上限只剩 7 点。接下来要检验这点余量能否覆盖工况变化。"],["Check the margin on the cheapest feasible plan","At a risk limit of 55, A and B are too risky. C has the lowest feasible cost index at 24. Its risk of 48 leaves just seven points of headroom. The next test asks whether that margin survives a change in operating conditions."]]),
      t(...[["固定控制方案，改变仿真工况","对六组参数施加相同的工况扰动。C 的风险指数从 48 上升到 61，超过上限 6 点。空心点标出原始估计，实心点表示扰动后结果。原先最省成本的可行方案在这次试验中失效。"],["Stress the same settings under changed conditions","Each candidate faces the same disturbance. Hollow markers show the original risk estimates and solid markers show the new ones. C rises from 48 to 61, six points above the limit. Its original cost advantage no longer makes it a feasible choice."]]),
      t(...[["从可行方案中找到替代策略","扰动后仍达标的是 D、E、F。若目标是在满足质量要求的前提下尽量降低调节成本，应选择 D。与原方案 C 相比，成本指数增加 6 点，风险指数回到 45，距上限还有 10 点余量。"],["Find a replacement within the limit","D, E and F remain feasible under the disturbance. D has the lowest cost of the three. Compared with the original selection C, its cost index increases by six points and its risk is 45, leaving ten points of headroom under the limit."]]),
      t(...[["量化更严格质量要求的代价","保持扰动不变，将风险上限从 55 下调到 25。此时 D 和 E 都无法满足要求，只剩 F。成本指数从 30 升至 42。这个差额反映当前候选集下收紧约束的代价，也提示何时值得扩大搜索范围。"],["What does a tighter risk limit cost?","With the disturbance unchanged, lowering the limit from 55 to 25 eliminates D and E. Only F remains. The cost index rises from 30 to 42. That twelve-point premium applies to this set of candidates and can justify a wider search for alternatives."]])
    ]},
    assembly: {compare:t(...["缩小孔径至 22 mm","Set bore to 22 mm"]), steps:[
      t(...[["同轴的两个零件，能不能自由滑动？","将轴和套筒沿共同轴线展开，先定位决定配合的两个圆柱面。图中轴径和孔径均为 24 mm，公称间隙为零。即便装配约束全部满足，设计仍未给滑动留出余量。下一步要改变孔径，同时保持轴径和轴线位置不变。"],["Will two concentric parts slide freely?","Separating the shaft and sleeve along their common axis exposes the two mating surfaces. A 24 mm shaft in a 24 mm bore leaves zero nominal clearance. All assembly constraints can be satisfied while the sliding requirement remains unresolved. The next change must open the bore without moving the axis or resizing the shaft."]]),
      t(...[["让孔径变化，保持装配基准不动","在参数化模型中，将孔径从 24 mm 改为 26 mm。两张端视图使用相同的比例和定位基准。对比轴心、轴的外轮廓和套筒内壁，既能确认目标尺寸已经更新，也能排查关联约束是否带动了本应固定的零件。"],["Preserve the assembly axis as the bore changes","The parametric model increases the bore from 24 to 26 mm. Both end views use the same scale and datum. Comparing the centerlines and mating edges checks that only the bore moved, catching any unintended change to the shaft or its position."]]),
      t(...[["把直径差换算成单侧间隙","放大配合面的局部剖面。孔径比轴径大 2 mm，同轴装配时两侧各留 1 mm。这里得到的是公称值。若要判断制造偏差会不会导致卡滞，还需将允许的最小孔径与最大轴径代入同一计算。"],["Translate a diameter change into radial clearance","The enlarged section shows where the two millimeters of diameter difference go. With concentric parts, each side has one millimeter of nominal clearance. Checking for binding under manufacturing variation would require repeating the calculation with the minimum bore and maximum shaft diameters."]]),
      t(...[["沿剖切线追踪一次尺寸变更","从端视图沿 A–A 剖开，在纵剖面上复核套筒内壁和轴的外缘。孔径应更新为 26 mm，轴径仍为 24 mm。把变更项和固定项一起检查，才能识别图纸标注未更新、关联件被意外修改等问题。"],["Trace the change from end view to section","Section A–A cuts through the center of the assembly. The sleeve bore should now read 26 mm and the shaft should still read 24 mm. Checking both the changed and unchanged dimensions exposes stale drawing annotations and unintended edits to related parts."]]),
      t(...[["模型可以重建，装配却会干涉","将孔径改为 22 mm，轴径仍为 24 mm。此时径向间隙为 −1 mm，剖面高亮区域表示材料重叠。几何重建能够完成，但自由滑动的功能要求已经失效，设计应退回修改。"],["A valid model can still fail the fit check","A 22 mm bore around the unchanged 24 mm shaft gives a signed clearance of −1 mm. The highlighted band shows the overlap. The geometry can regenerate, but the intended sliding fit fails and the design needs revision."]])
    ]},
    graphics: {compare:t(...["检查上方净空","Check headroom"]), steps:[
      t(...[["设备放得下，检修时拆得出来吗？","从整座车间开始，屋面和立柱提供了建筑边界，也遮住了设备之间的通道。假设要从中间机组取出部件，先要核对两侧通道的净宽，再看上方有没有足够的拆卸行程。两次检查都应使用同一个三维模型。"],["Will there be room for maintenance?","The workshop shell defines the building envelope but obscures the spaces between machines. Removing a part from the middle unit raises two questions. Which aisle provides more room for transport, and is there enough headroom to lift the part clear? Both checks should use the same model."]]),
      t(...[["隐藏建筑外壳，保留设备之间的关系","切换图层后，三台设备仍使用原来的坐标和方向。中间的 02 号机组两侧各有一条通道。斜视图便于识别设备和路径，但透视与遮挡可能误导宽度判断，需要固定测量位置后再比较。"],["Reveal the aisles without moving any equipment","Hiding the building shell leaves all three machines in their original coordinates and orientations. An aisle runs along each side of unit 02. The oblique view identifies the routes, but the viewing angle and occlusion make direct width estimates unreliable."]]),
      t(...[["从俯视图确定两条通道的共同测点","在俯视图上选定穿过三台设备的 A–A 剖切线，沿线提取设备外轮廓与底座边界。这样，两条通道的测量位置一致。后续视角和图层可以继续变化，测点仍固定在模型坐标上。"],["Anchor both measurements to one cut plane","In plan view, the A–A line crosses the footprints of all three machines. Extracting the profiles along that line places both aisle measurements at the same station. The plane stays anchored in model coordinates as the camera and visible layers change."]]),
      t(...[["用横剖面定位运输路径的瓶颈","在 A–A 处，02 与 03 之间的净宽约为左侧通道的 2.1 倍，右侧值得优先核查。运输方案还要沿路线逐段比较最小净宽、部件外廓和转弯所需的空间。单个剖面只能帮助筛选路线。"],["Locate the bottleneck in section","At A–A, the aisle between units 02 and 03 is about 2.1 times as wide as the left aisle. That makes it the first route to investigate. Confirming passage still requires checking the narrowest points, the part envelope and the space needed to turn along the entire route."]]),
      t(...[["恢复屋面，检查垂直拆卸行程","保持剖切面不动，恢复屋面结构。02 号机组上方的净空最小。即使右侧通道足够宽，部件也必须先抬升到能够横移的高度。将所需行程和梁底净空放在一起检查，才能判断这条拆卸路径是否成立。"],["Check the lift before the horizontal move","Restoring the roof at the same section reveals the smallest overhead clearance above unit 02. Even a wide aisle is of little use if the part cannot first rise high enough to move sideways. The required lift needs to fit below the lowest overhead structure."]])
    ]},
    systems: {compare:t(...["改为退回申请","Return the request"]), steps:[
      t(...[["从批次记录回查原始读数","生产监控持续刷新，交班时要核对的却是某一批次、某台设备在特定时刻的读数。沿批次时间轴定位到 09:00，仪表与设备日志都显示 68。这条带时间戳的观测，是核对电子批记录的依据。"],["Recover the reading behind a batch entry","A live dashboard keeps changing. A shift review needs a specific observation from a particular batch and instrument. At 09:00, the instrument and equipment log both show 68. That timestamped sample becomes the reference for checking the signed batch record."]]),
      t(...[["同一次采样，为何出现 68 和 86？","设备日志为 68，已签字的批记录却是 86。核对批次、设备与采集时间后，再查看填报过程，操作员确认录入时颠倒了数字。直接改回 68 会破坏原签字和原始内容之间的对应关系。"],["Why does the signed entry read 86?","The equipment log says 68 but the signed entry says 86. After matching the batch, device and sampling time, the operator confirms a transposition during entry. Overwriting 86 would attach the original signature to a value the reviewer never saw."]]),
      t(...[["让拟改值和生效值同时可查","操作员提交更正申请，附上日志和原因。复核人能在同一处对照原签值 86 与拟改值 68。审批期间，生产报表仍读取已签版本，监控端继续接收实时数据。"],["Keep pending changes out of signed reports","The operator submits the reason and supporting log. Reviewers can compare the signed value of 86 with the proposed 68. Until approval, the signed record still returns 86. The monitoring view continues to show incoming observations independently."]]),
      t(...[["批准后，下一班仍能还原原记录","授权人员复核并签字，生效值更新为 68，原签记录 86 与当时的签字一起保留。下一班从当前值回查，可以看到变更由谁提出、依据哪条观测、为何更正，以及哪次审批使它生效。"],["Trace an approved change across shifts","An authorized reviewer signs the correction, making 68 effective. The original 86 stays with its original signature. The next shift can trace the current value back to the person who proposed it, the source observation, the reason and the approval that put it into effect."]]),
      t(...[["申请退回，业务记录会怎样变化？","仍以同一次观测为例，改为退回更正申请。审批历史新增退回决定，生效值保持 86，拟改值 68 只出现在申请中。核对历史和当前值这两处结果，能发现界面已显示退回、后台却提前改值的错误。"],["What changes when review fails?","Return the same request instead of approving it. The decision appears in the review history, but 86 stays in effect and 68 remains a proposal. Checking both outcomes catches a subtle defect where the interface shows a rejection after the service has already changed the record."]])
    ]},
    integration: {compare:t(...["模拟应答缺失","Remove the reply"]), steps:[
      t(...[["指令已发出，设备为何还没动？","联调时先与现场工程师确认三个信号的含义。应用发出指令、控制器确认接收、传感器检测到变化，各自对应一条记录。将三路日志对齐到同一时钟，以发送时刻为零点，才能判断时间消耗在哪一段。"],["A command went out. What happened next?","I map three signals with the site team before analyzing a delayed response. The application logs transmission, the controller acknowledges receipt and a sensor records a physical change. Aligning all three clocks to the command gives each interval a clear meaning."]]),
      t(...[["收到应答后，还需确认什么？","控制器在第 1 秒返回接收确认，传感器仍未变化。这一秒是通信往返时间。按本例的接口约定，应答只能证明指令已送达，操作是否完成还要看执行状态和后续现场读数。"],["What the acknowledgment confirms","The controller acknowledges the request at one second. The sensor has yet to change. This gives a one-second round trip. Under this interface contract, confirming execution still requires the device state and the subsequent sensor trace."]]),
      t(...[["用回放区分通信延迟与设备响应时间","我在本地模拟器中重现相同的操作顺序。第 1 秒收到应答，第 4 秒读数开始上升，间隔为 3 秒。这段时间可能包括执行、过程变化和采样延迟，单凭两条时间戳还不能归因给某一台设备。"],["Isolate the three seconds after receipt","In the simulator, the reply arrives at one second and the sensor starts rising at four. The remaining three seconds can include actuation, process dynamics and sampling delay. These timestamps isolate the interval worth investigating without assigning it to a particular device."]]),
      t(...[["用两条曲线核对现场复测结果","以发送时刻为起点，现场与模拟读数均在第 4 秒开始上升，说明响应起点符合预期。随后两条曲线逐渐分开。若验收要求覆盖变化幅度与稳定时间，还需分别对照允许偏差，才能判断整段响应是否合格。"],["Compare the field trace with the replay","Both traces begin to rise at four seconds, meeting the onset criterion. Their amplitudes then diverge. If the acceptance test also specifies response magnitude or settling time, each needs its own tolerance check before the team can sign off."]]),
      t(...[["没有应答时，先查最后一条确定的事件","应用只留下发送记录，既没有应答，也没有可见的读数变化。此时不能判断是请求未送达，还是应答丢失。先核对设备端的接收与发送日志，再决定复现哪一段，避免盲目重发导致重复执行。"],["Find the last confirmed event","The application logged a send, but there is neither a reply nor a sensor change. The command may have failed to arrive, or the reply may have been lost. Checking the device logs for receipt and transmission narrows the fault and avoids blindly repeating a command that may already have run."]])
    ]},
    transfer: {compare:t(...["改变第 9 块内容","Alter block 9"]), steps:[
      t(...[["发送端显示已发，接收端保存了多少？","多线程 TCP 文件服务需要在连接中断后恢复进度。图中将 12 KiB 文件拆成 12 块，第 6、7 块仍在传输，接收端只连续写入了前 5 块。若按发送进度续传，文件中间就可能留下缺口。"],["Which bytes survived the disconnect?","In this example, a multithreaded TCP service sends a 12 KiB file in twelve blocks. Blocks six and seven are in flight when the connection drops. Only five blocks have been written in sequence at the destination. Resuming from the sender’s counter could leave a gap."]]),
      t(...[["重连时由接收端给出断点","接收端报告连续写入了 5 KiB，即 5,120 字节。双方以文件起点为零，将下一次读取与写入的偏移量都设为 5,120。第 6 块是恢复传输的起点，前 5 块可以直接保留。"],["Let the receiver set the resume point","On reconnect, the receiver reports a contiguous prefix of 5 KiB, or 5,120 bytes. Both machines seek to byte offset 5,120 from the start of the file. Transfer can resume at block six without sending the first five blocks again."]]),
      t(...[["跨过断点，检查是否重写或漏写","第 6 至第 9 块补写后，接收端累计写入 9 KiB，剩余 3 KiB。对照源文件检查第 5 块末尾和第 6 块开头，再核对累计长度，可以定位只在重连时出现的重复写入和跳字节问题。"],["Check both sides of the boundary","Writing blocks six through nine brings the total to 9 KiB, with 3 KiB left. I compare the end of block five and the start of block six with the source and check the running length. This exposes repeated or skipped bytes specific to reconnection."]]),
      t(...[["进度达到 100% 后再验收内容","接收端收到完整的 12 KiB 后，先核对总长度，再比对源文件与目标文件的内容。图中两行分别表示源和目标，12 块均相符。中断恢复的任务与一次传完的任务必须满足相同的成功条件。"],["A full progress bar still needs verification","The destination has all 12 KiB. The service checks the final size and then compares contents with the source. The two rows show matching data across all twelve blocks. A resumed job must satisfy the same completion criteria as an uninterrupted transfer."]]),
      t(...[["长度完全相同，文件仍然可能出错","只改动目标文件第 9 块中的数据，保留总字节数。两端长度相同，内容校验却能识别差异。这个对照用例检验服务是否会把收到全部字节误判为文件传输成功。"],["Catch corruption that a size check misses","Change the contents of block nine at the destination while preserving its length. Both files still contain 12 KiB, but the content check fails. This case verifies that a byte counter alone cannot mark a corrupted transfer as successful."]])
    ]},
    deployment: {compare:t(...["移除运行库","Remove runtime"]), steps:[
      t(...[["推理服务离开开发环境，还缺什么？","在隔离网络中，目标主机无法在线安装依赖。我先核对算力、驱动和运行环境，把组件分成可沿用、版本冲突与缺失三类。需要替换或补齐的部分，必须在进入现场前备好。"],["What will the offline host need?","The target machine cannot fetch dependencies during installation. I check compute capacity, drivers and the runtime against the inference service’s requirements. Classifying components as compatible, conflicting or missing determines which replacements and additions must travel with the release."]]),
      t(...[["把应用、模型和索引锁定到一份清单","应用能启动，仍可能加载了旧模型或不匹配的检索索引。我为应用、模型、索引和运行库分别记录版本。离线包带齐所需文件，安装后逐项核对实际加载的版本，后续升级也能定位发生变化的组件。"],["Verify what the service actually loads","An application can start with an obsolete model or the wrong retrieval index. I record the application build, model, index and runtime in one manifest. After offline installation, I verify each loaded version against it. The same manifest identifies changes at the next upgrade."]]),
      t(...[["切断服务，再运行同一次查询","以检索功能为例，选定一条测试查询和预期命中的资料。记录首次运行结果后中断服务，再启动并重复查询。对照恢复前后的命中文档，能发现进程虽已重启，索引却没有正确加载的问题。"],["Repeat a known query after a restart","For a retrieval check, I pair a test query with a document it should find. I record the first result, interrupt the service, restart it and repeat the query. Comparing the documents returned catches an index that failed to reload even though the process came back up."]]),
      t(...[["让维护团队独立复现验收结果","交接时把实际安装版本、验收用例和待复测项关联起来。维护人员可以在升级后重放同一查询，核对预期文档与恢复结果。若结果变化，先比较组件清单，再判断应继续排查还是按预案回退。"],["Hand over a repeatable acceptance test","I hand over the installed versions, acceptance cases and outstanding checks. After an upgrade, maintainers can replay the same query and verify retrieval after restart. A difference in results can then be investigated against the manifest before deciding whether to roll back."]]),
      t(...[["补齐依赖后，哪些测试需要重跑？","移除运行库后，版本核对首先失败。用离线包补装匹配版本，重新检查依赖，再做一次查询和中断恢复测试。只有这组结果对应修复后的运行环境，才能作为最终交接依据。"],["Retest the environment that will ship","Removing the runtime causes the manifest check to fail. After installing the matching library offline, I verify the loaded versions and repeat both the query and recovery test. The acceptance record must describe the corrected installation the team will maintain."]])
    ]},
    immersive: {compare:t(...["在区域外松手","Release outside"]), steps:[
      t(...[["将手柄输入绑定到射线命中的物体","在 Unity VR 原型里，手柄射线命中方块，按下扳机后将抓取状态绑定到这个对象。旁边的圆环保持原位。用两个可交互物体做对照，能检查射线选中的对象与实际接收输入的对象是否一致。"],["Does the selected object receive the input?","In the Unity VR prototype, a controller ray hits the block. Pressing the trigger binds the grab to that object. The ring stays on the bench. Two interactive objects make it possible to check that the ray target and the object receiving input are the same."]]),
      t(...[["手柄平移时，抓取点不能漂移","保持朝向不变，将手柄向右平移。方块应移动相同距离，抓取点相对手柄的位置不变。若画面中的方块滑动，我会依次核对手柄位姿、抓取偏移和物体的世界坐标，找出从哪一次变换开始出现偏差。"],["Track a fixed grip through a translation","Move the controller to the right without rotating it. The block should travel the same distance and retain its grip offset. If it slips, I compare the controller pose, local grip offset and object position in world space to isolate the transform that introduced the drift."]]),
      t(...[["头显中看似对齐，空间上是否到位？","从头显看，方块的投影已落在台面的目标区域内，但它仍悬在上方。切到侧视图才能看清高度差。松开扳机时，需要在场景坐标中判定落点，不能只依据屏幕上的重叠。"],["An apparent match can hide a depth error","In the headset, the block appears aligned with the target on the bench. A side view reveals that it is still above the active region. On release, the interaction needs a world-space test because overlap in the projected view alone cannot establish placement."]]),
      t(...[["画面更新后，再试一次抓取","方块进入有效区域后松手，方块和圆环合成为一个新部件。再次发出抓取事件，只有成品应当响应。这个检查能够发现原材料已经从画面消失，却仍保留碰撞体或输入绑定的问题。"],["Test the next grab after crafting","Releasing inside the target combines the block and ring into one part. On the next grab, only the new part should respond. This check catches consumed materials that disappeared from view but retained an active collider or input binding."]]),
      t(...[["无效释放后，能否直接重试？","改在目标区域外松手。两件材料都应保留，手柄与方块的抓取关系应解除。重新选中方块、移入区域并释放，验证上一次失败没有消耗材料，也没有留下会阻碍下一次操作的选中状态。"],["Recover from a missed drop","Release outside the target. Both materials should remain available and the controller should let go. Selecting the block again and completing the placement tests whether a failed attempt consumed an object or left a stale selection that blocks the next action."]])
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
    const x=125,y=149,R=94,s=48,h=bore*2;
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
    const boreY=alt?170:124,shaftY=alt?124:170;
    return finish(flange+
      ring(125,alt?103:99,16,16,'none',c,2)+path(`M136 ${alt?91:87}L276 52M141 ${alt?106:102}L276 237`,c,1,'none',dash)+
      label(381,32,t('径向剖面','Radial detail'),sub)+
      hatch(276,52,210,72)+rect(276,170,210,67,blue,blue)+
      rect(276,124,210,46,alt?hot:'none',c,0,1.25)+
      signal(`M276 ${boreY}H486`,c,2)+signal(`M276 ${shaftY}H486`,c,2)+vdim(296,124,170,c)+
      label(381,93,t('孔','Bore')+'  Ø'+bore,ink)+
      label(381,210,t('轴','Shaft')+'  Ø24',ink)+label(390,154,'1 mm',c,'middle',19)+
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

  const txt=(x,y,s,c,size=16,w=600)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${w}" text-anchor="middle" style="font-variant-numeric:tabular-nums">${s}</text>`;
  const arrow=(x,y,c)=>path(`M${x-7} ${y-4}l7 4-7 4`,c,1.8);
  const check=(x,y,c=sea)=>dot(x,y,10,white,c,1.6)+path(`M${x-5} ${y}l3 4 7-8`,c,2);
  const cross=(x,y,c=hot)=>dot(x,y,10,white,c,1.6)+path(`M${x-4} ${y-4}l8 8m0-8-8 8`,c,2);
  const clock=(x,y)=>dot(x,y,10,white,blue,1.6)+path(`M${x} ${y-6}v6l4 3`,blue,1.8);
  const lock=(x,y,c)=>path(`M${x-5} ${y+1}v-5a5 5 0 0 1 10 0v5`,c,2.3)+rect(x-8,y-1,16,12,c,'none',2)+dot(x,y+4,1.8,white)+path(`M${x} ${y+4}v3`,white,1.5);

  if(id==='systems'){
    // The instrument and the compressed sparkline keep the very same sample in view.
    const dial=(a,r)=>[88+Math.cos(a)*r,120+Math.sin(a)*r];
    const pipe=path('M27 205H158V223H27Z',ink,1.2,steel)+
      faint(.4,many(3,i=>line([27,208+i*5],[158,208+i*5],sub,.9)))+
      many(2,i=>{const x=35+i*104;return rect(x,201,11,26,face,ink,1,1.2)+
        path(`M${x-3} 201h17M${x-3} 227h17M${x+5.5} 202v24`,sub,1.5)})+
      path('M78 180v24h22v-24M73 205v12h32v-12',ink,1.3,'none')+
      many(3,i=>line([75,188+i*5],[103,188+i*5],ink,1.6));
    const gauge=path('M88 56L108 52A64 64 0 0 1 108 180L88 184',ink,1.6)+
      faint(.65,many(4,i=>path(`M${92+i*4} ${56-i*.8}a64 64 0 0 1 0 128`,sub,1.1)))+
      many(9,i=>{const a=-1.15+i*.285;const start=dial(a,64);return line(start,[start[0]+20,start[1]-4],sub,1)})+
      ring(88,120,64,64,'none',ink,1.9)+ring(88,120,60,60,'none',sub,1.35)+
      ring(88,120,51,51,'none',sub,1.2)+
      many(8,i=>dot(...dial((i+.5)*Math.PI/4,55.5),2.3,white,ink,1.15))+
      many(27,i=>{const a=(.75+1.5*i/26)*Math.PI;return line(dial(a,i%4===0?37:41),dial(a,45),i<19?sea:sub,i%4===0?2.3:1.3)})+
      signal('M54 154A48 48 0 0 1 129 95',sea,2)+
      txt(88,126,'68',sea,31)+txt(88,150,'09:00',ink,15,500);
    const panel=pipe+gauge+label(94,33,t('仪表采样','Instrument'),sub)+line([188,20],[188,230],hair,1);
    const detail=(key,value,c=sea)=>line([22,246],[498,246],hair,1)+label(24,278,key,sub,'start',16)+label(496,278,value,c,'end',19);
    const points=[[210,166],[222,148],[244,155],[257,136],[280,148],[291,141],[307,129],[327,135],[340,121],[351,93],[364,111],[380,107],[395,120],[409,110],[427,116],[440,100],[451,103],[477,90],[492,94]];
    const trace=small=>{
      const samples=points.map(([x,y])=>[x,small?58+(y-93)*.4:y]);
      return signal('M'+samples.map(point).join('L'),blue,small?1.9:2.3)+
        (small?'':samples.map(([x,y],i)=>i===9?'':dot(x,y,2.2,white,blue,1.15)).join(''))+
        dot(351,small?58:93,4.6,sea,white,1.25)+ring(351,small?58:93,8,8,'none',sea,1.4);
    };
    const sample=label(209,33,t('设备日志','Equipment log'),ink,'start')+
      trace(true)+label(487,33,'68',sea,'end',21);
    if(!n){
      return finish(panel+label(208,33,t('批次趋势','Batch trend'),ink,'start')+
        many(4,j=>line([210,63+j*40],[492,63+j*40],hair,1,dash))+
        path('M351 101V195',sea,1.7,'none',dash)+trace(false)+
        label(351,76,'68',sea,'middle',20)+label(351,221,'09:00',ink,'middle',18)+
        detail(t('设备与日志','Instrument and log'),t('读数相符','Readings agree')));
    }
    if(n===1){
      return finish(panel+sample+
        path('M351 67V166',sub,1.45,'none',dash)+label(329,126,'09:00',ink,'end',17)+
        line([210,175],[487,175],hot,1.6)+ring(351,175,8,8,white,hot,1.7)+
        dot(351,175,4.6,hot,white,1)+lock(220,209,sub)+
        label(243,215,t('已签记录','Signed entry'),ink,'start')+label(487,215,'86',hot,'end',21)+
        detail(t('填报偏差','Entry error'),t('两位数字颠倒','Digits reversed'),hot));
    }
    const approved=n===3&&!alt,traceColor=alt?hot:approved?sea:blue;
    const stage=alt?t('退回','Returned'):approved?t('批准','Approved'):t('待审','Pending');
    const decision=approved?
      signal('M379 213V232H477V242',sea,1.9)+path('M472 237l5 5 5-5',sea,1.9):
      alt?signal('M379 213V228H310V219',hot,1.9)+path('M305 224l5-5 5 5',hot,1.9):'';
    return finish(panel+sample+line([209,101],[492,101],hair,1)+
      label(209,133,t('原签值','Signed'),sub,'start')+
      label(209,207,t('拟改值','Proposed'),ink,'start')+
      txt(310,135,'86',sub,22)+txt(310,209,'68',traceColor,22)+
      path('M332 128H466',sub,1.5,'none',dash)+lock(480,127,sub)+
      signal('M332 202H368',traceColor,2.1)+decision+
      (approved?check(379,202):alt?cross(379,202):clock(379,202))+
      label(497,207,stage,traceColor,'end',16)+
      detail(t('报表生效值','Value in report'),approved?t('更新为 68','Updated to 68'):t('仍为 86','Still 86'),approved?sea:alt?hot:blue));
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
        alt?t('长度相等，第 9 块不符','Same size, block 9 differs'):t('长度与内容均一致','Size and contents match')][n],c,'middle',18));
  }

  if(id==='deployment'){
    const heading=(left,right)=>label(25,33,left,ink,'start',17)+label(495,33,right,sub,'end')+line([24,48],[496,48],hair,1);
    const foot=(text,c=sea)=>line([24,241],[496,241],hair,1)+label(260,277,text,c,'middle',18);
    const link=(a,b,y,c)=>signal(`M${a} ${y}H${b}`,c,1.8)+arrow(b,y,c);
    // Oblique projection. The right plane and top carry a quieter density of points.
    const block=(x,y,w,h,d,c=ink)=>{
      const X=x+w,Y=y+h,z=d*.48;
      return shape([[x,y],[x+d,y-z],[X+d,y-z],[X,y]],'none',c,1.2)+
        shape([[X,y],[X+d,y-z],[X+d,Y-z],[X,Y]],edge,c,1.15)+
        rect(x,y,w,h,'none',c,1,1.45)+
        faint(.35,many(Math.floor(d/4),i=>line([X+2+4*i,y+1-(2+4*i)*.48],[X+2+4*i,Y-(2+4*i)*.48],sub,1)))+
        faint(.42,many(Math.floor(w/7),i=>line([x+4+i*7,y-1],[x+d+2+i*7,y-z],sub,.85)));
    };
    const host=(x,y,k=1)=>local(x,y,
      block(0,0,128,124,54)+
      many(2,j=>path(`M${6+j*106} 124v6h15v-6`,ink,1.4))+
      many(4,j=>{
        const v=7+j*28;
        return rect(7,v,114,23,'none',sub,2)+
          many(3,r=>rect(12+r*22,v+5,18,12,'none',j===0?blue:sub,1)+line([16+r*22,v+9],[25+r*22,v+9],sub,1.3))+
          many(6,r=>line([82+r*3.5,v+6],[82+r*3.5,v+17],sub,1.2))+
          dot(112,v+11.5,2.8,j===0?blue:sea);
      })+
      many(2,j=>many(5,i=>line([138,33+i*5+j*43],[169,18+i*5+j*43],ink,1.75))),k);
    const index=(x,y,k=1)=>local(x,y,
      many(3,i=>{
        const Y=13+i*17;
        return path(`M0 ${Y}v12a34 10 0 0 0 68 0v-12`,sea,1.6)+
          path(`M0 ${Y}a34 10 0 0 0 68 0`,sea,1.3)+
          faint(.42,many(16,j=>{const a=(j+.5)*Math.PI/16,X=34+34*Math.cos(a),v=Y+10*Math.sin(a);
            return line([X,v+1],[X,v+11],sea,1.1)}))+
          dot(15,Y+14,1.8,sea);
      })+ring(34,13,34,10,'none',sea,1.65)+ring(34,13,18,5,'none',sub,1),k);
    const libraries=(x,y,k=1,c=blue)=>local(x,y,
      many(2,i=>path(`M${16-i*8} ${i*8}h54v46h-8`,sub,1.35))+
      rect(0,16,54,46,'none',c,2,1.7)+
      path('M0 26H54M17 35l-8 8 8 8M37 35l8 8-8 8M30 32l-6 22',c,1.85)+
      many(3,i=>dot(7+i*6,21,1.4,c)),k);
    const page=(x,y,c=sea)=>local(x,y,path('M0 0H27L39 12V47H0ZM27 0V12H39',c,1.7)+
      path('M6 0V-4H32L44 8V42H39',sub,1.1)+
      many(4,i=>line([7,19+i*6],[i===3?20:32,19+i*6],c,1.35)));
    const terminal=(x,y,k=1)=>local(x,y,block(0,0,84,52,8,blue)+
      rect(5,6,74,39,'none',sub,1,1)+
      path('M13 17L22 24 13 31M29 32H48',sea,2.3)+
      path('M35 52L32 62H51L48 52M22 64H61',ink,1.5),k);
    const model=(x,y)=>local(x,y,
      many(3,i=>many(4,j=>faint(.45,line([0,13+i*20],[30,4+j*19],sea,1))))+
      many(4,i=>many(2,j=>faint(.45,line([30,4+i*19],[63,20+j*25],sea,1))))+
      many(3,i=>dot(0,13+i*20,4.5,white,sea,1.7))+
      many(4,i=>dot(30,4+i*19,4.5,white,sea,1.65))+
      many(2,i=>dot(63,20+i*25,4.6,sea,white,1)));
    if(!n){
      return finish(heading(t('离线主机','Offline host'),t('兼容性检查','Compatibility'))+
        host(30,89,1.05)+
        many(3,j=>{
          const y=91+j*55,c=j?hot:sea;
          return link(232,272,y,c)+(j===0?check(288,y):j===1?
            path('M277 142h21l-6-6M298 150h-21l6 6',hot,2):cross(288,y))+
            label(312,y+6,[t('已有版本可用','Compatible'),t('版本冲突','Version conflict'),t('本机缺失','Missing dependency')][j],c,'start',16);
        })+foot(t('准备兼容版本与缺失依赖','Bundle replacements and missing files')));
    }
    if(n===1){
      const names=[t('应用','App'),t('模型','Model'),t('索引','Index'),t('运行库','Runtime')];
      // Four different payloads, each with its own version lock in the same manifest.
      return finish(heading(t('离线包','Offline bundle'),t('版本清单','Version manifest'))+
        terminal(47,75,.86)+model(174,69)+index(287,66)+libraries(402,71)+
        path('M52 200H71M101 200H190M220 200H306M336 200H421M451 200H469',sub,1.2)+
        names.map((s,j)=>{
          const X=[86,205,321,436][j],c=j===0||j===3?blue:sea;
          return label(X,160,s,ink,'middle',17)+signal(`M${X} 168V189`,c,1.8)+
            dot(X,200,15,white,c,1.45)+lock(X,199,c);
        }).join('')+foot(t('安装后核对实际加载版本','Check the loaded versions against the manifest')));
    }
    if(n===2){
      // Keep both runs on identical axes, including the query and expected document.
      const query=(y,s)=>label(25,y+6,s,ink,'start')+
        ring(154,y-4,12,12,'none',blue,2)+path(`M162 ${y+5}l12 12`,blue,2.4)+
        link(188,235,y,blue)+index(250,y-30,.84)+link(323,368,y,sea)+
        page(383,y-21)+check(466,y);
      return finish(heading(t('相同查询','Same query'),t('目标文档','Expected document'))+
        query(88,t('首次运行','First run'))+query(202,t('恢复后','After restart'))+
        line([26,146],[151,146],hair,1.2,dash)+line([372,146],[494,146],hair,1.2,dash)+
        label(202,152,t('中断','Stop'),hot)+link(239,279,146,sub)+label(327,152,t('重启','Restart'),blue)+
        foot(t('两次均命中预期文档','Expected document retrieved on both runs')));
    }
    if(alt){
      return finish(heading(t('故障复现','Fault test'),t('缺少运行库','Missing runtime'))+
        block(36,73,139,82,12,ink)+rect(42,79,127,66,'none',sub,1,1.2)+
        path('M95 155l-3 11h27l-3-11M78 168h53',ink,1.65)+
        rect(53,89,43,46,'none',hot,1,1.6)+cross(74,112)+
        label(103,117,t('缺失','Missing'),hot,'start')+
        libraries(49,182,.75,sea)+signal('M74 189V141',sea,1.85,dash)+path('M69 147l5-6 5 6',sea,1.8)+
        label(118,211,t('补装','Install'),sea,'start')+
        signal('M189 206H236V83H254',blue,1.8)+arrow(254,83,blue)+path('M270 94V132M270 154V192',sea,1.5)+
        many(3,i=>check(270,83+i*60)+label(294,89+i*60,[t('重新核对版本','Verify versions'),t('再查目标文档','Repeat query'),t('复测重启恢复','Retest restart')][i],ink,'start'))+
        foot(t('以修复后的环境为验收依据','Record the corrected installation')));
    }
    const consoleView=local(27,93,block(0,0,165,101,13,ink)+
      rect(6,6,153,86,'none',sub,1,1.2)+
      path('M6 25H159M61 25V92M68 56H151',sub,1)+
      many(3,i=>dot(15+i*9,15,2.4,i===2?sea:blue))+
      many(3,i=>rect(13,34+i*19,38,12,'none',i===2?hot:sub,1,1.15)+
        line([19,40+i*19],[35+i*4,40+i*19],i===2?hot:blue,1.35))+
      signal('M70 46h17l10-11 13 11h9l9-9 9 9h14',blue,1.8)+
      signal('M70 80h19v-11h13v11h25V69h12v11h12',sea,1.8)+
      path('M68 101l-4 17h36l-4-17M44 121h76',ink,1.65));
    return finish(heading(t('运维交接','Handover'),t('可复现的验收依据','Acceptance baseline'))+
      consoleView+path('M208 142H221V84H237M221 142H237M221 142V201H237',sub,1.4)+
      lock(252,84,blue)+check(252,142)+dot(252,201,10,white,hot,1.6)+path('M252 195v6l4 3',hot,1.8)+
      many(3,i=>label(277,90+i*58,[t('已安装版本','Installed versions'),t('查询与恢复结果','Query and restart results'),t('待复测项','Open checks')][i],i===2?hot:ink,'start',16))+
      foot(t('升级后重放相同测试','Repeat the same checks after an upgrade')));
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
              tx(68,y+6,[t('基础条款','Base rule'),t('例外条款','Exception'),t('原适用版本','Earlier revision'),t('新适用版本','Later revision')][i],ink,16)+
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
          summary(t('对照变量','Comparison'),t('端到端问答流程','Entire pipeline'));
      }else if(!alt){
        art=columns(t('合成问题 · 最终批次','Final synthetic batch'),t('12 对同义问题','12 pairs'))+
          seq(2,i=>{const y=84+i*90,c=i?sea:blue,v=i?24:13;return tx(24,y,i?t('结构化决策','Structured decision'):t('自由生成','Free generation'),ink,18,'start',610)+num(494,y,v+' / 24',c,22,'end')+
          seq(24,j=>at(25+19.6*j,y+13,
            line('M0 0H10L15 5V24H0Z',j<v?c:rule,1.25,'',j<v?c:'none')+
            (j<v?line('M3 10H12M3 15H10',c,1.55):line('M3 12H12',rule,1.2))))+
          run('M25 '+(y+43)+'h'+(v*19.6-4),c,1.45)})+
          summary(t('新增通过 / 退化','Gains / regressions'),'+11  /  0');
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
            seq(7,i=>bar(433,84+i*15,[30,60,18,42,24,48,12][i],8,i===3?sea:blue))+
            summary(t('排序依据','Rank by'),t('图文余弦相似度','Cosine similarity'));
        }else{
          const labels=ranking,cut=value??5;
          art=columns(t('候选阶段排名','Ranked phases'),t('人工标注 D','Reference D'))+
            seq(7,i=>{let y=68+24.7*i,c=i===rank-1?(cut>=rank?sea:hot):i===0?blue:sub;return num(26,y+5,'0'+(i+1),sub,15)+mid(77,y+5,labels[i],c,17,650)+
              bar(100,y-6,[234,204,176,155,135,96,60][i],12,i===2||i===0?c:rule)+(i===2?sign(281,y,c):'')})+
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
              const y=i?211:127,span=(i?0.43:0.52)/.52*302;
              return tx(24,y+5,i?'−0.43 pp':'−0.52 pp',hot,16)+
                l(176,y,478,y,rule,1.1,'5 5')+
                seq(5,j=>l(176+j*75.5,y-6,176+j*75.5,y+6,rule,1.15))+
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
            l(x(0),y,x(8),y,rule,1.1)+run('M120 '+y+'H'+cutX,z,1.65)+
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
            mid(208,205,t('重复采样','Duplicate'),hot,17,600)+mid(384,205,t('缺少读数','Missing'),hot,17,600)+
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
        const signals=[[14,15,15,19,36,39,38,42,42,45],prev];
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
      art=columns(!n?t('按时间留出','Time split'):t('多步预测','Forecast horizon'),!n?t('时间 →','Time →'):t('未来 8 步','8 steps ahead'))+
        seq(5,j=>l(21,62+38*j,480,62+38*j,rule,1,'3 5'))+
        l(X,52,X,219,sub,1.2,'5 4')+run(history,sub,2.1)+seq(10,i=>dot(21+i*dx,y(prev[i]),3,sub));
      if(!n){
        art+=mid(141,87,t('训练时段','Training'),blue,17,600)+run(path(truth),sea,2.6)+
          mid(377,197,t('留出时段','Held out'),sea,17,600)+
          run('M21 222H260',blue,2.1)+run('M268 222H480',sea,2.1)+
          summary(t('划分依据','Split by'),t('最后一个预测目标','Last target time'));
      }else{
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
        seq(6,i=>{
          const x=X(i),y=Y(risk[i]),start=Y(baseRisk[i]),picked=n>0&&n!==2&&i===best;
          const c=n&&risk[i]>limit?hot:picked?sea:blue;
          return (n===2?dot(x,start,4,'none',sub,1.6)+run('M'+x+' '+(start-4)+'V'+(y+5),c,1.5):'')+
            (picked?dot(x,y,11.5,'none',sea,1.5):'')+dot(x,y,5.7,c)+
            tx(x+14,y+(n>=2&&i===2?-2:6),'ABCDEF'[i],c,16,'start',650)+
            num(x,233,String(cost[i]),picked?sea:sub,15,'middle');
        })+
        summary([t('帕累托前沿','Pareto frontier'),t('最低成本方案','Least-cost option'),t('风险越界','Limit breached'),t('最低成本方案','Least-cost option')][n],
          [t('六组候选参数','Six candidates'),t('C  ·  风险 48','C  ·  Risk 48'),t('C  ·  48 → 61','C  ·  48 → 61'),best<0?t('无可行解','No feasible plan'):'ABCDEF'[best]+'  ·  '+cost[best]][n],n===2||best<0?hot:sea);
      break;
    }
    case 'integration':{
      // The three timelines use one clock. A dashed lead is an unknown future, not a measured delay.
      const X=i=>118+46*i,reply=n>=1&&!alt,level=n>=2&&!alt;
      const second=n===2?1+2*(value||0):1,ack=X(second),late=second>4,replyColor=late?hot:sea;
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
          tx(182,111,t('1 秒后确认接收','Receipt at 1 s'),sea,17)+
          run('M118 224H164',sub,2.2)+dot(164,224,3.5,sea)+
          mid(340,202,t('等待现场反馈','Awaiting sensor response'),sub,16);
      }else if(n===2){
        art+=dim(Math.min(ack,302),Math.max(ack,302),189,Math.abs(4-second)+' s',replyColor)+
          mid(324,65,t('按发送时刻对齐','Aligned to send time'),blue,16)+
          dot(486,175,4,blue,card,1);
      }else{
        art+=run('M118 224H302Q321 224 340 219C372 200 397 205 418 207S469 201 486 198',sea,2.7)+
          line('M276 65H304',blue,2.3,'6 4')+tx(316,71,t('模拟回放','Simulation'),blue,16)+
          run('M276 119H304',sea,2.7)+tx(316,125,t('现场复测','Field retest'),sea,16)+
          dot(486,175,4,blue,card,1)+dot(486,198,4,sea,card,1)+
          l(497,175,497,198,sub,1.2)+l(493,175,501,175,sub,1.2)+l(493,198,501,198,sub,1.2)+
          end(279,197,t('同一响应起点','Same onset'),sea,16);
      }
      art+=summary([t('时间基准','Time origin'),t('通信往返','Round trip'),late?t('读数早于应答','Sensor leads by'):t('应答至读数变化','After reply'),alt?t('先查设备日志','Device logs'):t('复测结果','Field test')][n],
        [t('指令发出  0 s','Command at 0 s'),'1 s',late?'5 − 4 = 1 s':'4 − '+second+' = '+(4-second)+' s',alt?t('核对收发状态','Check receipt and reply'):t('均在第 4 秒响应','Both rise at 4 s')][n],alt||late?hot:sea);
      break;
    }
    case 'systems':case 'transfer':case 'deployment':art=systemsArt(id,n,alt,t);break;
    default:art=engineeringArt(id,n,alt,t);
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
  "回放十一点",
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
  "退回复核",
  "Returned"
 ],
 "integration": [
  "应答缺失",
  "No reply"
 ],
 "transfer": [
  "等长损坏",
  "Corruption"
 ],
 "deployment": [
  "依赖缺失",
  "Missing runtime"
 ],
 "immersive": [
  "区域外释放",
  "Out of bounds"
 ]
};
// Values here determine both the narrative and the drawing. These cases use illustrative inputs.
const scenarios=new Map();
function scenario(id,n,alt,t){
  if(id==='workspace'&&n===2)return {
    label:t('浏览器连接','Client connection'),
    options:t(['持续在线','断线后重连'],['Connected','Disconnect & resume']),initial:1,
    explain:i=>i?null:t(
      ['浏览器订阅进度，后台持有任务','确认后的尺寸和设计版本 R1 随任务一起提交。计算进程依次记录四条进度事件，浏览器按编号接收。断线时，可以用最后收到的编号定位漏掉的进度，避免重复提交任务。'],
      ['One job, one stream of updates','The job stores the approved dimensions and revision R1. As the worker runs, it records four numbered events. The browser receives them in order. If the connection drops, the last event ID tells the service which updates to replay without restarting the job.'])
  };
  if(id==='workspace'&&n===3)return {
    label:t('任务归属','Current job owner'),
    options:t(['原进程 A','接管进程 B'],['Original worker A','Replacement B']),
    explain:i=>!i?null:alt?t(
      ['版本和任务归属都已改变','工程师已改用 R2，进程 B 也已接管任务。这时进程 A 才交回 R1 的结果。服务端拒绝本次写入。即使随后由 B 提交，基于 R1 计算的模型也不能覆盖 R2。'],
      ['Both checks fail','Worker A returns its R1 model after B has taken over and the engineer has moved on to R2. The service rejects the write. Even B would have to compute against the new revision before its geometry could replace the active design.']):
      t(['同一版设计，只有接管进程能写入','进程 A 失联后，B 接管了同一份 R1 任务。A 恢复后也交回了结果，单看设计版本，两份结果都符合条件。服务端再核对当前任务归属，拒绝 A 的写入，只允许 B 提交。'],
      ['The revision matches, but ownership has changed','Worker B takes over after A stops responding. When A recovers, both workers have a result for R1. A revision check alone would let either one write. Checking ownership at commit time prevents A from overwriting B’s work.'])
  };
  if(id==='integration'&&n===2)return {
    label:t('应用收到应答的时刻','Reply arrival time'),
    options:[1,3,5].map(s=>t('应答 '+s+' 秒','Reply at '+s+' s')),
    explain:i=>!i?null:i===1?t(
      ['应答晚到两秒，读数仍在第 4 秒变化','保持发送时刻和传感器曲线不变，把应答推迟到第 3 秒。应答与首次读数变化只相隔 1 秒，但从发送到观测到变化仍为 4 秒。仅用应答作为计时起点，会把通信时延误判为设备性能的变化。'],
      ['A later reply makes the measured gap shorter','Move the reply to three seconds and keep the sensor trace fixed. The gap shrinks to one second, yet the first change still comes four seconds after the command. Starting the clock at acknowledgement would make the same process appear faster.']):
      t(['读数先变，应答随后才到','传感器在第 4 秒出现变化，应用到第 5 秒才收到应答。两条消息的到达顺序不能证明设备的执行顺序。排查时应核对设备侧时间戳、采集链路和时钟偏差，避免把晚到的应答当作执行失败。'],
      ['The sensor update arrives before the reply','The application sees a change at four seconds and receives the reply at five. Message arrival order does not establish execution order. Check device timestamps, clock offsets and the two communication paths before treating a late reply as a failed command.'])
  };
  if(id==='generation'&&n===2)return {
    label:t('建模请求','Modeling request'),
    options:t(['参数正确','孔径偏小','尚未授权'],['Valid call','Small bore','No approval']),
    explain:i=>i===0?null:i===1?t(
      ['参数类型正确，装配关系却不成立','传入的孔径是 25 mm，单位和数据类型都正确。用实际轴径反算，单侧间隙只有 0.5 mm，低于要求的 1 mm。校验器将偏差返回求解环节，阻止这次调用继续生成模型和图纸。'],
      ['A valid number can still violate the design','The proposed 25 mm bore passes the type and unit checks. Subtracting the shaft diameter and halving the difference gives 0.5 mm of clearance per side. The validator returns the discrepancy to the solver before it reaches the model or drawing.']):
      t(['尺寸通过校验，设计仍待确认','26 mm 的孔径满足间隙要求，但修改当前设计还需要工程师确认。工作台保留计算结果和变更范围，暂停写入。确认后，建模工具才能据此更新零件，制图工具再根据新模型出图。'],
      ['A feasible change still needs approval','A 26 mm bore meets the clearance requirement. The workspace keeps the calculation and the scope of the proposed change available for review. Writing to the active design waits for the engineer’s approval. The drawing depends on that update.']),
    remedy:i=>i===1?t('重新求解孔径','Recalculate bore'):t('确认变更','Approve change')
  };
}
const progress=new Map(),relatedSteps=new Map();
const pad=n=>String(n).padStart(2,'0');
export function diagrams(t,stories){
  const shortNames={workspace:'LLM workspace',generation:'LLM tool use',retrieval:'Retrieval & RAG',vision:'Visual retrieval',efficiency:'Compression',alignment:'Data alignment',forecast:'Forecasting',decisions:'Simulation',assembly:'Assembly checks',graphics:'3D workshop',systems:'Batch records',integration:'Integration',transfer:'File transfer',deployment:'Deployment',immersive:'Graphics & VR'};
  const options=stories.map(([id,title],i)=>'<option value="'+i+'">'+pad(i+1)+'  '+t(title[0],shortNames[id]||title[1])+'</option>').join('');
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
      "Why separate the chat, job and design?",
      "Conversation history captures the engineer’s intent, the job log records progress and the design revision identifies the inputs. Separating them lets engineers reconnect to a running job or keep editing while a previous calculation finishes."
    ]
  ],
  "generation": [
    [
      "让工程师能复核每项设计变更",
      "我把工具调用的输入、输出和设计依据保存在一起。对于已支持的设计类型，工程师可以比较不同方案，追踪受影响的零件，并在交付前核对计算书、三维模型、图纸和物料清单是否对应同一版设计。"
    ],
    [
      "A design that can be checked after export",
      "I keep tool inputs and outputs with their design sources. For supported designs, reviewers can compare alternatives, identify affected parts and confirm that calculations, geometry, drawings and the parts list refer to the same revision."
    ]
  ],
  "retrieval": [
    [
      "检索命中和回答可信度分开评估",
      "另一组 7 题检索测试中，定向同义替换使首位命中从 4 题增至 5 题，前两位覆盖全部 7 题。上面的 24 题评估的是回答，由不知道方案标签的模型评审，尚未独立人工复核。两组测试各自回答一个问题，不能合并计分。"
    ],
    [
      "Finding the passage and supporting the answer",
      "In a separate seven-query diagnostic, targeted synonyms raised first-place hits from four to five, with all seven targets in the top two. The 24 answers above were evaluated by a model blinded to the method, without independent human review. These tests use different tasks and denominators."
    ]
  ],
  "vision": [
    [
      "让评估方式对应实际用途",
      "我还用阶段短名称检查容易混淆的类别，并通过亮度变化和模糊扰动观察排名是否稳定。要检验新视频上的泛化能力，需要按整段视频划分训练和测试集，避免相邻帧跨集。"
    ],
    [
      "Match the evaluation to the intended use",
      "I also tested short phase names to identify confusable classes and examined how brightness changes and blur affected ranking. Evaluating unseen procedures requires holding out entire videos so adjacent frames cannot appear on both sides of the split."
    ]
  ],
  "efficiency": [
    [
      "索引占用大时，另算向量压缩的收益",
      "在独立的乘积量化实验中，我把 92,289 个 512 维向量各拆为 8 段。计入共享码本后，存储估算从 180.252 MiB 降至 1.204 MiB。这个估算只适用于向量索引，近似编码对排名的影响需单独验证。"
    ],
    [
      "A separate budget for the vector index",
      "In a separate product quantization experiment, I split each of 92,289 vectors into eight blocks of 64 dimensions. Including shared codebooks, estimated storage fell from 180.252 MiB to 1.204 MiB. This estimate applies only to the index. Its effect on ranking needs a separate retrieval test."
    ]
  ],
  "alignment": [
    [
      "模型误差也可能来自数据管道",
      "现场结果和历史回测出现差距时，我会选取同一个预测时点，逐项比对线上输入和离线重建值。沿特征窗口追到原始读数、质量标记和到达时间，可以判断该修正采集逻辑、特征计算，还是模型本身。"
    ],
    [
      "When a modeling problem starts in the data pipeline",
      "I compare live and reconstructed features for the same forecast. Tracing each difference through the aggregation window, quality flags and arrival times helps separate collection faults and feature bugs from errors in the model itself."
    ]
  ],
  "forecast": [
    [
      "按操作所需的提前量选模",
      "我将岭回归、树模型和最近读数基线放在同一回测流程中，按工况和预测步长比较误差。对于切换频繁的过程，还会单独检查峰值偏差、转向时刻与输入延迟，判断模型能否及时支持现场决策。"
    ],
    [
      "Select for the decision window",
      "I backtest ridge regression, tree models and persistence on the same splits. Alongside error by operating regime and horizon, I check peak height, turning time and input delay to see whether a forecast arrives early enough to support the decision."
    ]
  ],
  "decisions": [
    [
      "从离线寻优到现场验证",
      "制造质量研究中，我用完整留出批次验证预测模型，再检查扰动下的可行域。水处理与公用工程调度沿用相同的约束分析，比较能耗、资源用量和调节频率。这些结果来自离线仿真。另一次现场试运行中，原有控制保持不变，系统只记录建议，供工程师与实际操作对照。"
    ],
    [
      "From offline optimization to field review",
      "I validated the quality model on held-out batches and tested feasibility under disturbances. In offline studies of water treatment and utility scheduling, the same approach compared energy use, resource demand and adjustment frequency. A separate field trial kept existing controls in place and logged recommendations for comparison with operator actions."
    ]
  ],
  "assembly": [
    [
      "从装配关系追到交付文件",
      "我把尺寸、装配约束和关联零件组织成依赖关系。设计变更后，沿这条关系检查受影响的配合面、计算书、工程图和物料清单。签审时，工程师能核实哪些参数发生了变化，哪些零件应保持原样。"
    ],
    [
      "Follow the dependencies into release review",
      "I link dimensions, assembly constraints and related parts so a change can be traced into mating surfaces, calculations, drawings and bills of materials. Reviewers can verify both what changed and what should have stayed fixed."
    ]
  ],
  "graphics": [
    [
      "大场景也能查到单个部件",
      "渲染整座厂房时，我将可以一起显示的静态几何体合批绘制，减少绘制调用。同时保留设备、建筑结构和剖切面的独立控制，让现场人员与设计团队能从总体布局直接追到局部冲突，并在同一空间基准下复核。"
    ],
    [
      "Keep the details engineers need to inspect",
      "I batch compatible static geometry to reduce draw calls across the workshop, while keeping equipment, structure and cut planes independently controllable. Design and site teams can move from the overall layout to a local conflict without losing the spatial reference used for review."
    ]
  ],
  "systems": [
    [
      "监控数据与签核记录如何保持一致",
      "在全栈实现中，我将监控查询和签核写入分开处理。多人刷新时可以合并相同查询。更正和审批则要检查操作权限与记录版本，重试时避免重复提交。验证时同时核对页面显示、服务端生效值和审计历史。"
    ],
    [
      "Consistency from dashboard to audit trail",
      "I coalesce duplicate monitoring queries when several users refresh the same view. For corrections and approvals, I check permissions, record versions and duplicate submissions on retry. The test compares what the user sees with the effective value on the server and the history behind it."
    ]
  ],
  "integration": [
    [
      "把现场故障保留为可重放的测试",
      "我把触发条件、操作顺序、设备状态和各段耗时写入回归用例。修复后先在模拟器中复现原工况，再与现场工程师按相同流程复测。即使最终读数相同，也能发现新版中的应答延迟或响应变慢。"
    ],
    [
      "Preserve the failure as a regression test",
      "I capture the trigger, operating mode, command sequence and timing of each interval. After a fix, I replay the scenario in simulation and repeat it with site engineers. A later release can then reveal slower acknowledgments or delayed responses even when the final reading matches."
    ]
  ],
  "transfer": [
    [
      "从单个断点验证到整批文件恢复",
      "我在两台 Linux 虚拟机之间主动断开连接。500 MB 单文件用于检查长传输中的偏移恢复，包含 50 个文件的目录用于验证多个任务的独立进度。重连后逐项核对文件内容，确认没有漏传、重写或误报成功。"
    ],
    [
      "Test recovery across an entire directory",
      "I deliberately interrupted transfers between two Linux virtual machines. A 500 MB file exercised recovery at a large offset. A directory of 50 files tested independent progress across jobs. I then checked each destination file for omissions, duplicate writes and false completion reports."
    ]
  ],
  "deployment": [
    [
      "可用性、检索质量与负载表现分别验收",
      "一条查询验证了恢复路径。发布前，我还用固定问题集复测召回率，分别计时应用冷启动、索引初始化与模型预热，并在多个 OCR 任务并发时观察 P95 延迟。这样可以区分启动开销、检索退化与高负载下的长等待。"
    ],
    [
      "Separate recovery, retrieval quality and latency",
      "One query exercises the recovery path. I also measure recall over a fixed question set, time startup, index initialization and model warm-up separately, and inspect P95 latency under concurrent OCR jobs. Each test isolates a different way an otherwise healthy service can fail users."
    ]
  ],
  "immersive": [
    [
      "从输入事件追查到渲染结果",
      "在 OpenGL 场景与 Unity VR 原型中，我分别处理视点控制、层级变换与交互状态。复查故障时，先固定输入序列，再逐帧比对命中对象、空间位姿和最终画面。这样能把视觉偏差与状态更新错误分开定位。"
    ],
    [
      "Trace an interaction from input to frame",
      "My OpenGL work covers camera control and scene hierarchies. In Unity VR, I connect those spatial relationships to interaction state. Replaying the same input and comparing the selected object, its pose and the resulting frame helps distinguish rendering errors from incorrect state transitions."
    ]
  ]
};

// Keep the main workflow separate from the independent demonstrations.
const extensions={
 "workspace": [
  "多轮设计中的任务与版本管理",
  "Managing long-running design jobs",
  "intent-routing",
  "任务路由与域外请求识别",
  "Routing requests outside a model’s scope",
  "决定是否发起任务之前，还要判断请求是否在系统支持的范围内。这个独立实验同时检查分类能力和误接风险。",
  "Before launching a job, a system has to decide whether it can handle the request. This separate study compares classification quality with the risk of accepting out-of-scope requests."
 ],
 "generation": [
  "从自然语言到工程工具调用",
  "From a design request to verified geometry",
  "sft-extraction",
  "微调后的结构化信息抽取",
  "Structured extraction after fine-tuning",
  "工程参数一旦缺少依据，就应该留空。在另一组信息抽取实验中，我同时检查单个字段、整条记录和没有原文依据的值。",
  "Missing inputs must stay missing. A separate extraction study checks individual fields, full records and the handling of values with no basis in the source."
 ],
 "retrieval": [
  "文档识别、检索与证据核验",
  "From scanned pages to supported answers",
  "chart-vlm",
  "多模态模型如何读取图表",
  "Reading charts with a vision–language model",
  "对图表而言，坐标刻度读错一步，后续计算就会沿用错误的数值。这组实验把图表读数和最终问答分开检查。",
  "A misread axis can corrupt every calculation that follows. This experiment examines how reading a chart contributes to answer quality."
 ],
 "vision": [
  "视频理解与跨模态排序",
  "Ranking text against video frames",
  "COSC-5455-Group-Project-Team7",
  "扩散模型的主体保持与构图迁移",
  "Subject preservation in image generation",
  "检索研究考察特征能否区分相似画面。换到图像生成，检验方式随之改变，重点是构图变化后能否保留主体特征。",
  "In retrieval, visual features distinguish similar scenes. In this generation study, the test is whether a change in composition preserves the subject’s defining features."
 ],
 "efficiency": [
  "部署时如何权衡体积、质量与延迟",
  "Trading storage for accuracy and latency",
  "legalbert-kd-ner",
  "固定学生模型规模，比较蒸馏策略",
  "Distillation at a fixed model size",
  "量化改变权重精度。另一个压缩方向是训练更小的模型，在相同参数预算下比较不同监督信号带来的质量差异。",
  "Quantization changes weight precision. Distillation offers a second route to a smaller model. Holding student size fixed isolates the effect of the training objective."
 ],
 "alignment": [
  "多源时序数据的质量与可用性",
  "Reconstructing the data available at decision time",
  "industrial-data-analyst",
  "跨周事件与统计口径",
  "Time windows in generated SQL",
  "预测要核对数据何时可用，经营统计要核对事件落在哪个窗口。两项工作都要求时间边界在数据和计算规则里保持一致。",
  "Forecasting depends on when a value became available. Reporting depends on which part of an event belongs in the reporting window. Both require explicit time boundaries."
 ],
 "forecast": [
  "从历史回测到预测提前量",
  "How far ahead can the model forecast?",
  "Kaggle-EV-Purchase-Prediction",
  "独立预测项目中的特征验证与融合",
  "Feature validation and ensembling",
  "时序预测按时间切分，独立样本的分类则可以按类别分层。这个公开项目展示如何在每一折里计算特征，避免验证数据提前参与训练。",
  "Time series call for chronological splits. For independent classification samples, stratified folds can be appropriate. This public example fits features inside each fold to protect validation data."
 ],
 "decisions": [
  "多目标优化与工况扰动仿真",
  "Choosing a plan under changing constraints",
  "time-series-process-forecast-optimization",
  "从静态方案扩展到连续调节",
  "From individual plans to control trajectories",
  "实际调节还要考虑上一时刻的状态。独立研究把六步预测与调节响应分开建模，并同时限制参数范围和每一步的变化量。",
  "A feasible setting may be unreachable in a single move. This separate study models six-step forecasts and responses to adjustments, limiting both absolute values and changes between steps."
 ],
 "assembly": [
  "参数化装配与设计变更复核",
  "Checking an assembly after a design change",
  "computer_graphics",
  "三维场景中的层级变换",
  "Scene hierarchies and transforms",
  "尺寸决定零件能否配合，坐标变换决定它们如何一起运动。下面用图形学项目中的层级结构区分整体移动和局部调整。",
  "Dimensions govern fit. Transforms govern how parts move together. This graphics study separates a change to a shared parent from a local edit."
 ],
 "graphics": [
  "车间布局、剖切与空间校核",
  "Inspecting clearances in a 3D workshop",
  "hybrid-3d-human-reconstruction",
  "单视角点云与遮挡恢复",
  "Single-view point clouds and occlusion",
  "在三维模型里可以隐藏外壳，真实相机却看不到被遮住的表面。这个独立项目展示了如何区分直接观测和时序估计。",
  "A digital model can hide a wall. A camera cannot see through it. A separate RGB-D study distinguishes directly observed surfaces from estimates made over time."
 ],
 "systems": [
  "生产数据追溯与批记录审核",
  "Tracing batch records through review",
  "industrial-maintenance",
  "公开维修工单的字段复核",
  "Field verification on public work orders",
  "批记录需要保留每次变更的依据。对于从原文提取的工单，复核重点是字段能否在原文中找到支持，以及哪些信息必须保留为空。",
  "An amended record needs a reason for the change. Extracted work orders need a source for every populated field. This study checks both unsupported values and justified omissions."
 ],
 "integration": [
  "从通信应答追到现场响应",
  "From command to physical response",
  "local-inference",
  "推理服务的响应时间花在哪里？",
  "Separating queue time from inference time",
  "把分段计时用到推理服务，同样能分清排队和执行的开销。这次压测固定平均请求率，只改变请求到达的节奏。",
  "The timing approach also separates queueing delay from inference time. This independent benchmark keeps the average request rate fixed and changes how requests arrive."
 ],
 "transfer": [
  "中断恢复与传输完整性",
  "Recovery and file integrity",
  "transfer-queue",
  "一批文件中断后，如何分别恢复？",
  "Recovery across a batch of files",
  "把断点从单个文件扩展到任务清单。示例中的三个文件长度不同，重连时需要各自核对文件标识、目标长度和已经写入的位置。",
  "Each entry in the transfer queue has its own identity, expected length and confirmed offset. The three files in this example have progressed at different rates."
 ],
 "deployment": [
  "离线部署、故障恢复与交接",
  "Offline deployment and recovery",
  "rag-baseline",
  "恢复后怎样复测回答质量？",
  "Checking answer quality after recovery",
  "系统能够返回结果后，还需要一组可复用的问题来检验答案与引文。下面是独立的合成语料实验，可用来说明怎样设计这类检查。",
  "Once the service responds, a repeatable test set can check answers and citations. This separate study on synthetic documents illustrates the design of such a test."
 ],
 "immersive": [
  "空间交互与实时状态管理",
  "Spatial interaction and real-time state",
  "vr-survival-crafting-game",
  "从物体交互延伸到合成和寻路",
  "Crafting and navigation in VR",
  "抓取结果还会影响背包、合成和场景导航。这个 VR 原型把操作状态继续传递到后续规则，用同一段输入检查完整反馈。",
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
    const custom=id==='decisions'&&k!==initial;
    if(id==='decisions'){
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
    const [title,body]=mode?.explain(option)??info.steps[alt?4:stage];
    $('.flow-copy h3').textContent=title;
    $('.flow-copy p').textContent=body;
    const labels=stories[+opts.value];
    const names=t(labels[5],labels[6]);
    const nextName=names[stage+1];
    steps[3].lastElementChild.textContent=alt?t(...alternateStep[id]):names[3];
    $('[data-advance]').textContent=mode?.remedy&&option?mode.remedy(option):stage<3?t('下一步 · '+nextName+' →','Next · '+nextName+' →'):t('从头查看 ↺','Restart ↺');
    $('[data-advance]').classList.toggle('restart',stage===3);
    $('[data-compare]').hidden=stage!==3;
    $('[data-compare]').textContent=id==='workspace'?(alt?t('恢复设计 R1','Restore R1'):t('改为设计 R2','Switch to R2')):alt?t('返回原结果','Original result'):info.compare;
    $('[data-compare]').setAttribute('aria-pressed',String(alt));
    setting=experiment(id,stage,alt,t);
    control.hidden=!setting;
    if(setting){
      $('.flow-control label span').textContent=setting[0];
      slider.min=String(setting[1]);slider.max=String(setting[2]);
      adjust(saved??setting[3],false);
    }
    plot($('.flow-art'),draw(id,stage,alt,t,setting?Number(slider.value):option),id,stage);
    $('.flow-plot').setAttribute('aria-label',steps[stage].lastElementChild.textContent+' · '+$('.flow-copy p').textContent);
    const note=id==='vision'&&stage===3?t('SurgClip · 含训练帧的完整评估集','SurgClip · Full set including training frames'):
      id==='efficiency'?t('SurgClip · 压缩实验','SurgClip · Compression study'):
      id==='decisions'||id==='forecast'?t('离线仿真示例','Illustrative simulation'):
      id==='workspace'||id==='generation'?t('工程设计 · 示例参数','Illustrative design inputs'):
      id==='retrieval'?(stage<2?t('文档解析示意','Document example'):t('独立实验 · 合成语料','Synthetic evaluation')):
      id==='vision'?t('检索示意 · 非真实手术画面','Retrieval example · Illustrated frame'):t('示意数据','Illustrative example');
    $('.flow-note').textContent=note;
  }
  const set=(i,state=false)=>{
    if(i===stage&&state===alt)return;
    if(i===0||id==='generation'&&i===3){scenarios.delete(id+'-2');scenarios.delete(id+'-3')}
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
    if(mode?.remedy&&option){scenarios.delete(id+'-'+stage);update();return}
    set((stage+1)%4);
  };
  $('[data-compare]').onclick=()=>{
    if(id==='decisions'&&!alt&&Number(slider.value)!==55){adjust(55,true);return}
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
