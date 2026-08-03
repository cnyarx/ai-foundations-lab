const chapters = [
  {
    slug: 'decision',
    icon: '🎯',
    accent: '#52f7ff',
    title: '判断与选择',
    en: 'DECIDE & CHOOSE',
    intro: '像一支聪明的校园值日队：先看情况，再打分、排队，最后把任务送到最合适的人手里。',
    topics: [
      {cn:'规则系统与决策表', en:'Rule System & Decision Table', metaphor:'像校规：迟到就登记，带齐作业就加分，条件和结果都写得清清楚楚。', desc:'规则系统不靠猜，而是执行人写好的“如果……那么……”逻辑。它清晰、可解释，适合不能出错的硬规定。', tags:['权限','风控','业务规则'], demo:'rules'},
      {cn:'打分模型', en:'Scoring Model', metaphor:'像选班长：责任心 40 分、表达力 30 分、热心 30 分，最后加总。', desc:'打分模型把多个信号按重要程度组合成一个数字，用它比较质量、风险或可信度。', tags:['风险评分','候选选择','质量评估'], demo:'score'},
      {cn:'排序与 Top-K', en:'Ranking & Top-K', metaphor:'像运动会排名：不只说谁及格，还要排出第一、第二和第三。', desc:'排序让多个候选按优先级站队，Top-K 则只保留最靠前的 K 个。搜索和推荐里几乎处处可见。', tags:['搜索排序','推荐','优先队列'], demo:'sort'},
      {cn:'路由与分发', en:'Routing & Dispatch', metaphor:'像医院导诊台：牙疼去口腔科，摔伤去骨科，紧急情况走急诊。', desc:'路由根据输入、成本和负载，把请求送到最合适的处理器。它关心的是：“这件事交给谁？”', tags:['模型路由','流量分配','降级'], demo:'route'},
      {cn:'状态机', en:'Finite State Machine', metaphor:'像地铁闸机：锁定时投币才能解锁，解锁后推门才会重新锁定。', desc:'状态机明确系统当前处于什么状态、哪些事件允许发生，以及事件会把系统带到哪个新状态。', tags:['状态','事件','状态转换'], demo:'fsm'}
    ]
  },
  {
    slug: 'structure', icon:'🧩', accent:'#9b6cff', title:'结构化与匹配', en:'STRUCTURE & MATCH',
    intro:'把混乱的信息拆成积木、找出相似伙伴，再重新拼成机器能理解的结构。',
    topics:[
      {cn:'相似度计算与匹配', en:'Similarity & Matching', metaphor:'像认双胞胎：不要求完全相同，只看他们到底有多像。', desc:'相似度把“像不像”变成数字；匹配则从许多对象中找到最合适的配对。', tags:['编辑距离','余弦相似度','实体对齐'], demo:'match'},
      {cn:'聚类', en:'Clustering', metaphor:'第一次整理一盒彩色珠子，没有标签，就让相近颜色的珠子自己站成几堆。', desc:'聚类没有预先规定答案，而是让相似的数据自然成群，用来发现未知类别和隐藏结构。', tags:['K-Means','DBSCAN','用户分群'], demo:'cluster'},
      {cn:'实体抽取与序列标注', en:'Entity Extraction & Sequence Labeling', metaphor:'像用荧光笔在句子里标出“时间、地点、人物”。', desc:'它从一句话中抓出关键字段，把自然语言变成机器可用的结构化信息。', tags:['NER','参数抽取','表单填充'], demo:'extract'},
      {cn:'解析器与语法系统', en:'Parser & Grammar', metaphor:'像语文老师分析句子：谁是主语、谁是谓语、句子怎样搭起来。', desc:'解析器按明确语法把文本变成树状结构。代码、公式、JSON 和指令都依靠它理解结构。', tags:['Token','AST','DSL'], demo:'parser'}
    ]
  },
  {
    slug:'solve', icon:'🧭', accent:'#ff4fd8', title:'搜索与求解', en:'SEARCH & SOLVE',
    intro:'面对许多可能路线，不瞎猜：系统地找路、满足条件，并把有限资源安排得更好。',
    topics:[
      {cn:'搜索算法', en:'Search Algorithms', metaphor:'像走迷宫：试路线、记岔路，直到找到出口或最短路。', desc:'搜索算法在候选空间中探索答案。BFS、Dijkstra 和 A* 的区别，主要在于先探索哪里。', tags:['BFS','A*','Beam Search'], demo:'path'},
      {cn:'约束满足', en:'Constraint Satisfaction', metaphor:'像排座位：小明不能坐窗边，小红要靠前，每个人还只能有一个座位。', desc:'先写出变量、可选值和必须遵守的约束，再寻找一个全部满足的方案。', tags:['CSP','SAT','排班'], demo:'constraint'},
      {cn:'优化算法', en:'Optimization', metaphor:'同样能到学校，要在“时间最短、花钱最少、走路不累”之间找最好方案。', desc:'优化不是只找“能用”的答案，而是在可行答案里，让成本更低或收益更高。', tags:['目标函数','梯度下降','整数规划'], demo:'optimize'},
      {cn:'动态规划', en:'Dynamic Programming', metaphor:'打游戏过关时，把每一关的最佳成绩记下来，后面不再从头算。', desc:'它把大问题拆成重复的小问题，记住已经算过的结果，从而快速组合出整体最优解。', tags:['子问题','缓存','最优分段'], demo:'dp'},
      {cn:'调度算法', en:'Scheduling Algorithms', metaphor:'像食堂窗口安排队伍：谁先来、谁更紧急、每个窗口忙不忙，都要考虑。', desc:'调度决定任务何时执行、在哪执行、按什么顺序执行，以平衡速度、公平和资源。', tags:['优先队列','DAG','负载均衡'], demo:'schedule'}
    ]
  },
  {
    slug:'uncertainty', icon:'🎲', accent:'#b8ff5a', title:'不确定性处理', en:'HANDLE UNCERTAINTY',
    intro:'真实世界很少有百分百确定。关键不是装作全知道，而是会估计、会怀疑、会发现异常。',
    topics:[
      {cn:'概率模型与贝叶斯推断', en:'Probabilistic Models & Bayesian Inference', metaphor:'乌云越多，下雨的可能性越大；看到闪电后，你会再次提高判断。', desc:'概率模型表示“不确定到什么程度”；贝叶斯推断则在获得新证据后更新原来的看法。', tags:['先验','证据','后验'], demo:'bayes'},
      {cn:'置信度校准', en:'Confidence Calibration', metaphor:'一个人每次都说“九成把握”，那他十次最好真能对九次。', desc:'校准检查模型说出的置信度是否诚实，让 80% 真正对应大约八成正确率。', tags:['可靠性图','温度缩放','Brier Score'], demo:'calibrate'},
      {cn:'异常检测', en:'Anomaly Detection', metaphor:'全班都穿校服，突然出现一件宇航服——不知它是哪类，但肯定不正常。', desc:'异常检测寻找偏离正常模式的对象，尤其适合发现从未见过的新问题。', tags:['离群点','Isolation Forest','漂移'], demo:'anomaly'},
      {cn:'多臂老虎机', en:'Multi-Armed Bandit', metaphor:'几台抓娃娃机奖励不同：既要多玩最好的，也要偶尔试试未知机器。', desc:'它在“利用已知好选择”和“探索可能更好的新选择”之间动态平衡。', tags:['探索','利用','UCB'], demo:'bandit'}
    ]
  },
  {
    slug:'relations', icon:'🕸️', accent:'#ff9c45', title:'关系、数据与学习', en:'RELATIONS & DATA',
    intro:'看清谁连接谁、变化由谁造成，并从海量数据中挑出真正有代表性的部分。',
    topics:[
      {cn:'图算法', en:'Graph Algorithms', metaphor:'像地铁图：站点是节点，线路是边，可以找最短换乘和关键枢纽。', desc:'图算法专门处理对象之间的关系，可分析依赖、路径、传播和影响范围。', tags:['最短路径','拓扑排序','PageRank'], demo:'graph'},
      {cn:'因果推断', en:'Causal Inference', metaphor:'冰淇淋销量和中暑都在夏天升高，但冰淇淋并不是中暑的原因。', desc:'因果推断区分“同时发生”和“一个导致另一个”，常借助实验或反事实比较。', tags:['A/B 测试','因果图','反事实'], demo:'causal'},
      {cn:'去重与近似去重', en:'Deduplication & Near-Deduplication', metaphor:'相册里连拍十张几乎一样的照片，只留最清楚的一张。', desc:'去重识别完全相同或高度相似的数据，减少浪费、污染和重复结果。', tags:['哈希','SimHash','MinHash'], demo:'dedupe'},
      {cn:'采样', en:'Sampling', metaphor:'尝一勺汤来判断整锅味道，但这勺要从合适的位置舀。', desc:'采样用较少、但有代表性的数据估计整体，方法不当会产生严重偏差。', tags:['随机采样','分层采样','蓄水池'], demo:'sample'}
    ]
  },
  {
    slug:'reliability', icon:'🛡️', accent:'#65a7ff', title:'协作与可靠性', en:'RELIABILITY & CONTROL',
    intro:'答案不只要聪明，还要经得住检查：多人投票、冲突仲裁、失败降级，必要时勇敢说“不确定”。',
    topics:[
      {cn:'集成与投票', en:'Ensemble & Voting', metaphor:'三位同学独立算题，两人都得 42，通常比只听一个人更稳。', desc:'集成组合多个模型或规则的判断，利用不同成员的长处，降低单点失误。', tags:['多数投票','加权投票','Stacking'], demo:'vote'},
      {cn:'验证器与不变量检查', en:'Validator & Invariant Checking', metaphor:'登机前检查护照、姓名和日期，任何一项不对都不能放行。', desc:'验证器检查格式、范围和业务规则；不变量是整个过程中始终必须成立的条件。', tags:['Schema','类型检查','业务不变量'], demo:'validate'},
      {cn:'阈值与拒识', en:'Thresholding & Abstention', metaphor:'看不清黑板时不乱抄，举手确认比自信地写错更好。', desc:'系统根据置信度决定自动执行、二次检查或拒绝回答。会说“不知道”是可靠能力。', tags:['Reject Option','转人工','风险阈值'], demo:'threshold'},
      {cn:'仲裁与冲突消解', en:'Arbitration & Conflict Resolution', metaphor:'两张地图路线不同，就按实时路况、权威程度和安全规则做最终决定。', desc:'当多个来源意见冲突时，仲裁器按优先级、可信度或多数规则选择最终结果。', tags:['权威源','优先级','冲突保留'], demo:'arbitrate'},
      {cn:'回退与降级', en:'Fallback & Graceful Degradation', metaphor:'电梯坏了走楼梯，虽然慢一点，但仍能安全到达。', desc:'主要方案失败时，系统切换到更简单可靠的替代路径，避免整体瘫痪。', tags:['重试','熔断','备用方案'], demo:'fallback'}
    ]
  }
];

