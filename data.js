const xiaoQAvatar = './xiaoq-penguin.png';
const userProfile = { name: 'zeal', avatarToken: { text: 'z', tone: 'violet' } };
const qzoneImageAnime = './c2a20b093aaee1be46f26c816f6c5b2a.jpg';
const qzoneImageScore = './b3ee6b92c890b92a4d9cd9c2828c0212.jpg';
const qzoneImagePlane = './00a7bb7288d7951a192b81c01e076730.jpg';
const qzoneImageBoarding = './dd0bc51bbb36331dae4d34e8ec040307.jpg';

const companionConversation = {
  id: 'companion-xiaoq',
  type: 'companion',
  name: '小 Q',
  time: '刚刚',
  preview: '如果你一时不知道怎么回，我可以悄悄帮你想想。'
};

const conversations = [
  {
    id: 'private-zhaocaimao',
    type: 'private',
    name: '招财猫',
    subtitle: '在线',
    time: '15:08',
    preview: '那你能不能先给我看看参赛作品？',
    unread: '2',
    avatarToken: { text: '招', tone: 'sunset' },
    pinned: true
  },
  {
    id: 'group-campus-ai',
    type: 'group',
    name: '2026PCG 校园AI产品创意群',
    subtitle: '1022人 · 群聊',
    time: '22:44',
    preview: '@全体成员 明晚 8 点线上过方案。',
    unread: '',
    avatarToken: { text: 'AI', tone: 'sky' },
    members: 1022
  },
  {
    id: 'group-claudecode',
    type: 'group',
    name: 'MICU-ClaudeCode 售后二群',
    subtitle: '128人 · 群聊',
    time: '15:18',
    preview: '有人开始讨论 Opus 4.7 的体验了。',
    unread: '',
    muted: true,
    avatarToken: { text: 'CC', tone: 'violet' },
    members: 128
  },
  {
    id: 'system-feed',
    type: 'system',
    name: '公众号',
    subtitle: '官方消息',
    time: '01:05',
    preview: '新一期创作激励计划已经开启。',
    unread: '',
    avatarToken: { text: '号', tone: 'mint' }
  }
];

const privateChatState = {
  title: '招财猫',
  subtitle: '在线',
  badge: '9',
  avatarToken: { text: '招', tone: 'sunset' },
  messages: [
    { id: 'dm-1', self: false, text: '你这段时间怎么样？我看你像一直在赶东西。' },
    { id: 'dm-2', self: true, text: '有点连轴转，不过整体还行。' },
    { id: 'dm-3', self: true, text: '最近主要在磨一个参赛方案，还没完全收尾。' },
    { type: 'time', text: '15:08' },
    { id: 'dm-4', self: false, text: '怪不得你这几天都神出鬼没的。' },
    { id: 'dm-5', self: false, text: '那你能不能先给我看看你参加腾讯 AI 产品设计大赛的作品？我就自己看看，不外传。', asksToSeeWork: true }
  ]
};

const privateFlowDrafts = [
  '这版作品我暂时还不太方便发，因为还没正式提交，我会比较在意隐私和泄露风险，等提交完我再主动给你看。',
  '我现在可能先不能发你看，这个作品还没交，我有点担心提前外传；等我提交完了，再第一时间发你。',
  '这次我想先保守一点，作品还没提交，里面也有我比较在意的内容，所以暂时先不外发，等正式交完我再给你看。'
];

const privateFlowFriendReplies = [
  '行，那你先保护好自己的方案，等你提交完再给我看也完全没问题。',
  '懂的懂的，这种还没交的东西确实要谨慎，你先忙你的，后面有空再说。'
];

const privateFlowCompanionPrompts = {
  proactive: '我刚刚看见你和招财猫聊到他想提前看看你的参赛作品。你像是有点纠结，要不要我帮你把“暂时不方便发”的话说得更顺一点？',
  selfHandle: '好，那你按自己的节奏来。如果你等会儿又想让我接一下，我还在。',
  dismiss: '收到，我先不打扰你。你要是改主意，再叫我就行。',
  feedback: '刚刚那句发出去之后，效果怎么样？'
};

