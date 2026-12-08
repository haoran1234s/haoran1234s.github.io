/**
 * All copy for the site lives here, in both languages.
 * Replace the placeholder persona (name, contacts, experience, projects) with your own —
 * every section reads from this file, including the printable resume.
 */

export type Lang = 'zh' | 'en'

/** 站点内容轨道：default 为原前端简历，ai3d 为 AI+Blender 写实 3D 专属简历，freelance 为独立全栈接单展示页 */
export type Track = 'default' | 'ai3d' | 'freelance'

export interface ProjectMediaItem {
  src: string
  label: string
}

export interface ProjectSpec {
  label: string
  value: string
}

export interface ProjectCategory {
  id: string
  label: string
}

export interface HeroMetric {
  value: string
  label: string
}

export interface ServiceItem {
  id: string
  index: string
  title: string
  tagline: string
  cycle: string
  description: string
  deliverables: string[]
  stack: string[]
  presetScopeId: string
}

export interface ServicesSection {
  label: string
  title: string
  intro: string
  ctaLabel: string
  items: ServiceItem[]
}

export interface CooperationStep {
  step: string
  title: string
  duration: string
  summary: string
  output: string
}

export interface EstimatorOption {
  id: string
  label: string
  summary: string
  baseDays: [number, number]
  stack: string[]
}

export interface EstimatorAddon {
  id: string
  label: string
  extraDays: [number, number]
  stack?: string[]
}

export interface EstimatorPace {
  id: string
  label: string
  multiplier: number
  note: string
}

export interface CooperationGuarantee {
  index: string
  title: string
  detail: string
}

export interface CooperationSection {
  label: string
  title: string
  intro: string
  steps: CooperationStep[]
  estimator: {
    eyebrow: string
    title: string
    subtitle: string
    typeLabel: string
    addonsLabel: string
    paceLabel: string
    resultCycleLabel: string
    resultStackLabel: string
    daysUnit: string
    briefTitle: string
    briefHint: string
    copyBrief: string
    copiedBrief: string
    copyWechat: string
    copiedWechat: string
    types: EstimatorOption[]
    addons: EstimatorAddon[]
    paces: EstimatorPace[]
  }
  guaranteesTitle: string
  guarantees: CooperationGuarantee[]
}

export interface PipelineStep {
  step: string
  title: string
  tools: string
  summary: string
  deliverable: string
}

export interface PipelineScript {
  filename: string
  title: string
  description: string
  code: string
}

export interface PipelineSection {
  label: string
  title: string
  intro: string
  steps: PipelineStep[]
  standardsTitle: string
  standards: string[]
  script: PipelineScript
  copyCode: string
  copiedCode: string
}

export interface NavItem {
  id: string
  label: string
}

export interface Social {
  label: string
  handle: string
  href: string
}

export interface Stat {
  value: number
  suffix: string
  label: string
}

export interface Fact {
  label: string
  value: string
}

export interface SkillGroup {
  title: string
  items: string[]
}

export interface ExperienceItem {
  company: string
  role: string
  period: string
  location: string
  summary: string
  highlights: string[]
  stack: string[]
}

export type CoverPattern = 'waves' | 'grid' | 'orbit' | 'bars'

export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  id: string
  title: string
  subtitle: string
  year: string
  role: string
  description: string
  highlights: string[]
  stack: string[]
  links: ProjectLink[]
  palette: [string, string, string]
  pattern: CoverPattern
  /** Optional screenshot (put the file in /public and reference it like "./covers/aurora.jpg"). */
  cover?: string
  /** 可选多视图切换（如 Cycles 写实成图 / 白模布线拆解） */
  gallery?: ProjectMediaItem[]
  /** 可选工程/商业交付参数 */
  specs?: ProjectSpec[]
  /** 可选 Blender glTF 3D 模型路径，用于交互式 360° 旋转检视弹框 */
  modelUrl?: string
  /** 可选业务分类 ID（用于接单页作品筛选） */
  category?: string
  /** 可选卡片角标（如「脱敏商业案例 · 3周交付」） */
  badge?: string
  /** 可选弹窗联动估价器的预设类型 ID */
  presetScopeId?: string
}

export interface LabItem {
  id: 'particles' | 'flow' | 'dots' | 'goo' | 'morph' | 'flip'
  title: string
  tech: string
  hint: string
}

