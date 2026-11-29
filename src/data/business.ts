// Content for the Business pages of JUNXUAN BAO SOLUTIONS INC.
// One overview page plus three sub-pages: small business, enterprise and other work.
import type { ImageKey, Lang, Result } from './personal';
import { bizPath, type BizView } from './nav';

export interface Case {
  id: string;
  seg: Exclude<BizView, 'home'>;
  tone: 'tint' | 'warm';
  mono: string;
  client: string;
  industry: string;
  year: string;
  title: string;
  metric: string;
  summary: string;
  problemLabel: string;
  problem: string;
  built: string;
  results: Result[];
  stack: string[];
  img?: ImageKey;
  link?: { l: string; h: string };
  note?: string;
}
export interface Card { icon: string; h: string; p: string; caseId: string }
export interface Stat { num: string; label: string }
export interface Segment { view: BizView; href: string; tone: string; icon: string; kicker: string; h: string; p: string; items: string[]; go: string }
export interface ViewContent {
  meta: { title: string; description: string };
  chip: string;
  h1a: string;
  h1b: string;
  intro: string;
  cta2: { label: string; href: string };
  segments?: { h: string; p: string; items: Segment[] };
  panel?: { kicker: string; h: string; p: string; systems: { id: string; icon: string; name: string; what: string; metric: string }[] };
  stats?: Stat[];
  why?: { h: string; items: { n: string; h: string; p: string }[] };
  /** Case studies come before the service cards when true. */
  workFirst?: boolean;
  work?: { h: string; featuredIds: string[]; restIds: string[] };
  services?: { h: string; p: string; items: Card[] };
  steps?: boolean;
  faq?: { q: string; a: string }[];
  about?: boolean;
  contactH: string;
  contactP: string;
}

export const icons = {
  layout: 'M3 4h18v16H3zM3 9h18M9 9v11',
  store: 'M3 9l1.5-5h15L21 9M3 9h18v11H3zM9 20v-6h6v6',
  zap: 'M13 2L4 14h7l-1 8 9-12h-7z',
  key: 'M7.5 15a4.5 4.5 0 1 1 4.2-6H21v3h-2v3h-3v-3h-4.3a4.5 4.5 0 0 1-4.2 3z',
  cpu: 'M7 7h10v10H7zM10 2v3M14 2v3M10 19v3M14 19v3M2 10h3M2 14h3M19 10h3M19 14h3',
  server: 'M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01',
  ticket: 'M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM14 7v10',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M17 3.5a4 4 0 0 1 0 7.5M22 21c0-3-1.5-5-4-5.7',
  card: 'M3 6h18v12H3zM3 10h18M7 15h4',
  cart: 'M3 4h2l2.5 11h10L20 7H6.5M9 20h.01M17 20h.01',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  box: 'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8',
  phone: 'M8 3h8v18H8zM11 18h2',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  flag: 'M5 21V4M5 4h12l-2 4 2 4H5'
};