const topicUses = {
  rules:'把明确的政策和业务逻辑，变成系统可自动执行、可解释的判断。',
  score:'把多个不同因素合成一个分数，让候选对象能够被统一比较。',
  sort:'按价值或优先级排列候选，并选出最值得先处理的少数结果。',
  route:'根据任务特征，把请求分配给最合适的模型、工具或服务。',
  fsm:'根据当前状态和发生的事件，决定下一步允许做什么。',
  match:'衡量对象之间有多相似，并找出最接近的那个。',
  cluster:'在没有类别标签时，发现数据中自然存在的群体和结构。',
  extract:'把非结构化文本中的关键信息，转换成可直接使用的字段。',
  parser:'按照语法识别输入的层级结构，让机器知道各部分怎样组合。',
  path:'在大量可能答案中，系统地找到一条可行或代价最小的解。',
  constraint:'找到一个同时满足全部硬性限制的可执行方案。',
  optimize:'在所有可行方案中，选出目标函数最优的那个。',
  dp:'保存并复用重复子问题的结果，避免反复计算同一件事。',
  schedule:'把有限的时间和资源分配给任务，决定谁先做、何时做、在哪做。',
  bayes:'用新证据持续更新对未知情况的判断概率。',
  calibrate:'让模型报告的置信度，与它真实答对的频率相一致。',
  anomaly:'识别明显偏离正常模式的对象，尽早发现未知风险或故障。',
  bandit:'在持续做选择的同时学习收益，平衡尝试未知选项和使用当前最佳选项。',
  graph:'利用对象之间的连接关系，计算依赖顺序、传播路径和关键节点。',
  causal:'判断采取某个行动，是否真的会导致结果发生改变。',
  dedupe:'识别相同或近似相同的内容，避免重复存储、处理和展示。',
  sample:'用有代表性的一小部分数据，可靠地估计整体情况。',
  vote:'合并多个独立判断，用群体结果降低单个模型偶然犯错的影响。',
  validate:'在数据或结果进入下一步前，确保所有必须成立的条件都成立。',
  threshold:'把连续的分数或置信度，转换成执行、复核或拒绝等明确动作。',
  arbitrate:'当多个来源互相冲突时，按照权威和规则确定唯一最终结果。',
  fallback:'主要能力失败时切换到更简单的方案，保住系统最基本的可用性。'
};

const topicNarrations = {
  rules:'规则系统就像一份写给机器看的办事规则。条件满足时执行什么动作，都提前写清楚。它最大的特点是稳定、透明，特别适合权限、风控这类必须说得清原因的判断。',
  score:'打分模型会把速度、安全、成本这些不同因素，按照重要程度换算到同一个分数里。这样系统就能统一比较多个候选，但权重怎么设，会直接影响最后的选择。',
  sort:'排序解决的是先看谁、先处理谁的问题。系统先给候选排出优先级，再用 Top K 只留下最值得关注的少数结果。搜索结果和推荐列表都离不开它。',
  route:'路由像一个聪明的导诊台。它先判断任务是什么，再把请求交给最合适的模型、工具或服务。好的路由还会同时考虑准确率、成本和当前负载。',
  fsm:'状态机用当前状态和发生的事件，决定下一步允许做什么。比如闸机锁定时，投币可以解锁；同样是推门，在不同状态下会得到不同结果。',
  match:'相似度把两个对象有多像变成一个数字，匹配再从候选中找出最接近的那个。它不要求内容完全一样，所以能识别同义表达和近似对象。',
  cluster:'聚类是在没有现成标签时，让相似的数据自己形成群组。它适合探索未知结构，比如发现自然形成的用户群体，但每一群代表什么，还需要进一步解释。',
  extract:'实体抽取会从一段自然语言里圈出时间、地点、人物等关键片段，再把它们变成机器能直接使用的字段。它是把自由文本接入业务流程的重要一步。',
  parser:'解析器按照语法，把一串文字或符号还原成有层级的结构。这个结构告诉机器各部分怎样组合，所以代码、公式和指令才能被正确理解和执行。',
  path:'搜索算法会在许多可能路线中有策略地探索，而不是盲目尝试。不同搜索方法决定先看哪里；遇到带权路线时，还要比较整条路径的总代价。',
  constraint:'约束满足先列出所有必须遵守的硬条件，再寻找一个同时满足它们的方案。只要违反一条硬约束，方案就不可用，哪怕其他方面看起来很好。',
  optimize:'优化算法不满足于找到一个能用的答案，而要在可行方案中找到目标最好的那个。目标函数定义什么叫好，所以权重变化时，最优方案也可能改变。',
  dp:'动态规划把大问题拆成重复的小问题，并保存已经算出的结果。后面再次需要时直接复用，避免反复计算，最后再把小结果组合成整体答案。',
  schedule:'调度算法决定任务什么时候执行、在哪台机器执行，以及谁先谁后。它要在速度、公平、优先级和资源利用率之间做平衡。',
  bayes:'贝叶斯推断从一个原来的判断出发，每得到一条新证据，就重新更新各种可能性的概率。它特别适合证据不断到来的不确定场景。',
  calibrate:'置信度校准检查模型说的把握有多诚实。如果模型长期说有八成把握，那它最好真的大约十次对八次，而不是只听起来很自信。',
  anomaly:'异常检测先学习什么是正常模式，再寻找明显偏离它的对象。它不一定马上知道异常属于哪一类，但能帮助系统尽早发现新故障和未知风险。',
  bandit:'多臂老虎机一边选择，一边从结果中学习。它既要多使用目前表现最好的选项，也要偶尔探索未知选项，避免过早错过更好的选择。',
  graph:'图算法关注对象之间怎样连接。把对象看作节点、关系看作边，就能计算依赖顺序、传播路径、最短路线以及网络中的关键节点。',
  causal:'因果推断要回答的不是两件事是否一起发生，而是采取某个行动会不会真的改变结果。它会特别警惕同时影响行动和结果的混杂因素。',
  dedupe:'去重会找出完全相同或高度相似的内容，只保留真正有价值的版本。它能减少重复存储和重复处理，也能避免结果列表被相似内容淹没。',
  sample:'采样用一小部分数据来估计整体，关键是这部分数据必须有代表性。抽取方式如果带有偏见，即使样本很多，也可能得到错误结论。',
  vote:'集成与投票让多个独立模型分别判断，再合并它们的结果。成员错误不完全相同时，群体判断通常更稳定，但前提是投票规则和权重合理。',
  validate:'验证器像一道质量关卡，在结果进入下一步前检查格式、范围和业务规则。不变量则是整个过程中始终不能被破坏的条件。',
  threshold:'阈值把连续的分数变成明确动作。高于某个值自动执行，中间区域交给人工，太低就拒绝回答。它直接控制系统愿意承担多大风险。',
  arbitrate:'仲裁用于多个来源互相冲突的情况。它不是简单数票，而是按照预先规定的权威、优先级和证据质量，确定最终采用哪个结果。',
  fallback:'回退与降级是在主要能力失败时，切换到更简单但可靠的替代方案。功能可能变少，但核心服务仍然可用，避免一次故障拖垮整个系统。'
};

const demoLabels = {
  rules:'点击“检查”运行规则', route:'把问题送到正确专家', fsm:'用事件驱动状态转换', match:'寻找最相似的词', extract:'点亮句中的关键字段', parser:'从文字搭出结构', optimize:'调节目标权重', dp:'逐步复用最佳结果', schedule:'安排任务队列', bayes:'用新证据更新后验', calibrate:'比较承诺与真实命中率', bandit:'探索与利用中持续学习', graph:'按依赖关系拓扑排序', causal:'区分相关、混杂与因果', dedupe:'清理重复卡片', sample:'抽出代表样本', validate:'检查通行证', threshold:'用阈值选择系统动作', arbitrate:'按权威规则解决冲突', fallback:'故障时逐级减少功能'
};