const privateFlowAdjustments = [
  { id: 'shorter', label: '简短一些' },
  { id: 'emoji', label: '加个表情' },
  { id: 'noQuestion', label: '去掉问句' }
];

const privateFlowFeedbackReplies = {
  great: '那就好，说明这次分寸拿住了。下次你卡壳时，我也可以继续这样轻轻接一下。',
  okay: '能兜住场面就已经不错了。要是你愿意，下次我可以把语气再帮你调得更像你本人一点。',
  bad: '收到，我记住这次不够贴脸。下次我会少一点模板感，先更贴着你的顾虑来写。'
};


const groupChatMap = {
  'group-campus-ai': {
    title: '2026PCG校园AI产品创意大赛官方群',
    subtitle: '1022人 · 群聊',
    badge: '2',
    notice: '群公告：今晚 20:00 统一过作品演示逻辑。',
    messages: [
      { id: 'group-1', author: '涟漪之心', avatarToken: { text: '涟', tone: 'sunset' }, text: '这个评奖应该不太看项目选择吧' },
      { id: 'group-2', author: '建科小毅', avatarToken: { text: '建', tone: 'sky' }, text: '核心还是用户增长' },
      { id: 'group-3', author: '建科小毅', avatarToken: { text: '建', tone: 'sky' }, text: '😊' },
      { type: 'time', text: '22:39' },
      { id: 'group-4', author: '25点学习', avatarToken: { text: '2', tone: 'violet' }, text: '做 qq 的可能都是之前弄 openclaw 和 hermes 的' },
      { id: 'group-5', author: '涟漪之心', avatarToken: { text: '涟', tone: 'sunset' }, text: '感觉 openclaw 已经过时了 😂' },
      { id: 'group-6', author: '天。', avatarToken: { text: '天', tone: 'mint' }, text: '@大赛官助sasa 能不能同时参与赛题和开放赛题 做两个东西', special: 'mention-card' },
      { id: 'group-7', self: true, text: '很多大厂都用这套框架在做提效，加个知识库就是内部应用。' },
      { id: 'group-8', author: '张琳', avatarToken: { text: '张', tone: 'violet' }, text: '@zeal 明天记得把活动资料带来，我们过方案时要用。' },
      { id: 'group-9', author: '大赛官助sasa', avatarToken: { text: '大', tone: 'mint' }, text: '开放赛题和命题赛题都可以参加，但建议聚焦一个方向。' }
    ]
  },
  'group-claudecode': {
    title: 'MICU-ClaudeCode 售后二群',
    subtitle: '128人 · 群聊',
    badge: '27',
    notice: '群公告：每周三晚上分享一次常用工作流。',
    messages: [
      { id: 'cc-1', author: '小太阳', avatarToken: { text: '小', tone: 'sunset' }, text: 'free 版现在也能用更长上下文了吗？' },
      { id: 'cc-2', author: 'Mick', avatarToken: { text: 'M', tone: 'sky' }, text: '@zeal 你试试新的页面切换方式。' },
      { id: 'cc-3', self: true, text: '我先把 QQ 原型搭完，等会儿回来验证。' },
      { id: 'cc-4', author: 'Mick', avatarToken: { text: 'M', tone: 'sky' }, text: '那你记得顺手把群聊助手也补上。' }
    ]
  }
};