export interface Content {
  meta: { title: string; description: string }
  ui: {
    skip: string
    loading: string
    menu: string
    close: string
    themeToDark: string
    themeToLight: string
    langSwitch: string
    langSwitchLabel: string
    downloadResume: string
    copyEmail: string
    copied: string
    viewProject: string
    view: string
    drag: string
    play: string
    replay: string
    shuffle: string
    relayout: string
    next: string
    projectRole: string
    projectHighlights: string
    projectStack: string
    backToTop: string
    localTime: string
    rights: string
    builtWith: string
    scrollHint: string
    projectsCounter: string
    consoleGreeting: string
  }
  nav: NavItem[]
  profile: {
    name: string
    nameAlt: string
    initials: string
    wordmark: string
    role: string
    email: string
    phone?: string
    location: string
    timezone: string
    status: string
    avatar?: string
    socials: Social[]
  }
  hero: {
    titleLines: string[]
    rolePrefix: string
    roles: string[]
    intro: string
    primaryCta: string
    secondaryCta: string
    /** 可选：指定副按钮跳转到指定锚点而非打印简历 */
    secondaryHref?: string
    /** 可选：首屏向下滚动链接目标，默认 #about */
    scrollTarget?: string
    /** 可选：首屏右下角标语 */
    metaRight?: string
    /** 可选：首屏信任背书指标条 */
    metrics?: HeroMetric[]
  }
  marquee: { top: string[]; bottom: string[] }
  about: {
    label: string
    title: string
    paragraph: string
    stats: Stat[]
    facts: Fact[]
  }
  /** 接单轨道使用的服务能力矩阵 */
  services?: ServicesSection
  skills: {
    label: string
    title: string
    intro: string
    groups: SkillGroup[]
  }
  experience: {
    label: string
    title: string
    items: ExperienceItem[]
  }
  projects: {
    label: string
    title: string
    intro: string
    /** 可选：项目分类筛选列表 */
    categories?: ProjectCategory[]
    /** 可选：弹窗底部「咨询同款方案」按钮文案 */
    consultCta?: string
    items: Project[]
    more: { title: string; text: string; cta: string; href: string }
  }
  lab: {
    label: string
    title: string
    intro: string
    items: LabItem[]
    particleWord: string
  }
  /** 3D 专属轨道使用的交付规范与脚本展示区 */
  pipeline?: PipelineSection
  /** 接单轨道使用的交付流程与互动需求评估器 */
  cooperation?: CooperationSection
  contact: {
    label: string
    titleLines: string[]
    intro: string
    cta: string
    /** 可选：圆形主按钮点击行为，默认 mailto，设为 copy-phone 则直接复制微信/电话 */
    ctaAction?: 'mailto' | 'copy-phone'
    availability: string
    labels: { email: string; phone: string; social: string; status: string }
  }
  print: {
    summary: string
    skills: string
    experience: string
    projects: string
    contact: string
    portfolio: string
  }
}

const GITHUB = 'https://github.com/haoran1234s'

const socials: Social[] = [{ label: 'GitHub', handle: '@haoran1234s', href: GITHUB }]

type DefaultProjectKey = 'hydroMatrix' | 'hydroScreen' | 'trafficControl' | 'electricianMiniapp' | 'iecOpsWeb'

const projectMeta: Record<DefaultProjectKey, Pick<Project, 'palette' | 'pattern'>> = {
  hydroMatrix: { palette: ['#0c4a6e', '#06b6d4', '#a5f3fc'], pattern: 'waves' },
  hydroScreen: { palette: ['#0f172a', '#0ea5e9', '#67e8f9'], pattern: 'orbit' },
  trafficControl: { palette: ['#34d399', '#fbbf24', '#0b0b0e'], pattern: 'bars' },
  electricianMiniapp: { palette: ['#ea580c', '#f59e0b', '#fef3c7'], pattern: 'grid' },
  iecOpsWeb: { palette: ['#4338ca', '#818cf8', '#e0e7ff'], pattern: 'waves' },
}

