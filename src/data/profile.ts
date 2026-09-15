/**
 * 单一数据源。
 * 五种风格页面全部消费这一份数据，只改变呈现方式 —— 数据与表现分离。
 * `highlight: true` 的条目用于首屏（分层呈现的第一层），其余收在展开面板里。
 */

export interface Identity {
  name: string
  nameEn: string
  hometown: string
  school: string
  schoolEn: string
  major: string
  majorEn: string
  degree: string
  period: string
  /** 一句话定位 */
  position: string
  /** 最认可的人生态度 */
  motto: string
  /** 长期目标 */
  goal: string
  directions: string[]
}

export interface Metric {
  id: string
  label: string
  labelEn: string
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  note: string
  highlight: boolean
}

export interface ExperienceItem {
  id: string
  role: string
  org: string
  orgEn: string
  period: string
  category: string
  summary: string
  duties: string[]
  keywords: string[]
  highlight: boolean
}

export interface AwardItem {
  id: string
  title: string
  level: string
  highlight: boolean
}

export interface SkillGroup {
  id: string
  title: string
  titleEn: string
  items: string[]
}

export interface ValueItem {
  id: string
  title: string
  titleEn: string
  body: string
}

export interface InterestItem {
  id: string
  label: string
  detail: string
}

/* ──────────────────────────────────────────────────────────── */

export const identity: Identity = {
  name: '彭启轩',
  nameEn: 'PENG QIXUAN',
  hometown: '四川 · 广安',
  school: '西南科技大学',
  schoolEn: 'Southwest University of Science and Technology',
  major: '软件工程',
  majorEn: 'Software Engineering',
  degree: '本科',
  period: '2025.09 — 至今',
  position: '一个正在认真学习、持续实践 AI 教育方向的普通大学生。',
  motto: '不断成长，长期积累，成人成己，用自己的能力创造真实价值。',
  goal: '成为 AI 与教育交叉领域真正有实力的人，让技术帮助更多人提高学习效率，并因此获得更多自由。',
  directions: ['AI + 教育', '人工智能应用', '软件工程', 'AI 产品'],
}

export const metrics: Metric[] = [
  {
    id: 'gpa',
    label: '大一学年绩点',
    labelEn: 'GPA',
    value: 4.23,
    decimals: 2,
    note: '绩点本身不是重点，重点是它验证了「用更科学的方法学习」这件事是可行的。',
    highlight: true,
  },
  {
    id: 'rank',
    label: '年级排名',
    labelEn: 'RANK',
    value: 5,
    prefix: '前 ',
    suffix: '%',
    note: '大一学年学业排名进入年级前 5%。',
    highlight: true,
  },
  {
    id: 'team',
    label: '带领团队规模',
    labelEn: 'TEAM SIZE',
    value: 20,
    suffix: '+',
    note: '校园经济实践项目，担任团队负责人，负责整体组织、任务分配与项目推进。',
    highlight: true,
  },
  {
    id: 'stage',
    label: '演讲观众规模',
    labelEn: 'AUDIENCE',
    value: 100,
    suffix: '+',
    note: '多次参加上百人规模的演讲与表达类活动。',
    highlight: true,
  },
]