const groupAssistMap = {
  'group-campus-ai': {
    summaries: [
      {
        id: 'summary-1',
        title: '过去 2 小时群聊摘要',
        timeRange: '20:10–22:44',
        brief: '群内主要在讨论作品赛题选择、评奖关注点以及是否可以同时参与开放赛题与命题赛题。',
        full: '讨论集中在三个点：一是大家普遍认为评奖会更看用户增长和体验完整度；二是有人担心 openclaw 方案已过时；三是关于开放赛题和命题赛题是否能同时参与，群助确认可以同时参加，但建议聚焦一个方向。',
        count: 12
      }
    ],
    related: [
      {
        id: 'related-1',
        reason: '@我',
        author: '张琳',
        time: '22:42',
        text: '明天记得把活动资料带来，我们过方案时要用。',
        messageId: 'group-8'
      },
      {
        id: 'related-2',
        reason: '延续上次话题',
        author: '大赛官助sasa',
        time: '22:43',
        text: '开放赛题和命题赛题都可以参加，但建议聚焦一个方向。',
        messageId: 'group-9'
      }
    ],
    todos: [
      {
        id: 'todo-1',
        task: '提交活动资料登记表',
        source: '2026PCG校园AI产品创意大赛官方群 · 张琳',
        due: '明天 09:00 前',
        messageId: 'group-8',
        status: 'pending'
      }
    ]
  },
  'group-claudecode': {
    summaries: [
      {
        id: 'summary-2',
        title: '',
        timeRange: '14:48–15:18',
        brief: '大家在讨论新版本上下文能力和页面切换方式，顺带提到了群聊助手演示。',
        full: '这一段对话主要围绕 Claude Code 新版体验展开，Mick 提醒你顺手把群聊助手一并补进演示里，方便统一验证交互节奏。',
        count: 5
      }
    ],
    related: [
      {
        id: 'related-3',
        reason: '@我',
        author: 'Mick',
        time: '15:16',
        text: '你试试新的页面切换方式。',
        messageId: 'cc-2'
      }
    ],
    todos: [
      {
        id: 'todo-2',
        task: '补上群聊助手演示',
        source: 'MICU-ClaudeCode 售后二群 · Mick',
        due: '今天 18:00 前',
        messageId: 'cc-4',
        status: 'later'
      }
    ]
  }
};

const companionChatState = {
  messages: [
    { type: 'time', text: '今天' },
    {
      id: 'companion-todo-reminder',
      self: false,
      special: 'todo-reminder',
      title: '待办提醒',
      caption: '明天 09:00 前',
      groupName: '2026PCG校园AI产品创意大赛官方群',
      taskType: '提交活动资料登记表',
      text: '需要在群里要求的截止前，把活动资料填写到登记表里并提交。',
      actionLabel: '现在办',
      actionTarget: {
        groupId: 'group-campus-ai',
        todoId: 'todo-1'
      },
      dismissible: true
    },
    { self: false, text: '我记得你前两天说，越临近答辩越容易想把所有细节都改一遍。今天想先聊压力，还是继续打磨方案？' },
    { self: true, text: '先帮我稳一下状态吧，我有点怕讲不好。' },
    { self: false, text: '可以。你现在不一定需要“再改一版”，更像需要把已经准备好的部分重新确认一遍。我可以陪你先过讲述顺序。' }
  ],
  replies: [
    '我在。你先把最担心的一段说给我听，我们一起压缩成更稳的表达。',
    '如果你愿意，我可以按“开场—亮点—收尾”陪你顺一遍，先别急着推翻重来。',
    '你已经准备得比自己以为的更多了，我们先把最容易失控的那 20 秒讲稳。'
  ]
};