const quizQuestions = [
  {id:'rules',topic:'规则系统与决策表',q:'校规写着“年龄满 12 岁且票数不少于 60 才能参赛”。系统应使用什么能力？',o:['规则系统','聚类','采样','动态规划'],a:0,e:'条件和结果都由人预先明确写出，属于“如果……那么……”规则。'},
  {id:'score',topic:'打分模型',q:'选班长时把责任心、表达力、热心程度按不同权重相加，得到总分。这是什么？',o:['打分模型','解析器','异常检测','状态机'],a:0,e:'打分模型把多个信号按重要程度组合成一个可比较的数字。'},
  {id:'sort',topic:'排序与 Top-K',q:'推荐系统只展示得分最高的 5 部电影，最直接用到了什么？',o:['排序与 Top-K','因果推断','约束满足','去重'],a:0,e:'先按分数排序，再保留最靠前的 K 个候选。'},
  {id:'route',topic:'路由与分发',q:'“画一只猫”交给绘画模型，“计算 2+3”交给数学模型，这属于什么？',o:['路由与分发','置信度校准','采样','投票'],a:0,e:'路由关心的是根据任务特征把请求交给哪个处理器。'},
  {id:'fsm',topic:'状态机',q:'闸机锁定时投币会解锁，解锁时推门后重新锁定。这里最关键的三个元素是？',o:['状态、事件、转换','样本、均值、方差','节点、距离、聚类','票数、权重、排名'],a:0,e:'有限状态机由当前状态、触发事件和状态转换规则组成。'},
  {id:'match',topic:'相似度计算与匹配',q:'系统要判断“小猫”和“猫咪”比“小猫”和“汽车”更接近，应该先计算什么？',o:['相似度','因果效应','任务优先级','服务等级'],a:0,e:'相似度把“像不像”转成数字，匹配再选择最相近对象。'},
  {id:'cluster',topic:'聚类',q:'一盒彩色珠子没有任何标签，系统根据颜色自动分成几堆，这是什么？',o:['聚类','分类器','规则系统','仲裁'],a:0,e:'没有预设类别答案、由相似数据自然成群，是聚类。'},
  {id:'extract',topic:'实体抽取与序列标注',q:'从“明天下午三点去杭州”中找出时间和地点，使用什么能力？',o:['实体抽取与序列标注','最短路径','多臂老虎机','回退降级'],a:0,e:'它给句子中的片段标上时间、地点等结构化标签。'},
  {id:'parser',topic:'解析器与语法系统',q:'为什么 3 + 4 × 2 应先算乘法？机器通常用什么结构表达这种语法优先级？',o:['抽象语法树 AST','排行榜','概率条','投票箱'],a:0,e:'解析器按语法生成 AST，树的层级决定运算结合方式。'},
  {id:'path',topic:'搜索算法',q:'一条路线边权为 2 和 2，另一条为 1 和 5。若求最短时间，应比较什么？',o:['每条路径的边权总和','边的数量是否相同','节点名字的字母顺序','哪条线颜色更亮'],a:0,e:'带权最短路径比较所有可行路径的边权总和。'},
  {id:'constraint',topic:'约束满足',q:'排班方案违反了“小林不能值夜班”，即使其他安排很好，这个方案应如何处理？',o:['判为不可行','降低一点分数后使用','随机选择','交给聚类'],a:0,e:'硬约束必须全部满足；违反任意一条就不是可行解。'},
  {id:'optimize',topic:'优化算法',q:'同一组交通方案，在“省钱优先”和“省时优先”下可能选出不同答案，原因是什么？',o:['目标函数权重不同','语法树不同','样本被去重','状态机卡住'],a:0,e:'优化结果由目标函数决定，改变各目标的权重会改变综合代价。'},
  {id:'dp',topic:'动态规划',q:'计算 ways(5) 时直接读取已经算好的 ways(4) 和 ways(3)，体现了什么？',o:['缓存复用重复子问题','随机采样','权威仲裁','异常拒识'],a:0,e:'动态规划保存重复子问题的结果，避免再次展开计算。'},
  {id:'schedule',topic:'调度算法',q:'服务器根据紧急程度、任务时长和机器空闲情况决定任务先后，属于什么？',o:['调度算法','实体抽取','贝叶斯推断','近似去重'],a:0,e:'调度决定任务何时、在哪、以什么顺序执行。'},
  {id:'bayes',topic:'概率模型与贝叶斯推断',q:'开始认为甲乙两盒糖各有 50% 可能，连续抽到红糖后提高“甲盒”的概率，这是什么过程？',o:['用证据更新后验概率','多数投票','拓扑排序','约束检查'],a:0,e:'贝叶斯推断用新证据的似然更新原有先验。'},
  {id:'calibrate',topic:'置信度校准',q:'模型在很多题上都说“80% 把握”。怎样才算校准良好？',o:['长期大约答对 80%','每次都必须答对','答案长度相同','总选择同一个选项'],a:0,e:'校准要求承诺的置信度与真实发生频率一致。'},
  {id:'anomaly',topic:'异常检测',q:'正常数据都聚在一起，某个新点离它们非常远，系统要先做什么？',o:['标记为可能异常','强行分进最大类别','增加它的票权','把所有数据删除'],a:0,e:'异常检测寻找明显偏离正常模式的对象。'},
  {id:'bandit',topic:'多臂老虎机',q:'面对三台奖励未知的机器，为什么不能永远只玩目前平均收益最高的一台？',o:['还要探索可能更好的未知机器','必须保证每台次数完全相同','需要生成语法树','边权尚未相加'],a:0,e:'多臂老虎机要平衡利用当前最佳选择与探索未知选择。'},
  {id:'graph',topic:'图算法',q:'课程“AI 应用”要求先学“算法”，而“算法”又要求先学“编程基础”。应使用什么确定学习顺序？',o:['拓扑排序','K-Means','温度缩放','多数投票'],a:0,e:'拓扑排序为有向无环依赖图生成不违反前置关系的顺序。'},
  {id:'causal',topic:'因果推断',q:'补习学生分数更高，但他们可能原本就更爱学习。这里“学习积极性”是什么？',o:['混杂变量','路径边权','状态事件','缓存表'],a:0,e:'它同时影响是否补习和成绩，使观察到的相关性不能直接解释为因果。'},
  {id:'dedupe',topic:'去重与近似去重',q:'相册中十张连拍照片几乎一样，只保留最清晰的一张，使用什么？',o:['近似去重','路由','状态机','约束满足'],a:0,e:'近似去重识别高度相似但未必逐字节完全相同的对象。'},
  {id:'sample',topic:'采样',q:'想用少量学生估计全校看法，怎样的样本更可靠？',o:['从不同年级按比例随机抽取','只问一个班的好友','只问成绩最高者','重复询问同一个人'],a:0,e:'有代表性的随机或分层采样能减少选择偏差。'},
  {id:'vote',topic:'集成与投票',q:'三个同级模型输出 42、42、37，每个模型票权相同，最终选什么？',o:['42，因为获得两票','37，因为更特别','三者平均值','按实名系统选择'],a:0,e:'等权多数投票选择获得票数最多的 42。'},
  {id:'validate',topic:'验证器与不变量检查',q:'通行证必须同时有姓名、日期和座位号。缺少座位号时验证器应怎样？',o:['拒绝通过并指出缺失字段','自动猜一个座位','忽略规则','随机投票'],a:0,e:'验证器检查必须始终成立的格式和业务不变量。'},
  {id:'threshold',topic:'阈值与拒识',q:'系统规定置信度低于 50% 不回答，50–79% 转人工，80% 以上自动执行。62% 应怎样？',o:['交给人工复核','自动执行','直接拒识','重新聚类'],a:0,e:'62% 落在 50–79% 的人工复核区间。'},
  {id:'arbitrate',topic:'仲裁与冲突消解',q:'昵称、人工备注、实名系统给出三个不同姓名，规则规定实名系统权威最高。最终依据什么选择？',o:['预设权威优先级','票数最多','随机采样','路径最短'],a:0,e:'仲裁按来源权威或优先级解决冲突，不等同于多数投票。'},
  {id:'fallback',topic:'回退与降级',q:'AI 问答故障后改用常见问题模板，模板也故障后仍显示静态帮助页。这是什么？',o:['逐级回退与优雅降级','置信度校准','动态规划','实体抽取'],a:0,e:'主能力失败时保留更简单、更可靠的最低可用服务。'}
];

function shell(active='') {
  return `
    <canvas id="particle-canvas"></canvas><div class="grid-bg"></div><div class="cursor-glow"></div>
    <header class="site-header">
      <a class="brand" href="index.html"><span class="brand-orb">AI</span><span>智能积木实验室<small>AI Building Blocks Lab</small></span></a>
      <button class="nav-toggle" aria-label="打开导航">☰</button>
      <nav class="top-nav">
        <a href="index.html" class="${active==='home'?'active':''}">首页</a>
        ${chapters.map((c,i)=>`<a href="${c.slug}.html" class="${active===c.slug?'active':''}">${i+1}. ${c.title}</a>`).join('')}
        <a href="quiz.html" class="${active==='quiz'?'active':''}">学习测验</a>
      </nav>
    </header>`;
}

function footer(){ return `<footer class="site-footer">用传统算法搭起可靠智能 · 纯 HTML / CSS / JavaScript 制作</footer>`; }

function renderHome(){
  document.documentElement.style.setProperty('--accent','#52f7ff');
  document.body.innerHTML = shell('home') + `
    <main class="page-shell">
      <section class="hero">
        <div>
          <span class="eyebrow">27 个基础能力 · 6 座实验舱</span>
          <h1>AI 不只是<br><span class="gradient-text">会聊天的魔法</span></h1>
          <p class="hero-lead">它更像一座由许多“小机器”组成的未来工厂：有的负责分类，有的寻找路线，有的检查错误。进入实验室，亲手启动它们。</p>
          <div class="hero-actions"><a class="primary-btn" href="decision.html">启动实验 →</a><a class="ghost-btn" href="#map">查看全景地图 ↓</a></div>
        </div>
        <div class="hero-machine" aria-label="算法能力轨道动画">
          <div class="core-orbit"><div class="core-brain">⚙</div><span class="orbit-chip">分类 CLASSIFY</span><span class="orbit-chip">搜索 SEARCH</span><span class="orbit-chip">匹配 MATCH</span><span class="orbit-chip">验证 VERIFY</span><span class="orbit-chip">优化 OPTIMIZE</span></div>
        </div>
      </section>
      <section class="stat-strip"><div class="stat"><strong data-count="27">0</strong><span>基础能力</span></div><div class="stat"><strong data-count="6">0</strong><span>互动章节</span></div><div class="stat"><strong data-count="19">0</strong><span>动画实验类型</span></div><div class="stat"><strong>∞</strong><span>组合可能</span></div></section>
      <section class="section" id="map">
        <div class="section-head"><div><span class="section-kicker">LAB MAP</span><h2>选择你的实验舱</h2></div><p class="section-note">不需要高等数学。每个能力都从生活比喻出发，再用动画展示机器究竟怎样工作。</p></div>
        <div class="chapter-grid">${chapters.map((c,i)=>`<a class="chapter-card" href="${c.slug}.html" style="--accent:${c.accent}"><span class="chapter-index">LAB 0${i+1}</span><div class="chapter-icon">${c.icon}</div><h3>${c.title}<small>${c.en}</small></h3><p>${c.intro}</p><span class="chapter-link">进入实验舱 →</span></a>`).join('')}</div>
      </section>
      <section class="section"><div class="section-head"><div><span class="section-kicker">THE BIG PICTURE</span><h2>一条智能流水线</h2></div><p class="section-note">同一个系统里，这些能力通常接力合作，而不是让一个模型包办一切。</p></div><div class="pipeline">${['解析','抽取','分类','匹配','打分','排序','路由','求解','验证','执行'].map((n,i)=>`${i?'<span class="pipe-arrow"></span>':''}<span class="pipe-node">${n}</span>`).join('')}</div></section>
      <section class="section"><div class="quiz-panel"><span class="section-kicker">30 秒热身</span><h2>“一堆没有标签的糖果，按颜色自动分组”是什么能力？</h2><div class="quiz-options"><button class="quiz-option" data-answer="false">分类器 Classifier</button><button class="quiz-option" data-answer="true">聚类 Clustering</button><button class="quiz-option" data-answer="false">路由 Routing</button><button class="quiz-option" data-answer="false">验证器 Validator</button></div><p class="demo-result" id="quiz-result"></p><a class="quiz-entry" href="quiz.html">进入 27 项知识随机测验 →</a></div></section>
    </main>${footer()}`;
  initHome();
}