export const experiences: ExperienceItem[] = [
  {
    id: 'ai-edu',
    role: 'AI 个性化教育系统 — 项目负责人',
    org: '大学生创新创业训练计划项目',
    orgEn: 'Innovation & Entrepreneurship Training Program',
    period: '大一学年',
    category: 'AI + 教育',
    summary:
      '围绕「如何利用人工智能提高大学生学习效率、实现更个性化的学习体验」展开项目探索，并申报省级大学生创新创业训练计划项目。',
    duties: [
      '从真实大学学习场景出发，分析信息碎片化、学习路径缺乏个性化、复习效率低等问题',
      '提出用 AI 结合学习行为数据构建个性化学习辅助系统的设想',
      '负责项目整体方向规划、需求分析、产品框架设计及团队任务推进',
      '研究大语言模型、AI 辅助学习、知识检索、个性化推荐等技术及教育应用场景',
      '作为项目负责人参加大学生创新创业相关赛事',
    ],
    keywords: ['AI 教育', '大语言模型', '个性化学习', '教育科技', '产品设计', '创新创业'],
    highlight: true,
  },
  {
    id: 'lab',
    role: '实验室成员',
    org: '高性能计算相关实验室',
    orgEn: 'High Performance Computing Lab',
    period: '大一学年',
    category: '技术实践',
    summary:
      '加入学校高性能计算相关实验室，参与计算机相关科研、技术学习及项目实践，逐步建立对完整软件开发流程的理解。',
    duties: [
      '接触并学习前端、后端、数据库、人工智能及深度学习等技术体系',
      '参与软件系统相关项目开发及技术学习',
      '学习 Python、C 语言及相关开发工具',
      '主动使用 AI 辅助编程、代码理解、知识学习及项目开发',
    ],
    keywords: ['软件开发', '前端', '后端', '数据库', '人工智能', '深度学习'],
    highlight: true,
  },
  {
    id: 'campus-econ',
    role: '校园经济实践项目 — 团队负责人',
    org: '校园实践项目',
    orgEn: 'Campus Practice Project',
    period: '大一学年',
    category: '团队管理',
    summary:
      '组织并带领 20 余名团队成员开展校园经济实践，在真实校园场景中锻炼团队管理、市场分析、用户沟通和项目执行能力。',
    duties: [
      '负责团队整体组织、任务分配及项目推进',
      '结合大学新生实际需求进行用户需求分析',
      '通过内容分享、新媒体及社群运营等方式进行用户触达',
      '协调团队成员之间的分工及合作，持续优化沟通与协作方式',
    ],
    keywords: ['团队领导', '沟通协调', '用户洞察', '项目管理', '市场实践', '执行能力'],
    highlight: true,
  },
  {
    id: 'monitor',
    role: '班长',
    org: '西南科技大学',
    orgEn: 'Class Monitor',
    period: '大一学年',
    category: '学生工作',
    summary:
      '负责班级日常管理、信息传达、活动组织以及同学之间的协调工作，在兼顾学生工作与专业学习的同时保持 GPA 4.23。',
    duties: [
      '协助老师完成班级日常事务管理',
      '负责班级通知、信息传达及事务协调',
      '组织并参与班级活动',
      '协调同学需求与班级事务，推动成员之间的沟通与合作',
    ],
    keywords: ['责任意识', '组织能力', '信息传达', '团队领导'],
    highlight: true,
  },
  {
    id: 'freshman',
    role: '新生班导生 · 新生服务与内容实践',
    org: '新生班级服务',
    orgEn: 'Freshman Mentor',
    period: '大一学年',
    category: '利他实践',
    summary:
      '长期参与大学新生服务及校园信息整理，通过自身经验帮助新生降低进入大学后的信息差。',
    duties: [
      '整理大学新生常见问题及校园生活资料',
      '参与新生答疑及新生班级服务',
      '围绕专业学习、校园生活、宿舍、选课、电脑选择等主题进行内容整理',
      '探索利用 AI 搭建校园知识检索及新生问答系统',
      '通过短视频、图文及社群等形式分享校园信息',
    ],
    keywords: ['AI 技术', '信息服务', '教育内容', '内容整理'],
    highlight: true,
  },
  {
    id: 'speaking',
    role: '演讲与公众表达实践',
    org: '上百人规模演讲及表达类活动',
    orgEn: 'Public Speaking',
    period: '持续进行',
    category: '个人能力',
    summary:
      '持续提升公众表达、演讲及沟通能力，多次参与上百人规模的演讲及表达类活动。',
    duties: [
      '训练主题演讲、即兴表达、舞台呈现与 PPT 演讲',
      '打磨声音、呼吸、逻辑、肢体语言、故事表达',
      '逐步提升信息组织、逻辑表达、现场表现及公众沟通能力',
    ],
    keywords: ['公众演讲', '逻辑表达', '故事化表达', '公众沟通'],
    highlight: false,
  },
]