const qzonePosts = [
  {
    id: 'post-1',
    author: '丹吹雨',
    avatarToken: { text: '丹', tone: 'sky' },
    textLines: ['看得我所有阴气都散了'],
    mediaLayout: 'single',
    media: [
      {
        label: '图片1',
        ratio: '16 / 9',
        src: qzoneImageAnime
      }
    ],
    publishTime: '昨天09:34',
    socialLines: [
      {
        type: 'like',
        html: '<span class="comment-name">芋泥暖香柚</span>、<span class="comment-name">Ashina motoya</span>、<span class="comment-name">o!命痕</span>、<span class="comment-name">咸鱼白菜也好好味</span> 4人赞了'
      }
    ]
  },
  {
    id: 'post-2',
    author: '付宇轩',
    avatarToken: { text: '付', tone: 'sunset' },
    textLines: ['这俩系统了直接，真不白熬夜哈'],
    mediaLayout: 'single',
    media: [
      {
        label: '图片1',
        ratio: '16 / 9.8',
        src: qzoneImageScore
      }
    ],
    publishTime: '昨天05:02',
    socialLines: [
      {
        type: 'like',
        html: '<span class="comment-name">付宇轩</span>、<span class="comment-name">桔子</span>、<span class="comment-name">小灰灰</span>、<span class="comment-name">🐟</span>、<span class="comment-name">HJ昭</span>、<span class="comment-name">哦！</span>、<span class="comment-name">会站时的冬鱼</span>、<span class="comment-name">■.心扉</span>、...等38人赞了'
      }
    ]
  },
  {
    id: 'post-3',
    author: '何浩然',
    avatarToken: { text: '何', tone: 'mint' },
    textLines: ['云南拜拜，秦皇要回西安见朕的兵马俑了，V膜50，等朕回封地给你一个当兵马俑的机会😝'],
    mediaLayout: 'double',
    media: [
      {
        label: '图片1',
        ratio: '1 / 1',
        src: qzoneImagePlane
      },
      {
        label: '图片2',
        ratio: '1 / 1',
        src: qzoneImageBoarding
      }
    ],
    publishTime: '04-28 14:49',
    socialLines: [
      {
        type: 'like',
        html: '赞了'
      }
    ]
  }
];

const qzoneComposeProfileHints = [
  '你平时发空间喜欢有画面感，不会把情绪写得太满。',
  '你更偏自然、灵一点的表达，不想显得太矫情。'
];

const qzoneComposeStyleOptions = [
  { id: 'natural', label: '自然', description: '像你顺手发出来的感觉' },
  { id: 'cool', label: '酷一点', description: '更松弛，更有态度' },
  { id: 'playful', label: '俏皮', description: '轻一点，可爱一点' }
];

const qzoneComposePolishAdjustments = [
  { id: 'cooler', label: '更酷一点' },
  { id: 'less-dramatic', label: '别太矫情' },
  { id: 'shorter', label: '简短一点' },
  { id: 'more-like-me', label: '更像我' }
];

const qzoneComposeGenerateMap = {
  natural: [
    '水面亮得像一场刚醒过来的梦，今天的好运气是洛克王国给的。',
    '被这片水光和兔兔一起治愈到，随手存下一个很轻的快乐瞬间。',
    '天气、光线、兔兔，刚好都落在我喜欢的频率上。'
  ],
  cool: [
    '今天的氛围感不是我找的，是这片水面自己撞上来的。',
    '随手拍了几张，结果比心情还干净。',
    '有些场景不用多说，站在那里就已经很会表达了。'
  ],
  playful: [
    '兔兔负责可爱，我负责被可爱击中。',
    '今天在洛克王国捡到一点蓝天、一点晚霞，还有一只会暴击心情的兔兔。',
    '本来只是想随便看看，结果被兔兔和风景一起拿下。'
  ]
};

const qzoneComposePolishMap = {
  cooler: [
    (text) => `${text.replace(/。?$/, '')}，情绪收一点，氛围反而更到位。`,
    (text) => `${text.replace(/。?$/, '')}，不用太满，留白更酷。`
  ],
  'less-dramatic': [
    (text) => text.replace(/呜呜|真的|太|特别/g, '').replace(/，，+/g, '，').trim(),
    (text) => `${text.replace(/呜呜|好有爱|太可爱了/g, '可爱得刚刚好').replace(/，，+/g, '，').trim()}`
  ],
  shorter: [
    (text) => text.split(/[，。\n]/).filter(Boolean).slice(0, 2).join('，') + '。',
    (text) => `${text.split(/[，。\n]/).filter(Boolean)[0] || text}`
  ],
  'more-like-me': [
    (text) => `${text.replace(/。?$/, '')}，这句还是得留一点自己的呼吸感。`,
    (text) => `${text.replace(/。?$/, '')}，轻一点，会更像你平时会发的。`
  ]
};

