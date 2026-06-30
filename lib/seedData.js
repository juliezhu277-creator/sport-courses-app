// 课程类别定义
export const CATEGORIES = [
  {
    slug: 'running',
    name: '跑步',
    emoji: '🏃',
    tagline: '从慢跑到间歇训练,跑出耐力与心肺',
  },
  {
    slug: 'swimming',
    name: '游泳',
    emoji: '🏊',
    tagline: '自由泳、蛙泳技巧,全身低冲击锻炼',
  },
  {
    slug: 'aerobics',
    name: '健身操',
    emoji: '🤸',
    tagline: '燃脂有氧、韵律塑形,在家跟练超带劲',
  },
];

// 课程初始数据(视频为公开示例视频,可正常播放)
export const COURSES = [
  // ---- 跑步 ----
  {
    courseId: 'run-001',
    category: 'running',
    title: '晨间 5 公里轻松慢跑',
    description:
      '专为初学者设计的轻松慢跑课程。教练带你掌握正确的呼吸节奏与落地姿势,循序渐进完成第一个 5 公里,养成晨跑习惯。',
    level: '入门',
    duration: '28 分钟',
    coach: '陈教练',
    priceMonthly: 39,
    videoUrl:
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    thumbnail: 'https://picsum.photos/seed/run001/600/400',
  },
  {
    courseId: 'run-002',
    category: 'running',
    title: '城市夜跑·配速进阶',
    description:
      '帮助有一定基础的跑者提升配速。课程包含动态热身、节奏跑与拉伸放松,让你的夜跑更高效、更不易受伤。',
    level: '进阶',
    duration: '35 分钟',
    coach: '林教练',
    priceMonthly: 49,
    videoUrl:
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    thumbnail: 'https://picsum.photos/seed/run002/600/400',
  },
  {
    courseId: 'run-003',
    category: 'running',
    title: '高效燃脂·间歇跑训练',
    description:
      'HIIT 理念融入跑步,通过快慢交替的间歇训练在短时间内大幅提升燃脂效率,适合想突破瓶颈的你。',
    level: '高强度',
    duration: '22 分钟',
    coach: '陈教练',
    priceMonthly: 49,
    videoUrl:
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    thumbnail: 'https://picsum.photos/seed/run003/600/400',
  },
  // ---- 游泳 ----
  {
    courseId: 'swim-001',
    category: 'swimming',
    title: '自由泳零基础入门',
    description:
      '从漂浮、打腿到划水分解动作,系统讲解自由泳的每个细节,让旱鸭子也能轻松学会游泳。',
    level: '入门',
    duration: '40 分钟',
    coach: '王教练',
    priceMonthly: 59,
    videoUrl:
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    thumbnail: 'https://picsum.photos/seed/swim001/600/400',
  },
  {
    courseId: 'swim-002',
    category: 'swimming',
    title: '蛙泳技巧提升课',
    description:
      '针对蛙泳的蹬夹腿与换气节奏做精细化纠正,帮助你游得更省力、更标准,告别"狗刨式"。',
    level: '进阶',
    duration: '33 分钟',
    coach: '赵教练',
    priceMonthly: 59,
    videoUrl:
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    thumbnail: 'https://picsum.photos/seed/swim002/600/400',
  },
  {
    courseId: 'swim-003',
    category: 'swimming',
    title: '水中体能·核心强化',
    description:
      '利用水的阻力进行低冲击的全身训练,强化核心与关节稳定性,特别适合康复期与中老年人群。',
    level: '舒缓',
    duration: '30 分钟',
    coach: '王教练',
    priceMonthly: 45,
    videoUrl:
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    thumbnail: 'https://picsum.photos/seed/swim003/600/400',
  },
  // ---- 健身操 ----
  {
    courseId: 'aero-001',
    category: 'aerobics',
    title: '燃脂有氧操·30 分钟',
    description:
      '动感音乐配合简单易学的动作,30 分钟跟练即可全身大汗,在家就能完成的高效燃脂有氧操。',
    level: '入门',
    duration: '30 分钟',
    coach: '刘教练',
    priceMonthly: 35,
    videoUrl:
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    thumbnail: 'https://picsum.photos/seed/aero001/600/400',
  },
  {
    courseId: 'aero-002',
    category: 'aerobics',
    title: '韵律塑形·马甲线养成',
    description:
      '聚焦腰腹与臀腿的塑形动作,跟随节奏完成组合训练,坚持四周帮你雕刻紧致线条。',
    level: '进阶',
    duration: '38 分钟',
    coach: '刘教练',
    priceMonthly: 45,
    videoUrl:
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    thumbnail: 'https://picsum.photos/seed/aero002/600/400',
  },
  {
    courseId: 'aero-003',
    category: 'aerobics',
    title: '零基础活力舞蹈操',
    description:
      '把舞蹈编进健身操,边跳边练心肺,零基础也能轻松上手,让运动变成一件快乐的事。',
    level: '舒缓',
    duration: '25 分钟',
    coach: '孙教练',
    priceMonthly: 35,
    videoUrl:
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    thumbnail: 'https://picsum.photos/seed/aero003/600/400',
  },
];