function renderChapter(slug){
  const ci=chapters.findIndex(c=>c.slug===slug), c=chapters[ci];
  if(!c){ renderHome(); return; }
  document.documentElement.style.setProperty('--accent',c.accent);
  const cards=c.topics.map((t,i)=>`<article class="topic-card" data-topic="${t.demo}" style="--accent:${c.accent}">
    <div class="topic-copy"><span class="topic-number">BLOCK ${String(i+1).padStart(2,'0')}</span><h2>${t.cn}</h2><div class="topic-en">${t.en}</div><div class="topic-use"><span>核心用途</span><strong>${topicUses[t.demo]}</strong></div><div class="topic-narration" data-narration="${t.demo}"><audio preload="none" src="assets/audio/${t.demo}.mp3"></audio><button class="narration-toggle" type="button" data-narration-action="toggle" aria-label="播放${t.cn}语音讲解"><span class="narration-icon" aria-hidden="true">▶</span><span class="narration-copy"><b>播放语音讲解</b><small>约 20 秒 · 微软晓晓语音</small></span></button><div class="narration-progress" aria-hidden="true"><i></i></div><span class="narration-status" aria-live="polite">准备播放</span></div><div class="topic-metaphor">💡 ${t.metaphor}</div><p class="topic-desc">${t.desc}</p><div class="tag-row">${t.tags.map(x=>`<span class="tag">${x}</span>`).join('')}</div></div>
    <div class="demo" data-demo="${t.demo}"><span class="demo-title">INTERACTIVE LAB · ${demoLabels[t.demo]||'点击启动实验'}</span><div class="demo-stage"></div><div class="demo-controls"></div><div class="demo-result"></div></div></article>`).join('');
  const prev=chapters[ci-1], next=chapters[ci+1];
  const finalLink=next?`<a class="pager-link" href="${next.slug}.html"><small>下一实验舱 →</small><strong>${next.title}</strong></a>`:`<a class="pager-link quiz-pager" href="quiz.html"><small>完成探索 →</small><strong>开始随机测验</strong></a>`;
  document.body.innerHTML=shell(slug)+`<main class="page-shell"><section class="chapter-hero"><a class="breadcrumb" href="index.html">← 返回实验室地图</a><h1>${c.icon} ${c.title}<small>${c.en}</small></h1><p class="chapter-intro">${c.intro}</p><div class="narration-toolbar"><button class="narration-auto" type="button" data-narration-auto aria-pressed="false"><span aria-hidden="true">🔊</span><span><b>开启自动讲解</b><small>开启后，滚动到主要展示的算法会自动播放</small></span></button><p>浏览器要求先点击一次授权有声播放。自动讲解只在本页生效，且同一时间只播放一项。</p></div><div class="chapter-meter">${chapters.map((_,i)=>`<i class="${i<=ci?'on':''}"></i>`).join('')}</div></section><section class="topic-list">${cards}</section><nav class="chapter-pager">${prev?`<a class="pager-link" href="${prev.slug}.html"><small>← 上一实验舱</small><strong>${prev.title}</strong></a>`:'<a class="pager-link" href="index.html"><small>← 返回</small><strong>实验室首页</strong></a>'}${finalLink}</nav></main>${footer()}`;
  initDemos();
  initNarration();
}

function button(text, action, active=false){ return `<button class="demo-btn${active?' active':''}" data-action="${action}">${text}</button>`; }
function setupDemo(el){
  const type=el.dataset.demo, stage=el.querySelector('.demo-stage'), controls=el.querySelector('.demo-controls'), result=el.querySelector('.demo-result');
  const set=(html,buttons='')=>{stage.innerHTML=html;controls.innerHTML=buttons;};
  if(type==='classify') set(`<div class="classify-bin"><div class="bin"><div><strong>🐶</strong>动物</div></div><div class="bin"><div><strong>🍎</strong>食物</div></div><div class="bin"><div><strong>🚗</strong>交通</div></div></div>`,button('随机来一个','classify'));
  else if(type==='sort') set(`<div class="sort-bars">${[62,28,88,42,73,35].map(v=>`<i class="sort-bar" style="height:${v*2}px" data-v="${v}"></i>`).join('')}</div>`,button('打乱','shuffle')+button('开始排序','sort'));
  else if(type==='score') set(scoreHTML([['速度',78],['安全',94],['成本',55]]),button('重新评分','rescore'));
  else if(type==='optimize') set(optimizeHTML(),button('省钱优先','optimize-money',true)+button('省时优先','optimize-time'));
  else if(type==='cluster') set(`<div class="cluster-field">${Array.from({length:24},(_,i)=>{const color=['#52f7ff','#ff4fd8','#b8ff5a'][i%3];return `<i class="dot" style="left:${8+Math.random()*84}%;top:${8+Math.random()*80}%;background:${color};box-shadow:0 0 9px ${color}" data-i="${i}"></i>`}).join('')}</div>`,button('重新打乱','scatter')+button('按相似特征成群','cluster'));
  else if(type==='path') set(pathHTML(),button('逐条计算路线','path'));
  else if(type==='constraint') set(constraintHTML(),button('尝试错误方案','constraint-bad')+button('寻找可行方案','constraint-good'));
  else if(type==='dp') set(dpHTML(),button('普通递归：重复计算','dp-naive')+button('动态规划：缓存复用','dp-cache'));
  else if(type==='bayes') set(bayesHTML(),button('抽到红糖','bayes-red')+button('重新开始','bayes-reset'));
  else if(type==='calibrate') set(calibrationHTML(),button('换一批结果','calibrate'));
  else if(type==='threshold') set(thresholdHTML(),`<div class="slider-wrap"><input aria-label="调整模型置信度" type="range" min="0" max="100" value="62"></div>`);
  else if(type==='bandit') set(banditHTML(),button('玩 A','bandit-a')+button('玩 B','bandit-b')+button('玩 C','bandit-c')+button('让算法选择','bandit-auto'));
  else if(type==='graph') set(graphHTML(),button('拓扑排序','graph-sort'));
  else if(type==='causal') set(causalHTML(),button('只看相关数据','causal-observe')+button('随机分组实验','causal-experiment'));
  else if(type==='fsm') set(fsmHTML(),button('投币','fsm-coin')+button('推门','fsm-push'));
  else if(type==='arbitrate') set(arbitrationHTML(),button('按权威级别仲裁','arbitrate'));
  else if(type==='fallback') set(fallbackHTML(),button('主 AI 故障','fallback-fail')+button('继续故障','fallback-more')+button('恢复服务','fallback-reset'));
  else if(type==='extract') set(`<div class="parser-flow">${'明天 下午 三点 去 杭州 坐 高铁'.split(' ').map((x,i)=>`<span class="token-pill" data-i="${i}">${x}</span>`).join('')}</div>`,button('抽取字段','extract'));
  else if(type==='parser') set(`<div class="syntax-demo"><div class="syntax-question"><span class="syntax-token" data-i="0">3</span><span class="syntax-token operator" data-i="1">＋</span><span class="syntax-token" data-i="2">4</span><span class="syntax-token operator" data-i="3">×</span><span class="syntax-token" data-i="4">2</span><b>先算谁？</b></div><div class="syntax-tree" aria-label="抽象语法树"><div class="tree-node root">＋<small>加法表达式</small></div><div class="tree-branch left"></div><div class="tree-branch right"></div><div class="tree-node leaf-left">3<small>数字</small></div><div class="tree-node multiply">×<small>乘法表达式</small></div><div class="tree-subbranch left"></div><div class="tree-subbranch right"></div><div class="tree-node factor-left">4<small>数字</small></div><div class="tree-node factor-right">2<small>数字</small></div></div></div>`,button('按语法生成 AST','parser'));
  else if(type==='vote') set(`<div class="vote-box"><div class="voter">模型 A<strong>42</strong></div><div class="voter">模型 B<strong>42</strong></div><div class="voter">模型 C<strong>37</strong></div></div>`,button('多数投票','vote'));
  else if(type==='anomaly') set(`<div class="cluster-field">${Array.from({length:22},(_,i)=>`<i class="dot" style="left:${25+Math.random()*44}%;top:${20+Math.random()*55}%;background:${i===21?'#ff536c':'#b8ff5a'};${i===21?'box-shadow:0 0 25px #ff536c;left:88%;top:8%':''}"></i>`).join('')}</div>`,button('扫描异常','anomaly'));
  else if(['rules','route','match','schedule','dedupe','sample','validate'].includes(type)) setupSimple(type,set,button);
  controls.addEventListener('click',e=>{const b=e.target.closest('[data-action]'); if(b){controls.querySelectorAll('.demo-btn').forEach(x=>x.classList.remove('active'));b.classList.add('active');runDemo(type,b.dataset.action,stage,result);}});
  const range=el.querySelector('input[type=range]'); if(range) range.addEventListener('input',()=>updateThreshold(stage,+range.value,result));
  if(type==='optimize') runDemo(type,'optimize-money',stage,result);
  if(type==='threshold') updateThreshold(stage,62,result);
}