export const awards: AwardItem[] = [
  { id: 'a1', title: '校级优秀共青团员', level: '校级', highlight: true },
  { id: 'a2', title: '院级优秀学生', level: '院级', highlight: true },
  { id: 'a3', title: '大一学年绩点 4.23，年级前 5%', level: '学业', highlight: true },
  { id: 'a4', title: '带领班级参与班级建设及相关活动', level: '集体', highlight: false },
  { id: 'a5', title: '多次参加校内外演讲、表达及实践类活动', level: '实践', highlight: false },
]

export const skillGroups: SkillGroup[] = [
  {
    id: 'ai',
    title: 'AI 与技术',
    titleEn: 'AI & Tech',
    items: [
      'AI 工具综合应用',
      'AI 辅助编程',
      'Python 基础',
      'C 语言基础',
      '软件开发基本认知',
      '大语言模型应用',
      'AI 教育产品设计',
    ],
  },
  {
    id: 'project',
    title: '项目能力',
    titleEn: 'Product & Project',
    items: ['项目策划', '需求分析', '产品设计', '团队协作', '项目推进', '任务拆解'],
  },
  {
    id: 'general',
    title: '综合能力',
    titleEn: 'General',
    items: [
      '团队领导',
      '公众演讲',
      '沟通协调',
      '内容表达',
      '用户需求分析',
      '新媒体内容策划',
      '自主学习',
    ],
  },
]

export const values: ValueItem[] = [
  {
    id: 'long-term',
    title: '长期主义',
    titleEn: 'Long-termism',
    body: '很多真正重要的能力，都不是几天能够练出来的。与其每天焦虑结果，不如找准方向以后持续积累。',
  },
  {
    id: 'duty',
    title: '责任',
    titleEn: 'Responsibility',
    body: '如果决定承担一个角色，就尽量把它做好。无论是班长、项目负责人还是班导生，责任本身就意味着有些事情不是「想不想做」，而是「应该做」。',
  },
  {
    id: 'altruism',
    title: '利他',
    titleEn: 'Altruism',
    body: '长期真正有价值的事情，往往都是在解决别人的问题。只有别人因为你的存在变得更好，你的能力才真正产生了价值。',
  },
  {
    id: 'growth',
    title: '成长',
    titleEn: 'Growth',
    body: '希望自己每一年回头看的时候，都和过去的自己有明显不同。不是一定获得多少奖，而是认知更成熟、能力更完整、看问题更加清楚。',
  },
  {
    id: 'value',
    title: '创造真实价值',
    titleEn: 'Real Value',
    body: '不太希望未来只是做一些「看起来厉害」的东西。无论 AI 项目还是未来创业，越来越在意：到底有没有人真的需要？到底有没有解决实际问题？',
  },
]

export const interests: InterestItem[] = [
  { id: 'pingpong', label: '乒乓球', detail: '参加过学校乒乓球比赛' },
  { id: 'rope', label: '跳绳', detail: '日常训练项目' },
  { id: 'run', label: '跑步', detail: '参加过学校 3000 米项目' },
  { id: 'cycling', label: '骑行', detail: '长距离骑行' },
  { id: 'hiking', label: '爬山', detail: '登山与长时间徒步' },
]

export const readings: string[] = [
  '教育',
  '人工智能',
  '学习科学',
  '认知心理学',
  '个人成长',
  '财商与商业认知',
]

export const weaknesses: string[] = [
  '有时候太想进步了：想学 AI、想学专业、想练演讲、想提高英语、想做项目、想运动、想读书、想做自媒体、想帮助新生，最后就容易变成「什么都想做」。',
  '正在学习真正重要的一件事：聚焦。不是每一个机会都要抓住，也不是每天都必须有巨大的进步。',
  '也会着急，会因为没有达到目标而怀疑自己，也会出现执行力下降的时候 —— 只是每次状态不好以后，通常还是会想办法重新开始。',
]
