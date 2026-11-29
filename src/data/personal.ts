// Content for the Personal page (English and Simplified Chinese).
// Both languages are written idiomatically for their own audience rather than translated word for word.

export type Lang = 'en' | 'zh';
export type ProjectCat = 'ec' | 'work' | 'company' | 'other';
export type ImageKey =
  | 'myecHome'
  | 'myecSupport'
  | 'openMyec'
  | 'chinajoyBooth'
  | 'chinajoyDetail'
  | 'easecationCity'
  | 'luminoreBoard'
  | 'luminoreDuel'
  | 'luminoreHome'
  | 'halfbizPay'
  | 'halfbizTicket'
  | 'halfbizLoyalty';

export interface Result { n: string; l: string }
export interface Project {
  id: string;
  cat: ProjectCat;
  org: string;
  year: string;
  title: string;
  headline: string;
  role: string;
  summary: string;
  what: string;
  did: string[];
  results: Result[];
  stack: string[];
  img?: ImageKey;
  gallery?: ImageKey[];
  links?: { l: string; h: string }[];
  note?: string;
}
export interface ExperienceItem {
  span: string;
  org: string;
  unit?: string;
  loc: string;
  roles: { title: string; dates: string }[];
  points: string[];
  tags: string[];
}

export function getPersonal(lang: Lang) {
  const zh = lang === 'zh';
  const T = (en: string, cn: string) => (zh ? cn : en);

  const projects: Project[] = [
    {
      id: 'halfbiz', cat: 'company', img: 'halfbizPay', gallery: ['halfbizTicket', 'halfbizLoyalty'], org: 'HalfBiz', year: T('2024 – now', '2024 – 至今'),
      title: 'HalfBiz',
      headline: T('HalfBiz: big-company tools, small-business pricing', 'HalfBiz：大公司的工具，小生意的价格'),
      role: T('Founder, product & engineering', '创始人，负责产品与全栈开发'),
      summary: T('Six live business tools under one flat monthly fee and 0% commission — payments, ticketing, loyalty, websites, forms and team access.', '固定月费、0% 抽成，一个账号覆盖收款、售票、会员、主页、表单与团队权限 6 款已上线工具。'),
      what: T(
        'HalfBiz gives small businesses and small teams — student clubs, home kitchens, independent shops and solo operators — the tools they need without percentage fees. Every payment goes straight to the business’s own account. Six products are live (Pay, Ticket, Loyalty, Page, Form, and Team & permissions), with four more in development (Store, Delivery, Approval, Parcel) included in the same plan. Supported by Innovation Factory and TechPlace.',
        'HalfBiz 面向小生意和小团队——学生社团、私厨家庭小店、独立商家与一人公司——按月付固定费用，0% 抽成，收到的每一分钱直接进入商家自己的账户。目前已有收款、售票、会员、主页、表单与团队权限 6 款工具上线，商店、配送、审批、包裹 4 款工具正在开发中，上线后直接包含在同一方案内，不另收费。获 Innovation Factory 与 TechPlace 支持。'
      ),
      did: [
        T('Architected a multi-product platform on Cloudflare Workers, D1 (multi-plane + pod sharding), Durable Objects, R2 and KV, with shared email, SMS and unified cron infrastructure.', '基于 Cloudflare Workers、D1（三平面 + 商户大区水平分片）、Durable Objects、R2 与 KV 搭建多产品平台，并封装统一的邮件、短信与定时调度基础设施。'),
        T('Built Pay (0% fee, automatic Interac e-Transfer confirmation, WeChat Pay & Alipay statement import), Ticket (multi-tier pricing, four check-in modes, Apple Wallet passes) and Loyalty (points, stored value, tiers, birthday rewards, Apple Wallet cards).', '完成收款（0% 手续费、e-Transfer 自动确认、微信/支付宝账单批量导入）、售票（多档票价、四种验票方式、Apple Wallet 门票）与会员（积分、预充值加赠、等级折扣、生日奖励、Apple Wallet 会员卡）。'),
        T('Shipped Page (AI-assisted brand sites with custom domains and edge SSR SEO), Form (branching logic, uploads, immutable versions, Excel export) and Team & permissions (Google sign-in, roles, audit logs, Stripe billing).', '推出主页（AI 辅助建站、自定义域名与边缘 SSR SEO）、表单（跳题条件、文件上传、不可变版本、Excel 导出）以及团队与权限（Google 登录、角色权限、审计日志与 Stripe 订阅计费）。'),
        T('Designed a shared component library (@halfbiz/ui) and runtime package (@halfbiz/shared) powering all products in English and Simplified Chinese, light and dark mode.', '沉淀统一组件库（@halfbiz/ui）与运行时基础包（@halfbiz/shared），所有产品统一支持中英双语与浅色/深色主题。')
      ],
      results: [
        { n: '0%', l: T('commission on payments & tickets', '收款与售票抽成') },
        { n: '6 + 4', l: T('tools live, plus 4 in development', '款已上线，另有 4 款开发中') },
        { n: 'US$10', l: T('per month (annual), one flat fee', '每月（年付）起，全部工具打包') }
      ],
      stack: ['Cloudflare Workers', 'D1', 'Durable Objects', 'TypeScript', 'React', 'Apple Wallet'],
      links: [{ l: 'halfbiz.com', h: T('https://halfbiz.com/', 'https://halfbiz.com/zh/') }]
    },
    {
      id: 'easecation', cat: 'ec', img: 'easecationCity', org: 'EaseCation', year: T('2018 – now', '2018 – 至今'),
      title: T('EaseCation Operations', 'EaseCation 企业化经营'),
      headline: T('Growing a student-run Minecraft community into a formal company', '把学生社团做成跨地区运营的正式公司'),
      role: T('Company Founder & Head of Operations', '公司创始人、运营负责人'),
      summary: T('Finance, HR, tax compliance and partnerships for a Minecraft community with 100K+ daily players.', '统筹财务、人事、税务合规与对外合作，支撑日活 10 万+ 的玩家社区。'),
      what: T(
        'EaseCation is a Minecraft mini-game community with over 100K daily active players. I founded its operating company and lead operations, turning day-to-day team needs into clear structures and repeatable processes.',
        'EaseCation 是一个日活超过 10 万的 Minecraft 小游戏社区。我创办了它的运营公司并负责整体运营，把团队运转中的实际需求沉淀为清晰的制度与流程。'
      ),
      did: [
        T('Restructured a student group into a formal company with three branches, growing revenue to $400,000 a year.', '将学生社团改组为设有三个分支的正式公司，年营收从零成长至 $400,000。'),
        T('Managed finance, HR, taxation and legal compliance across multiple jurisdictions.', '统筹财务、人事与税务，落地跨地区的税务与法律合规。'),
        T('Built strategic partnerships with major gaming companies, including NetEase Games.', '与网易游戏等头部企业建立长期战略合作。'),
        T('Led a team of roughly 200 people across departments and time zones.', '带领约 200 人的跨部门、跨时区团队稳定协作。')
      ],
      results: [
        { n: '$400K', l: T('annual revenue', '年营收') },
        { n: '100K+', l: T('daily active players', '日活玩家') },
        { n: '~200', l: T('team members', '团队规模') }
      ],
      stack: [T('Operations', '企业经营'), T('Finance & tax', '财务与税务'), T('HR', '人事管理'), T('Partnerships', '对外合作')],
      links: [{ l: 'easecation.net', h: 'https://www.easecation.net/' }]
    },
    {
      id: 'myec', cat: 'ec', img: 'myecHome', gallery: ['myecSupport', 'openMyec'], org: 'EaseCation', year: T('Jul 2024 – now', '2024.07 – 至今'),
      title: T('MyEC · Player Service Center', 'MyEC · EaseCation 玩家服务中心'),
      headline: T('MyEC: the service center behind 100K+ daily players', 'MyEC：服务日活 10 万+ 玩家的售后与工单中心'),
      role: T('Design & engineering', '独立设计与开发'),
      summary: T('Serverless ticketing with AI autoresponders, serving tens of thousands of players at 99.99% uptime.', 'Serverless 架构工单系统，内置 AI 自动回复，服务数万名玩家，可用性达 99.99%。'),
      what: T(
        'MyEC brings account linking, game stats, feedback and support tickets into one player portal. It connects directly to platform APIs to automate routine support work, and its full frontend is open-sourced as OpenMyEC.',
        'MyEC 是 EaseCation 的玩家服务中心，集中处理账号绑定、游戏数据查询、意见反馈与售后工单。系统直接对接游戏平台接口，用自动化取代大量人工操作，完整前端已以 OpenMyEC 为名开源。'
      ),
      did: [
        T('Built a serverless service center with MySQL, React and Express.js, maintaining 99.99% uptime.', '基于 MySQL、React 与 Express.js 构建 Serverless 服务架构，持续保持 99.99% 可用性。'),
        T('Integrated game platform APIs so routine account and support requests run automatically.', '接入游戏平台接口，让常见账号与查询类工单自动流转处理。'),
        T('Raised player response rate from 25% to 100%, with AI autoresponders resolving 35% of tickets in under a minute.', '将玩家回复率从 25% 提升至 100%，AI 自动回复让 35% 的工单在 1 分钟内解决。')
      ],
      results: [
        { n: '25% → 100%', l: T('response rate', '玩家回复率') },
        { n: '35%', l: T('resolved by AI in under a minute', '工单 1 分钟内自动解决') },
        { n: '99.99%', l: T('uptime', '系统可用性') },
        { n: '190K+', l: T('tickets handled', '累计处理工单') }
      ],
      stack: ['React', 'Express.js', 'MySQL', 'Serverless', 'AI'],
      links: [{ l: 'easecation.net', h: 'https://www.easecation.net/' }]
    },
    {
      id: 'luminore', cat: 'other', img: 'luminoreBoard', gallery: ['luminoreDuel', 'luminoreHome'], org: 'Luminore', year: T('Jul – Nov 2026', '2026.07 – 2026.11'),
      title: T('Luminore · iOS Board Game', 'Luminore · iOS 策略桌游'),
      headline: T('Luminore: a gem-trading board game for iPhone and iPad, on the App Store', 'Luminore：已上架 App Store 的宝石交易策略桌游'),
      role: T('Solo design & engineering', '独立设计与开发'),
      summary: T('Native SwiftUI game with three multiplayer modes, AI opponents and a Cloudflare Workers relay. Free and open source.', '原生 SwiftUI 打造，支持三种联机方式与三档 AI 对手，互联网中继跑在 Cloudflare Workers 上。免费、开源。'),
      what: T(
        'Luminore is a 2-to-7-player gem-trading board game built for playing with friends in the same room or online. Collect gems, buy development cards for permanent discounts and race to the target score. Free, with no account, ads or tracking.',
        'Luminore 是一款支持 2–7 人的宝石交易桌游，适合和身边朋友面对面或远程开局。收集宝石、购买发展卡、积累永久折扣，率先达到目标分数即获胜。完全免费，无需注册账号，无广告、无追踪。'
      ),
      did: [
        T('Built native SwiftUI layouts for both iPhone and iPad in English and Simplified Chinese.', '使用 SwiftUI 原生适配 iPhone 与 iPad，支持中英双语。'),
        T('Implemented Standard and Duel rulesets, three AI difficulty levels and interactive tutorials inside a UI-free rules engine.', '将标准与对决两套规则、三档难度 AI 和新手引导封装在独立规则核心中，与界面完全解耦。'),
        T('Designed a single host-authoritative protocol shared across local network (Bonjour + TCP), nearby (MultipeerConnectivity) and Internet (room codes).', '设计一套房主权威同步协议，统一支撑局域网（Bonjour + TCP）、近场（MultipeerConnectivity）和互联网房间码三种联机方式。'),
        T('Built the Internet relay on Cloudflare Workers with Durable Objects and shipped the app to the App Store.', '基于 Cloudflare Workers 与 Durable Objects 编写互联网联机中继，并完成 App Store 上架。')
      ],
      results: [
        { n: '2–7', l: T('players per game', '人同局对战') },
        { n: '3', l: T('multiplayer transports', '种联机方式') },
        { n: '2', l: T('rulesets, plus AI & tutorials', '套规则，含 AI 与教程') }
      ],
      stack: ['Swift', 'SwiftUI', 'Cloudflare Workers', 'Durable Objects', 'TypeScript'],
      links: [
        { l: 'App Store', h: 'https://apps.apple.com/us/app/luminore/id6793995045' },
        { l: 'GitHub', h: 'https://github.com/JunxuanB/Luminore' }
      ]
    },
    {
      id: 'iam', cat: 'ec', org: 'EaseCation', year: T('Sep 2023 – now', '2023.09 – 至今'),
      title: T('EaseCation Unified Identity (IAM)', 'EaseCation 统一身份认证（IAM）'),
      headline: T('One enterprise sign-in for 10 internal apps and 200+ users', '10 个内部应用、200+ 成员，共用一套统一登录'),
      role: T('Design & engineering', '独立设计与开发'),
      summary: T('OAuth 2.0 identity platform with multi-tenancy, SSO, TOTP and Passkey authentication.', '基于 OAuth 2.0 打造，支持多租户、单点登录，以及 TOTP 与 Passkey 多因素认证。'),
      what: T(
        'An OAuth 2.0 identity and access management platform that handles sign-in, application registry, API keys and authorization across MyEC, the operations console and other EaseCation tools.',
        '基于 OAuth 2.0 的统一身份与权限平台，为 MyEC、运营后台等 EaseCation 全系内部产品提供登录、应用接入、API Key 与细粒度授权。'
      ),
      did: [
        T('Built the IAM platform with PostgreSQL, Redis, React and Express.js, serving 200+ users across 10 apps.', '基于 PostgreSQL、Redis、React 与 Express.js 开发，覆盖 10 个内部应用、200 多名成员。'),
        T('Implemented multi-tenancy, single sign-on and multi-factor authentication (TOTP and Passkey).', '实现多租户架构、单点登录及 TOTP / Passkey 多因素认证。'),
        T('Integrated GitHub and Google as external identity providers.', '接入 GitHub 与 Google 作为外部登录方式。')
      ],
      results: [
        { n: '−95%', l: T('password resets', '密码重置请求降幅') },
        { n: '−80%', l: T('onboarding time', '新成员入职耗时降幅') },
        { n: '10', l: T('apps on one sign-in', '个应用统一登录') }
      ],
      stack: ['OAuth 2.0', 'PostgreSQL', 'Redis', 'React', 'Express.js'],
      note: T('Replaced NexaGate, an earlier single sign-on system I built with PHP and MySQL.', '前身为早期用 PHP 与 MySQL 开发的单点登录系统 NexaGate。')
    },
    {
      id: 'oa', cat: 'ec', org: 'EaseCation', year: T('Jan 2021 – now', '2021.01 – 至今'),
      title: T('EaseCation HR & Office Automation', 'EaseCation 办公自动化（人事中心）'),
      headline: T('Cutting internal approvals from 2–3 days to under 24 hours', '内部审批从 2–3 天压缩到 24 小时以内'),
      role: T('Design & engineering', '独立设计与开发'),
      summary: T('CRM, payroll and finance workflows that automate 90% of approvals and 70% of routine finance work.', '整合客户管理、薪资与财务模块，90% 的审批与 70% 的财务事务自动流转。'),
      what: T(
        'EaseCation’s internal HR Center replaces scattered chat messages with structured, traceable workflows for applications, approvals, staff records and finance.',
        'EaseCation 内部使用的人事与办公中心。过去靠群聊来回确认的申请、审批、档案和财务报销，全部迁入清晰可追踪的线上流程。'
      ),
      did: [
        T('Designed and built an internal platform covering CRM, payroll and financial operations.', '从零设计并开发涵盖客户管理、薪资核算与财务报销的内部系统。'),
        T('Automated 90% of routine approvals and 70% of repetitive finance tasks.', '通过审批规则实现 90% 审批与 70% 财务事务的自动化处理。'),
        T('Removed cross-department handoff bottlenecks across a distributed team.', '打通跨部门交接环节，消除多人协作中的流程堵点。')
      ],
      results: [
        { n: '90%', l: T('approvals automated', '审批自动化比例') },
        { n: '70%', l: T('finance tasks automated', '财务事务自动化比例') },
        { n: '< 24 h', l: T('turnaround, down from 2–3 days', '平均审核耗时（原 2–3 天）') }
      ],
      stack: ['CRM', T('Payroll', '薪资'), T('Finance', '财务'), T('Workflow', '流程自动化')]
    },
    {
      id: 'symcor', cat: 'work', org: 'Symcor', year: '2025.09 – 2026.05',
      title: T('Client Service Desk AI Automation', '客户服务台 AI 自动化'),
      headline: T('Automating 70% of service desk tickets for major Canadian banks', '用 AI 自动处理金融客户服务台 70% 的工单'),
      role: T('Software Engineer Intern', '软件工程实习生'),
      summary: T('Serverless document extraction and classification on Azure, automating 70% of incoming client tickets.', '基于 Azure 构建 Serverless 文档提取与分类管线，自动处理 70% 的客户服务工单。'),
      what: T(
        'Symcor’s Client Service Desk handles financial data and service requests for Canada’s major financial institutions. I built the AI automation pipeline that extracts, classifies and routes incoming requests.',
        'Symcor 客户服务台对接加拿大多家主要金融机构，日常处理大量金融数据与服务请求。我负责搭建 AI 自动化管线，对海量文档和工单进行提取、分类与分发。'
      ),
      did: [
        T('Built serverless infrastructure with Azure Functions, Azure OpenAI, Document Intelligence and TypeScript.', '基于 Azure Functions、Azure OpenAI、Document Intelligence 与 TypeScript 搭建 Serverless 架构。'),
        T('Implemented document extraction and ticket classification, automating 70% of client service requests.', '落地智能文档提取与工单分类，实现 70% 客户服务工单自动处理。'),
        T('Created an automated QA test suite to verify accuracy and reliability across financial workflows.', '编写自动化 QA 测试框架，保障金融数据处理链路的准确率与稳定性。')
      ],
      results: [{ n: '70%', l: T('client tickets automated', '客户工单自动处理') }],
      stack: ['Azure Functions', 'Azure OpenAI', 'Document Intelligence', 'TypeScript'],
      note: T('Confidential internal work; screenshots are not public.', '因保密协议限制，项目截图不对外公开。')
    },
    {
      id: 'resiliocs', cat: 'work', org: 'Resiliocs Intelligence', year: T('2025.05 – now', '2025.05 – 至今'),
      title: T('Environmental Risk Assessment Platform', '环境风险评估 SaaS 平台'),
      headline: T('A full-stack SaaS for real-time climate risk analysis', '面向实时气候风险分析的全栈 SaaS 平台'),
      role: T('Intern → Software Developer → Full Stack Engineer', '实习生 → 软件开发工程师 → 全栈工程师'),
      summary: T('React and Express.js monorepo wired to internal ML models, plus a redesigned Astro website 400% faster to load.', 'React 与 Express.js Monorepo 架构，接入内部机器学习模型；另用 Astro 重构官网，加载速度提升 400%。'),
      what: T(
        'A SaaS platform that turns internal machine learning models into a product for real-time climate and environmental risk analysis, paired with a rebuilt company website.',
        '将公司内部机器学习模型产品化，打造可实时分析气候与环境风险的 SaaS 平台，同时独立完成了公司官网重构。'
      ),
      did: [
        T('Built the full-stack SaaS application with React and Express.js in a monorepo.', '在 Monorepo 架构下基于 React 与 Express.js 开发全栈 SaaS 应用。'),
        T('Adopted TSOA and Swagger UI for OpenAPI-compliant, self-documenting REST APIs.', '引入 TSOA 与 Swagger UI，统一 OpenAPI 规范并自动生成接口文档。'),
        T('Rebuilt the company website in Astro, cutting load times by 400% and adding SSO integration.', '独立使用 Astro 重构公司官网，加载性能提升 400%，并打通 SSO 单点登录。')
      ],
      results: [
        { n: '400%', l: T('faster website load times', '官网加载性能提升') },
        { n: T('Real-time', '实时'), l: T('climate risk analysis', '气候风险分析') }
      ],
      stack: ['React', 'Express.js', 'TSOA', 'Swagger', 'Astro'],
      note: T('Confidential internal work; screenshots are not public.', '因保密协议限制，项目截图不对外公开。')
    },
    {
      id: 'spc', cat: 'work', org: 'McMaster University', year: T('2025.05 – now', '2025.05 – 至今'),
      title: T('Research Funding Approval Automation', '理学院科研资助审批自动化'),
      headline: T('Automating research funding approvals without changing how faculty email', '科研经费审批自动化：不改邮件习惯，省去九成人工'),
      role: T('Data Analyst', '数据分析师'),
      summary: T('An Outlook and Power Automate workflow that cut manual handling by over 90%.', '基于 Outlook 与 Power Automate 搭建审批流，减少 90% 以上的人工处理。'),
      what: T(
        'Research sponsorship and funding approvals previously relied on manual email sorting and tracking. The new workflow keeps everyone’s familiar email habits while routing and logging every request automatically.',
        '理学院的科研赞助与经费审批过去全靠人工翻找、转发和登记邮件。新系统保留了师生习惯的邮件沟通方式，在后台自动完成流转、提醒与台账追踪。'
      ),
      did: [
        T('Built an automated approval pipeline using Microsoft Outlook and Power Automate.', '使用 Microsoft Outlook 与 Power Automate 搭建自动化审批管线。'),
        T('Eliminated manual email sorting while preserving existing communication habits for faculty and staff.', '在不改变教职员工沟通习惯的前提下，彻底取代繁琐的人工邮件分发。'),
        T('Presented the project at the McMaster Operational Excellence Forum 2026.', '受邀在 McMaster Operational Excellence Forum 2026 分享该项目。')
      ],
      results: [{ n: '−90%', l: T('manual processing', '人工处理工作量降幅') }],
      stack: ['Power Automate', 'Microsoft Outlook', 'Microsoft 365']
    },
    {
      id: 'creator', cat: 'company', org: 'Junxuan Bao Solutions', year: T('May 2026', '2026.05'),
      title: T('Genshin Impact North America Creator Challenge', '原神北美创作者挑战赛'),
      headline: T('A Genshin Impact creator competition for students across North America', '面向北美高校学生的原神创作者挑战赛'),
      role: T('Solo organizer, end to end', '独自统筹，全流程主办'),
      summary: T('Website, registration, submissions, Discord and participant support — run solo, supported by HoYoverse.', '网站、报名、作品提交、Discord 社区与选手支持均由一人独立完成，获 HoYoverse 官方支持。'),
      what: T(
        'Following the launch of Genshin Impact’s Miliastra Wonderland UGC tools, this challenge invited university students and recent graduates across North America to focus purely on gameplay design using built-in art assets.',
        '原神「千星奇域」UGC 功能上线后，面向北美在校大学生与应届毕业生举办创作者挑战赛。美术资源全部内置，选手可以专注在玩法设计与创意本身。'
      ),
      did: [
        T('Built the competition website, registration flow and submission platform.', '独立开发赛事官网、报名系统与作品提交平台。'),
        T('Managed the official Discord community, outreach and participant support.', '运营官方 Discord 社区，负责校园推广与选手全程答疑。'),
        T('Coordinated directly with Genshin Impact (HoYoverse) as supporting partner.', '与原神（HoYoverse）团队直接对接赛事支持与合作事宜。')
      ],
      results: [
        { n: '100', l: T('participants', '名参赛选手') },
        { n: '1', l: T('person running everything', '人独立完成全流程') }
      ],
      stack: ['Web', 'Discord', 'UGC'],
      links: [{ l: 'creator.junxuanb.com', h: 'https://creator.junxuanb.com/' }]
    },
    {
      id: 'ue5', cat: 'company', org: 'Junxuan Bao Solutions', year: '2024 – 2025',
      title: T('Genshin Impact Content in Unreal Engine 5', '原神 Unreal Engine 5 内容制作'),
      headline: T('$80,000 CAD of Genshin Impact content, delivered by a student team', '带领学生团队 5 个月交付 8 万加元原神内容合同'),
      role: T('Founder & CEO', '创始人、CEO'),
      summary: T('Partnered with HoYoverse and trained a team of 10 university students to deliver on contract.', '与 HoYoverse 合作，从零组建并培训 10 名大学生团队按期交付。'),
      what: T(
        'Contract content production for Genshin Impact in Unreal Engine 5, delivered in collaboration with HoYoverse within the first five months of founding Junxuan Bao Solutions.',
        'Junxuan Bao Solutions 成立前五个月内，与 HoYoverse 合作使用 Unreal Engine 5 制作原神相关内容，累计交付 8 万加元合同。'
      ),
      did: [
        T('Delivered $80,000 CAD in contracts within five months of launch.', '公司成立 5 个月内按质按期交付 8 万加元合同。'),
        T('Recruited and trained 10 university students, giving most of them their first professional role.', '招募并培训 10 名大学生，帮助其中大多数人获得第一份专业工作经验。'),
        T('Ran UE5 onboarding and oversaw delivery quality across every milestone.', '编写 UE5 培训流程，全程把控各个里程碑的交付质量。')
      ],
      results: [
        { n: '$80K', l: T('CAD delivered in 5 months', '加元合同（5 个月交付）') },
        { n: '10', l: T('university students trained', '名大学生完成培训') }
      ],
      stack: ['Unreal Engine 5', T('Team training', '团队培训')]
    },
    {
      id: 'envoy', cat: 'company', org: 'Envoy Hamilton', year: T('Sep 2024', '2024.09'),
      title: T('Envoy 24-Hour Smart Parcel Locker', 'Envoy 24 小时智能包裹柜'),
      headline: T('A 24/7 smart parcel locker system with ESP32-controlled locks', '24 小时自助智能包裹柜：Web 系统联动 ESP32 智能锁'),
      role: T('Software & hardware engineer', '软硬件全栈开发'),
      summary: T('Removes pickup-hour limits for parcel depots; projected at $10,000 annual revenue per site.', '打破快递站营业时间限制，支持全天候自助取件，单站点预计年收入 $10,000。'),
      what: T(
        'A smart locker system deployed in Hamilton that lets parcel-depot customers pick up packages on their own, day or night.',
        '为汉密尔顿本地快递站打造的智能包裹柜系统，让顾客不受营业时间限制，凭取件码随时自助开柜取件。'
      ),
      did: [
        T('Built the 24-hour web management and pickup system with React, Express.js and MySQL.', '使用 React、Express.js 与 MySQL 开发包裹入库管理与自助取件 Web 系统。'),
        T('Engineered the smart lock controller using ESP32 and Arduino (C++) for real-time door access.', '基于 ESP32 微控制器与 Arduino（C++）开发智能锁控模块，实现实时远程开锁。'),
        T('Eliminated pickup-hour bottlenecks for both customers and depot staff.', '彻底解决下班后无法取件的痛点，减轻门店前台压力。')
      ],
      results: [
        { n: '24/7', l: T('self-service pickup', '全天候自助取件') },
        { n: '$10K', l: T('projected annual revenue per site', '单站点预计年收入') }
      ],
      stack: ['React', 'Express.js', 'MySQL', 'ESP32', 'Arduino (C++)']
    },
    {
      id: 'chinajoy', cat: 'ec', img: 'chinajoyBooth', gallery: ['chinajoyDetail'], org: 'EaseCation', year: T('Jun – Aug 2021', '2021.06 – 2021.08'),
      title: T('ChinaJoy 2021 Exhibition', 'ChinaJoy 2021 参展项目'),
      headline: T('ChinaJoy 2021: EaseCation’s first offline exhibition', 'ChinaJoy 2021：EaseCation 首次线下参展'),
      role: T('Project lead', '项目负责人'),
      summary: T('Led EaseCation’s booth and presence at China’s largest digital entertainment expo.', '带队亮相国内规模最大的数字娱乐展会，完成社区首次线下落地。'),
      what: T(
        'On July 30, 2021, EaseCation made its first offline appearance at ChinaJoy, welcoming players to test games at the booth and meet the team in person.',
        '2021 年 7 月 30 日，EaseCation 首次走出线上、亮相 ChinaJoy。玩家来到展位现场试玩，也和幕后团队面对面交流。'
      ),
      did: [
        T('Led exhibition planning and coordinated teams across design, tech and community.', '统筹参展策划，协调设计、技术与社区团队高效配合。'),
        T('Handled vendor sourcing, logistics and on-site staffing.', '负责展台搭建供应商对接、物料物流与现场排班。'),
        T('Managed partner meetings and stakeholder relations throughout the expo.', '展会期间统筹商务接待与合作方沟通。')
      ],
      results: [{ n: '1st', l: T('offline event for EaseCation', '社区首次线下参展') }],
      stack: [T('Event planning', '活动策划'), T('Vendor management', '供应商管理'), T('Logistics', '现场与物流统筹')]
    },
    {
      id: 'course', cat: 'other', org: T('Free course', '免费开源教程'), year: T('Sep 2024 – now', '2024.09 – 至今'),
      title: T('Full-Stack Developer Course', '全栈开发实战教程'),
      headline: T('A free course helping university students ship their first web project', '帮大学生做出第一个完整 Web 项目的免费教程'),
      role: T('Author', '作者'),
      summary: T('Hands-on TypeScript and React guides bridging classroom theory and real development.', '用真实的 TypeScript 与 React 案例，帮新手跨过课堂理论到工程实践的门槛。'),
      what: T(
        'A free, bilingual full-stack tutorial written for university students building their first real web application. Published under CC BY-NC-SA 4.0.',
        '写给大学生和初学者的免费中英双语全栈教程，围绕真实项目展开，不堆砌概念。基于 CC BY-NC-SA 4.0 协议发布。'
      ),
      did: [
        T('Designed a beginner-friendly curriculum focused on shipping working code quickly.', '面向零项目经验的学生设计课程路径，强调边写边跑出效果。'),
        T('Wrote hands-on examples in TypeScript and React.', '以 TypeScript 与 React 编写贴近实际开发的示例。'),
        T('Published two complete modules: TypeScript Quick Start and React + Ant Design Quick Start.', '已发布两个完整模块：TypeScript 快速上手、React + Ant Design 前端快速上手。')
      ],
      results: [{ n: '2', l: T('published modules', '个已发布模块') }],
      stack: ['TypeScript', 'React', 'Ant Design'],
      links: [{ l: T('Read the course', '开始阅读'), h: T('/full-stack-tutorial/000-index/', '/zh-cn/full-stack-tutorial/000-index/') }]
    },
    {
      id: 'easetree', cat: 'ec', org: 'EaseCation', year: '2022',
      title: T('EaseTree Charity Planting', '易什森林公益植树'),
      headline: T('EaseTree: every tree players grow together plants a real one', '易什森林：玩家在游戏中种下一棵树，现实里就种下一棵树苗'),
      role: T('Community initiative', '社区公益项目'),
      summary: T('A community event turning in-game teamwork into over 1,000 real trees planted worldwide.', '把游戏内的组队协作与现实公益结合，累计在全球种下 1,000 多棵树。'),
      what: T(
        'Players team up in EaseTree to gather energy and grow a virtual tree. For every tree completed in-game, EaseCation funds and plants a real sapling.',
        '玩家在「易什森林」中组队收集能量、合力养成一棵虚拟树；每完成一棵，EaseCation 就在现实世界种下一棵真正的树苗。'
      ),
      did: [
        T('Connected in-game cooperative gameplay directly to real-world tree planting.', '将游戏内合作玩法与线下真实植树公益打通。'),
        T('Planted over 1,000 trees worldwide with the community.', '与玩家社区一起在全球种下超过 1,000 棵树。')
      ],
      results: [{ n: '1,000+', l: T('trees planted worldwide', '棵全球实种树苗') }],
      stack: [T('Game design', '玩法设计'), T('Charity', '社区公益')]
    },
    {
      id: 'mahjong', cat: 'other', org: 'McMaster University', year: '2023 – 2024',
      title: T('Multiplayer Riichi Mahjong', '多人在线日本麻将'),
      headline: T('A multiplayer online Japanese Mahjong game, written in Elm', '用纯函数式语言 Elm 实现的多人在线日麻'),
      role: T('First-year course project', '大一课程项目'),
      summary: T('Complete Riichi Mahjong rules and online multiplayer built in a purely functional language.', '在纯函数式语言 Elm 中完整实现日麻规则与在线多人对战。'),
      what: T(
        'A first-year project at McMaster University: a playable online multiplayer Riichi Mahjong game written in Elm and published as a stabl.rocks module.',
        '麦克马斯特大学大一课程项目：用 Elm 编写的在线多人日本麻将，支持完整规则与实时联机，已发布为 stabl.rocks 在线模块。'
      ),
      did: [T('Implemented full Riichi Mahjong rules and online multiplayer state in Elm.', '使用 Elm 实现完整日麻规则与在线多人状态同步。')],
      results: [],
      stack: ['Elm'],
      links: [{ l: 'stabl.rocks', h: 'https://stabl.rocks/ShowModulePublish?modulePublishId=c7557a7e-004b-446d-97a1-412233bdf9fc' }]
    }
  ];

  const experience: ExperienceItem[] = [
    {
      span: T('2025 — Now', '2025 — 至今'), org: 'Resiliocs Intelligence', loc: 'Hamilton, ON',
      roles: [
        { title: T('Full Stack Engineer', '全栈工程师'), dates: T('May 2026 – Present', '2026.05 – 至今') },
        { title: T('Software Developer', '软件开发工程师'), dates: T('Sep 2025 – May 2026', '2025.09 – 2026.05') },
        { title: T('Software Development Intern', '软件开发实习生'), dates: T('May 2025 – Aug 2025', '2025.05 – 2025.08') }
      ],
      points: [
        T('Built a full-stack SaaS environmental risk platform with React and Express.js in a monorepo, wired to internal ML models for real-time climate risk analysis.', '在 Monorepo 架构下基于 React 与 Express.js 搭建环境风险评估 SaaS 平台，接入内部机器学习模型，实现实时气候风险分析。'),
        T('Introduced TSOA and Swagger UI for OpenAPI-compliant, self-documenting REST APIs and consistent developer workflows.', '引入 TSOA 与 Swagger UI，建立符合 OpenAPI 规范的自动文档化 REST API 与研发标准。'),
        T('Rebuilt the company website independently in Astro, improving load times by 400% while adding SSO and cleaner maintainability.', '独立使用 Astro 重构公司官网，加载性能提升 400%，并完成 SSO 集成。'),
        T('Led cross-functional delivery of the environmental risk system across engineering and business stakeholders.', '主导环境风险系统的跨部门推进，协调技术团队与业务方完成关键交付。')
      ],
      tags: ['React', 'Express.js', 'TSOA', 'Swagger', 'Astro']
    },
    {
      span: T('2025 — Now', '2025 — 至今'), org: 'McMaster University', unit: T('Office of the Associate Dean (Research & External Relations)', '理学院副院长办公室（科研与对外关系）'), loc: 'Hamilton, ON',
      roles: [
        { title: T('Process Optimization Analyst, Lab Stores', '流程优化分析师（Lab Stores）'), dates: T('Aug 2026 – Present', '2026.08 – 至今') },
        { title: T('Data Analyst (Sponsorship & Funding Administration)', '数据分析师（科研资助与经费管理）'), dates: T('Nov 2025 – May 2026', '2025.11 – 2026.05') },
        { title: T('Communications Assistant 2A', '传播助理 2A'), dates: T('Mar 2025 – Nov 2025', '2025.03 – 2025.11') }
      ],
      points: [
        T('Review and process research sponsorship and funding approval requests under university policy.', '依据学校规章流程，审核并跟进科研赞助与经费审批申请。'),
        T('Coordinate with faculty, researchers and administrative teams to keep funding workflows moving smoothly.', '协同教职人员、科研团队与行政部门，保障经费审批高效衔接。'),
        T('Automated research funding approvals with Microsoft Power Automate, cutting manual work by over 90%; presented at the McMaster Operational Excellence Forum 2026.', '使用 Microsoft Power Automate 落地科研经费审批自动化，减少 90% 以上的人工处理，并受邀在 McMaster Operational Excellence Forum 2026 分享。'),
        T('Identify operational bottlenecks and lead automation projects to improve speed, accuracy and service quality.', '持续发掘行政与实验耗材管理中的流程堵点，主导自动化优化项目。'),
        T('Maintain university information systems and WordPress sites so public and internal notices stay accurate.', '维护学院信息系统与 WordPress 站点内容，确保信息准确及时。')
      ],
      tags: ['Power Automate', 'Microsoft 365', 'WordPress']
    },
    {
      span: '2025 — 2026', org: 'Symcor Inc.', loc: 'Mississauga, ON',
      roles: [{ title: T('Software Engineer Intern', '软件工程实习生'), dates: T('Sep 2025 – May 2026', '2025.09 – 2026.05') }],
      points: [
        T('Built an AI automation system for Symcor’s Client Service Desk, which handles financial data and service requests for Canada’s major financial institutions.', '为 Symcor 客户服务台开发 AI 自动化系统，服务加拿大多家主要金融机构的日常数据与工单请求。'),
        T('Engineered serverless document extraction and classification on Azure Functions, Azure OpenAI, Document Intelligence and TypeScript, automating 70% of client tickets.', '基于 Azure Functions、Azure OpenAI、Document Intelligence 与 TypeScript 搭建 Serverless 架构，实现智能文档提取与分类，自动处理 70% 的客户工单。'),
        T('Built an automated QA testing framework to verify reliability and accuracy across financial data workflows.', '搭建自动化 QA 测试框架，保障金融数据处理流程的可靠性与准确率。')
      ],
      tags: ['Azure Functions', 'Azure OpenAI', 'Document Intelligence', 'TypeScript']
    },
    {
      span: T('2024 — Now', '2024 — 至今'), org: 'Junxuan Bao Solutions Inc.', loc: 'Hamilton, ON',
      roles: [{ title: T('Founder & CEO', '创始人、CEO'), dates: T('Sep 2024 – Present', '2024.09 – 至今') }],
      points: [
        T('Founded a software and digital services company incorporated in Ontario in November 2024, focusing on SaaS products, custom business systems, IoT and game UGC.', '2024 年 9 月创立并于同年 11 月在安大略省正式注册，主营 SaaS 产品、定制业务系统、智能硬件与游戏 UGC 内容。'),
        T('Built and launched HalfBiz (halfbiz.com), a flat-rate, 0%-commission business suite on Cloudflare Workers and D1 — 6 live tools (Pay, Ticket, Loyalty, Page, Form, Team) and 4 in development. Supported by Innovation Factory and TechPlace.', '打造并上线 HalfBiz（halfbiz.com），基于 Cloudflare Workers 与 D1 的固定月费、0% 抽成业务工具套件，已上线收款、售票、会员、主页、表单与团队权限 6 款产品，另有 4 款开发中；获 Innovation Factory 与 TechPlace 支持。'),
        T('Delivered $80,000 CAD in contracts within five months in collaboration with HoYoverse on Genshin Impact UE5 content, recruiting and training a team of 10 university students.', '成立 5 个月内与 HoYoverse 合作交付 8 万加元原神 UE5 内容合同，招募并培训 10 名大学生团队。'),
        T('Built a 24/7 smart parcel locker system with React, Express.js, MySQL and ESP32, projected to generate $10,000 in annual revenue per site.', '基于 React、Express.js、MySQL 与 ESP32 开发 24 小时智能包裹柜系统，单站点预计年收入 $10,000。'),
        T('Organized the Genshin Impact North America Creator Challenge in May 2026 for 100 student participants across North America.', '2026 年 5 月独立主办原神北美创作者挑战赛，吸引 100 名北美高校选手参赛。')
      ],
      tags: ['HalfBiz', 'Cloudflare Workers', 'SaaS', 'IoT', 'Unreal Engine 5']
    },
    {
      span: T('2018 — Now', '2018 — 至今'), org: 'EaseCation', loc: T('Remote', '远程'),
      roles: [
        { title: T('Company Founder & Head of Operations', '公司创始人、运营负责人'), dates: T('Feb 2018 – Present', '2018.02 – 至今') },
        { title: T('Project Manager → Product Owner, internal platform', '内部平台：项目经理 → 产品负责人'), dates: T('Dec 2025 – Aug 2026', '2025.12 – 2026.08') }
      ],
      points: [
        T('Restructured a student group into a formal company with three branches, growing annual revenue to $400,000.', '将学生社团改组为设有三个分支的正式公司，年营收成长至 $400,000。'),
        T('Managed finance, HR, taxation and global partnerships across jurisdictions, including strategic cooperation with NetEase Games.', '统筹财务、人事、税务合规与对外合作，与网易游戏等头部企业建立合作关系。'),
        T('Built EaseCation’s first web services outside the game, laying the groundwork for its platform.', '从零开发 EaseCation 最早的服外 Web 服务，为后续平台体系打下基础。'),
        T('Shipped internal CRM, ticketing, finance and unified sign-in systems that boosted team efficiency 6×, cut average response time from 7 days to 24 hours and lifted productivity by 40%.', '自研 CRM、工单、财务工具与统一登录系统，将团队效率提升 6 倍，平均响应时间由 7 天压缩至 24 小时，整体产能提升 40%。'),
        T('Led a distributed team of ~200 across departments and time zones, and led EaseCation’s first offline booth at ChinaJoy 2021.', '带领约 200 人的跨部门跨时区团队，并带队完成 ChinaJoy 2021 首次线下参展。')
      ],
      tags: [T('Operations', '企业经营'), T('Finance & tax', '财务与税务'), T('HR', '人事'), T('Product', '产品')]
    }
  ];

  return {
    meta: {
      title: T('Junxuan Bao · Full Stack Engineer & Founder of HalfBiz', '鲍俊轩 · 全栈工程师 / HalfBiz 创始人'),
      description: T(
        'Junxuan Bao: Full Stack Engineer at Resiliocs, Process Optimization Analyst at McMaster University, Founder of HalfBiz (Junxuan Bao Solutions Inc.) and EaseCation. Based in the Greater Toronto Area.',
        '鲍俊轩：Resiliocs 全栈工程师、麦克马斯特大学流程优化分析师，HalfBiz（Junxuan Bao Solutions Inc.）与 EaseCation 创始人，现居加拿大多伦多地区。'
      )
    },
    ui: {
      resume: T('Résumé', '打印简历'), email: T('Email', '发邮件'), onThisPage: T('On this page', '页面导航'),
      sections: [
        { id: 'overview', label: T('Overview', '概览') },
        { id: 'projects', label: T('Projects', '项目') },
        { id: 'experience', label: T('Experience', '经历') },
        { id: 'education', label: T('Education', '教育') },
        { id: 'skills', label: T('Skills', '技能') },
        { id: 'writing', label: T('Writing', '教程') },
        { id: 'contact', label: T('Contact', '联系') }
      ],
      now: T('Now', '近况'), updated: T('Updated November 2026', '2026 年 11 月更新'),
      projects: T('Projects', '项目'), projectsSub: T('Click any card for details.', '点击卡片查看项目详情。'),
      filterLabel: T('Filter projects', '按类别筛选'), all: T('All', '全部'),
      cats: { ec: 'EaseCation', work: T('Work', '全职与实习'), company: T('Ventures', '创业与公司'), other: T('Personal', '个人项目') },
      showAll: T('Show all projects', '展开全部项目'), showLess: T('Show fewer', '收起'),
      experience: T('Experience', '经历'), story: T('Timeline', '时间线'), education: T('Education', '教育背景'), awards: T('Awards & certifications', '荣誉与认证'),
      skills: T('Skills', '技能'), writing: T('Writing', '开源教程'),
      writingSub: T('Free bilingual tutorials for students shipping their first web project. CC BY-NC-SA 4.0.', '写给第一次做 Web 项目的同学的免费中英双语教程，CC BY-NC-SA 4.0 协议。'),
      close: T('Close', '关闭'), myRole: T('Role', '担任角色'), whatIDid: T('What I did', '核心工作'), results: T('Results', '项目成果'), tools: T('Stack & skills', '技术与方法'),
      prev: T('Previous', '上一个'), next: T('Next', '下一个'), courses: T('Courses', '课程'),
      business: T('Junxuan Bao Solutions Inc.', 'Junxuan Bao Solutions Inc.')
    },
    contact: {
      h: T('Get in touch', '联系我'),
      p: T('Open to roles, collaborations or a quick chat. Drop a note and I’ll usually reply within a few days.', '无论是工作机会、项目合作还是交流想法，都欢迎直接留言，一般几天内回复。'),
      business: T('Looking for HalfBiz or custom software for your team? Head over to the company inquiry form.', '如果有软件定制或商业合作需求，可以移步公司页填写项目咨询表。'),
      businessLink: T('Business inquiry', '前往公司页'),
      name: T('Name', '姓名'), email: T('Email', '邮箱'), org: T('Company or school', '公司或学校'), optional: T('(optional)', '（选填）'),
      reason: T('Topic', '咨询事项'),
      reasons: [T('Job opportunity', '工作机会'), T('Collaboration', '项目合作'), T('Speaking or interview', '分享或采访'), T('Question', '问题咨询'), T('Just saying hi', '打个招呼')],
      msg: T('Message', '留言内容'), msgPh: T('Tell me briefly what you have in mind.', '简单聊聊你的想法。'),
      send: T('Send', '发送留言'), sending: T('Sending…', '发送中…'),
      sent: T('Message sent. I’ll get back to you soon.', '留言已发送，我会尽快回复你。'),
      failed: T('Could not send your message. Email Junxuan.Bao@Gmail.com instead.', '发送失败，请直接发邮件至 Junxuan.Bao@Gmail.com。'),
      subject: T('New message from junxuanb.com', '来自 junxuanb.com 的新留言'),
      privacy: T('Your details are only used to reply to you.', '你的信息仅用于回复本次留言。'),
      emailMe: T('Email me', '发送邮件'), orEmail: T('Or email me directly at', '也可以直接发邮件至')
    },
    profile: {
      photoAlt: T('Portrait of Junxuan Bao', '鲍俊轩的职业照'),
      name: T('Junxuan Bao', '鲍俊轩'),
      altName: T('鲍俊轩', 'Junxuan Bao'),
      role: T(
        'Full Stack Engineer @ Resiliocs · Process Optimization @ McMaster · Founder of HalfBiz',
        '全栈工程师 @ Resiliocs · 流程优化 @ 麦克马斯特大学 · HalfBiz 创始人'
      ),
      where: T('Greater Toronto Area, Canada', '加拿大 · 大多伦多地区'),
      bio: T(
        'Founder of HalfBiz (Junxuan Bao Solutions Inc.) and EaseCation.',
        'HalfBiz（Junxuan Bao Solutions Inc.）创始人，EaseCation 公司创始人、运营负责人。'
      ),
      leadA: T('Finding what a team really needs, and building ', '看清团队运转的痛点，做出'),
      leadB: T('the software that fits', '真正合用的系统'),
      leadC: T('.', '。'),
      about: [
        T(
          'I have spent over 9 years splitting my time between writing software and running operations. It started in 2016 with my own Minecraft servers; in February 2018 I joined EaseCation, built its earliest web services, and later founded its operating company. Over the years that student group grew into a formal company with three branches, $400,000 in annual revenue, 100K+ daily players and a team of around 200.',
          '过去 9 年多，我一直同时在做两件事：写代码和管公司。2016 年起我开始运营自己的 Minecraft 服务器；2018 年 2 月加入小游戏社区 EaseCation，写下了最早的服外 Web 服务，后来创办运营公司并负责整体经营。这个最初由学生组成的团队，一步步成长为设有三个分支的正式公司，年营收 40 万美元，日活玩家超 10 万，团队规模约 200 人。'
        ),
        T(
          'Today I’m based in Canada, studying Honours Computer Science at McMaster University (3.93 GPA). Alongside engineering at Resiliocs Intelligence and process optimization at McMaster, I run Junxuan Bao Solutions Inc. and build HalfBiz — a flat-rate, 0%-commission suite of business tools for small businesses and small teams. Having both written the code and owned the P&L, I design systems around how teams actually work.',
          '现在我在加拿大，就读于麦克马斯特大学计算机科学荣誉学位（GPA 3.93）。在 Resiliocs Intelligence 担任全栈工程师、在麦马负责流程优化之外，我也经营着 Junxuan Bao Solutions Inc.，并打造了面向小生意和小团队的固定月费、0% 抽成工具平台 HalfBiz。既写过一线代码，也扛过经营账本，让我习惯从技术和业务两边一起看问题。'
        )
      ]
    },
    stats: [
      { num: '9+', label: T('years building & running platforms', '年平台开发与运营经验') },
      { num: '~200', label: T('team members led', '人团队管理规模') },
      { num: '100K+', label: T('daily active players served', '社区日活玩家') },
      { num: '6', label: T('live SaaS tools on HalfBiz', '款 HalfBiz 已上线工具') },
      { num: '3.93', label: T('GPA, Honours Computer Science', '计算机科学荣誉学位 GPA') }
    ],
    now: [
      { a: T('Founder & Builder', '创始人、产品与开发'), b: 'HalfBiz · Junxuan Bao Solutions Inc.', href: T('https://halfbiz.com/', 'https://halfbiz.com/zh/') },
      { a: T('Full Stack Engineer', '全栈工程师'), b: 'Resiliocs Intelligence' },
      { a: T('Process Optimization Analyst', '流程优化分析师'), b: 'McMaster University' },
      { a: T('Company Founder & Head of Operations', '公司创始人、运营负责人'), b: 'EaseCation', href: 'https://www.easecation.net/' }
    ],
    projects,
    experience,
    education: [
      {
        school: 'McMaster University', loc: 'Hamilton, ON',
        degree: T('Honours Bachelor of Applied Science, Computer Science (Co-op)', '计算机科学荣誉应用科学学士（Co-op）'),
        dates: T('Aug 2023 – May 2028 (expected)', '2023.08 – 2028.05（预计）'),
        badges: ['GPA 3.93 / 4.00', T("Dean's Honour List", '院长荣誉榜'), T('Co-op Global Experience Scholarship', 'Co-op 全球经历奖学金')],
        courses: T('Core: Data Structures & Algorithms, Software Design, Databases. Electives: Economics, Physics, Sustainability.', '核心课程：数据结构与算法、软件设计、数据库；选修：经济学、物理、可持续发展。')
      }
    ],
    awards: [
      T('Presenter, McMaster Operational Excellence Forum 2026', 'McMaster Operational Excellence Forum 2026 分享嘉宾'),
      T('Outstanding Campus Student Intern, HSYLC (Harvard Summit for Young Leaders in China)', 'HSYLC 哈佛中美学生领袖峰会 优秀校园实习生'),
      T('Certified Coach, China Think Big Global Research', 'China Think Big 全球研究 认证教练'),
      T('Alibaba Cloud Certified Architect Expert', '阿里云认证架构师专家'),
      T('Scholarship Program Gold Award · National Trials Completion', '奖学金项目金奖 · 全国选拔赛完赛'),
      T('China Regional Grand Prize & Global Championship Third Prize, Global Educational Robotics Competition', '全球教育机器人大赛 中国区一等奖、全球总决赛三等奖'),
      T('First Prize, National Primary and Middle School Computer Production Competition (MOE China)', '教育部全国中小学电脑制作活动 一等奖')
    ],
    skills: [
      { h: T('Languages', '编程语言'), items: ['TypeScript (JavaScript)', 'SQL (SQLite / D1, MySQL, PostgreSQL)', 'Swift', 'PHP', 'Java', 'Python', 'C / C++', 'HTML', 'CSS', 'Elm'] },
      { h: T('Frameworks & platforms', '框架与平台'), items: ['React', 'Cloudflare Workers', 'Cloudflare D1 / R2 / KV', 'Durable Objects', 'Express.js', 'Next.js', 'Vue.js', 'Astro', 'Tailwind CSS', 'shadcn/ui', 'Spring Boot', 'Redis', 'tsoa', 'OpenAPI / Swagger', 'RESTful API', 'Serverless', 'Azure', 'AWS', 'Stripe', 'Apple Wallet', 'Docker', 'Linux', 'Git', 'CI/CD', 'Monorepo', 'Power Automate', 'WordPress', 'SwiftUI', 'ESP32 / Arduino', 'Unreal Engine 5'] },
      { h: T('Product & engineering', '产品与工程'), items: [T('UX design', 'UX 设计'), T('Design systems', '设计系统'), T('UML modeling', 'UML 建模'), 'Figma', T('SDLC', '软件研发流程'), T('Agile', '敏捷开发'), T('Game design', '游戏设计'), T('Client communication', '客户沟通'), T('Microsoft Office', 'Microsoft Office')] },
      { h: T('Operations & management', '经营与管理'), items: [T('Team leadership', '团队管理'), T('Financial management', '财务管理'), T('HR management', '人力资源管理'), T('Project management', '项目管理'), T('Tax compliance', '税务合规'), T('Legal compliance', '法律合规'), T('Event planning', '活动策划'), T('Vendor management', '供应商管理'), T('Workflow optimization', '流程优化'), T('Process automation', '流程自动化'), T('Customer operations', '客户服务')] },
      { h: T('Teaching', '教学与辅导'), items: [T('Course design', '课程设计'), T('Technical mentoring', '技术指导'), T('Team training', '团队培训')] },
      { h: T('Languages & other', '语言与其他'), items: [T('Mandarin Chinese (native)', '中文（母语）'), T('English (fluent, working proficiency)', '英语（流利，可作为工作语言）'), T('Canadian driver’s license', '加拿大驾照')] }
    ],
    story: [
      [T('2016', '2016 年起'), T('Started running my own Minecraft survival servers; several turned profitable.', '开始运营自己的 Minecraft 生存服务器，多个项目实现盈利。')],
      ['2018', T('Joined EaseCation on February 16 and built its first web services outside the game.', '2 月 16 日加入 EaseCation，负责最早的服外 Web 开发，随后创办其运营公司。')],
      ['2021', T('Started EaseCation’s office automation system, led its first offline booth at ChinaJoy, and moved to Canada.', '启动 EaseCation 办公自动化系统，带队首次参展 ChinaJoy，同年来到加拿大。')],
      ['2022', T('Launched EaseTree, turning in-game teamwork into over 1,000 real trees planted.', '推出「易什森林」，将游戏内协作转化为全球 1,000 多棵实种树苗。')],
      ['2023', T('Started Honours Computer Science at McMaster University and built EaseCation’s IAM platform.', '入读麦克马斯特大学计算机科学荣誉学位，启动 EaseCation 统一身份认证平台。')],
      ['2024', T('Shipped MyEC, founded Junxuan Bao Solutions Inc., delivered $80,000 CAD in UE5 contracts and launched the first version of HalfBiz.', '上线 MyEC；创办 Junxuan Bao Solutions Inc.，五个月交付 8 万加元 UE5 合同，并推出 HalfBiz 初版。')],
      ['2025', T('Joined Resiliocs Intelligence and Symcor; automated research funding approvals at McMaster.', '加入 Resiliocs Intelligence 与 Symcor；在麦克马斯特大学落地科研经费审批自动化。')],
      ['2026', T('Launched the full HalfBiz platform (6 live tools on Cloudflare, 0% commission), organized the Genshin Impact NA Creator Challenge, presented at McMaster’s Operational Excellence Forum, became Full Stack Engineer at Resiliocs and released Luminore on the App Store.', '正式推出全新 HalfBiz 平台（6 款工具上线、0% 抽成）；独立主办原神北美创作者挑战赛；在麦马 Operational Excellence Forum 分享；晋升 Resiliocs 全栈工程师；独立桌游 Luminore 上架 App Store。')]
    ],
    writing: [
      { title: T('TypeScript Quick Start', 'TypeScript 快速上手'), sub: T('Data types, control flow, functions and async — the essentials before React.', '数据类型、流程控制、函数与异步：写 React 之前必掌握的基础。'), href: T('/full-stack-tutorial/basic/000-index/', '/zh-cn/full-stack-tutorial/basic/000-index/') },
      { title: T('React + Ant Design Quick Start', 'React + Ant Design 前端快速上手'), sub: T('Project setup, components, routing, state management and API calls.', '项目搭建、组件拆分、路由配置、状态管理与接口调用。'), href: T('/full-stack-tutorial/frontend/000-index/', '/zh-cn/full-stack-tutorial/frontend/000-index/') }
    ]
  };
}