function scoreHTML(rows){return `<div class="score-board">${rows.map(([n,v])=>`<div class="score-row"><span>${n}</span><div class="score-track"><div class="score-fill" style="--value:${v}%"></div></div><strong>${v}</strong></div>`).join('')}</div>`;}
function pathHTML(){return `<div class="route-lab"><div class="route-instruction">每条线旁的数字是走过这条边需要的分钟数。点击后，算法才会逐条探索和计算。</div><div class="weighted-map"><svg viewBox="0 0 500 270" role="img" aria-label="从家到学校的三条带权路线"><g class="route-path" data-route="0"><path d="M70 135 L220 48 L430 135"></path><text x="135" y="77">2</text><text x="328" y="78">2</text></g><g class="route-path" data-route="1"><path d="M70 135 L250 135 L430 135"></path><text x="155" y="125">3</text><text x="340" y="125">4</text></g><g class="route-path" data-route="2"><path d="M70 135 L220 222 L430 135"></path><text x="135" y="208">1</text><text x="328" y="208">5</text></g><g class="map-landmarks"><circle cx="70" cy="135" r="31"></circle><text x="70" y="131">🏠</text><text x="70" y="155">家</text><circle cx="220" cy="48" r="23"></circle><text x="220" y="54">A</text><circle cx="250" cy="135" r="23"></circle><text x="250" y="141">B</text><circle cx="220" cy="222" r="23"></circle><text x="220" y="228">C</text><circle cx="430" cy="135" r="31"></circle><text x="430" y="131">🏫</text><text x="430" y="155">学校</text></g></svg></div><div class="route-calculations"><span data-route-calc="0"><b>蓝线</b><em>等待探索</em></span><span data-route-calc="1"><b>紫线</b><em>等待探索</em></span><span data-route-calc="2"><b>橙线</b><em>等待探索</em></span></div><div class="route-rule">目标：找到从家到学校<b>边权总和最小</b>的路线。现在还不知道答案。</div></div>`;}
function constraintHTML(){return `<div class="constraint-lab"><div class="constraint-rules"><b>必须同时满足 3 条硬约束</b><span data-rule="0">① 每个班次恰好 1 人</span><span data-rule="1">② 小美必须值早班</span><span data-rule="2">③ 小林不能值夜班</span></div><div class="shift-table"><div></div><b>早班</b><b>中班</b><b>夜班</b>${['小美','小刚','小林'].map((name,row)=>`<b>${name}</b>${[0,1,2].map(col=>`<span class="shift-cell" data-person="${row}" data-shift="${col}">—</span>`).join('')}`).join('')}</div></div>`;}
function optimizeHTML(){return `<div class="optimize-lab"><div class="objective-formula">综合代价 = 时间分 × <b data-time-weight>10%</b> ＋ 费用分 × <b data-money-weight>90%</b><small>时间分 = 分钟 ÷ 40 × 100　·　费用分 = 元 ÷ 50 × 100　·　综合代价越低越好</small></div><div class="option-table"><div class="option-head"><b>方案</b><b>原始数据</b><b>综合代价</b></div>${[['🚌 公交',40,2],['🚇 地铁',24,5],['🚕 出租车',15,45]].map((x,i)=>`<div class="transport-option" data-option="${i}" data-time="${x[1]}" data-money="${x[2]}"><b>${x[0]}</b><span>${x[1]} 分钟 · ${x[2]} 元</span><strong>—</strong></div>`).join('')}</div></div>`;}
function dpHTML(){return `<div class="dp-lab"><div class="dp-problem">🐸 每次跳 1 或 2 级，跳上第 5 级有几种方法？<small>递推关系：ways(n) = ways(n−1) + ways(n−2)</small></div><div class="recursion-tree"><span class="call root-call" data-call="5">ways(5)</span><span class="call call-4" data-call="4">ways(4)</span><span class="call call-3a repeated" data-call="3">ways(3)</span><span class="call call-3b repeated" data-call="3">ways(3)</span><span class="call call-2" data-call="2">ways(2)</span><i class="rec-line l1"></i><i class="rec-line l2"></i><i class="rec-line l3"></i><i class="rec-line l4"></i></div><div class="dp-cache">${[0,1,2,3,4,5].map(i=>`<span data-cache="${i}"><small>ways(${i})</small><b>${i<2?1:'?'}</b></span>`).join('')}</div></div>`;}
function bayesHTML(){return `<div class="bayes-lab" data-red-count="0"><div class="bayes-story">桌上随机放了一个盒子：<b>甲盒红糖多</b>，<b>乙盒蓝糖多</b>。开始时两盒概率各 50%。</div><div class="prob-compare"><div class="hypothesis" data-hypothesis="a"><b>甲盒</b><small>红 8 · 蓝 2</small><div class="prob-track"><i style="width:50%"></i></div><strong>50%</strong></div><div class="hypothesis" data-hypothesis="b"><b>乙盒</b><small>红 2 · 蓝 8</small><div class="prob-track"><i style="width:50%"></i></div><strong>50%</strong></div></div><div class="evidence-row"><span>观察到的证据</span><div class="evidence-candies">尚未抽糖</div></div><div class="bayes-formula">后验 ∝ 先验 × 看到该证据的可能性</div></div>`;}
function calibrationHTML(){return `<div class="calibration-lab" data-round="0"><div class="confidence-promise">模型对这 10 道题都说：<b>“我有 80% 把握”</b></div><div class="prediction-dots">${Array.from({length:10},(_,i)=>`<span data-prediction="${i}">?</span>`).join('')}</div><div class="calibration-compare"><div><small>模型承诺</small><strong>80%</strong></div><div><small>实际正确率</small><strong data-accuracy>—</strong></div><div class="calibration-verdict"><small>校准结论</small><strong data-verdict>等待结果</strong></div></div></div>`;}
function thresholdHTML(){return `<div class="threshold-lab"><div class="threshold-scale"><span class="reject-zone">拒识<br><small>0–49%</small></span><span class="review-zone">人工复核<br><small>50–79%</small></span><span class="auto-zone">自动执行<br><small>80–100%</small></span><i class="confidence-marker" style="left:62%"><b>62%</b></i></div><div class="threshold-case">识别结果：“这是一张发票”<strong data-threshold-action>当前决定：交给人工复核</strong></div></div>`;}
function banditHTML(){return `<div class="bandit-lab" data-round="0"><div class="bandit-rule">不知道哪台机器最好：要在<b>探索未知机器</b>和<b>利用当前最好机器</b>之间平衡。</div><div class="machine-grid">${['A','B','C'].map((x,i)=>`<div class="slot-machine" data-machine="${i}" data-tries="0" data-total="0"><b>🎰 ${x}</b><span class="reward">奖励：—</span><small>尝试 <i>0</i> 次 · 平均 <em>—</em></small></div>`).join('')}</div><div class="bandit-log">尚未尝试，三台机器都值得探索</div></div>`;}
function graphHTML(){return `<div class="graph-lab"><div class="graph-rule">箭头表示“必须先学”：目标是找到一个不违反依赖关系的学习顺序。</div><div class="dependency-graph"><span data-course="math">① 数学基础</span><span data-course="code">② 编程基础</span><span data-course="algo">③ 算法</span><span data-course="ai">④ AI 应用</span><i class="dep-edge e1">→</i><i class="dep-edge e2">→</i><i class="dep-edge e3">→</i><i class="dep-edge e4">↗</i></div><div class="topo-output"><small>拓扑排序结果</small><div>${[1,2,3,4].map(i=>`<span data-order="${i}">?</span>`).join('<i>→</i>')}</div></div></div>`;}
function causalHTML(){return `<div class="causal-lab"><div class="causal-question">参加补习班的同学平均分更高，能说明补习班提高成绩吗？</div><div class="causal-panels"><div class="causal-panel observe"><b>观察数据</b><span>参加补习：85 分</span><span>未参加：72 分</span><small>但主动参加者原本可能更爱学习</small></div><div class="causal-panel experiment"><b>随机分组实验</b><span>随机补习组：81 分</span><span>随机对照组：79 分</span><small>随机分组让“学习积极性”大致平衡</small></div></div><div class="confounder">隐藏混杂变量：学习积极性</div></div>`;}
function fsmHTML(){return `<div class="fsm-lab" data-state="locked"><div class="fsm-diagram"><div class="fsm-state active" data-fsm="locked">🔒 锁定<small>LOCKED</small></div><div class="fsm-arrow"><span>投币 →</span><span>← 推门</span></div><div class="fsm-state" data-fsm="unlocked">🔓 解锁<small>UNLOCKED</small></div></div><div class="fsm-event-log">当前状态：锁定。允许事件：投币；直接推门会被拒绝。</div></div>`;}
function arbitrationHTML(){return `<div class="arbitration-lab"><div class="source-list"><div data-rank="1"><b>用户昵称</b><span>小王</span><small>权威级别 1</small></div><div data-rank="3"><b>实名系统</b><span>王小明</span><small>权威级别 3</small></div><div data-rank="2"><b>人工备注</b><span>王明</span><small>权威级别 2</small></div></div><div class="arbitration-rule">冲突规则：实名系统 ＞ 人工备注 ＞ 用户昵称</div><div class="arbitration-output">最终姓名：<b>尚未仲裁</b></div></div>`;}
function fallbackHTML(){return `<div class="fallback-lab" data-level="0"><div class="service-level active" data-level="0"><b>✨ 完整 AI 服务</b><span>自由问答 · 个性化解释 · 图片分析</span></div><div class="service-level" data-level="1"><b>📋 规则模板</b><span>只能回答 20 个常见问题</span></div><div class="service-level" data-level="2"><b>📄 静态帮助页</b><span>只能浏览离线说明，不能提问</span></div><div class="fallback-status">当前：全部功能可用</div></div>`;}
function mapHTML(){const pos=[[8,58],[32,18],[35,74],[60,35],[82,12],[84,75]]; const edges=[[0,1],[0,2],[1,3],[2,3],[3,4],[3,5]]; return `<div class="node-map">${edges.map(([a,b],i)=>{const [x1,y1]=pos[a],[x2,y2]=pos[b],dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy),ang=Math.atan2(dy,dx)*180/Math.PI;return `<i class="map-line" data-edge="${i}" style="left:calc(${x1}% + 29px);top:calc(${y1}% + 29px);width:${len}%;transform:rotate(${ang}deg)"></i>`}).join('')}${pos.map((p,i)=>`<b class="map-node" data-node="${i}" style="left:${p[0]}%;top:${p[1]}%">${String.fromCharCode(65+i)}</b>`).join('')}</div>`;}

function setupSimple(type,set,button){
 const configs={
  rules:[`<div class="score-board"><div class="score-row"><span>年龄</span><div class="score-track"><div class="score-fill" style="--value:72%"></div></div><strong>14</strong></div><div class="score-row"><span>票数</span><div class="score-track"><div class="score-fill" style="--value:85%"></div></div><strong>85</strong></div><p>规则：年龄 ≥ 12 且票数 ≥ 60 → 通过</p></div>`,'检查规则','rules'],
  route:[`<div class="classify-bin"><div class="bin">➗<br>数学专家</div><div class="bin">🎨<br>绘画专家</div><div class="bin">🌍<br>地理专家</div></div>`,'发送问题','route'],
  match:[`<div class="score-board">${[['小猫 ↔ 猫咪',96],['小猫 ↔ 老虎',61],['小猫 ↔ 汽车',5]].map(([n,v])=>`<div class="score-row"><span>${n}</span><div class="score-track"><div class="score-fill" style="--value:${v}%"></div></div><strong>${v}</strong></div>`).join('')}</div>`,'计算相似度','match'],
  schedule:[`<div class="parser-flow">${['紧急修复','短任务','普通任务','批处理'].map((x,i)=>`<span class="token-pill" data-i="${i}">${x}</span>`).join('')}</div>`,'智能调度','schedule'],
  dedupe:[`<div class="parser-flow">${['📷','📷','🌄','📷','🌆','🌄'].map((x,i)=>`<span class="token-pill" data-i="${i}">${x}</span>`).join('')}</div>`,'一键去重','dedupe'],
  sample:[`<div class="parser-flow">${Array.from({length:15},(_,i)=>`<span class="token-pill" data-i="${i}">${['🔵','🟣','🟢'][i%3]}</span>`).join('')}</div>`,'分层抽样','sample'],
  validate:[`<div class="score-board"><p>🎫 通行证</p><p>姓名：小宇　✅</p><p>日期：今天　✅</p><p id="valid-field">座位：—　❌</p></div>`,'运行验证','validate']
 }; const [html,label,action]=configs[type];set(html,button(label,action));
}

