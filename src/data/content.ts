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
      '汪浩然，常驻天津、5 年+ 经验的前端工程师，专注 Vue 2/3 企业级架构、GIS/3D 大屏可视化、物联网音视频与多端交付。在线作品集与可打印简历。',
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
    projectHighlights: '重点 · 难点 · 亮点',
    projectStack: '技术栈',
    backToTop: '回到顶部',
    localTime: '本地时间',
    rights: '保留所有权利',
    builtWith: '基于 React · GSAP · Three.js · Lenis 编写',
    scrollHint: '向下滚动',
    projectsCounter: '继续滚动，横向浏览',
    consoleGreeting: '你好，同行，欢迎查看源码。这个站点基于 React + GSAP + Three.js 编写。',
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
      '5 年+ 前端开发与政企项目实战经验，长期负责智慧水文、智慧交通与企业级中后台研发，兼顾 Vue / React 技术栈、GIS 三维可视化与 AI 辅助工程，把复杂工业与实时业务做成清晰顺手的产品界面。',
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
      '我是汪浩然，常驻天津，有 5 年+ 前端工程经验。过去几年主要负责智慧水文、智慧水务和智慧交通等政企项目，做过老旧 JSP 系统向 Vue 3 + TypeScript 迁移、Cesium 三维大屏、SSE 实时信控与多路视频调度，也独立交付过微信原生小程序和 Nuxt 4 官网。平时也会在 React、Three.js、GSAP 动效和 AI 辅助编程方向做工程实践，习惯从真实业务和源码出发解决问题。',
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
          '负责公司智慧水文/水务、智慧交通信号控制、内部实施运维及企业官网等核心产品线的前端架构演进与交付，覆盖企业中后台、三维 GIS 大屏、物联网实时控制与微信小程序多端场景。',
        highlights: [
          '推进老一代 JSP/jQuery 水文系统向 Vue 3 + TypeScript + Vite 迁移，基于统一底座支撑天津通用水文、静海及武清三条并行客户线，核心页面复用率约 70%',
          '负责天津水文站三维 GIS 综合大屏前端研发，攻克缩放拾取偏移、GCJ-02/WGS-84 坐标漂移与高分屏 Canvas 标牌模糊问题，结合离线切片将首屏渲染提速约 40%',
          '参与覆盖包头、淄博、静海等多地市的智慧交通信号控制平台开发，落地 SSE 实时灯态推送、高德地图态势渲染、干线绿波协同、信号机主从配置及视频区域标绘',
          '独立交付“电工到家”微信原生小程序，推进实施运维平台与 Nuxt 4 官网/后台矩阵建设，并解决麒麟 OS 老内核打包兼容与低配终端监控崩溃问题',
        ],
        stack: ['Vue 3', 'Vue 2', 'TypeScript', 'ECharts', 'Cesium', '高德地图', 'SSE', 'EZUIKit', 'Nuxt 4', '微信小程序'],
      },
    ],
  },
  projects: {
    label: '核心项目实战',
    title: '项目',
    intro: '以下 5 个均为真实源码交付的核心项目，点开任意卡片查看项目重点、难点攻关与工程亮点。',
    items: [
      {
        id: 'hydro-matrix',
        title: '智慧水文 / 智慧水务多端管理平台矩阵',
        subtitle: 'Vue 3 + TS · 在线测流控制 · 信创兼容',
        year: '2024 — 2026',
        role: '核心前端开发 / 架构迁移主力',
        description:
          '承担老一代 JSP/jQuery 水文系统向 Vue 3 + TypeScript + Vite 迁移，基于 PureAdmin 统一底座同时支撑天津通用水文、静海智慧水文和武清智慧水务三条客户线持续维护。',
        specs: [
          { label: '项目重点', value: '旧系统 Vue 3 迁移与多模式在线测流控制' },
          { label: '核心难点', value: '信创 Chrome 86 兼容、监控防崩与多走车状态联动' },
          { label: '工程亮点', value: '单底座复用约 70% 核心页面，封装 40+ 类测站日志与异常熔断机制' },
        ],
        highlights: [
          '【重点】多端架构迁移与在线测流控制：把旧版 JSP 水文业务迁至 Vue 3 + TypeScript，支持缆道、雷达、时差法和旋转水位等多种在线测流。通过拆分公共模块与区域配置，让通用、静海和武清三套平台复用约 70% 的核心页面。',
          '【难点】复杂工业指令校验与多走车协同：面对多走车串行测流、单走车固定吊舱联动和 200cm 安全步长约束，抽离校验与状态映射逻辑，去掉了单站硬编码限制。同时编写自定义输入指令约束高精度小数与十六进制报文，降低现场误操作风险。',
          '【难点】麒麟 Chrome 86 弹窗失效与监控反复崩溃：排查后确认 esbuild 默认会把四方向定位压缩为 Chrome 87+ 才支持的 inset: 0，导致老内核下弹窗直接不可见，通过配置 cssTarget: "chrome80" 根治。低配终端播放视频容易拖垮页面，为此封装播放器运行标记与异常熔断检测，上次播放导致标签页异常退出时自动降级提示，不再死循环卡死。',
          '【亮点】断面图修复与运维可观测：修复 8 套测流断面图在自适应高度下的坐标断层，以及高 z-index 弹窗遮挡问题。整理封装 40+ 类测站操作日志详情卡片和 MonitorConfirm 监控空闲休眠确认，减少萤石通道长期占用，同时修复了三级菜单双层 Layout 嵌套引起的路由偏移。',
        ],
        stack: ['Vue 3', 'TypeScript', 'Vite', 'Pinia', 'Element Plus', 'ECharts', '高德地图', 'EZUIKit'],
        links: [],
        ...projectMeta.hydroMatrix,
      },
      {
        id: 'hydro-screen',
        title: '天津水文站智慧展示平台（水文综合大屏）',
        subtitle: 'Cesium 三维 GIS · 坐标纠偏 · 360° 全景',
        year: '2025 — 2026',
        role: '核心前端主力',
        description:
          '面向水文站与业务管理部门的综合三维可视化驾驶舱，集中展示空间 GIS 卫星底图、河道断面、水雨情过程线、汛期降水日历和 360° 实景漫游。',
        specs: [
          { label: '项目重点', value: 'Cesium 三维 GIS 驾驶舱与水雨情综合监测' },
          { label: '核心难点', value: '缩放后拾取偏移、GCJ-02/WGS-84 纠偏与标牌模糊' },
          { label: '工程亮点', value: '离线切片+高密度 Canvas 标牌，首屏加载与渲染提速约 40%' },
        ],
        highlights: [
          '【重点】三维 GIS 与多维水雨情联动：搭建综合大屏驾驶舱，涵盖测站分布、水位流量过程线、河道断面与汛期降水日历。接入 5 分钟定时增量刷新和分权限视角高度控制，点击地图点位就能直接查看测站详情和实时监控。',
          '【难点】大屏缩放拾取偏差与坐标漂移：用 autofit.js 做等比缩放后，Cesium 画布的鼠标点击坐标出现偏移，通过读取缩放系数反向换算屏幕坐标完成修正。同时引入 coordtransform 把业务侧 GCJ-02 坐标统一转为 WGS-84，消除了叠加天地图与航拍图时的点位漂移。',
          '【难点】高分屏标牌发糊与非法水位分段报错：Cesium 标牌直接按 Canvas 物理像素渲染会被拉大变糊，改为异步生成高密度 Canvas 并显式传入逻辑宽高，再配合 NearFarScalar 将远距缩放底线锁在 75%。绘制断面图时，封装水面 visualMap 防护函数，当水位低于断面下界时隐藏水面，直接拦截 ECharts 因 gte > lte 抛出的异常。',
          '【亮点】离线切片兜底与 360° 全景融合：切换为天地图卫星底图，补充重点河段本地离线切片、航拍图和加载失败默认图兜底，首屏瓦片加载与渲染提速约 40%。引入 PhotoSphereViewer 实现重点水文站 360° 实景漫游，并与萤石监控弹窗打通联动。',
        ],
        stack: ['Vue 2', 'Cesium', 'ECharts', 'DataV', 'PhotoSphereViewer', 'autofit.js', 'EZUIKit'],
        links: [],
        ...projectMeta.hydroScreen,
      },
      {
        id: 'traffic-control',
        title: '智慧交通信号控制与协同调度平台',
        subtitle: '高德态势 · SSE 实时流 · 绿波协同与标绘',
        year: '2023 — 2026',
        role: '核心前端开发',
        description:
          '服务包头、淄博、静海等多地市的城市交通信号控制平台，支持全域态势监控、单点多时段配时、干线绿波协同、特勤优先以及路口视频标绘。',
        specs: [
          { label: '项目重点', value: '高德态势指挥、干线绿波与信号机主从控制' },
          { label: '核心难点', value: 'SSE 高频灯态同步、跨页样式污染与缩放锚点漂移' },
          { label: '工程亮点', value: '灯牌轻量化与容器级变量隔离，一套主干支撑多地市交付' },
        ],
        highlights: [
          '【重点】全域实时信控与多地市定制：在高德地图上叠加路口灯态、车道方案和信号灯带，借助 EventSourcePolyfill（SSE）实时推送设备与特勤车辆状态。完成信号机主从机配置 V2.0 与主备机切换，基于同一套主干代码支撑多地市差异化配置。',
          '【难点】跨页样式污染与灯牌缩放偏移：路口配时页原先把 --light-zoom 写在全局根节点上，切回首页后会把灯牌比例带乱。后来将 CSS 变量收敛到地图容器作用域内彻底隔离，并用 zoom 替代 transform 实现弹性缩放，避免高德 Marker 锚点偏移。',
          '【难点】干线绿波协同与多路口状态隔离：深度参与干线绿波实时接口刷新、手算绿波校验、特勤任务参数和路口聚合改造。设计子路口编号加轨迹编号的组合键作为单灯牌唯一标识，解决了路口组并行编辑时的选中串台与状态覆盖。',
          '【亮点】视频区域标绘与灯牌资源瘦身：借助 Fabric.js 实现监控检测区与车道划线交互标绘，并配合 flv.js 和萤石 SDK 接入路口视频流。同时将灯牌底图与公交图标换成轻量化无字底图和 SVG，精简了灯牌本地存储结构。',
        ],
        stack: ['Vue 2', 'Vuex', 'Element UI', '高德地图', 'SSE', 'Fabric.js', 'flv.js', 'EZUIKit'],
        links: [],
        ...projectMeta.trafficControl,
      },
      {
        id: 'electrician-miniapp',
        title: '“电工到家” 师傅端服务小程序',
        subtitle: '微信原生小程序 · 双模式鉴权 · 五态工单',
        year: '2026',
        role: '独立前端开发',
        description:
          '面向家庭电路与家电维修场景的师傅端接单小程序，涵盖微信授权注册、实名技能认证、任务大厅接单、现场派单和完工收益结算。',
        specs: [
          { label: '项目重点', value: '师傅入驻认证、任务大厅与五态工单流转' },
          { label: '核心难点', value: '双模式静默鉴权、401 并发拦截与多维表单校验' },
          { label: '工程亮点', value: '独立交付完整端侧业务，内置 18 位身份证校验与快照回滚' },
        ],
        highlights: [
          '【重点】师傅端业务独立交付：从零开发并交付微信原生小程序，覆盖启动引导、实名入驻审核、任务大厅统计筛选和现场派单（支持自主前往或转客服指派），并在完工阶段展示实收与人工、辅料分成明细。',
          '【难点】双模式鉴权与 401 统一拦截：组合本地 7 天 Token 校验与 wx.login 静默登录，拦截未注册状态后引导触发 getPhoneNumber 完成一键注册。通过 Promise 化封装 wx.request 与 wx.uploadFile，统一注入 Bearer Token、控制 20 秒超时并处理 401 过期跳转，防止并发请求反复弹出登录。',
          '【难点】高严格资质校验与客户隐私防泄：实现 4 态入驻审核流转，手写省市区行政区划编码三级联动、9 类维修类别多选同步，以及 18 位身份证加权校验码算法，提前拦住脏数据。在师傅确认接单前，前端强制脱敏客户手机号，确认接单后再解锁并支持一键拨号。',
          '【亮点】弱网图片预渲染与编辑快照回滚：按业务目录分类压缩上传图片，并结合本地临时路径实现即时预览，减少弱网下的等待感。个人资料编辑前保存原始快照，取消修改时一键复原，避免残留脏状态。',
        ],
        stack: ['微信原生小程序', 'WXML / WXSS', 'JavaScript', 'JeecgBoot API'],
        links: [],
        ...projectMeta.electricianMiniapp,
      },
      {
        id: 'iec-ops-web',
        title: 'IEC 实施运维管理平台与企业官网矩阵',
        subtitle: 'Vue 3 巡检与资产 GIS · Nuxt 4 官网 · CMS',
        year: '2025 — 2026',
        role: '核心前端开发',
        description:
          '服务公司现场工程巡检、硬件资产管理与企业对外展示的配套系统群，包含 Vue 3 实施运维平台、Nuxt 4 企业官网前台和 Vue 3 内容管理后台。',
        specs: [
          { label: '项目重点', value: '现场巡检动态表单、硬件 GIS 资产与 Nuxt 4 官网' },
          { label: '核心难点', value: '隐藏模块静默校验阻断、双坐标切换与发版缓存治理' },
          { label: '工程亮点', value: '工况规则可配置化，同步落地 SSR 官网与 CMS 管理后台' },
        ],
        highlights: [
          '【重点】多站点巡检与硬件资产台账：在 Vue 3 + PureAdmin 运维平台中实现水位、流量、雨量站及土建查勘巡检表单，配套记录导出和高德大头针告警地图，并补全 RTK 基站、流动站与物联网卡资产台账。',
          '【难点】隐藏模块静默校验阻断与特殊工况适配：排查出雨量站巡检在未展示设施设备模块时，隐藏字段依然参与校验导致提交无响应的问题，改为按模块显隐动态挂载规则。结合现场实测习惯，放开水尺高程负数输入，设备标记故障时自动跳过冗余完整性校验。',
          '【难点】双坐标系纠偏与政企发版缓存失效：处理野外 RTK 设备国标坐标与高德坐标混用导致的地图落点偏移，支持双坐标一键切换。内网升级后旧入口常被终端浏览器缓存，配置禁止 index.html 缓存策略，确保发版资源及时生效。',
          '【亮点】SSR 企业官网与后台矩阵搭建：基于 Nuxt 4 + Tailwind CSS 推进公司官网与动态行业解决方案页开发，展示水文缆道系统架构和方案对比，同时初始化配套 Vue 3 内容与客户管理后台，统一对外展示和日常运营入口。',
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
    projectHighlights: 'Focus · Challenges · Highlights',
    projectStack: 'Stack',
    backToTop: 'Back to top',
    localTime: 'Local time',
    rights: 'All rights reserved',
    builtWith: 'Built with React · GSAP · Three.js · Lenis',
    scrollHint: 'Scroll',
    projectsCounter: 'Scroll to explore',
    consoleGreeting: 'Hello, fellow dev! Thanks for peeking under the hood — built with React + GSAP + Three.js.',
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
      '5+ years shipping production frontend systems for smart hydrology, urban traffic control and enterprise operations. Grounded in Vue, GIS/3D visualisation and real-time streaming, while actively building with React, Three.js and AI-assisted workflows.',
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
          'Drove the migration from legacy JSP/jQuery hydrology apps to a unified Vue 3 + TypeScript + Vite foundation powering three regional product lines (Tianjin, Jinghai, Wuqing) with ~70% core page reuse',
          'Led frontend delivery of the Tianjin Hydrological Station 3D GIS dashboard, resolving scaled Cesium picking offset, GCJ-02/WGS-84 drift and high-DPI label blur while speeding initial rendering by ~40% with offline tiles',
          'Contributed deeply to a multi-city traffic signal control platform (Baotou, Zibo, Jinghai and more) featuring SSE telemetry, AMap overlays, green-wave coordination, primary/backup controller config and video annotation',
          'Independently shipped the Electrician-Home WeChat Mini-Program, built field operations & Nuxt 4 corporate web apps, and resolved Kylin OS legacy-browser CSS/video crash issues',
        ],
        stack: ['Vue 3', 'Vue 2', 'TypeScript', 'ECharts', 'Cesium', 'AMap', 'SSE', 'EZUIKit', 'Nuxt 4', 'Mini-Program'],
      },
    ],
  },
  projects: {
    label: 'Selected production work',
    title: 'Work',
    intro: 'Five production systems shipped from source. Open any card for key focus, technical challenges and engineering highlights.',
    items: [
      {
        id: 'hydro-matrix',
        title: 'Smart Hydrology & Water Management Suite',
        subtitle: 'Vue 3 + TS · Online flow control · Kylin OS compat',
        year: '2024 — 2026',
        role: 'Core Frontend Engineer / Migration Lead',
        description:
          'Modernised legacy JSP/jQuery hydrology software into a Vue 3 + TypeScript + Vite architecture built on PureAdmin, powering three parallel regional platforms for Tianjin general hydrology, Jinghai and Wuqing smart water operations.',
        specs: [
          { label: 'Key Focus', value: 'JSP-to-Vue 3 migration & multi-mode flow control' },
          { label: 'Core Challenge', value: 'Kylin Chrome 86 compat, video crash guard & carriage state' },
          { label: 'Highlight', value: '~70% core reuse across 3 regional platforms & 40+ station log cards' },
        ],
        highlights: [
          '[Focus] Multi-platform migration & online flow control: migrated legacy JSP hydrology modules to Vue 3 + TypeScript covering cableway, radar, transit-time and rotary stage workflows while reusing ~70% of core pages across three regional lines.',
          '[Challenge] Industrial command validation & carriage orchestration: decoupled multi-carriage sequencing, fixed-pod rules and 200cm safety-step validation from hardcoded station checks, backed by custom directives for high-precision decimals and hex payloads.',
          '[Challenge] Kylin Chrome 86 dialog loss & video crash loop: traced broken modals to esbuild collapsing positional rules into Chrome 87+ inset: 0 and resolved via cssTarget: "chrome80"; added persistent playback markers to circuit-break repeat tab crashes on low-end terminals.',
          '[Highlight] Cross-section fixes & observability: resolved adaptive coordinate clipping across 8 cross-section charts and high z-index modal overlaps; shipped 40+ operation log cards, idle EZUIKit sleep prompts and 3-level nested route fixes.',
        ],
        stack: ['Vue 3', 'TypeScript', 'Vite', 'Pinia', 'Element Plus', 'ECharts', 'AMap', 'EZUIKit'],
        links: [],
        ...projectMeta.hydroMatrix,
      },
      {
        id: 'hydro-screen',
        title: 'Tianjin Hydrology 3D Visualisation Dashboard',
        subtitle: 'Cesium 3D GIS · Coordinate fix · 360° panorama',
        year: '2025 — 2026',
        role: 'Lead Frontend Contributor',
        description:
          'An integrated 3D command dashboard for hydrological stations and management teams, combining satellite GIS terrain, river cross-sections, rainfall analytics, 360° station panoramas and live CCTV popups.',
        specs: [
          { label: 'Key Focus', value: 'Cesium 3D GIS command screen & hydrology telemetry' },
          { label: 'Core Challenge', value: 'Scaled picking offset, GCJ-02/WGS-84 drift & blurry labels' },
          { label: 'Highlight', value: 'Offline tiles + high-DPI Canvas billboards (~40% faster first render)' },
        ],
        highlights: [
          '[Focus] 3D GIS & multi-metric hydrology cockpit: built a command screen uniting station maps, stage-discharge curves, cross-sections and flood-season rainfall calendars with 5-minute incremental refresh and role-based camera altitudes.',
          '[Challenge] Scaled picking offset & coordinate drift: compensated autofit.js viewport scaling when converting Cesium mouse clicks, and converted business GCJ-02 coordinates to WGS-84 via coordtransform to align markers with Tianditu and aerial imagery.',
          '[Challenge] High-DPI label blur & invalid ECharts ranges: generated high-DPI Canvas billboards asynchronously with explicit logical width/height and a 75% NearFarScalar floor; guarded cross-section visualMap ranges to prevent gte > lte runtime errors.',
          '[Highlight] Offline tiles & 360° tour linkage: combined Tianditu imagery, local offline river tiles and fallback graphics for ~40% faster initial rendering, linked directly with PhotoSphereViewer 360° station panoramas and EZUIKit feeds.',
        ],
        stack: ['Vue 2', 'Cesium', 'ECharts', 'DataV', 'PhotoSphereViewer', 'autofit.js', 'EZUIKit'],
        links: [],
        ...projectMeta.hydroScreen,
      },
      {
        id: 'traffic-control',
        title: 'Smart Traffic Signal Control & Coordination Platform',
        subtitle: 'AMap live overview · SSE telemetry · Green-wave & markup',
        year: '2023 — 2026',
        role: 'Core Frontend Developer',
        description:
          'A multi-city urban traffic signal control platform deployed across Baotou, Zibo, Jinghai and other cities for live intersection monitoring, manual signal overrides, arterial green-wave coordination and priority routing.',
        specs: [
          { label: 'Key Focus', value: 'AMap live command, green-wave & primary/backup signals' },
          { label: 'Core Challenge', value: 'SSE live sync, cross-page CSS leaks & marker anchor drift' },
          { label: 'Highlight', value: 'Lightweight SVG/sprite signal boards & scoped CSS variables' },
        ],
        highlights: [
          '[Focus] Live urban signal command & multi-city rollout: overlaid intersection phases, lane plans and signal strips on AMap via EventSourcePolyfill (SSE), shipping primary/backup controller v2.0 across multiple city deployments on one core codebase.',
          '[Challenge] Cross-page CSS pollution & marker scaling drift: isolated --light-zoom variables from :root to the map container to eliminate cross-view distortion, and used CSS zoom instead of transform to preserve AMap marker anchors.',
          '[Challenge] Green-wave coordination & composite state keys: built live-refreshed green-wave views, manual timing checks and composite board keys (sub-intersection + trajectory ID) to prevent selection collisions during parallel editing.',
          '[Highlight] Interactive video markup & asset trimming: built Fabric.js detection-zone and lane drawing over flv.js and EZUIKit feeds, replaced heavy signal assets with textless sprites and SVGs, and optimised local storage persistence.',
        ],
        stack: ['Vue 2', 'Vuex', 'Element UI', 'AMap', 'SSE', 'Fabric.js', 'flv.js', 'EZUIKit'],
        links: [],
        ...projectMeta.trafficControl,
      },
      {
        id: 'electrician-miniapp',
        title: 'Electrician-Home Technician Mini-Program',
        subtitle: 'Native WeChat Mini-Program · Dual auth · 5-state orders',
        year: '2026',
        role: 'Solo Frontend Developer',
        description:
          'A native WeChat Mini-Program for home electrical repair technicians covering WeChat onboarding, real-name certification review, job board dispatch, on-site order creation and earnings settlement.',
        specs: [
          { label: 'Key Focus', value: 'Technician onboarding, job board & 5-state work orders' },
          { label: 'Core Challenge', value: 'Dual silent auth, 401 guard & strict ID/region validation' },
          { label: 'Highlight', value: 'Solo end-to-end delivery with 18-digit ID checksum & rollback' },
        ],
        highlights: [
          '[Focus] Solo delivery of technician workflows: built the native WeChat Mini-Program covering onboarding, certification review, filtered job board, on-site self/dispatcher order creation and post-job labour/material payout breakdowns.',
          '[Challenge] Dual auth & unified 401 handling: combined 7-day token checks, wx.login silent auth and unregistered-user getPhoneNumber registration inside a Promise request/upload layer with 20s timeouts and deduplicated 401 redirects.',
          '[Challenge] Strict certification rules & client privacy: built a 4-state review flow, 3-level region code picker, 9-skill multi-select and 18-digit national ID checksum validation while masking client phone numbers until order acceptance.',
          '[Highlight] Instant local preview & edit rollback: added category-routed image compression with instant local previews for slow networks, plus profile snapshot rollback on cancel to keep form state clean.',
        ],
        stack: ['WeChat Mini-Program', 'WXML / WXSS', 'JavaScript', 'JeecgBoot API'],
        links: [],
        ...projectMeta.electricianMiniapp,
      },
      {
        id: 'iec-ops-web',
        title: 'IEC Field Operations Platform & Corporate Web Suite',
        subtitle: 'Vue 3 inspection & GIS assets · Nuxt 4 website · CMS',
        year: '2025 — 2026',
        role: 'Core Frontend Developer',
        description:
          'An internal engineering operations suite and corporate web presence spanning field inspection workflows, hardware asset GIS tracking, a Nuxt 4 marketing site and its Vue 3 content admin.',
        specs: [
          { label: 'Key Focus', value: 'Dynamic field inspection, GIS assets & Nuxt 4 website' },
          { label: 'Core Challenge', value: 'Hidden-field validation blocks, dual CRS & cache busting' },
          { label: 'Highlight', value: 'Configurable field rules alongside SSR web & CMS suite' },
        ],
        highlights: [
          '[Focus] Multi-station inspection & asset ledger: shipped Vue 3 + PureAdmin inspection forms for water, flow, rainfall and civil survey tasks with exports, AMap alert clusters, RTK rover/base tracking and IoT SIM inventory.',
          '[Challenge] Hidden-module validation blocks & field edge cases: fixed silent submission failures caused by hidden equipment rules still firing on rainfall forms via conditional rule mounting; added negative elevation input and fault-aware validation bypasses.',
          '[Challenge] Dual coordinate systems & release caching: resolved map offset from mixed standard/GCJ-02 RTK coordinates with live coordinate switching, and added no-cache index.html headers so intranet upgrades load fresh bundles immediately.',
          '[Highlight] Modern SSR website & CMS suite: built the Nuxt 4 + Tailwind CSS corporate site with dynamic solution pages and bootstrapped the companion Vue 3 CMS admin for content and customer management.',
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
