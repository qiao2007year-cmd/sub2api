export default {
  batchImageGuide: {
    title: '图片批量生成',
    description: '一次提交多条提示词，任务完成后可统一下载图片结果'
  },
  // Home Page
  home: {
    viewOnGithub: '在 GitHub 上查看',
    viewDocs: '查看文档',
    docs: '文档',
    switchToLight: '切换到浅色模式',
    switchToDark: '切换到深色模式',
    dashboard: '控制台',
    login: '登录',
    getStarted: '立即开始',
    goToDashboard: '进入控制台',
    // 新增：面向用户的价值主张
    heroSubtitle: '一个密钥，畅用多个 AI 模型',
    heroDescription: '无需管理多个订阅账号，一站式接入 Claude、GPT、Gemini 等主流 AI 服务',
    // 沉浸式粒子首页
    immersion: {
      tagline: '一站式 AI 网关',
      supportedModels: '支持的模型',
      exploreModels: '探索模型',
      slogans: {
        s1a: '一个密钥',
        s1b: '，直连',
        s1c: '万千模型',
        s1d: '。',
        s2a: '更高',
        s2b: '质量',
        s2c: '，更低',
        s2d: '价格',
        s2e: '。',
        s3a: '多账号',
        s3b: '智能调度',
        s3c: '，自动切换，',
        s3d: '稳定可靠',
        s3e: '。',
        s4a: '订阅转 ',
        s4b: 'API',
        s4c: '，',
        s4d: '按量计费',
        s4e: '。'
      }
    },
    tags: {
      subscriptionToApi: '订阅转 API',
      stickySession: '会话保持',
      realtimeBilling: '按量计费'
    },
    // 用户痛点区块
    painPoints: {
      title: '你是否也遇到这些问题？',
      items: {
        expensive: {
          title: '订阅费用高',
          desc: '每个 AI 服务都要单独订阅，每月支出越来越多'
        },
        complex: {
          title: '多账号难管理',
          desc: '不同平台的账号、密钥分散各处，管理起来很麻烦'
        },
        unstable: {
          title: '服务不稳定',
          desc: '单一账号容易触发限制，影响正常使用'
        },
        noControl: {
          title: '用量无法控制',
          desc: '不知道钱花在哪了，也无法限制团队成员的使用'
        }
      }
    },
    // 解决方案区块
    solutions: {
      title: '我们帮你解决',
      subtitle: '简单三步，开始省心使用 AI'
    },
    features: {
      unifiedGateway: '一键接入',
      unifiedGatewayDesc: '获取一个 API 密钥，即可调用所有已接入的 AI 模型，无需分别申请。',
      multiAccount: '稳定可靠',
      multiAccountDesc: '智能调度多个上游账号，自动切换和负载均衡，告别频繁报错。',
      balanceQuota: '用多少付多少',
      balanceQuotaDesc: '按实际使用量计费，支持设置配额上限，团队用量一目了然。'
    },
    // 优势对比
    comparison: {
      title: '为什么选择我们？',
      headers: {
        feature: '对比项',
        official: '官方订阅',
        us: '本平台'
      },
      items: {
        pricing: {
          feature: '付费方式',
          official: '固定月费，用不完也付',
          us: '按量付费，用多少付多少'
        },
        models: {
          feature: '模型选择',
          official: '单一服务商',
          us: '多模型随意切换'
        },
        management: {
          feature: '账号管理',
          official: '每个服务单独管理',
          us: '统一密钥，一站管理'
        },
        stability: {
          feature: '服务稳定性',
          official: '单账号易触发限制',
          us: '多账号池，自动切换'
        },
        control: {
          feature: '用量控制',
          official: '无法限制',
          us: '可设配额、查明细'
        }
      }
    },
    providers: {
      title: '已支持的 AI 模型',
      description: '一个 API，多种选择',
      supported: '已支持',
      soon: '即将推出',
      claude: 'Claude',
      gemini: 'Gemini',
      antigravity: 'Antigravity',
      more: '更多'
    },
    // CTA 区块
    cta: {
      title: '准备好开始了吗？',
      description: '注册即可获得免费试用额度，体验一站式 AI 服务',
      button: '免费注册'
    },
    landing: {
      navHome: '首页',
      navPricing: '价格',
      navConsole: '控制台',
      menuOpen: '打开菜单',
      menuClose: '关闭菜单',
      heroTitle: '让 AI 接入变得简单',
      heroSecondaryCta: '配置文档',
      getApiKey: '获取 API 密钥',
      introTitle: '低成本迁移，改一下就能用',
      introPoint1: '官方端点原样保留，路径不加前缀',
      introPoint2: '官方 SDK 直接用，不装插件、不改参数',
      introPoint3: '唯一改动：base_url 与 Key',
      clientSupport: '常用应用支持',
      clientMore: '更多',
      protocolTabsLabel: '官方 SDK 示例',
      sdkLabel: 'SDK',
      sdkFooterLeft: '唯一改动：base_url',
      sdkFooterRight: '其余代码与官方示例一致',
      exampleNote: '展示示例 · 非实时请求',
      protocolFooter: '一个入口 · 多种协议',
      quickstartTitle: '统一接入，只需要三步',
      quickstartStep1Title: '创建 API Key',
      quickstartStep1Description: '登录控制台新建一个 Key，可以按人或按项目分开，各自限额。',
      quickstartStep2Title: '改 Base URL',
      quickstartStep2Description: '把客户端或 SDK 的 base_url 指向同一个地址——三家模型都从这里出，不用再记三套域名。',
      quickstartStep3Title: '发出第一个请求',
      quickstartStep3Description: '请求体和原来完全一样。返回的 usage 与后台账单逐笔对得上。',
      quickstartNote: '示例模型仅作演示，可用模型与当日价格见模型广场。',
      quickstartCopy: '复制',
      quickstartCopied: '已复制',
      advantagesTitle: '更少的接入负担，更清晰的管理',
      features: {
        unified: {
          title: '统一接入',
          description: '一个网关，兼容多种模型协议。减少接口差异，让接入方式保持一致。'
        },
        stable: {
          title: '企业级稳定',
          description: '面向应用与平台的稳定接入基座，让团队专注于业务本身。'
        },
        billing: {
          title: '透明计费',
          description: '清晰呈现请求用量与费用，以更低成本使用模型。价格信息可查。'
        },
        migration: {
          title: '低成本迁移',
          description: '业务代码无需改动，兼容常用客户端与多协议配置。'
        }
      },
      modelsTitle: '企业级稳定，主流模型接入',
      modelSeries: '模型系列',
      modelDesc: '通过统一网关接入，选择适合应用的接口协议。',
      modelTagChat: '对话',
      modelTagText: '文本生成',
      modelDemo: '展示示例 · 待测',
      modelSpeed: '响应速度',
      modelsCta: '查看模型广场',
      pricingTitle: '透明计费，用多少算多少',
      pricingPoint1Title: '按 token 计',
      pricingPoint1Description: '输入、输出、缓存读写分别记录，一次请求一条账。',
      pricingPoint2Title: '不调用不计费',
      pricingPoint2Description: '余额与用量在控制台实时可查，用完再充。',
      pricingPoint3Title: '价格可核对',
      pricingPoint3Description: '每个模型的倍率与官方参考价并排列出，下单前自己算得清。',
      pricingCta: '查看模型广场',
      ctaTitle: '让 AI 能力，回归一部 Codex',
      ctaSmall: '从 A 到 Z 的模型，都在这里。'
    },
    footer: {
      allRightsReserved: '保留所有权利。'
    }
  },

  // Key Usage Query Page
  keyUsage: {
    title: 'API Key 用量查询',
    subtitle: '输入您的 API Key 以查看实时消费金额与使用状态',
    placeholder: 'sk-ant-mirror-xxxxxxxxxxxx',
    query: '查询',
    querying: '查询中...',
    privacyNote: '您的 Key 仅在浏览器本地处理，不会被存储',
    dateRange: '统计范围:',
    dateRangeToday: '今日',
    dateRange7d: '7 天',
    dateRange30d: '30 天',
    dateRange90d: '90 天',
    dateRangeCustom: '自定义',
    apply: '应用',
    used: '已使用',
    detailInfo: '详细信息',
    tokenStats: 'Token 统计',
    dailyDetail: '按日明细',
    modelStats: '模型用量统计',
    // Table headers
    date: '日期',
    model: '模型',
    requests: '请求数',
    inputTokens: '输入 Tokens',
    outputTokens: '输出 Tokens',
    cacheCreationTokens: '缓存创建',
    cacheReadTokens: '缓存读取',
    cacheWriteTokens: '缓存写入',
    totalTokens: '总 Tokens',
    cost: '费用',
    // Status
    quotaMode: 'Key 限额模式',
    walletBalance: '钱包余额',
    // Ring card titles
    totalQuota: '总额度',
    limit5h: '5 小时限额',
    limitDaily: '日限额',
    limit7d: '7 天限额',
    limitWeekly: '周限额',
    limitMonthly: '月限额',
    // Detail rows
    remainingQuota: '剩余额度',
    expiresAt: '过期时间',
    todayExpires: '(今日到期)',
    daysLeft: '({days} 天)',
    usedQuota: '已用额度',
    resetNow: '即将重置',
    subscriptionType: '订阅类型',
    billingType: '计费方式',
    subscriptionExpires: '订阅到期',
    // Usage stat cells
    todayRequests: '今日请求',
    todayInputTokens: '今日输入',
    todayOutputTokens: '今日输出',
    todayTokens: '今日 Tokens',
    todayCacheCreation: '今日缓存创建',
    todayCacheRead: '今日缓存读取',
    todayCost: '今日费用',
    rpmTpm: 'RPM / TPM',
    totalRequests: '累计请求',
    totalInputTokens: '累计输入',
    totalOutputTokens: '累计输出',
    totalTokensLabel: '累计 Tokens',
    totalCacheCreation: '累计缓存创建',
    totalCacheRead: '累计缓存读取',
    totalCost: '累计费用',
    avgDuration: '平均耗时',
    // Messages
    enterApiKey: '请输入 API Key',
    querySuccess: '查询成功',
    queryFailed: '查询失败',
    queryFailedRetry: '查询失败，请稍后重试',
    noDailyUsage: '暂无按日用量数据',
  },

  // Setup Wizard
  setup: {
    title: 'Sub2API 安装向导',
    description: '配置您的 Sub2API 实例',
    database: {
      title: '数据库配置',
      description: '连接到您的 PostgreSQL 数据库',
      host: '主机',
      port: '端口',
      username: '用户名',
      password: '密码',
      databaseName: '数据库名称',
      sslMode: 'SSL 模式',
      passwordPlaceholder: '密码',
      ssl: {
        disable: '禁用',
        require: '要求',
        verifyCa: '验证 CA',
        verifyFull: '完全验证'
      }
    },
    redis: {
      title: 'Redis 配置',
      description: '连接到您的 Redis 服务器',
      host: '主机',
      port: '端口',
      username: '用户名（可选）',
      password: '密码（可选）',
      database: '数据库',
      usernamePlaceholder: '默认用户留空',
      passwordPlaceholder: '密码',
      enableTls: '启用 TLS',
      enableTlsHint: '连接 Redis 时使用 TLS（公共 CA 证书）'
    },
    admin: {
      title: '管理员账户',
      description: '创建您的管理员账户',
      email: '邮箱',
      password: '密码',
      confirmPassword: '确认密码',
      passwordPlaceholder: '至少 8 个字符',
      confirmPasswordPlaceholder: '确认密码',
      passwordMismatch: '密码不匹配'
    },
    ready: {
      title: '准备安装',
      description: '检查您的配置并完成安装',
      database: '数据库',
      redis: 'Redis',
      adminEmail: '管理员邮箱'
    },
    status: {
      testing: '测试中...',
      success: '连接成功',
      testConnection: '测试连接',
      installing: '安装中...',
      completeInstallation: '完成安装',
      completed: '安装完成！',
      redirecting: '正在跳转到登录页面...',
      restarting: '服务正在重启，请稍候...',
      timeout: '服务重启时间超出预期，请手动刷新页面。'
    }
  },

  // Common
}