function runDemo(type,action,stage,result){
 result.textContent='';
 if(action==='classify'){const arr=[['🐼 熊猫',0],['🍕 披萨',1],['🚲 单车',2],['🐱 小猫',0],['🍉 西瓜',1]],pick=arr[Math.floor(Math.random()*arr.length)],bins=stage.querySelectorAll('.bin');const token=document.createElement('span');token.className='flying-token';token.textContent=pick[0];stage.append(token);requestAnimationFrame(()=>{const x=(pick[1]-1)*115;token.style.transform=`translate(${x}px,105px) scale(.75)`;});setTimeout(()=>{token.remove();bins[pick[1]].animate([{transform:'scale(1)'},{transform:'scale(1.08)'},{transform:'scale(1)'}],400);result.textContent=`识别成功：${pick[0]} → ${['动物','食物','交通'][pick[1]]}`},850);}
 else if(action==='shuffle'){[...stage.children[0].children].sort(()=>Math.random()-.5).forEach(x=>stage.children[0].append(x));result.textContent='顺序已打乱';}
 else if(action==='sort'){const bars=[...stage.querySelectorAll('.sort-bar')];bars.forEach(b=>b.classList.add('active'));setTimeout(()=>{bars.sort((a,b)=>+a.dataset.v-+b.dataset.v).forEach(b=>stage.children[0].append(b));bars.forEach(b=>b.classList.remove('active'));result.textContent='从低到高排列完成，Top-2 在最右边！'},450);}
 else if(action==='rescore'){stage.querySelectorAll('.score-row').forEach(r=>{const v=25+Math.floor(Math.random()*72);r.querySelector('.score-fill').style.setProperty('--value',v+'%');r.querySelector('strong').textContent=v;});result.textContent='新信号已加入，分数随之更新';}
 else if(action==='scatter' || action==='cluster'){const colors=['#52f7ff','#ff4fd8','#b8ff5a'];stage.querySelectorAll('.dot').forEach((d,i)=>{const color=colors[i%3];if(action==='scatter'){d.style.left=8+Math.random()*84+'%';d.style.top=8+Math.random()*80+'%';d.style.background=color;d.style.boxShadow=`0 0 9px ${color}`;}else{const group=i%3,centers=[[20,25],[68,23],[46,68]],c=centers[group];d.style.left=c[0]+(Math.random()-.5)*24+'%';d.style.top=c[1]+(Math.random()-.5)*22+'%';d.style.background=color;d.style.boxShadow=`0 0 12px ${color}`;}});result.textContent=action==='cluster'?'没有预设标签；算法根据颜色相似度发现了 3 个自然群组！':'颜色特征仍然存在，但位置已被打乱，群组还没有形成';}
 else if(action==='path'){
  if(stage.querySelector('.weighted-map')){const routes=[...stage.querySelectorAll('.route-path')],calculations=[...stage.querySelectorAll('[data-route-calc]')],values=[[2,2,4],[3,4,7],[1,5,6]];routes.forEach(x=>x.classList.remove('exploring','checked','winner'));calculations.forEach(x=>{x.className='';x.querySelector('em').textContent='等待探索';});stage.querySelector('.route-rule').innerHTML='目标：找到从家到学校<b>边权总和最小</b>的路线。算法开始探索……';values.forEach(([a,b,total],i)=>setTimeout(()=>{routes[i].classList.add('exploring');calculations[i].classList.add('calculating');calculations[i].querySelector('em').textContent=`${a} + ${b} = ${total} 分钟`;setTimeout(()=>{routes[i].classList.remove('exploring');routes[i].classList.add('checked');calculations[i].classList.remove('calculating');calculations[i].classList.add('checked');},430);},i*620));setTimeout(()=>{routes[0].classList.remove('checked');routes[0].classList.add('winner');calculations[0].classList.remove('checked');calculations[0].classList.add('winner');stage.querySelector('.route-rule').innerHTML='比较结果：4、7、6 中，<b>4 最小</b>，所以蓝线是最短路径。';result.textContent='探索完成：蓝线经过 A 点，边权 2 + 2 = 4；它小于紫线的 7 和橙线的 6。';},2050);}
  else{const nodes=stage.querySelectorAll('.map-node'),lines=stage.querySelectorAll('.map-line');nodes.forEach(n=>n.classList.remove('lit'));lines.forEach(n=>n.classList.remove('lit'));[0,1,3,4].forEach((n,i)=>setTimeout(()=>nodes[n].classList.add('lit'),i*280));[0,2,4].forEach((n,i)=>setTimeout(()=>lines[n].classList.add('lit'),150+i*280));setTimeout(()=>result.textContent='找到最短路线：A → B → D → E',1100);}}
 else if(action==='constraint-bad' || action==='constraint-good'){const cells=[...stage.querySelectorAll('.shift-cell')],rules=[...stage.querySelectorAll('[data-rule]')];cells.forEach(c=>{c.className='shift-cell';c.textContent='—'});rules.forEach(r=>r.className='');const assignments=action==='constraint-bad'?[[0,1],[1,0],[2,2]]:[[0,0],[1,2],[2,1]];assignments.forEach(([person,shift],i)=>setTimeout(()=>{const c=cells.find(x=>+x.dataset.person===person&&+x.dataset.shift===shift);c.textContent='✓';c.classList.add('assigned');},i*220));setTimeout(()=>{if(action==='constraint-bad'){rules[1].classList.add('violated');rules[2].classList.add('violated');cells.find(x=>x.dataset.person==='0'&&x.dataset.shift==='1').classList.add('bad');cells.find(x=>x.dataset.person==='2'&&x.dataset.shift==='2').classList.add('bad');result.textContent='不可行：小美没有值早班，而且小林被排到了夜班。只要违反一条硬约束，方案就不能使用。';}else{rules.forEach(r=>r.classList.add('satisfied'));assignments.forEach(([person,shift])=>cells.find(x=>+x.dataset.person===person&&+x.dataset.shift===shift).classList.add('ok'));result.textContent='找到可行方案：每个班次 1 人，小美值早班，小林不值夜班，3 条约束全部满足。';}},820);}
 else if(action==='optimize-money' || action==='optimize-time'){const timeWeight=action==='optimize-money'?.1:.8,moneyWeight=1-timeWeight;stage.querySelector('[data-time-weight]').textContent=Math.round(timeWeight*100)+'%';stage.querySelector('[data-money-weight]').textContent=Math.round(moneyWeight*100)+'%';const options=[...stage.querySelectorAll('.transport-option')];let best=null;options.forEach(option=>{const time=+option.dataset.time,money=+option.dataset.money,timeScore=time/40*100,moneyScore=money/50*100,total=timeScore*timeWeight+moneyScore*moneyWeight;option.dataset.total=total;option.querySelector('strong').textContent=total.toFixed(1);option.classList.remove('best');if(!best||total<best.total)best={option,total,timeScore,moneyScore};});best.option.classList.add('best');result.textContent=`${action==='optimize-money'?'省钱优先':'省时优先'}：${best.option.querySelector('b').textContent}的综合代价 ${best.total.toFixed(1)} 最低，因此它是当前权重下的最优方案。`;}
 else if(action==='dp-naive' || action==='dp-cache'){const calls=[...stage.querySelectorAll('.call')],cache=[...stage.querySelectorAll('[data-cache]')];calls.forEach(c=>c.className=`call ${[...c.classList].find(x=>x.startsWith('call-')||x==='root-call')||''}${c.dataset.call==='3'?' repeated':''}`);cache.forEach((c,i)=>{c.className='';c.querySelector('b').textContent=i<2?'1':'?'});if(action==='dp-naive'){calls.forEach((c,i)=>setTimeout(()=>c.classList.add('visited'),i*180));setTimeout(()=>{stage.querySelectorAll('[data-call="3"]').forEach(c=>c.classList.add('duplicate'));result.textContent='普通递归展开时，ways(3) 出现了两次；继续展开后，ways(2)、ways(1) 还会被反复计算。';},1000);}else{const values=[1,1,2,3,5,8];cache.forEach((c,i)=>setTimeout(()=>{c.querySelector('b').textContent=values[i];c.classList.add('filled');},i*210));setTimeout(()=>{stage.querySelectorAll('[data-call="3"]').forEach(c=>c.classList.add('reused'));result.textContent='动态规划把 ways(0)…ways(4) 存进表格。计算 ways(5) 时直接读取 ways(4)=5 和 ways(3)=3，得到 8，不再展开重复子树。';},1400);}
 }
 else if(action==='bayes-red' || action==='bayes-reset'){const lab=stage.querySelector('.bayes-lab'),a=lab.querySelector('[data-hypothesis=a]'),b=lab.querySelector('[data-hypothesis=b]'),evidence=lab.querySelector('.evidence-candies');if(action==='bayes-reset'){lab.dataset.redCount=0;evidence.textContent='尚未抽糖';[[a,50],[b,50]].forEach(([x,p])=>{x.querySelector('i').style.width=p+'%';x.querySelector('strong').textContent=p+'%'});result.textContent='已回到先验：在没有证据前，甲盒与乙盒各有 50% 可能。';}else{const n=+lab.dataset.redCount+1;lab.dataset.redCount=n;const likelihoodA=.8**n,likelihoodB=.2**n,posteriorA=likelihoodA/(likelihoodA+likelihoodB)*100,posteriorB=100-posteriorA;evidence.textContent=Array.from({length:n},()=> '🔴').join(' ');[[a,posteriorA],[b,posteriorB]].forEach(([x,p])=>{x.querySelector('i').style.width=p+'%';x.querySelector('strong').textContent=p.toFixed(1)+'%'});result.textContent=`连续看到 ${n} 颗红糖：红糖在甲盒更常见，所以“这是甲盒”的后验概率更新为 ${posteriorA.toFixed(1)}%。`;}}
 else if(action==='calibrate'){const lab=stage.querySelector('.calibration-lab'),round=(+lab.dataset.round+1)%3;lab.dataset.round=round;const correctSets=[[1,1,1,1,1,1,1,1,0,0],[1,1,1,1,1,1,0,0,0,0],[1,1,1,1,1,1,1,1,1,0]],set=correctSets[round],correct=set.reduce((a,b)=>a+b,0),accuracy=correct*10;lab.querySelectorAll('[data-prediction]').forEach((x,i)=>{x.textContent=set[i]?'✓':'✕';x.className=set[i]?'correct':'wrong'});lab.querySelector('[data-accuracy]').textContent=accuracy+'%';const verdict=lab.querySelector('[data-verdict]');verdict.textContent=accuracy===80?'校准良好':accuracy<80?'过度自信':'过于保守';verdict.className=accuracy===80?'good':'bad';result.textContent=accuracy===80?'承诺 80%，实际也对了 80%：这个置信度是可信的。':`承诺 80%，实际只${accuracy<80?'对了':'却对了'} ${accuracy}%：置信度与真实正确率不一致，需要校准。`;}
 else if(action.startsWith('bandit-')){const lab=stage.querySelector('.bandit-lab'),machines=[...lab.querySelectorAll('.slot-machine')],probs=[.25,.65,.45];let index;if(action==='bandit-auto'){const untried=machines.findIndex(x=>+x.dataset.tries===0);index=untried>=0?untried:machines.map(x=>(+x.dataset.total)/(+x.dataset.tries)).reduce((best,v,i,a)=>v>a[best]?i:best,0);}else index={a:0,b:1,c:2}[action.split('-')[1]];const machine=machines[index],reward=Math.random()<probs[index]?(1+Math.floor(Math.random()*9)):0,tries=+machine.dataset.tries+1,total=+machine.dataset.total+reward;machine.dataset.tries=tries;machine.dataset.total=total;machine.querySelector('.reward').textContent=`奖励：${reward} 枚`;machine.querySelector('i').textContent=tries;machine.querySelector('em').textContent=(total/tries).toFixed(1);machines.forEach(x=>x.classList.remove('chosen','recommended'));machine.classList.add('chosen');const averages=machines.map(x=>+x.dataset.tries?(+x.dataset.total)/(+x.dataset.tries):-1),best=averages.reduce((bi,v,i,a)=>v>a[bi]?i:bi,0);machines[best].classList.add('recommended');lab.querySelector('.bandit-log').textContent=`第 ${machines.reduce((n,x)=>n+(+x.dataset.tries),0)} 轮：选择 ${['A','B','C'][index]}，得到 ${reward} 枚；当前平均收益最高的是 ${['A','B','C'][best]}。`;result.textContent=action==='bandit-auto'?(machines.some(x=>+x.dataset.tries===1)?'算法正在探索信息不足的机器。':'算法根据历史平均收益进行利用，同时仍需偶尔探索。'):'手动选择也会更新统计；多次尝试后，算法逐渐学出哪台机器更好。';}
 else if(action==='graph-sort'){const courses=[['数学基础','math'],['编程基础','code'],['算法','algo'],['AI 应用','ai']];courses.forEach(([name,key],i)=>setTimeout(()=>{stage.querySelector(`[data-course=${key}]`).classList.add('ready');const out=stage.querySelector(`[data-order="${i+1}"]`);out.textContent=name;out.classList.add('filled');},i*350));setTimeout(()=>result.textContent='拓扑排序只选择“所有前置课程都已完成”的节点，因此得到：数学基础 → 编程基础 → 算法 → AI 应用。',1450);}
 else if(action==='causal-observe' || action==='causal-experiment'){const observe=stage.querySelector('.observe'),experiment=stage.querySelector('.experiment'),confounder=stage.querySelector('.confounder');observe.classList.remove('active');experiment.classList.remove('active');confounder.classList.remove('shown');if(action==='causal-observe'){observe.classList.add('active');confounder.classList.add('shown');result.textContent='观察数据只说明“参加补习”和“高分”一起出现；爱学习的人更可能主动补习，这是混杂因素，不能直接下因果结论。';}else{experiment.classList.add('active');result.textContent='随机分组让两组原本的学习积极性大致相同。补习组比对照组高 2 分，这个差值才更接近补习的因果效果。';}}
 else if(action==='fsm-coin' || action==='fsm-push'){const lab=stage.querySelector('.fsm-lab'),locked=lab.dataset.state==='locked',log=lab.querySelector('.fsm-event-log');if(action==='fsm-coin'){if(locked){lab.dataset.state='unlocked';log.textContent='事件“投币”：锁定 → 解锁。现在允许推门通过。';}else log.textContent='事件“投币”在解锁状态没有转换：退回硬币，状态保持解锁。';}else{if(locked)log.textContent='非法事件：锁定状态直接推门被拒绝，状态仍是锁定。';else{lab.dataset.state='locked';log.textContent='事件“推门”：解锁 → 锁定。乘客通过后闸机复位。';}}lab.querySelectorAll('.fsm-state').forEach(x=>x.classList.toggle('active',x.dataset.fsm===lab.dataset.state));result.textContent=`当前状态：${lab.dataset.state==='locked'?'锁定':'解锁'}。同一个事件在不同状态下可能产生不同结果。`;}
 else if(action==='arbitrate'){const sources=[...stage.querySelectorAll('[data-rank]')];sources.sort((a,b)=>+b.dataset.rank-+a.dataset.rank).forEach((x,i)=>setTimeout(()=>x.classList.add(i===0?'winner':'overruled'),i*220));setTimeout(()=>{stage.querySelector('.arbitration-output b').textContent='王小明';result.textContent='这不是多数投票：三个值都不同。仲裁器执行预先规定的权威顺序，实名系统胜出。';},750);}
 else if(action.startsWith('fallback-')){const lab=stage.querySelector('.fallback-lab');let level=+lab.dataset.level;if(action==='fallback-reset')level=0;else if(action==='fallback-fail')level=Math.max(level,1);else level=Math.min(2,level+1);lab.dataset.level=level;lab.querySelectorAll('.service-level').forEach(x=>{x.classList.toggle('active',+x.dataset.level===level);x.classList.toggle('failed',+x.dataset.level<level)});const messages=['当前：全部功能可用','主 AI 超时：切换到规则模板，失去自由问答、个性化解释和图片分析','规则服务也失败：只保留静态帮助页，用户仍能查看基础说明'];lab.querySelector('.fallback-status').textContent=messages[level];result.textContent=level===0?'服务恢复，完整能力重新开放。':level===1?'系统没有整体报错退出，而是以较少功能继续服务。':'最低限度的离线内容仍可用，这就是“优雅降级”。';}
 else if(action==='extract'){const mark=[0,1,2,4,6];stage.querySelectorAll('.token-pill').forEach((p,i)=>setTimeout(()=>p.classList.toggle('mark',mark.includes(i)),i*100));result.textContent='时间：明天下午三点｜地点：杭州｜方式：高铁';}
 else if(action==='parser'){stage.querySelectorAll('.syntax-token').forEach((token,i)=>setTimeout(()=>token.classList.add('read'),i*110));setTimeout(()=>stage.querySelector('.syntax-tree').classList.add('built'),520);setTimeout(()=>{stage.querySelectorAll('.tree-node').forEach((node,i)=>setTimeout(()=>node.classList.add('solved'),i*100));result.textContent='语法规定“乘法优先”：先把 4 × 2 组成子树，再与 3 相加，所以结果是 11，不是 14';},1050);}
 else if(action==='vote'){stage.querySelectorAll('.voter').forEach((v,i)=>setTimeout(()=>v.classList.add('active'),i*170));result.textContent='3 个同级模型中有 2 个输出 42，多数投票选择 42。这里每一票权重相同。';}
 else if(action==='anomaly'){const dots=stage.querySelectorAll('.dot');dots[dots.length-1].animate([{transform:'scale(1)'},{transform:'scale(2.2)'},{transform:'scale(1.4)'}],700);result.textContent='右上角红点远离正常群体：异常！';}
 else simpleRun(action,stage,result);
}