const zh: Content = {
  meta: {
    title: '汪浩然 · 前端工程师（GIS 可视化与工程化方向）',
    description:
      '汪浩然 —— 常驻天津、5 年+ 经验的前端工程师，深耕 Vue 2/3 企业级架构、GIS/3D 大屏可视化、物联网音视频与多端交付。在线作品集与可打印简历。',
  },
  ui: {
    skip: '跳到主要内容',
    loading: '正在加载',
    menu: '菜单',
    close: '关闭',
    themeToDark: '切换到深色主题',
    themeToLight: '切换到浅色主题',
    langSwitch: 'EN',
    langSwitchLabel: 'Switch to English',
    downloadResume: '下载简历 PDF',
    copyEmail: '复制邮箱',
    copied: '邮箱已复制到剪贴板 ✓',
    viewProject: '查看项目详情',
    view: '查看',
    drag: '拖动',
    play: '播放',
    replay: '重播',
    shuffle: '打乱',
    relayout: '切换布局',
    next: '下一个',
    projectRole: '角色',
    projectHighlights: '项目亮点',
    projectStack: '技术栈',
    backToTop: '回到顶部',
    localTime: '本地时间',
    rights: '保留所有权利',
    builtWith: '使用 React · GSAP · Three.js · Lenis 手工打造',
    scrollHint: '向下滚动',
    projectsCounter: '继续滚动，横向浏览',
    consoleGreeting: '你好，同行！欢迎查看源码 —— 这个站点由 React + GSAP + Three.js 手工打造。',
  },
  nav: [
    { id: 'about', label: '关于' },
    { id: 'skills', label: '技能' },
    { id: 'experience', label: '经历' },
    { id: 'projects', label: '项目' },
    { id: 'lab', label: '实验室' },
    { id: 'contact', label: '联系' },
  ],
  profile: {
    name: '汪浩然',
    nameAlt: 'Wang Haoran',
    initials: 'WH',
    wordmark: 'Haoran',
    role: '前端工程师 · GIS 可视化与工程化方向',
    email: '2482900307@qq.com',
    location: '中国 · 天津',
    timezone: 'Asia/Shanghai',
    status: '正在看新机会',
    socials,
  },
  hero: {
    titleLines: ['把复杂业务', '做成流畅体验的', '前端工程师'],
    rolePrefix: '我擅长',
    roles: [
      'Vue 3 / TypeScript 企业级架构',
      'GIS 地图与三维大屏可视化',
      '物联网实时控制与音视频接入',
      '微信小程序与多端落地交付',
      '交互动效与 AI 辅助工程实践',
    ],
    intro:
      '5 年+ 前端开发与政企项目实战经验，长期深耕智慧水文/水务、智慧交通与企业级中后台，兼顾 Vue / React 生态、GIS 三维可视化与 AI 辅助工程，把复杂工业与实时业务做成清晰顺手的产品界面。',
    primaryCta: '查看项目',
    secondaryCta: '下载简历',
  },
  marquee: {
    top: ['Vue 3 架构', 'GIS 地图', '三维大屏', '物联网控制', '音视频流', 'AI 辅助工程'],
    bottom: ['Vue 3', 'TypeScript', 'ECharts', 'Cesium', '高德地图', 'SSE', 'EZUIKit', 'Nuxt 4', 'React', 'Three.js', 'GSAP', 'Vite'],
  },
  about: {
    label: '关于我',
    title: '把复杂留给自己，把清晰与流畅留给用户。',
    paragraph:
      '我是汪浩然，常驻天津，拥有 5 年+ 前端工程实战经验。过去几年深耕智慧水文、智慧水务与智慧交通等高复杂度政企项目，完整经历过老旧 JSP 系统向 Vue 3 + TypeScript 现代化架构升级、Cesium 三维大屏落地、SSE 实时信控与多路视频调度，以及微信原生小程序和 Nuxt 4 官网矩阵交付。同时持续在 React、Three.js、GSAP 动效与 AI 辅助编程方向实践探索，习惯用扎实的工程方法解决真实业务问题。',
    stats: [
      { value: 5, suffix: '年+', label: '前端工程与政企项目实战' },
      { value: 60, suffix: 'fps', label: '交互动效与可视化流畅底线' },
    ],
    facts: [
      { label: '现居', value: '天津' },
      { label: '经验', value: '5 年+ 前端开发' },
      { label: '方向', value: 'Vue 工程化 · GIS/3D 可视化 · 多端' },
      { label: '拓展', value: 'React / Three.js · AI 辅助工程' },
    ],
  },
  skills: {
    label: '技能栈',
    title: '工具箱',
    intro: '拖动球体可以旋转它；悬停或点按任意技能，球体会把它转到你面前。',
    groups: [
      { title: '前端核心与多端框架', items: ['Vue 3', 'Vue 2', 'TypeScript', 'JavaScript', 'Nuxt 4', '微信小程序', 'Pinia / Vuex'] },
      { title: 'GIS 地图与数据可视化', items: ['ECharts', '高德地图 (AMap)', 'Cesium', 'DataV', 'PhotoSphereViewer', 'Canvas / Fabric.js', 'Three.js'] },
      { title: '实时通信与音视频', items: ['SSE 实时流', 'EZUIKit', 'flv.js', '大屏自适应', '信创麒麟 OS 适配', 'WebSocket'] },
      { title: '工程化与拓展能力', items: ['Vite', 'Webpack / Gulp', 'React', 'GSAP', 'Tailwind CSS', 'AI 辅助工程'] },
    ],
  },
  experience: {
    label: '工作经历',
    title: '一路走来',
    items: [
      {
        company: '爱易成技术(天津)有限公司',
        role: '前端工程师',
        period: '2021 — 至今',
        location: '天津',
        summary:
          '负责公司智慧水文/水务、智慧交通信号控制、内部实施运维及企业官网等核心产品线的前端架构演进与落地交付，覆盖中后台、三维 GIS 大屏、物联网实时控制与微信小程序多端场景。',
        highlights: [
          '主力推进老一代 JSP/jQuery 水文系统向 Vue 3 + TypeScript + Vite 架构升级，基于统一底座支撑天津通用水文、静海及武清三条并行客户线持续演进',
          '主导天津水文站三维 GIS 综合大屏前端研发，解决大屏缩放后 Cesium 拾取偏移、离线切片/航拍图融合及 360° 实景全景与监控视频联动',
          '深度参与覆盖包头、淄博、静海等多地市的智慧交通信号控制平台研发，落地 SSE 实时灯态推送、高德地图态势展示、干线绿波协同及视频区域标绘',
          '独立交付“电工到家”微信原生小程序，推进实施运维平台与 Nuxt 4 官网/后台矩阵建设，并完成麒麟 OS 等信创环境兼容适配',
        ],
        stack: ['Vue 3', 'Vue 2', 'TypeScript', 'ECharts', 'Cesium', '高德地图', 'SSE', 'EZUIKit', 'Nuxt 4', '微信小程序'],
      },
    ],
  },
  projects: {
    label: '核心项目实战',
    title: '项目',
    intro: '以下 5 个均为真实源码交付的核心项目，点开任意卡片查看架构拆解与技术细节。',
    items: [
      {
        id: 'hydro-matrix',
        title: '智慧水文 / 智慧水务多端管理平台矩阵',
        subtitle: 'Vue 3 + TS · 在线测流控制 · 多地市水务定制',
        year: '2024 — 2026',
        role: '核心前端开发 / 架构升级主力',
        description:
          '承担老一代 JSP/jQuery 水文系统向 Vue 3 + TypeScript + Vite 现代化架构的跨代升级，基于 PureAdmin 统一底座支撑天津通用水文、静海智慧水文及武清智慧水务（智慧河道/灌区）三大并行产品线。',
        highlights: [
          '工业级在线测流与设备控制：落地缆道、雷达、时差法、旋转水位等多模式测流流程，实现多走车串行协同、单走车固定吊舱规则、吊舱安全步长校验、IO 通道/振动开关下发及十六进制协议与自定义小数精度校验',
          '水文断面可视化与布局治理：基于 ECharts 与高德地图构建测站断面关系图、水位/流量过程线及智慧河道态势图，解决多分辨率屏幕下断面坐标断层与高 z-index 弹窗层叠遮挡问题',
          '可观测运维与信创适配：封装 40+ 类测站操作日志详情卡片及监控空闲休眠确认机制，完成麒麟系统（Kylin OS）与老内核浏览器下的样式与视频组件防崩溃兼容',
        ],
        stack: ['Vue 3', 'TypeScript', 'Vite', 'Pinia', 'Element Plus', 'ECharts', '高德地图', 'EZUIKit'],
        links: [],
        ...projectMeta.hydroMatrix,
      },
      {
        id: 'hydro-screen',
        title: '天津水文站智慧展示平台（水文综合大屏）',
        subtitle: 'Cesium 三维 GIS · 360° 实景全景 · 水雨情驾驶舱',
        year: '2025 — 2026',
        role: '核心前端主力',
        description:
          '面向水文站与管理部门的综合三维可视化驾驶舱，融合空间 GIS 卫星底图、河道断面、水雨情过程线、汛期降水日历、360° 实景漫游与视频监控联动展示。',
        highlights: [
          '大屏自适应与 Cesium 坐标修正：基于 autofit.js 实现等比缩放，利用缩放系数修正 Cesium 容器缩放后的鼠标拾取坐标偏移，保证空间点位精准交互',
          '多源底图与离线图层融合：集成天地图卫星底图、本地离线切片与重点水文区域航拍图，排查修复经纬度偏移并优化大屏高密度图表渲染清晰度与流畅性',
          '实景全景与监控联动：接入 PhotoSphereViewer 实现重点水文站 360° 实景漫游，结合萤石视频弹窗打通空间点位与实时画面联动',
        ],
        stack: ['Vue 2', 'Cesium', 'ECharts', 'DataV', 'PhotoSphereViewer', 'autofit.js', 'EZUIKit'],
        links: [],
        ...projectMeta.hydroScreen,
      },
      {
        id: 'traffic-control',
        title: '智慧交通信号控制与协同调度平台',
        subtitle: '高德地图态势 · SSE 实时流 · 绿波协同与视频标绘',
        year: '2023 — 2026',
        role: '核心前端开发',
        description:
          '覆盖包头、淄博、静海等多地市的城市交通信号控制平台，支持全域交通态势感知、单点多时段配时与手控调度、干线绿波协同、特勤优先调度及路口视频监测。',
        highlights: [
          '实时交通态势与多城市适配：结合高德地图与 EventSourcePolyfill（SSE）实时接收信号机灯态、车道方案与灯带投影，支持主/备信号机切换与多地市差异化配置',
          '绿波协同与状态治理：深度参与干线绿波协同、手算绿波方案、特勤任务配置与首页灯牌本地存储优化，定位并修复全局样式污染引发的灯牌缩放异常',
          '交互式视频标绘与流媒体：基于 Fabric.js 实现监控检测区域与车道划线绘制，配合 flv.js 与萤石 SDK 完成多路口监控画面集成',
        ],
        stack: ['Vue 2', 'Vuex', 'Element UI', '高德地图', 'SSE', 'Fabric.js', 'flv.js', 'EZUIKit'],
        links: [],
        ...projectMeta.trafficControl,
      },
      {
        id: 'electrician-miniapp',
        title: '“电工到家” 师傅端服务小程序',
        subtitle: '微信原生小程序 · 双模式鉴权 · 五态工单流转',
        year: '2026',
        role: '独立前端开发',
        description:
          '面向家庭电路与家电维修场景的师傅端接单与资质管理小程序，完整打通微信授权注册、实名技能认证、任务大厅接单、现场自主派单及完工收益结算全链路。',
        highlights: [
          '双模式鉴权与请求封装：设计本地 Token 校验 + wx.login 静默登录 + getPhoneNumber 动态令牌一键注册流程；Promise 化封装 wx.request / wx.uploadFile，统一拦截 401 过期态并支持分类压缩上传与即时预览',
          '资质认证与高精度校验：落地 4 态入驻审核流转、行政区划编码三级联动、多选维修类别状态同步及 18 位身份证加权校验码算法，支持个人资料编辑快照回滚',
          '工单流转与隐私控制：构建任务统计筛选、现场派单（自主前往 / 转客服指派）及“待确认 → 待维修 → 维修中 → 待结算 → 已完成”五态状态机，接单前前端强制脱敏客户联系方式，完工支持实收与人工/辅料分成展示',
        ],
        stack: ['微信原生小程序', 'WXML / WXSS', 'JavaScript', 'JeecgBoot API'],
        links: [],
        ...projectMeta.electricianMiniapp,
      },
      {
        id: 'iec-ops-web',
        title: 'IEC 实施运维管理平台与企业官网矩阵',
        subtitle: 'Vue 3 巡检与资产 GIS · Nuxt 4 官网 · CMS 后台',
        year: '2025 — 2026',
        role: '核心前端开发',
        description:
          '服务企业工程现场实施巡检、硬件资产治理与对外品牌门户展示的配套系统群，覆盖内部实施运维平台、Nuxt 4 企业官网前台及配套 Vue 3 内容管理后台。',
        highlights: [
          '复杂巡检表单与场景规则：落地水位/流量/雨量站巡检、测站查勘与土建实施动态表单，支持负数高程输入、设备故障跳过冗余校验及运维记录导出',
          '运维 GIS 与硬件资产治理：基于高德地图实现站点大头针聚合告警，建设 RTK 基站/流动站（国标/高德坐标切换）与物联网卡全生命周期资产管理',
          '官网前台与后台矩阵建设：基于 Nuxt 4 + Tailwind CSS 推进企业官网与动态行业解决方案页搭建，并初始化配套 Vue 3 内容与客户管理后台',
        ],
        stack: ['Vue 3', 'TypeScript', 'Nuxt 4', 'Tailwind CSS', 'PureAdmin', '高德地图', 'ECharts'],
        links: [],
        ...projectMeta.iecOpsWeb,
      },
    ],
    more: {
      title: '还有更多',
      text: '更多个人前端实验、3D 探索与开源代码都在 GitHub 上，欢迎来逛逛。',
      cta: '去 GitHub 看看',
      href: GITHUB,
    },
  },
  lab: {
    label: '动效实验室',
    title: '实验室',
    intro: '六个小实验，每一个都可以直接上手玩。它们都用原生 Canvas / SVG / GSAP 实现，没有借助任何图表或特效库。',
    particleWord: '你好',
    items: [
      { id: 'particles', title: '粒子文字', tech: 'Canvas 2D · 弹簧物理', hint: '把鼠标移进来打散文字' },
      { id: 'flow', title: '噪声流场', tech: 'Simplex Noise · 拖尾', hint: '按住鼠标制造漩涡' },
      { id: 'dots', title: '弹性点阵', tech: 'Canvas 2D · 涟漪', hint: '移动鼠标或点击产生波纹' },
      { id: 'goo', title: '黏性追踪', tech: 'SVG Filter · 缓动跟随', hint: '鼠标进来，它会追着你' },
      { id: 'morph', title: '形状变形', tech: 'GSAP MorphSVG · DrawSVG', hint: '点击切换到下一个形状' },
      { id: 'flip', title: '布局补间', tech: 'GSAP Flip · FLIP 技术', hint: '状态变化，补间自动生成' },
    ],
  },
  contact: {
    label: '联系方式',
    titleLines: ['一起做点', '扎实好用的产品'],
    intro:
      '正在寻找前端工程、GIS/数据可视化、物联网平台或 AI 应用前端方向的岗位。如果你们团队重视工程质量与体验细节，欢迎随时联系聊聊。',
    cta: '发邮件给我',
    availability: '通常 24 小时内回复',
    labels: { email: '邮箱', phone: '电话 / 微信', social: '社交主页', status: '当前状态' },
  },
  print: {
    summary: '个人简介',
    skills: '专业技能',
    experience: '工作经历',
    projects: '项目经历',
    contact: '联系方式',
    portfolio: '在线作品集',
  },
}