export function getBusiness(lang: Lang) {
  const zh = lang === 'zh';
  const T = (en: string, cn: string) => (zh ? cn : en);
  const brand = 'Junxuan Bao Solutions Inc.';

  const cases: Case[] = [
    {
      id: 'halfbiz', seg: 'small', tone: 'warm', mono: 'HB', img: 'halfbizPay', client: T('Our own product', '自研 SaaS 产品'), industry: T('Small businesses & small teams', '小生意与小团队'), year: T('2024 – now', '2024 – 至今'),
      title: T('HalfBiz: big-company tools, small-business pricing', 'HalfBiz：大公司的工具，小生意的价格'), metric: T('0% commission · 6 live tools', '0% 抽成 · 6 款工具已上线'),
      summary: T('Payments, ticketing, loyalty, brand sites, forms and team access under one flat monthly fee.', '收款、售票、会员、主页、表单与团队权限，一个账号、固定月费全部包含。'),
      problemLabel: T('The problem', '痛点'), problem: T('Small shops, home kitchens and student clubs end up paying high percentage fees or juggling five disconnected tools just to collect money, sell tickets and keep track of regulars.', '小店、私厨和学生社团往往要面对高额平台抽成，或者同时维护好几个互不相通的软件，才能搞定收款、售票、会员和报名。'),
      built: T('HalfBiz puts six live tools under one account — Pay (automatic Interac e-Transfer & WeChat/Alipay statement import), Ticket, Loyalty (with Apple Wallet cards), Page, Form, and Team & permissions — with Store, Delivery, Approval and Parcel in development. Flat monthly pricing starts at US$10/month (annual) with 0% commission; every dollar goes straight to the business’s own account. Supported by Innovation Factory and TechPlace.', 'HalfBiz 将 6 款已上线工具整合在同一个账号下——收款（支持 e-Transfer 自动确认与微信/支付宝账单导入）、售票、会员（含 Apple Wallet 会员卡）、主页、表单与团队权限——另有商店、配送、审批、包裹 4 款工具开发中。按月付固定费用（年付折合 US$10/月起），0% 抽成，收的每一分钱直接进商家自己的账户。获 Innovation Factory 与 TechPlace 支持。'),
      results: [
        { n: '0%', l: T('commission on every payment', '收款与售票抽成') },
        { n: '6 + 4', l: T('tools live, plus 4 in development', '款已上线，4 款开发中') },
        { n: 'US$10', l: T('per month (annual), flat fee', '每月（年付）起') }
      ],
      stack: ['Cloudflare Workers', 'D1', 'Durable Objects', 'React', 'Apple Wallet'],
      link: { l: 'halfbiz.com', h: T('https://halfbiz.com/', 'https://halfbiz.com/zh/') }
    },
    {
      id: 'envoy', seg: 'small', tone: 'tint', mono: 'LOCK', client: 'Envoy Hamilton', industry: T('Parcel depot · Hamilton, ON', '本地快递站 · 安大略省汉密尔顿'), year: '2024',
      title: T('Envoy Smart Locker: 24/7 self-service parcel pickup', 'Envoy 智能包裹柜：24 小时自助取件'), metric: T('24/7 self-service pickup', '全天候自助取件'),
      summary: T('Customers pick up parcels on their own with a code, even after the depot closes.', '顾客凭取件码随时自助开柜，快递站打烊后也能取件。'),
      problemLabel: T('The problem', '痛点'), problem: T('Customers could only pick up parcels during business hours, creating evening queues and missed pickups.', '顾客只能在营业时间内取件，下班高峰期容易排队，晚到就只能白跑一趟。'),
      built: T('A 24/7 smart locker system pairing a React, Express.js and MySQL web app with ESP32-controlled smart locks for real-time door access.', '一套 24 小时自助智能包裹柜系统：员工和顾客通过 Web 端（React、Express.js、MySQL）完成扫码入库与取件，柜门由 ESP32 微控制器实时控制开锁。'),
      results: [{ n: '24/7', l: T('self-service pickup', '全天候自助取件') }, { n: '$10K', l: T('projected annual revenue per site', '单站点预计年收入') }],
      stack: ['React', 'Express.js', 'MySQL', 'ESP32', 'Arduino (C++)']
    },
    {
      id: 'myec', seg: 'enterprise', tone: 'tint', mono: 'MyEC', img: 'myecHome', client: 'EaseCation', industry: T('Gaming community · 100K+ daily players', '游戏社区 · 日活 10 万+'), year: T('2024 – now', '2024 – 至今'),
      title: T('MyEC: a player service center for 100K+ daily players', 'MyEC：服务日活 10 万+ 玩家的售后与工单中心'), metric: T('190K+ tickets handled', '累计处理 19 万+ 工单'),
      summary: T('Response rate jumped from 25% to 100%, with 35% of tickets resolved automatically in under a minute.', '回复率从 25% 提升至 100%，35% 的工单由 AI 在 1 分钟内自动解决。'),
      problemLabel: T('The problem', '痛点'), problem: T('Only 25% of player support requests were getting a timely response.', '玩家提交的咨询与售后请求，过去只有 25% 能得到及时回复。'),
      built: T('MyEC, a serverless player portal combining support tickets, feedback and account tools. It plugs into game platform APIs and uses AI autoresponders to handle common questions immediately.', '采用 Serverless 架构打造 MyEC 玩家服务中心，整合工单、反馈与账号工具，直接对接游戏平台接口，并引入 AI 自动回复处理高频问题。'),
      results: [{ n: '190K+', l: T('tickets handled', '累计处理工单') }, { n: '25% → 100%', l: T('response rate', '玩家回复率') }, { n: '35%', l: T('resolved within a minute', '1 分钟内自动解决') }, { n: '99.99%', l: T('uptime', '系统可用性') }],
      stack: ['React', 'Express.js', 'MySQL', 'Serverless', 'AI'], link: { l: 'easecation.net', h: 'https://www.easecation.net/' }
    },
    {
      id: 'oa', seg: 'enterprise', tone: 'warm', mono: 'HR', client: 'EaseCation', industry: T('Gaming community · ~200 staff', '游戏社区 · 约 200 人团队'), year: T('2021 – now', '2021 – 至今'),
      title: T('HR Center: approvals in hours, not days', '人事中心：内部审批从几天压缩到几小时'), metric: T('90% of approvals automated', '90% 审批自动流转'),
      summary: T('One internal workspace for applications, approvals, payroll and finance.', '一套内部系统统一管好申请、审批、薪资与财务报销。'),
      problemLabel: T('The problem', '痛点'), problem: T('Approvals and finance requests were buried in chat threads, taking 2–3 days per review.', '审批和财务申请全靠群聊来回确认，每次审核动辄 2–3 天，还难以留痕。'),
      built: T('An internal automation system combining CRM, payroll and financial workflows, where rule-based routing handles most routine approvals automatically.', '自研整合客户管理、薪资核算与财务模块的办公自动化系统，绝大多数常规申请按规则自动流转。'),
      results: [{ n: '90%', l: T('approvals automated', '审批自动化比例') }, { n: '70%', l: T('finance tasks automated', '财务事务自动化比例') }, { n: '< 24 h', l: T('turnaround, down from 2–3 days', '平均审核耗时（原 2–3 天）') }],
      stack: ['CRM', T('Payroll', '薪资'), T('Finance', '财务'), T('Workflow', '流程自动化')], link: { l: 'easecation.net', h: 'https://www.easecation.net/' }
    },
    {
      id: 'iam', seg: 'enterprise', tone: 'tint', mono: 'IAM', client: 'EaseCation', industry: T('Gaming community · 10 internal apps', '游戏社区 · 10 个内部应用'), year: T('2023 – now', '2023 – 至今'),
      title: T('One unified sign-in for 10 internal apps', '10 个内部应用，一套统一登录'), metric: T('−95% password resets', '密码重置请求 −95%'),
      summary: T('Single sign-on, passkeys and role-based access across every internal tool.', '所有内部工具共用单点登录、Passkey 与角色权限管理。'),
      problemLabel: T('The problem', '痛点'), problem: T('Staff had separate accounts for every internal tool, and password resets were the single most frequent IT request.', '每个内部工具都要单独注册账号，忘密码、重置账号成了最频繁的内部求助。'),
      built: T('An enterprise OAuth 2.0 identity system covering 10 apps: single sign-on, TOTP and Passkey MFA, multi-tenancy, and GitHub / Google sign-in.', '基于 OAuth 2.0 搭建统一身份平台，覆盖 10 个应用，支持单点登录、TOTP / Passkey 多因素认证、多租户及 GitHub / Google 登录。'),
      results: [{ n: '200+', l: T('users on one account', '名成员一账号通行') }, { n: '−95%', l: T('password resets', '密码重置请求降幅') }, { n: '−80%', l: T('onboarding time', '新成员入职耗时降幅') }],
      stack: ['OAuth 2.0', 'PostgreSQL', 'Redis', 'React', 'Express.js']
    },
    {
      id: 'creator', seg: 'other', tone: 'warm', mono: 'UGC', client: T('Supported by Genshin Impact (HoYoverse)', '获原神（HoYoverse）官方支持'), industry: T('Games · Student competition', '游戏 · 高校创作者赛事'), year: T('May 2026', '2026.05'),
      title: T('Genshin Impact North America Creator Challenge', '原神北美创作者挑战赛'), metric: T('100 participants', '100 名参赛选手'),
      summary: T('A creator competition for students across North America, run end to end.', '面向北美高校学生的创作者赛事，从官网搭建到社区运营全流程负责。'),
      problemLabel: T('Background', '项目背景'), problem: T('Following the launch of Genshin Impact’s Miliastra Wonderland UGC tools, we organized a creator competition for university students and recent graduates across North America.', '原神「千星奇域」UGC 功能上线后，面向北美在校大学生与应届毕业生策划并落地了一场创作者挑战赛。'),
      built: T('Full end-to-end delivery: competition website, registration, submission portal, Discord community, campus outreach and participant support.', '全流程自主落地：赛事官网、报名与作品提交平台、Discord 社区运营、校园推广及选手全程答疑。'),
      results: [{ n: '100', l: T('participants', '名参赛选手') }, { n: T('End to end', '全流程'), l: T('website to community ops', '从网站开发到社区运营') }],
      stack: ['Web', 'Discord', 'UGC'], link: { l: 'creator.junxuanb.com', h: 'https://creator.junxuanb.com/' }
    },
    {
      id: 'ue5', seg: 'other', tone: 'tint', mono: 'UE5', client: T('In collaboration with HoYoverse', '与 HoYoverse 合作'), industry: T('Games · Content production', '游戏 · 内容制作'), year: '2024 – 2025',
      title: T('Genshin Impact content in Unreal Engine 5', '原神 Unreal Engine 5 内容制作'), metric: T('$80K CAD in 5 months', '5 个月交付 8 万加元'),
      summary: T('A trained university student team delivering Unreal Engine 5 game content on contract.', '从零培训大学生团队，按合同高质量交付 UE5 游戏内容。'),
      problemLabel: T('Background', '项目背景'), problem: T('Contract content production for Genshin Impact using Unreal Engine 5.', '使用 Unreal Engine 5 为原神制作高质量游戏内容并按期交付。'),
      built: T('We recruited and trained a team of 10 university students, established a UE5 production workflow and managed quality across every milestone. For most students, it was their first professional role.', '招募并培训 10 名大学生，建立标准化 UE5 制作与验收流程。对多数同学而言，这也是他们的第一份专业工作。'),
      results: [{ n: '$80K', l: T('CAD delivered in 5 months', '加元合同（成立前 5 个月）') }, { n: '10', l: T('university students trained', '名大学生完成培训') }],
      stack: ['Unreal Engine 5', T('Team training', '团队培训')]
    }
  ];

  const qCost = {
    q: T('How much does it cost?', '怎么收费？'),
    a: T(
      'For everyday small-business tools, you can subscribe directly to HalfBiz starting at US$10/month (annual) with 0% commission. For custom software, we provide a fixed quote after a free 30-minute consultation.',
      '如果是标准化的小生意需求，可以直接订阅 HalfBiz（年付折合 US$10/月起，0% 抽成）；需要定制开发的话，30 分钟免费沟通后我们会给出明确的固定报价。'
    )
  };
  const qCode = {
    q: T('Who owns the code?', '定制项目的代码归谁所有？'),
    a: T('You do. Once a custom project is paid in full, the source code and your data belong entirely to you.', '归你所有。定制项目结清尾款后，全部源码与业务数据都属于你。')
  };
  const qExisting = {
    q: T('Can you integrate with our existing tools?', '能和我们现有的系统对接吗？'),
    a: T('Yes — including Microsoft 365, Google Workspace and most platforms that offer an API.', '可以，包括 Microsoft 365、Google Workspace，以及绝大多数提供 API 的业务系统。')
  };
  const qWhere = {
    q: T('Where are your clients based?', '你们服务哪些地区的客户？'),
    a: T('Anywhere. We are based in the Greater Toronto Area and work remotely with clients across time zones.', '不限地区。我们位于加拿大多伦多地区，可远程服务全球客户并配合不同时区。')
  };
  const qChinese = {
    q: T('Can we work together in Chinese?', '可以用中文沟通吗？'),
    a: T('Yes. We work fluently in both English and Mandarin.', '完全可以，中英文沟通都顺畅。')
  };

  const views: Record<BizView, ViewContent> = {
    home: {
      meta: {
        title: T(`${brand} · HalfBiz & Custom Business Software`, `${brand} · HalfBiz 与定制业务系统`),
        description: T(
          `${brand} builds HalfBiz (flat-rate, 0%-commission tools for small businesses and small teams) and custom internal systems, portals and automation for growing companies.`,
          `${brand} 打造面向小生意和小团队的 0% 抽成工具平台 HalfBiz，同时也为成长型企业和商家提供内部管理系统与流程自动化定制开发。`
        )
      },
      chip: T(`${brand} · Serving clients worldwide`, `${brand} · 服务全球客户`),
      h1a: T('From a corner shop to a 200-person team, ', '无论街角小店，还是两百人团队，'), h1b: T('software that fits.', '都有合用的系统。'),
      intro: T(
        'We build the software businesses rely on every day — from HalfBiz, our flat-rate 0%-commission platform for small businesses, to custom internal tools and automation for growing teams.',
        '我们专注打造日常经营真正用得上的软件：既有面向小生意和小团队、0% 抽成的 HalfBiz 平台，也为成长型企业和商家量身定制内部系统与流程自动化。'
      ),
      cta2: { label: T('See what we do', '看看我们做什么'), href: '#segments' },
      segments: {
        h: T('Who we work with', '我们服务谁'), p: T('Choose the track closest to your needs.', '按你的业务场景，直接查看对应方案。'),
        items: [
          {
            view: 'small', href: bizPath(lang, 'small'), tone: 'warm', icon: icons.store, kicker: T('Small business', '小生意与小团队'),
            h: T('Big-company tools, small-business pricing', '小生意，也能用上大公司的工具'),
            p: T('Start right away with HalfBiz (0% commission, flat monthly fee), or commission custom software and smart hardware built for your shop.', '可以直接订阅 HalfBiz（固定月费、0% 抽成），也可以按你的实际经营流程定制专属系统或智能硬件。'),
            items: [T('HalfBiz: Pay, Ticket, Loyalty, Page & Form', 'HalfBiz：收款、售票、会员、主页与表单'), T('24/7 smart parcel pickup & lockers', '24 小时自助包裹柜与硬件接入'), T('Custom workflows for shops & studios', '面向小店与工作室的轻量定制')],
            go: T('Explore small business', '了解小生意方案')
          },
          {
            view: 'enterprise', href: bizPath(lang, 'enterprise'), tone: 'tint', icon: icons.layout, kicker: T('Enterprise', '企业与成长型团队'),
            h: T('Internal systems for growing teams', '当表格和群聊不再够用'),
            p: T('Approvals, HR, customer portals, AI ticket automation and unified sign-in — proven daily at 100K+ daily active user scale.', '审批、人事、售后工单、AI 自动化与统一登录——经过日活 10 万+ 社区长期实战验证的工程标准。'),
            items: [T('Internal tools & approval workflows', '内部管理系统与审批流'), T('Customer portals & AI automation', '客户服务中心与 AI 自动化'), T('Single sign-on & access control', '统一登录与权限管理')],
            go: T('Explore enterprise', '了解企业方案')
          },
          {
            view: 'other', href: bizPath(lang, 'other'), tone: 'soft', icon: icons.star, kicker: T('Other work', '其他业务'),
            h: T('Game content & creator events', '游戏内容与创作者赛事'),
            p: T('Unreal Engine 5 UGC production and end-to-end creator competitions, including collaborations with HoYoverse on Genshin Impact.', '游戏 UGC 内容制作与创作者赛事全流程落地，包括与 HoYoverse 合作的原神项目。'),
            items: [T('Unreal Engine 5 content production', 'Unreal Engine 5 内容制作'), T('Creator competitions & community ops', '创作者赛事与社区运营'), T('University student team training', '高校学生团队招募与培训')],
            go: T('Explore other work', '了解其他业务')
          }
        ]
      },
      stats: [
        { num: '0%', label: T('commission on HalfBiz', 'HalfBiz 收款与售票抽成') },
        { num: '6', label: T('live tools in one HalfBiz account', '款 HalfBiz 已上线工具') },
        { num: '190K+', label: T('support tickets handled', '累计处理工单') },
        { num: '9+', label: T('years running real operations', '年一线经营与开发经验') }
      ],
      why: {
        h: T('Why work with us', '为什么选择我们'),
        items: [
          { n: '01', h: T('We’ve run a business ourselves', '我们自己管过生意'), p: T('Our founder has spent 9+ years leading a 200-person organization across finance, HR, tax and operations. We build software around what actually saves time and money.', '创始人有 9 年以上经营经验，带过约 200 人团队，亲手管过财务、人事、税务与运营。我们很清楚一套系统真正该帮你省下什么。') },
          { n: '02', h: T('Right-sized, never bloated', '不做冗余，只做合用的'), p: T('A neighborhood shop doesn’t need enterprise bloat, and a growing company can’t run on spreadsheets forever. You get exactly what your team will use.', '小店用不上臃肿的大企业套件，成长中的团队也不能永远靠表格硬撑。我们只做你每天真正用得上的功能。') },
          { n: '03', h: T('Talk straight to the engineer', '直接对话开发者'), p: T('You work directly with the person designing and building your system — no layers of account managers. Fluent in English and Mandarin.', '对接你的就是亲手写代码的人，没有层层传话的客户经理，中英文沟通都顺畅。') }
        ]
      },
      steps: true,
      faq: [
        { q: T('I run a small shop on a tight budget. Is this for me?', '小店预算有限，适合找你们吗？'), a: T('Yes. Most small shops and clubs can start right away with HalfBiz at US$10/month (0% commission). If you need something custom, we start small with your biggest bottleneck first.', '非常适合。大多数小店和社团可以直接用 HalfBiz（年付折合 US$10/月起，0% 抽成）；如果需要定制，也会先从最省时间的核心环节做起，控制首期投入。') },
        qCost, qCode, qExisting, qWhere, qChinese
      ],
      about: true,
      contactH: T('Tell us what’s slowing your business down.', '聊聊是什么在拖慢你的生意。'),
      contactP: T('Share a few lines about what you’re running. We’ll reply within 2 business days.', '简单介绍一下你的业务和痛点，我们会在 2 个工作日内回复。')
    },

    small: {
      meta: {
        title: T(`Small business tools & systems · ${brand}`, `小生意工具与系统 · ${brand}`),
        description: T(
          'HalfBiz (flat-rate, 0%-commission payments, ticketing, loyalty, websites and forms) plus custom software and smart hardware for small businesses and small teams.',
          '面向小生意和小团队的 0% 抽成工具平台 HalfBiz（收款、售票、会员、主页、表单），以及快递站、餐馆、工作室专属定制系统。'
        )
      },
      chip: T('For small businesses & small teams', '小生意与小团队'),
      h1a: T('Big-company tools, ', '小生意，'), h1b: T('small-business pricing.', '也能用上大公司的工具。'),
      intro: T(
        'Whether you run a home kitchen, dessert shop, parcel depot, studio or student club — use HalfBiz out of the box with 0% commission, or let us build a custom system around your workflow.',
        '无论你经营餐馆、甜品店、私厨、快递站、工作室还是学生社团——可以直接订阅开箱即用的 HalfBiz（固定月费、0% 抽成），也可以按你的实际流程定制专属系统。'
      ),
      cta2: { label: T('Visit HalfBiz', '访问 HalfBiz'), href: T('https://halfbiz.com/', 'https://halfbiz.com/zh/') },
      workFirst: true,
      work: { h: T('What we’ve built', '代表产品与案例'), featuredIds: ['halfbiz', 'envoy'], restIds: [] },
      services: {
        h: T('What your business can run on', '能帮你解决哪些日常经营问题'),
        p: T('Many of these are ready today inside HalfBiz; anything specialized can be custom-built for you.', '其中大部分能力已在 HalfBiz 上线，开箱即用；特殊场景或硬件对接也可以为你单独定制。'),
        items: [
          { icon: icons.cart, h: T('0%-commission payments', '0% 抽成收款'), p: T('Automatic Interac e-Transfer confirmation, WeChat Pay & Alipay statement import, and hosted checkout pages. Every dollar goes straight to your account.', '支持 Interac e-Transfer 全自动确认、微信/支付宝账单批量导入与公开收银页，收到的每一分钱直接进你自己的账户。'), caseId: 'halfbiz' },
          { icon: icons.ticket, h: T('Event ticketing & check-in', '活动售票与验票'), p: T('Multi-tier tickets, waitlists, unlock codes, four check-in methods and Apple Wallet passes — with 0% commission.', '多档票价、候补预约、解锁码、四种验票方式与 Apple Wallet 电子票，同样 0% 抽成。'), caseId: 'halfbiz' },
          { icon: icons.card, h: T('Membership & loyalty', '会员、积分与储值'), p: T('Points, stored-value top-up bonuses, tiers, birthday rewards, coupons and Apple Wallet membership cards.', '消费积分、预充值加赠、会员等级、生日奖励、优惠券与 Apple Wallet 会员卡，把过客变成回头客。'), caseId: 'halfbiz' },
          { icon: icons.layout, h: T('Brand websites & forms', '品牌主页与表单收集'), p: T('Fast, multilingual brand sites on your own domain, paired with registration, survey and order forms.', '支持自有域名与多语言的品牌官网，搭配报名、问卷、文件上传与条件跳题表单。'), caseId: 'halfbiz' },
          { icon: icons.box, h: T('24/7 parcel intake & pickup', '24 小时包裹入库与取件'), p: T('Scan parcels in, notify customers automatically and let them collect with a code even after closing.', '包裹扫码入库、自动通知顾客，凭取件码全天候自助取件，打烊也能照常服务。'), caseId: 'envoy' },
          { icon: icons.cpu, h: T('Custom hardware & software', '定制系统与智能硬件'), p: T('Need smart locks, kiosks or a workflow unique to your shop? We design and build it end to end.', '需要接入智能锁、自助机或贴合门店的专属流程？我们提供从软硬件开发到部署培训的全流程定制。'), caseId: 'envoy' }
        ]
      },
      steps: true,
      faq: [
        { q: T('Should I use HalfBiz or build something custom?', '我该直接用 HalfBiz，还是做定制开发？'), a: T('If you need payments, ticketing, loyalty, a website or forms, HalfBiz is ready today from US$10/month with a free first month. Choose custom development when you have specialized workflows or hardware like smart lockers.', '如果你的需求是收款、售票、会员、主页或表单，直接用 HalfBiz 最划算（首月免费试用，年付 US$10/月起）；如果涉及特殊业务流程或智能硬件对接，我们再为你做定制开发。') },
        { q: T('I’m not technical. Will it be hard to set up?', '我不懂技术，能顺利上手吗？'), a: T('Not at all. Tell us how your shop runs day to day — we handle setup and walk you and your staff through everything.', '完全不用担心。你只需要聊聊平时是怎么运转的，配置和上线由我们负责，也会手把手带团队上手。') },
        { q: T('Do I need to buy new equipment?', '需要额外买新设备吗？'), a: T('Usually no. Everything runs on the phones, tablets or computers you already own. If hardware like smart locks is required, we’ll lay out the cost up front.', '通常不需要，现有的手机、平板或电脑打开浏览器就能用。如果涉及智能锁等硬件，我们会在方案阶段提前写明成本。') },
        qCode, qChinese
      ],
      contactH: T('Tell us what takes the most time in your shop.', '聊聊店里现在最费时的是哪件事。'),
      contactP: T('A few lines is plenty — we’ll point you to HalfBiz or a custom plan within 2 business days.', '简单说说你的生意和想法，我们会在 2 个工作日内回复，帮你判断直接用 HalfBiz 还是定制更合适。')
    },

    enterprise: {
      meta: {
        title: T(`Enterprise systems · ${brand}`, `企业系统定制 · ${brand}`),
        description: T(
          'Internal tools, customer service platforms, AI workflow automation and single sign-on for companies and growing teams.',
          '为企业和成长型团队定制内部管理系统、客户服务平台、AI 流程自动化与统一身份登录。'
        )
      },
      chip: T('For companies & growing teams', '企业与成长型团队'),
      h1a: T('Business software for teams that have ', '当表格和群聊已经不够用，'), h1b: T('outgrown spreadsheets.', '是时候拥有一套自己的系统。'),
      intro: T('We design and build reliable internal tools, customer platforms and AI workflow automation tailored to how your team actually operates.', '我们为企业和成长型团队量身打造内部管理系统、客户服务平台与 AI 流程自动化，让协作有迹可循。'),
      cta2: { label: T('See our work', '查看案例'), href: '#work' },
      panel: {
        kicker: T('Proven in production', '真实业务验证'),
        h: T('Our founder built and runs the core systems behind a 100K+ daily active player community.', '支撑日活 10 万+ 玩家社区的核心系统，都由我们亲手打造并长期运维。'),
        p: T('Single sign-on, player support and internal approvals at EaseCation all run on software we wrote. We bring that same engineering rigor to your business.', 'EaseCation 的统一登录、玩家服务中心与内部审批系统全部自研并日均稳定运行。我们也用同样的工程标准，为你的团队落地业务系统。'),
        systems: [
          { id: 'iam', icon: icons.key, name: 'IAM', what: T('Single sign-on for internal apps', '内部应用统一登录'), metric: T('10 apps', '10 个应用') },
          { id: 'myec', icon: icons.ticket, name: 'MyEC', what: T('Player service & AI ticketing', '玩家服务与 AI 工单'), metric: '190K+' },
          { id: 'oa', icon: icons.users, name: 'HR Center', what: T('Approvals, HR & finance', '审批、人事与财务'), metric: '90%' }
        ]
      },
      stats: [
        { num: '90%', label: T('approvals automated', '审批自动化比例') },
        { num: '190K+', label: T('support tickets handled', '累计处理工单') },
        { num: '−95%', label: T('password reset requests', '密码重置请求降幅') },
        { num: '~200', label: T('staff using these systems', '名成员日常使用') }
      ],
      services: {
        h: T('What we build', '我们能为你做什么'), p: T('Practical web applications that your staff and customers rely on every day.', '贴合团队实际流程的企业 Web 应用，不做花架子。'),
        items: [
          { icon: icons.layout, h: T('Internal tools', '内部管理系统'), p: T('Bring approvals, HR, payroll, finance and CRM into one clean workspace instead of scattered emails and spreadsheets.', '把审批、人事、薪资、财务和客户管理整合到一个清晰后台，告别群聊和表格。'), caseId: 'oa' },
          { icon: icons.ticket, h: T('Customer service platforms', '客户服务与工单平台'), p: T('Customer portals, support tickets, feedback and self-service account tools built for high volume.', '支持高并发的客户门户、售后工单、意见反馈与自助账号工具。'), caseId: 'myec' },
          { icon: icons.zap, h: T('Workflow & AI automation', '流程与 AI 自动化'), p: T('Document extraction, ticket routing, AI autoresponders and Microsoft 365 / Power Automate pipelines.', '智能文档提取、工单自动分类、AI 自动回复，以及 Microsoft 365 / Power Automate 自动化管线。'), caseId: '' },
          { icon: icons.key, h: T('Unified login & access', '统一账号与权限'), p: T('Single sign-on, TOTP / Passkey MFA and role-based access control across all internal apps.', '所有内部系统共用一个账号，支持 TOTP / Passkey 多因素认证与细粒度角色授权。'), caseId: 'iam' },
          { icon: icons.link, h: T('System integrations', '现有系统对接'), p: T('Connect the tools you already rely on — Microsoft 365, Google Workspace and third-party APIs.', '无缝对接 Microsoft 365、Google Workspace 及各类提供 API 的第三方工具。'), caseId: '' },
          { icon: icons.server, h: T('Hosting & ongoing care', '托管与持续运维'), p: T('We stay on after launch with updates, automated backups and uptime monitoring.', '上线后提供可选的长期运维：版本迭代、自动备份与可用性监控。'), caseId: '' }
        ]
      },
      work: { h: T('Case studies', '代表案例'), featuredIds: ['myec', 'oa'], restIds: ['iam'] },
      steps: true,
      faq: [qCost, qCode, qExisting, qWhere, qChinese],
      contactH: T('Tell us what’s slowing your team down.', '聊聊是什么在拖慢你的团队。'),
      contactP: T('Share a few lines about your team and workflow. We’ll reply within 2 business days.', '简单介绍一下你的团队和业务痛点，我们会在 2 个工作日内回复。')
    },

    other: {
      meta: {
        title: T(`Game content & creator events · ${brand}`, `游戏内容与创作者赛事 · ${brand}`),
        description: T(
          'Unreal Engine 5 game UGC production and end-to-end creator competitions, including work with HoYoverse on Genshin Impact.',
          'Unreal Engine 5 游戏 UGC 内容制作与创作者赛事全流程落地，包括与 HoYoverse 合作的原神项目。'
        )
      },
      chip: T('Other work', '其他业务'),
      h1a: T('Game content, ', '游戏内容、'), h1b: T('creator competitions & events.', '创作者赛事与社区活动。'),
      intro: T('Beyond business software, we produce game UGC content and run end-to-end creator competitions — including collaborations with HoYoverse on Genshin Impact.', '在软件开发之外，我们也承接游戏 UGC 内容制作与创作者赛事策划执行，包括与 HoYoverse 合作的原神项目。'),
      cta2: { label: T('See our work', '查看案例'), href: '#work' },
      stats: [
        { num: '$80K', label: T('CAD delivered in 5 months', '加元合同（5 个月交付）') },
        { num: '100', label: T('Creator Challenge participants', '名挑战赛参赛选手') },
        { num: '10', label: T('university students trained', '名大学生完成培训') }
      ],
      workFirst: true,
      work: { h: T('Case studies', '代表案例'), featuredIds: ['creator', 'ue5'], restIds: [] },
      services: {
        h: T('What we do', '服务内容'), p: T('Content production, event operations and trained student teams.', '从内容制作到赛事落地，一站式交付。'),
        items: [
          { icon: icons.star, h: T('Game UGC content', '游戏 UGC 内容制作'), p: T('Custom game content produced in Unreal Engine 5 and delivered on schedule.', '使用 Unreal Engine 5 制作高质量游戏内容，按里程碑准时交付。'), caseId: 'ue5' },
          { icon: icons.flag, h: T('Creator competitions', '创作者赛事全流程'), p: T('Competition website, registration, submission portal, Discord community and participant support.', '覆盖赛事官网、报名提交系统、Discord 社区运营与选手全程支持。'), caseId: 'creator' },
          { icon: icons.users, h: T('Student teams & training', '高校团队组建与培训'), p: T('We recruit and train university student creators and manage delivery quality end to end.', '招募并培训高校创作者团队，全程把控制作规范与交付质量。'), caseId: 'ue5' }
        ]
      },
      contactH: T('Have a game or creator project in mind?', '有游戏内容或赛事活动方面的想法？'),
      contactP: T('Tell us briefly what you’re planning. We’ll reply within 2 business days.', '简单聊聊你的构想，我们会在 2 个工作日内回复。')
    }
  };

  return {
    ui: {
      highlights: T('Highlights', '关键数据'), example: T('Example', '参考案例'), clickCase: T('Click any case for the problem, solution and results.', '点击卡片查看痛点、方案与成果。'),
      close: T('Close', '关闭'), built: T('What we built', '落地方式'), results: T('Results', '项目成果'), stack: T('Stack', '技术栈'), similar: T('Discuss a similar project', '咨询类似方案'),
      orEmail: T('Prefer email?', '也可以直接发邮件'), privacy: T('Privacy notice', '隐私声明'), founder: T('About the founder', '创始人主页'),
      subnav: T('Business sections', '业务板块'), cta1: T('Start a conversation', '聊聊你的需求')
    },
    cases,
    views,
    shared: {
      procH: T('How we work', '合作流程'),
      steps: [
        { h: T('Free consultation', '免费沟通'), p: T('30 minutes to understand your workflow and goals.', '30 分钟梳理你的实际流程与核心目标。') },
        { h: T('Scope & fixed quote', '方案与报价'), p: T('A clear written scope with a fixed price and timeline.', '给出清晰的书面方案，写明固定报价与排期。') },
        { h: T('Iterative build', '分阶段开发'), p: T('Short cycles with working demos you can test along the way.', '小步快跑，每个阶段都能直接打开试用。') },
        { h: T('Launch & handover', '上线与培训'), p: T('We handle deployment and train you and your team.', '负责生产环境部署，并带团队顺利上手。') },
        { h: T('Ongoing support', '持续维护'), p: T('Optional monthly maintenance and updates after launch.', '上线后可按需选择按月运维与功能迭代。') }
      ],
      faqH: T('Questions', '常见问题'),
      aboutH: T('About the company', '关于公司'),
      about1: T(`${brand} is a software company based in the Greater Toronto Area, founded in September 2024 and incorporated in Ontario in November 2024.`, `${brand} 是一家位于加拿大多伦多地区的软件公司，2024 年 9 月创立，同年 11 月在安大略省正式注册。`),
      about2: T(
        'Our founder, Junxuan Bao, has spent over 9 years building and operating online platforms — from EaseCation’s player service center, HR platform and unified sign-in to HalfBiz, our flat-rate business suite for small businesses. He also works as a full-stack engineer and studies Honours Computer Science at McMaster University.',
        '创始人鲍俊轩拥有 9 年以上线上平台开发与企业经营经验。从 EaseCation 的玩家服务中心、人事系统、统一身份平台，到面向小生意的 0% 抽成工具套件 HalfBiz，均由他亲手设计与开发。同时他也是全栈工程师，就读于麦克马斯特大学计算机科学荣誉学位。'
      ),
      founderAlt: T('Portrait of Junxuan Bao', '鲍俊轩的职业照'), founderName: T('Junxuan Bao, Founder', '鲍俊轩 · 创始人'), founderLink: T('Personal site', '查看个人主页'),
      facts: [
        { k: T('Legal name', '公司全称'), v: 'JUNXUAN BAO SOLUTIONS INC.' },
        { k: T('Incorporated', '注册地'), v: T('Ontario, November 2024', '加拿大安大略省（2024 年 11 月）') },
        { k: T('Flagship product', '自研产品'), v: 'HalfBiz (halfbiz.com)', href: T('https://halfbiz.com/', 'https://halfbiz.com/zh/') },
        { k: T('Based in', '所在地'), v: T('Greater Toronto Area, Canada', '加拿大 · 大多伦多地区') },
        { k: T('Clients', '服务范围'), v: T('Worldwide, remote', '全球远程协作') },
        { k: T('Contact', '联系邮箱'), v: 'Junxuan.Bao@Gmail.com' }
      ]
    },
    form: {
      name: T('Name', '姓名'), email: T('Email', '邮箱'), company: T('Business or organization', '公司、店铺或组织名称'), optional: T('(optional)', '（选填）'),
      need: T('What are you looking for?', '你关注的方向'),
      needs: [T('HalfBiz / shop system', 'HalfBiz / 小生意系统'), T('Internal tool', '企业内部系统'), T('Customer platform', '客户服务平台'), T('Workflow automation', '流程与 AI 自动化'), T('Games & events', '游戏内容与赛事'), T('Not sure yet', '还不确定')],
      msg: T('What problem are you trying to solve?', '目前想解决什么问题？'), msgPh: T('For example: 0%-commission ticketing for our club, or moving team approvals out of chat.', '例如：想给店里做一套 0% 抽成的会员积分，或者把现在靠群聊走的审批搬到线上。'),
      budget: T('Budget', '预算范围'), timeline: T('Timeline', '期望周期'),
      times: [T('As soon as possible', '尽快启动'), T('1–3 months', '1–3 个月'), T('Flexible', '时间灵活')],
      send: T('Send', '发送咨询'), sending: T('Sending…', '发送中…'),
      sent: T('Message sent. We’ll get back to you within 2 business days.', '留言已收到，我们会在 2 个工作日内与你联系。'),
      failed: T('Could not send your message. Email Junxuan.Bao@Gmail.com instead.', '发送失败，请直接发邮件至 Junxuan.Bao@Gmail.com。'),
      privacy: T('Your details are only used to reply to you. See our privacy notice.', '你的信息仅用于回复本次咨询，详见隐私声明。'),
      subject: T('New project inquiry', '新的项目咨询'),
      emailUs: T('Email us', '发送邮件'),
      include: T('To help us reply faster, feel free to include:', '想更快拿到建议，可以在邮件里简单写明：'),
      includeItems: [T('Your business or organization and what it does', '你的公司、店铺或组织及主营业务'), T('The problem you want to solve', '目前最想解决的问题'), T('Your target timeline and rough budget (if any)', '期望周期及大致预算（如有）')]
    }
  };
}