function simpleRun(a,s,r){
 const messages={rules:'两条规则都满足：允许通过 ✅',route:'“画一只太空猫” → 已送到绘画专家 🎨',match:'最高相似度 96：小猫 ≈ 猫咪',schedule:'队列已按“紧急程度 + 时长”重新安排',dedupe:'已删除 3 个重复项，只保留独特照片',sample:'每种颜色各抽 1 个，样本更有代表性',validate:'补全座位号后，所有字段验证通过 ✅'};
 if(a==='route') s.querySelectorAll('.bin')[1].classList.add('lit');
 if(a==='match') s.querySelectorAll('.score-fill')[0].animate([{filter:'brightness(1)'},{filter:'brightness(2)'},{filter:'brightness(1)'}],700);
 if(a==='schedule'){const p=[...s.querySelectorAll('.token-pill')];[0,1,2,3].map(i=>p[i]).sort((x,y)=>x.textContent.length-y.textContent.length).forEach(x=>x.parentNode.append(x));}
 if(a==='dedupe') s.querySelectorAll('.token-pill').forEach((x,i)=>{if([1,3,5].includes(i)){x.style.opacity='.15';x.style.transform='scale(.6)';}});
 if(a==='sample') s.querySelectorAll('.token-pill').forEach((x,i)=>x.classList.toggle('mark',[0,1,2].includes(i)));
 if(a==='validate') s.querySelector('#valid-field').innerHTML='座位：A12　✅';
 r.textContent=messages[a]||'实验完成';
}

function updateThreshold(stage,v,result){const marker=stage.querySelector('.confidence-marker'),label=marker.querySelector('b'),action=stage.querySelector('[data-threshold-action]');marker.style.left=v+'%';label.textContent=v+'%';let text;if(v<50)text='当前决定：拒识，不输出答案';else if(v<80)text='当前决定：交给人工复核';else text='当前决定：自动执行';action.textContent=text;result.textContent=`模型置信度 ${v}%。阈值规则把连续的分数转换成明确动作：${text.replace('当前决定：','')}。`;}

function shuffle(items){const copy=[...items];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;}