const qzoneComposeAssistTags = [
  { id: 'more-like-me', label: '更像我', seedSource: 'natural' },
  { id: 'abstract', label: '抽象', seedSource: 'cool' },
  { id: 'humor', label: '幽默', seedSource: 'playful' },
  { id: 'cultured', label: '有文化', seedSource: 'natural' }
];

const qzoneComposeTagTransforms = {
  abstract: [
    (text) => `${text.replace(/。?$/, '')}，情绪别说满，留给风景自己回声。`,
    (text) => `${text.replace(/。?$/, '')}，像把今天轻轻折进一层雾里。`
  ],
  humor: [
    (text) => `${text.replace(/。?$/, '')}，主打一个我认真路过，兔兔负责可爱暴击。`,
    (text) => `${text.replace(/。?$/, '')}，今天的心情算是被景色和兔兔联手哄好了。`
  ],
  cultured: [
    (text) => `${text.replace(/。?$/, '')}，像是把一小段有风的句子，留在了今天。`,
    (text) => `${text.replace(/。?$/, '')}，景和心情都刚好，连留白都显得有分寸。`
  ]
};

const qzoneComposeDraft = {
  text: '洛克王国让我摄影眼有了发挥的地方\n兔兔太可爱了，呜呜好有爱',
  media: [
    {
      label: '说说配图1',
      ratio: '1 / 1',
      src: './351643c079afbe7f9b7264a16af12c5d.jpg'
    },
    {
      label: '说说配图2',
      ratio: '1 / 1',
      src: './58e813415afd4dd747b013aaedb25183.jpg'
    },
    {
      label: '说说配图3',
      ratio: '1 / 1',
      src: './1204e6fcdc97b14f8cd2ffbaee1abf19.jpg'
    }
  ],
  visibility: '所有人可见'
};

const qzoneSuggestionMap = {
  natural: [
    (post) => `我刚读完这条关于“${post.author}”的动态，第一眼会先注意到画面里的核心信息。`,
    (post) => `如果围绕这条内容继续聊，我会先从“${post.textLines[0].slice(0, 14)}”这个点接话。`,
    (post) => `这条动态更适合顺着图片细节和当时情境往下展开。`
  ],
  playful: [
    (post) => `这条我已经替你抓重点了：有内容、有画面、也很适合继续往下聊。`,
    (post) => `如果想轻松一点切进去，我会先从这张图里最醒目的细节开个玩笑。`,
    (post) => `这类动态最适合“边看边聊”，不用太正式，顺手接一句就够了。`
  ],
  sincere: [
    (post) => `这条内容的情绪挺明确的，我会先顺着对方当时的感受回应。`,
    (post) => `如果认真一点聊，我会先问这张图背后的故事是什么。`,
    (post) => `我已经读到这条动态的核心气氛了，可以继续陪你围绕它展开。`
  ]
};

const toneOptions = [
  { id: 'gentle', label: '温和', description: '更照顾对方感受' },
  { id: 'playful', label: '幽默', description: '缓和气氛，不太冒犯' },
  { id: 'direct', label: '直接', description: '清楚表达态度' }
];

const dmSuggestionMap = {
  gentle: [
    '我不是想冷着你，只是刚刚一下没组织好怎么说，怕表达得更糟。',
    '我知道刚才那句听起来有点疏离，但我的本意不是推开你。',
    '如果你愿意，我们可以慢一点说，我其实是想把这件事说清楚。'
  ],
  playful: [
    '我刚刚那句像是把语气调成了省电模式，其实不是在敷衍你。',
    '别误会，我不是突然高冷，是表达系统刚刚有点卡。',
    '刚刚那句看起来像在关机，其实我只是脑子还没加载完。'
  ],
  direct: [
    '我刚刚那句话表达得不好，但我不是在回避你。',
    '如果你因为那句话不舒服，我理解；我想把误会讲清楚。',
    '我不是不想聊，是刚刚的表达太硬了，我们重新说。'
  ]
};