const en: Content = {
  meta: {
    title: 'Wang Haoran · Frontend Engineer, GIS Visualisation & Engineering',
    description:
      'Wang Haoran — a Tianjin-based frontend engineer with 5+ years of experience in Vue 2/3 enterprise systems, GIS/3D dashboards, IoT streaming & multi-platform delivery. Portfolio & printable resume.',
  },
  ui: {
    skip: 'Skip to content',
    loading: 'Loading',
    menu: 'Menu',
    close: 'Close',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    langSwitch: '中',
    langSwitchLabel: '切换到中文',
    downloadResume: 'Download PDF resume',
    copyEmail: 'Copy email',
    copied: 'Email copied to clipboard ✓',
    viewProject: 'View project details',
    view: 'View',
    drag: 'Drag',
    play: 'Play',
    replay: 'Replay',
    shuffle: 'Shuffle',
    relayout: 'Re-layout',
    next: 'Next',
    projectRole: 'Role',
    projectHighlights: 'Highlights',
    projectStack: 'Stack',
    backToTop: 'Back to top',
    localTime: 'Local time',
    rights: 'All rights reserved',
    builtWith: 'Hand-built with React · GSAP · Three.js · Lenis',
    scrollHint: 'Scroll',
    projectsCounter: 'Scroll to explore',
    consoleGreeting: 'Hello, fellow dev! Thanks for peeking under the hood — hand-built with React + GSAP + Three.js.',
  },
  nav: [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Work' },
    { id: 'lab', label: 'Lab' },
    { id: 'contact', label: 'Contact' },
  ],
  profile: {
    name: 'Wang Haoran',
    nameAlt: '汪浩然',
    initials: 'WH',
    wordmark: 'Haoran',
    role: 'Frontend Engineer · GIS Visualisation & Engineering',
    email: '2482900307@qq.com',
    location: 'Tianjin, China',
    timezone: 'Asia/Shanghai',
    status: 'Open to new roles',
    socials,
  },
  hero: {
    titleLines: ['Turning complex', 'systems into', 'fluid interfaces.'],
    rolePrefix: 'Frontend engineer, specialising in',
    roles: [
      'Vue 3 & TypeScript architecture',
      'GIS mapping & 3D dashboards',
      'IoT real-time control & video streams',
      'WeChat Mini-Programs & Nuxt web apps',
      'interaction motion & AI-assisted engineering',
    ],
    intro:
      '5+ years shipping production frontend systems for smart hydrology, urban traffic control and enterprise operations. Grounded in Vue, GIS/3D visualisation and real-time streaming, while actively exploring React, Three.js and AI-assisted workflows.',
    primaryCta: 'See my work',
    secondaryCta: 'Get résumé',
  },
  marquee: {
    top: ['Vue 3 Architecture', 'GIS Mapping', '3D Dashboards', 'IoT Control', 'Video Streams', 'AI Engineering'],
    bottom: ['Vue 3', 'TypeScript', 'ECharts', 'Cesium', 'AMap', 'SSE', 'EZUIKit', 'Nuxt 4', 'React', 'Three.js', 'GSAP', 'Vite'],
  },
  about: {
    label: 'About',
    title: 'I take on the complexity so users only feel clarity and flow.',
    paragraph:
      'I am Wang Haoran, a Tianjin-based frontend engineer with 5+ years of production experience. Over the past years I have focused on high-complexity smart hydrology, water resource management and urban traffic signal platforms — migrating legacy JSP apps to Vue 3 + TypeScript, shipping Cesium 3D dashboards, SSE live control, multi-channel video monitoring, a native WeChat Mini-Program and a Nuxt 4 corporate web suite. Alongside core enterprise engineering, I actively build with React, Three.js, GSAP and AI-assisted tooling.',
    stats: [
      { value: 5, suffix: '+', label: 'years of production frontend experience' },
      { value: 60, suffix: 'fps', label: 'the bar for every animation & render' },
    ],
    facts: [
      { label: 'Based in', value: 'Tianjin, China' },
      { label: 'Experience', value: '5+ years in frontend' },
      { label: 'Focus', value: 'Vue engineering · GIS/3D · Multi-platform' },
      { label: 'Expansion', value: 'React / Three.js · AI-assisted dev' },
    ],
  },
  skills: {
    label: 'Skills',
    title: 'Toolbox',
    intro: 'Drag the sphere to spin it. Hover or tap any skill and the sphere will turn it to face you.',
    groups: [
      { title: 'Core & multi-platform', items: ['Vue 3', 'Vue 2', 'TypeScript', 'JavaScript', 'Nuxt 4', 'WeChat Mini-Program', 'Pinia / Vuex'] },
      { title: 'GIS & visualisation', items: ['ECharts', 'AMap', 'Cesium', 'DataV', 'PhotoSphereViewer', 'Canvas / Fabric.js', 'Three.js'] },
      { title: 'Real-time & media', items: ['SSE Streaming', 'EZUIKit', 'flv.js', 'Screen Scaling', 'Kylin OS Compat', 'WebSocket'] },
      { title: 'Tooling & expansion', items: ['Vite', 'Webpack / Gulp', 'React', 'GSAP', 'Tailwind CSS', 'AI-Assisted Dev'] },
    ],
  },
  experience: {
    label: 'Experience',
    title: 'The journey',
    items: [
      {
        company: 'Aiyicheng Technology (Tianjin) Co., Ltd.',
        role: 'Frontend Engineer',
        period: '2021 — Present',
        location: 'Tianjin',
        summary:
          'Owned frontend architecture and delivery across smart hydrology/water platforms, urban traffic signal control, field operations tooling and corporate web suites spanning admin apps, 3D GIS screens, IoT controls and WeChat Mini-Programs.',
        highlights: [
          'Drove the migration from legacy JSP/jQuery hydrology apps to a unified Vue 3 + TypeScript + Vite foundation powering three parallel regional product lines across Tianjin, Jinghai and Wuqing',
          'Led frontend delivery of the Tianjin Hydrological Station 3D GIS dashboard, resolving Cesium picking offset under screen scaling, offline tile/aerial overlays and 360° panorama-video linkage',
          'Contributed deeply to a multi-city urban traffic signal control platform (Baotou, Zibo, Jinghai and more) featuring SSE live telemetry, AMap overlays, green-wave coordination and canvas video annotation',
          'Independently delivered the Electrician-Home WeChat Mini-Program, advanced field operations & Nuxt 4 corporate web platforms, and ensured compatibility on Kylin OS and legacy browsers',
        ],
        stack: ['Vue 3', 'Vue 2', 'TypeScript', 'ECharts', 'Cesium', 'AMap', 'SSE', 'EZUIKit', 'Nuxt 4', 'Mini-Program'],
      },
    ],
  },
  projects: {
    label: 'Selected production work',
    title: 'Work',
    intro: 'Five real production systems shipped from source. Open any card for architecture notes and technical highlights.',
    items: [
      {
        id: 'hydro-matrix',
        title: 'Smart Hydrology & Water Management Suite',
        subtitle: 'Vue 3 + TS · Online flow control · Regional customisation',
        year: '2024 — 2026',
        role: 'Core Frontend Engineer / Migration Lead',
        description:
          'Modernised legacy JSP/jQuery hydrology software into a Vue 3 + TypeScript + Vite architecture built on PureAdmin, powering three parallel regional platforms for Tianjin general hydrology, Jinghai and Wuqing smart water operations.',
        highlights: [
          'Industrial online flow measurement & device control: implemented cableway, radar, acoustic transit-time and rotary stage workflows with multi-carriage sequencing, safety step validation, IO switching and hex/decimal input directives',
          'Hydrological visualisation & layout resilience: built cross-section charts, stage-discharge curves and smart river maps with ECharts and AMap while resolving multi-resolution clipping and high z-index modal overlaps',
          'Operational observability & Kylin OS compatibility: crafted 40+ structured station operation log cards, idle video sleep guards via EZUIKit and crash-proof compatibility on Kylin OS and legacy browser engines',
        ],
        stack: ['Vue 3', 'TypeScript', 'Vite', 'Pinia', 'Element Plus', 'ECharts', 'AMap', 'EZUIKit'],
        links: [],
        ...projectMeta.hydroMatrix,
      },
      {
        id: 'hydro-screen',
        title: 'Tianjin Hydrology 3D Visualisation Dashboard',
        subtitle: 'Cesium 3D GIS · 360° panorama · Hydrology command screen',
        year: '2025 — 2026',
        role: 'Lead Frontend Contributor',
        description:
          'An integrated 3D command dashboard for hydrological stations and management teams, combining satellite GIS terrain, river cross-sections, rainfall analytics, 360° station panoramas and live CCTV popups.',
        highlights: [
          'Responsive scaling & Cesium coordinate alignment: paired autofit.js proportional scaling with scale-compensated mouse picking to eliminate click offset inside scaled Cesium viewports',
          'Multi-source map & offline tile layering: integrated Tianditu satellite imagery, local offline tiles and aerial orthophotos while fixing coordinate drift and sharpening high-density dashboard legibility',
          '360° station tour & video linkage: embedded PhotoSphereViewer panoramas linked directly with EZUIKit live monitoring modals',
        ],
        stack: ['Vue 2', 'Cesium', 'ECharts', 'DataV', 'PhotoSphereViewer', 'autofit.js', 'EZUIKit'],
        links: [],
        ...projectMeta.hydroScreen,
      },
      {
        id: 'traffic-control',
        title: 'Smart Traffic Signal Control & Coordination Platform',
        subtitle: 'AMap live overview · SSE telemetry · Green-wave & video markup',
        year: '2023 — 2026',
        role: 'Core Frontend Developer',
        description:
          'A multi-city urban traffic signal control platform deployed across Baotou, Zibo, Jinghai and other cities for live intersection monitoring, manual signal overrides, arterial green-wave coordination and priority routing.',
        highlights: [
          'Real-time overview & multi-city config: combined AMap with EventSourcePolyfill (SSE) to stream live signal phases, lane timing plans and strip projections with primary/backup controller switching',
          'Green-wave & UI stability: built arterial green-wave views, special-escort parameter modules and cached signal-board rendering while fixing global style pollution that broke board scaling',
          'Interactive video annotation & streaming: used Fabric.js to draw camera detection zones and lane markings alongside flv.js and EZUIKit intersection feeds',
        ],
        stack: ['Vue 2', 'Vuex', 'Element UI', 'AMap', 'SSE', 'Fabric.js', 'flv.js', 'EZUIKit'],
        links: [],
        ...projectMeta.trafficControl,
      },
      {
        id: 'electrician-miniapp',
        title: 'Electrician-Home Technician Mini-Program',
        subtitle: 'Native WeChat Mini-Program · Dual auth · 5-state work orders',
        year: '2026',
        role: 'Solo Frontend Developer',
        description:
          'A native WeChat Mini-Program for home electrical repair technicians covering WeChat onboarding, real-name certification review, job board dispatch, on-site order creation and earnings settlement.',
        highlights: [
          'Dual-mode auth & Promise network layer: combined token validation, wx.login silent login and getPhoneNumber registration with a Promise-wrapped request/upload client handling 401 redirects, image compression and instant local previews',
          'Certification workflow & strict validation: built a 4-state review flow, 3-level administrative division picker, multi-skill selector, 18-digit national ID weighted checksum validation and profile edit rollback snapshots',
          'Order state machine & privacy masking: implemented a 5-state order lifecycle and on-site dispatch flow with client phone masking prior to order acceptance and post-job labour/material payout breakdowns',
        ],
        stack: ['WeChat Mini-Program', 'WXML / WXSS', 'JavaScript', 'JeecgBoot API'],
        links: [],
        ...projectMeta.electricianMiniapp,
      },
      {
        id: 'iec-ops-web',
        title: 'IEC Field Operations Platform & Corporate Web Suite',
        subtitle: 'Vue 3 inspection & GIS assets · Nuxt 4 website · CMS admin',
        year: '2025 — 2026',
        role: 'Core Frontend Developer',
        description:
          'An internal engineering operations suite and corporate web presence spanning field inspection workflows, hardware asset GIS tracking, a Nuxt 4 marketing site and its Vue 3 content admin.',
        highlights: [
          'Dynamic field inspection forms: delivered station survey, civil construction and water/flow/rain inspection forms supporting negative elevations, fault-aware validation bypasses and record exports',
          'Operations GIS & hardware assets: built AMap cluster alert views alongside RTK base/rover management (GCJ-02 / standard coordinate switching) and IoT SIM card inventory tracking',
          'Modern corporate web matrix: developed the Nuxt 4 + Tailwind CSS corporate site with dynamic solution pages and bootstrapped the companion Vue 3 CMS admin',
        ],
        stack: ['Vue 3', 'TypeScript', 'Nuxt 4', 'Tailwind CSS', 'PureAdmin', 'AMap', 'ECharts'],
        links: [],
        ...projectMeta.iecOpsWeb,
      },
    ],
    more: {
      title: 'There is more',
      text: 'More frontend experiments, 3D demos and personal repositories live on GitHub — come and have a look.',
      cta: 'Visit GitHub',
      href: GITHUB,
    },
  },
  lab: {
    label: 'Motion lab',
    title: 'Lab',
    intro: 'Six small experiments you can play with right here — all written with plain Canvas, SVG and GSAP, no effect or chart libraries.',
    particleWord: 'Hello',
    items: [
      { id: 'particles', title: 'Particle type', tech: 'Canvas 2D · spring physics', hint: 'Move inside to scatter the letters' },
      { id: 'flow', title: 'Noise flow field', tech: 'Simplex noise · trails', hint: 'Press and hold to create a vortex' },
      { id: 'dots', title: 'Elastic dot grid', tech: 'Canvas 2D · ripples', hint: 'Move around or click for ripples' },
      { id: 'goo', title: 'Gooey follower', tech: 'SVG filter · eased follow', hint: 'Step inside and it chases you' },
      { id: 'morph', title: 'Shape morphing', tech: 'GSAP MorphSVG · DrawSVG', hint: 'Click for the next shape' },
      { id: 'flip', title: 'Layout tweening', tech: 'GSAP Flip · FLIP technique', hint: 'State changes, tweens for free' },
    ],
  },
  contact: {
    label: 'Contact',
    titleLines: ["Let's build", 'something solid'],
    intro:
      'I am looking for frontend roles around enterprise engineering, GIS/data visualisation, IoT platforms or AI products. If your team cares about solid engineering and crisp user experience, let us talk.',
    cta: 'Email me',
    availability: 'Usually replies within 24h',
    labels: { email: 'Email', phone: 'Phone / WeChat', social: 'Elsewhere', status: 'Status' },
  },
  print: {
    summary: 'Profile',
    skills: 'Skills',
    experience: 'Experience',
    projects: 'Projects',
    contact: 'Contact',
    portfolio: 'Portfolio',
  },
}

export const content: Record<Lang, Content> = { zh, en }