function renderQuiz(){
 document.documentElement.style.setProperty('--accent','#52f7ff');
 document.body.innerHTML=shell('quiz')+`<main class="page-shell quiz-page"><section class="quiz-hero"><span class="eyebrow">KNOWLEDGE CHECK · 27 项全覆盖题库</span><h1>随机知识挑战<small>RANDOM KNOWLEDGE QUEST</small></h1><p>题库覆盖全部 27 个知识点。每轮随机抽取 8 题且不重复，选项顺序也会打乱；答完即可查看得分与错题解析。</p><div class="quiz-meta"><span>题库 <b>${quizQuestions.length}</b> 题</span><span>本轮 <b>8</b> 题</span><span>覆盖 <b>6</b> 章</span></div></section><section class="quest-shell"><div class="quest-top"><div><span class="section-kicker">MISSION PROGRESS</span><strong data-quest-progress>准备开始</strong></div><div class="quest-progress"><i></i></div></div><div class="quest-stage"><div class="quest-intro"><span class="quest-orb">?</span><h2>看看你真正掌握了多少</h2><p>每次只抽一小部分题，适合学完一章后反复挑战。多轮测验会逐渐遇到题库中的所有知识点。</p><button class="primary-btn" data-quiz-action="start">随机抽取 8 题</button></div></div></section></main>${footer()}`;
 initQuiz();
}

function initQuiz(){
 const stage=document.querySelector('.quest-stage'),progressText=document.querySelector('[data-quest-progress]'),progressBar=document.querySelector('.quest-progress i');
 let round=[],index=0,score=0,mistakes=[],answered=false;
 const start=()=>{round=shuffle(quizQuestions).slice(0,8).map(question=>{const options=shuffle(question.o.map((text,original)=>({text,correct:original===question.a})));return {...question,options};});index=0;score=0;mistakes=[];answered=false;showQuestion();};
 const showQuestion=()=>{const question=round[index];answered=false;progressText.textContent=`第 ${index+1} / ${round.length} 题 · ${question.topic}`;progressBar.style.width=`${index/round.length*100}%`;stage.innerHTML=`<article class="quest-card" data-question-id="${question.id}"><div class="quest-count">QUESTION ${String(index+1).padStart(2,'0')}</div><div class="quest-topic">${question.topic}</div><h2>${question.q}</h2><div class="quest-options">${question.options.map((option,i)=>`<button data-quiz-option="${i}"><span>${String.fromCharCode(65+i)}</span>${option.text}</button>`).join('')}</div><div class="quest-feedback" aria-live="polite"></div></article>`;};
 const answer=button=>{if(answered)return;answered=true;const question=round[index],choice=question.options[+button.dataset.quizOption],buttons=[...stage.querySelectorAll('[data-quiz-option]')];buttons.forEach((item,i)=>{item.disabled=true;if(question.options[i].correct)item.classList.add('correct');});if(choice.correct){score++;button.classList.add('correct');}else{button.classList.add('wrong');mistakes.push({topic:question.topic,q:question.q,answer:question.options.find(option=>option.correct).text,e:question.e});}stage.querySelector('.quest-feedback').innerHTML=`<strong>${choice.correct?'回答正确 ✓':'这题答错了'}</strong><p>${question.e}</p><button class="demo-btn active" data-quiz-action="next">${index===round.length-1?'查看成绩':'下一题 →'}</button>`;};
 const finish=()=>{progressText.textContent=`完成 · ${score} / ${round.length} 分`;progressBar.style.width='100%';const level=score===round.length?'全知全能':score>=6?'掌握得不错':score>=4?'基础已建立':'建议再逛实验舱';stage.innerHTML=`<div class="quest-summary"><div class="score-ring"><strong>${score}</strong><span>/ ${round.length}</span></div><span class="section-kicker">${level}</span><h2>${score===round.length?'满分！所有随机题都答对了。':'本轮挑战完成'}</h2><p>题库共 27 题，每轮会重新随机抽取 8 题。继续挑战可以覆盖更多知识点。</p>${mistakes.length?`<div class="mistake-list"><h3>错题解析</h3>${mistakes.map(item=>`<details><summary>${item.topic} · ${item.q}</summary><p><b>正确答案：</b>${item.answer}</p><p>${item.e}</p></details>`).join('')}</div>`:'<div class="perfect-result">🏆 本轮没有错题</div>'}<div class="summary-actions"><button class="primary-btn" data-quiz-action="start">重新随机抽题</button><a class="ghost-btn" href="index.html">返回实验室</a></div></div>`;};
 stage.addEventListener('click',event=>{const option=event.target.closest('[data-quiz-option]'),action=event.target.closest('[data-quiz-action]')?.dataset.quizAction;if(option)answer(option);else if(action==='start')start();else if(action==='next'){index++;if(index<round.length)showQuestion();else finish();}});
}

function initHome(){
 document.querySelectorAll('[data-count]').forEach(el=>{let v=0,target=+el.dataset.count;const timer=setInterval(()=>{v++;el.textContent=v;if(v>=target)clearInterval(timer)},30);});
 document.querySelectorAll('.quiz-option').forEach(b=>b.onclick=()=>{document.querySelectorAll('.quiz-option').forEach(x=>x.disabled=true);b.classList.add(b.dataset.answer==='true'?'correct':'wrong');if(b.dataset.answer!=='true')document.querySelector('[data-answer=true]').classList.add('correct');document.querySelector('#quiz-result').textContent=b.dataset.answer==='true'?'答对了！聚类会自己发现群组 🎉':'差一点：没有预设标签，所以答案是“聚类”';});
}
function initDemos(){document.querySelectorAll('.demo').forEach(setupDemo);const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('visible')),{threshold:.12});document.querySelectorAll('.topic-card').forEach(x=>io.observe(x));}
function initNarration(){
 const cards=[...document.querySelectorAll('.topic-card[data-topic]')],autoButton=document.querySelector('[data-narration-auto]');
 if(!cards.length||!autoButton)return;
 let current=null,autoEnabled=false,manualPause=false;
 const elements=card=>({box:card.querySelector('.topic-narration'),audio:card.querySelector('audio'),button:card.querySelector('[data-narration-action="toggle"]'),icon:card.querySelector('.narration-icon'),copy:card.querySelector('.narration-copy b'),progress:card.querySelector('.narration-progress i'),status:card.querySelector('.narration-status')});
 const reset=card=>{const {box,button,icon,copy,progress,status}=elements(card);box.classList.remove('playing');button.setAttribute('aria-label',`播放${card.querySelector('h2').textContent}语音讲解`);icon.textContent='▶';copy.textContent='播放语音讲解';if(!status.textContent.includes('加载失败'))status.textContent='准备播放';if(progress&&card.querySelector('audio').currentTime===0)progress.style.width='0%';};
 const pause=card=>{if(!card)return;const {audio}=elements(card);audio.pause();reset(card);};
 const play=async(card,{restart=false,manual=false}={})=>{if(!card)return false;if(current&&current!==card)pause(current);const {box,audio,button,icon,copy,status}=elements(card);if(restart||audio.ended)audio.currentTime=0;current=card;manualPause=false;box.classList.add('playing');button.setAttribute('aria-label',`暂停${card.querySelector('h2').textContent}语音讲解`);icon.textContent='❚❚';copy.textContent='暂停语音讲解';status.textContent=manual?'正在加载并播放':'正在加载自动讲解';try{await audio.play();status.textContent=manual?'正在播放':'自动讲解中';return true;}catch(error){reset(card);status.textContent='浏览器阻止了播放，请点击播放按钮';return false;}};
 cards.forEach(card=>{const {box,audio,button,progress,status}=elements(card);button.addEventListener('click',()=>{if(!audio.paused){manualPause=true;pause(card);status.textContent='已暂停';return;}play(card,{manual:true});});audio.addEventListener('timeupdate',()=>{if(Number.isFinite(audio.duration)&&audio.duration>0)progress.style.width=`${audio.currentTime/audio.duration*100}%`;});audio.addEventListener('ended',()=>{audio.currentTime=0;reset(card);status.textContent='播放完成';});audio.addEventListener('error',()=>{box.classList.add('error');status.textContent='语音加载失败';button.disabled=true;});});
 const chooseVisible=()=>cards.map(card=>{const rect=card.getBoundingClientRect(),visible=Math.max(0,Math.min(rect.bottom,innerHeight)-Math.max(rect.top,0)),ratio=visible/Math.min(rect.height,innerHeight),distance=Math.abs((rect.top+rect.bottom)/2-innerHeight/2);return {card,ratio,distance};}).filter(item=>item.ratio>=.48).sort((a,b)=>b.ratio-a.ratio||a.distance-b.distance)[0]?.card;
 let switchTimer;
 const scheduleVisible=()=>{if(!autoEnabled)return;clearTimeout(switchTimer);switchTimer=setTimeout(()=>{const card=chooseVisible();if(!card){pause(current);current=null;return;}if(card!==current||elements(card).audio.paused&&!manualPause)play(card,{restart:card!==current});},180);};
 const observer=new IntersectionObserver(scheduleVisible,{threshold:[0,.35,.5,.65,.8]});cards.forEach(card=>observer.observe(card));
 autoButton.addEventListener('click',async()=>{autoEnabled=!autoEnabled;autoButton.classList.toggle('active',autoEnabled);autoButton.setAttribute('aria-pressed',String(autoEnabled));autoButton.querySelector('b').textContent=autoEnabled?'自动讲解已开启':'开启自动讲解';autoButton.querySelector('small').textContent=autoEnabled?'滚动页面时会自动切换讲解':'开启后，滚动到主要展示的算法会自动播放';if(autoEnabled){const card=chooseVisible()||cards[0];await play(card,{restart:true});}else{pause(current);current=null;}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause(current);});
 addEventListener('beforeunload',()=>pause(current),{once:true});
}
function initGlobal(){
 document.querySelector('.nav-toggle')?.addEventListener('click',()=>document.querySelector('.top-nav').classList.toggle('open'));
 const glow=document.querySelector('.cursor-glow');addEventListener('pointermove',e=>{if(glow){glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';}});
 const canvas=document.querySelector('#particle-canvas'),ctx=canvas?.getContext('2d');if(ctx){let points=[];const resize=()=>{canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);points=Array.from({length:Math.min(85,Math.floor(innerWidth/15))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22}));};resize();addEventListener('resize',resize);(function draw(){ctx.clearRect(0,0,innerWidth,innerHeight);ctx.fillStyle='rgba(125,220,255,.6)';points.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>innerWidth)p.vx*=-1;if(p.y<0||p.y>innerHeight)p.vy*=-1;ctx.beginPath();ctx.arc(p.x,p.y,1.2,0,7);ctx.fill();for(let j=i+1;j<points.length;j++){const q=points[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<110){ctx.strokeStyle=`rgba(82,247,255,${(1-d/110)*.08})`;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}}});requestAnimationFrame(draw)})();}
}

document.addEventListener('DOMContentLoaded',()=>{const page=document.body.dataset.page||'home';if(page==='home')renderHome();else if(page==='quiz')renderQuiz();else renderChapter(page);initGlobal();});
