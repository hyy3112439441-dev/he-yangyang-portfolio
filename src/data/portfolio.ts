export type ProjectStatus =
  | '待补充素材'
  | '公开作品'
  | '图片作品'
  | '概念开发中'
  | '自主作品'
  | '流程复盘'
  | '可公开视频';

export type ProjectMediaType =
  | 'video'
  | 'image-gallery'
  | 'concept-gallery'
  | 'process'
  | 'mixed'
  | 'placeholder';

export type ProjectPublicLevel = '可公开' | '部分公开' | '暂不公开完整素材' | '待确认';

export type ProjectVideo = {
  title: string;
  src: string;
  poster: string;
};

export type ProjectHeroFrame = {
  label: string;
  image: string;
};

export type HeroPreviewSlot = {
  title: string;
  project: string;
  projectId: string;
  image: string;
  status: string;
  fitMode?: 'portrait-safe' | 'scenic-safe';
};

export type Work = {
  id: string;
  title: string;
  shortTitle: string;
  type: string;
  status: ProjectStatus;
  mediaType: ProjectMediaType;
  publicLevel: ProjectPublicLevel;
  description: string;
  role: string;
  tools: string[];
  note: string;
  problemSolving?: string[];
  deliverables?: string[];
  workflow?: string[];
  cover: string;
  homePreviewImage?: string;
  heroPreviewImage?: string;
  video: string;
  videos: ProjectVideo[];
  gallery: string[];
  heroFrames?: ProjectHeroFrame[];
  previewImages?: string[];
  processImages: string[];
  tags: string[];
  isReady: boolean;
  comingSoonText: string;
  tone: string;
  imageFit?: 'cover' | 'contain' | 'portrait-safe' | 'scenic-safe' | 'smart';
  imagePosition?: string;
};

export type PortfolioGalleryItem = {
  id: string;
  title: string;
  type: string;
  src: string;
  alt: string;
  imageKind?: 'character' | 'scene' | 'prop' | 'designSheet';
  displayMode?: 'designSheet';
  thumbnailStyle?: 'portrait' | 'landscape' | 'prop';
  thumbAspect?: string;
  thumbFit?: 'cover' | 'contain';
  thumbPosition?: string;
  lightboxFit?: 'contain';
};

export type VisualAssetCategory = 'character' | 'scene' | 'prop';

export type VisualAssetItem = PortfolioGalleryItem & {
  category: VisualAssetCategory;
};

export type ResumeItem = {
  title: string;
  company: string;
  location: string;
  period: string;
  details: string[];
};

export const profile = {
  name: '何洋洋',
  email: '3112439441@qq.com',
  education: '2022.09 - 2025.06，广西国际商务职业技术学院，动漫制作技术，大专',
  position: 'AI短剧视觉创作者 / AI视频制作',
  supportPosition: '分镜提示词｜角色真人化｜场景氛围｜AI影像工作流｜质检返工',
  heroLabel: 'AI短剧 / AI视频 / 制作执行',
  heroTitle: 'AI短剧制作执行\n与成片交付',
  heroSubtitle:
    '我负责将剧本内容转化为可生成、可剪辑、可交付的 AI短剧成片，覆盖剧情梳理、资产设计、提示词生成、AI视频生成、剪辑修改与交付整理。',
  heroDescription: 'AI Short Drama Production · Prompt-based Video Workflow',
  about:
    '我是何洋洋，主要方向是AI短剧、AI视频与视觉叙事创作。相比单纯做剪辑，我更关注剧本如何拆成画面、角色如何保持一致、场景之间如何连贯，以及AI生成素材如何经过筛选、质检和返工变成可用成片。过去参与过5个AI短剧 / AI漫剧项目，也有UE5场景、灯光、镜头和氛围设计经验。',
};

export const heroStats = [
  {
    title: '5个项目经验',
    text: 'AI短剧 / AI漫剧项目参与经验',
  },
  {
    title: '制作流程',
    text: '剧本拆解 / 分镜提示词 / AI素材生成',
  },
  {
    title: '质检优化',
    text: '角色一致性 / 场景连续性 / 返工调整',
  },
];

export const heroVisual = {
  title: 'AI Short Drama Visual System',
  subtitle: 'Script · Prompt · Shot · Review',
  notes: ['作品预览', '可公开片段', '素材已接入'],
};

export const heroPreviewSlots: HeroPreviewSlot[] = [
  {
    title: 'AI短剧画面',
    project: '第一部公开 AI短剧项目',
    projectId: 'short-drama-first',
    image: '/assets/projects/short-drama-first/still-03.jpg',
    status: '已接入',
    fitMode: 'portrait-safe',
  },
  {
    title: '角色真人化',
    project: '游戏角色真人化图片创作',
    projectId: 'character-realization',
    image: '/assets/projects/character-realization/cover.jpg',
    status: '已接入',
    fitMode: 'portrait-safe',
  },
  {
    title: '梦境概念',
    project: '梦境短片《停在这里》概念开发',
    projectId: 'stay-here',
    image: '/assets/projects/stay-here/cover.jpg',
    status: '已接入',
    fitMode: 'scenic-safe',
  },
];

export const heroThumbs = [
  {
    title: 'AI短剧分镜',
    type: 'Prompt / Shot',
    tone: 'thumb-blue',
    image: '/assets/projects/short-drama-first/still-01.jpg',
    imageFit: 'contain',
    imagePosition: 'center top',
  },
  {
    title: '角色真人化',
    type: 'Character',
    tone: 'thumb-green',
  },
  {
    title: '梦境短片概念',
    type: 'Dream Visual',
    tone: 'thumb-violet',
  },
  {
    title: '古风场景道具',
    type: 'Scene Props',
    tone: 'thumb-amber',
  },
];

export const previewStrip = [
  {
    title: 'AI短剧',
    type: '2个视频片段',
    tone: 'strip-blue',
    image: '/assets/projects/short-drama-first/cover.jpg',
    imageFit: 'contain',
    imagePosition: 'center top',
  },
  {
    title: '角色真人化',
    type: '图片作品',
    tone: 'strip-green',
    image: '/assets/projects/character-realization/cover.jpg',
    imageFit: 'contain',
    imagePosition: 'center top',
  },
  {
    title: '梦境短片',
    type: '概念开发中 / 概念图',
    tone: 'strip-violet',
    image: '/assets/projects/stay-here/cover.jpg',
    imageFit: 'scenic-safe',
    imagePosition: 'center',
  },
  {
    title: 'UE5场景',
    type: '自主作品 / 视频作品',
    tone: 'strip-steel',
    image: '/assets/projects/ue5-forest-cabin/cover.jpg',
    imageFit: 'scenic-safe',
    imagePosition: 'center',
  },
  {
    title: '视觉资产库',
    type: '图片资产 / 可展示',
    tone: 'strip-amber',
    image: '/portfolio/covers/visual-assets-cover.png',
    imageFit: 'cover',
    imagePosition: 'center',
  },
  {
    title: 'TikTok短视频',
    type: '可公开视频 / 产品种草',
    tone: 'strip-cyan',
    image: '/assets/projects/tiktok-product/cover.jpg',
    imageFit: 'portrait-safe',
    imagePosition: 'center',
  },
];

export const resumeSnapshot = [
  'AI视频师 / AI短剧制作',
  '九州文化｜武汉｜2026.04 - 2026.06',
  '参与5个AI短剧 / AI漫剧项目',
  '方向：AI短剧、AI视频、分镜提示词、质检返工',
  '工具：剪映 / PR / AE / PS / 即梦 / 豆包 / GPT / UE5',
];

export const aboutTags = ['剧本拆解', '角色一致性', '场景连续性', '质检返工'];

export const aboutInfo = [
  '动漫制作技术 / 大专',
  '剪映 / PR / AE / PS',
  '即梦 / 豆包 / GPT',
  'UE5 场景基础',
];

export const resumeItems: ResumeItem[] = [
  {
    title: 'AI视频师 / AI短剧制作',
    company: '九州文化',
    location: '武汉',
    period: '2026.04 - 2026.06',
    details: [
      '参与5个AI短剧 / AI漫剧项目制作',
      '参与剧本理解、剧情拆解、镜头规划、分镜提示词、AI素材生成与成片交付',
      '根据剧情设计人物动作、情绪、景别、运镜和场景衔接',
      '控制镜头节奏、台词时长和画面连贯性',
      '处理角色脸型漂移、服装变化、人物错位、多人镜头穿帮、空间跳转、字幕水印误生成等问题',
      '具备批量交付、返工优化和成本控制意识',
    ],
  },
];

export const characterRealizationItems: PortfolioGalleryItem[] = [
  {
    id: 'character-realization-01',
    title: '狐系角色生活图',
    type: '角色真人化',
    src: '/assets/projects/character-realization/cover.jpg',
    alt: '狐系角色在地铁场景中的真人化图片',
    thumbnailStyle: 'portrait',
    thumbAspect: '4 / 5',
    thumbPosition: '50% 14%',
  },
  {
    id: 'character-realization-02',
    title: '幻想角色咖啡馆',
    type: '角色真人化',
    src: '/assets/projects/character-realization/image-01.jpg',
    alt: '幻想角色在咖啡馆中的真人化自拍图片',
    thumbnailStyle: 'portrait',
    thumbAspect: '4 / 5',
    thumbPosition: '50% 16%',
  },
  {
    id: 'character-realization-03',
    title: '海边蓝发角色',
    type: '角色真人化',
    src: '/assets/projects/character-realization/image-02.jpg',
    alt: '蓝发角色在海边场景中的真人化图片',
    thumbnailStyle: 'portrait',
    thumbAspect: '4 / 5',
    thumbPosition: '50% 13%',
  },
  {
    id: 'character-realization-04',
    title: '雨夜花店角色',
    type: '角色真人化',
    src: '/assets/projects/character-realization/image-03.jpg',
    alt: '角色在雨夜花店场景中的真人化图片',
    thumbnailStyle: 'portrait',
    thumbAspect: '4 / 5',
    thumbPosition: '50% 15%',
  },
  {
    id: 'character-realization-05',
    title: '夜街狐系角色',
    type: '角色真人化',
    src: '/assets/projects/character-realization/image-04.jpg',
    alt: '狐系角色在夜街场景中的真人化图片',
    thumbnailStyle: 'portrait',
    thumbAspect: '4 / 5',
    thumbPosition: '50% 12%',
  },
];

export const visualAssetCategories = [
  { key: 'all', label: '全部' },
  { key: 'character', label: '角色' },
  { key: 'scene', label: '场景' },
  { key: 'prop', label: '道具' },
] as const;

export const visualAssetItems: VisualAssetItem[] = [
  {
    id: 'visual-character-01',
    title: '黑衣古风角色设定 01',
    type: '角色资产',
    category: 'character',
    src: '/portfolio/visual-assets/characters/character-design-01.png',
    alt: '黑衣古风男性角色多视图设定图',
    imageKind: 'designSheet',
    displayMode: 'designSheet',
    thumbnailStyle: 'landscape',
    thumbAspect: '16 / 9',
    thumbFit: 'contain',
    thumbPosition: 'center',
    lightboxFit: 'contain',
  },
  {
    id: 'visual-character-02',
    title: '暗红长袍角色设定',
    type: '角色资产',
    category: 'character',
    src: '/portfolio/visual-assets/characters/character-design-02.png',
    alt: '暗红长袍男性角色多视图设定图',
    imageKind: 'designSheet',
    displayMode: 'designSheet',
    thumbnailStyle: 'landscape',
    thumbAspect: '16 / 9',
    thumbFit: 'contain',
    thumbPosition: 'center',
    lightboxFit: 'contain',
  },
  {
    id: 'visual-character-03',
    title: '黑金古风角色设定',
    type: '角色资产',
    category: 'character',
    src: '/portfolio/visual-assets/characters/character-design-03.png',
    alt: '黑金古风男性角色多视图设定图',
    imageKind: 'designSheet',
    displayMode: 'designSheet',
    thumbnailStyle: 'landscape',
    thumbAspect: '16 / 9',
    thumbFit: 'contain',
    thumbPosition: 'center',
    lightboxFit: 'contain',
  },
  {
    id: 'visual-character-04',
    title: '黑白长袍角色设定',
    type: '角色资产',
    category: 'character',
    src: '/portfolio/visual-assets/characters/character-design-04.png',
    alt: '黑白长袍男性角色多视图设定图',
    imageKind: 'designSheet',
    displayMode: 'designSheet',
    thumbnailStyle: 'landscape',
    thumbAspect: '16 / 9',
    thumbFit: 'contain',
    thumbPosition: 'center',
    lightboxFit: 'contain',
  },
  {
    id: 'visual-character-05',
    title: '黑羽披风角色设定',
    type: '角色资产',
    category: 'character',
    src: '/portfolio/visual-assets/characters/character-design-05.png',
    alt: '黑羽披风男性角色多视图设定图',
    imageKind: 'designSheet',
    displayMode: 'designSheet',
    thumbnailStyle: 'landscape',
    thumbAspect: '16 / 9',
    thumbFit: 'contain',
    thumbPosition: 'center',
    lightboxFit: 'contain',
  },
  {
    id: 'visual-character-06',
    title: '现代职业女性设定 01',
    type: '角色资产',
    category: 'character',
    src: '/portfolio/visual-assets/characters/character-design-06.png',
    alt: '现代职业女性多视图角色设定图',
    imageKind: 'designSheet',
    displayMode: 'designSheet',
    thumbnailStyle: 'landscape',
    thumbAspect: '16 / 9',
    thumbFit: 'contain',
    thumbPosition: 'center',
    lightboxFit: 'contain',
  },
  {
    id: 'visual-character-07',
    title: '现代职业女性设定 02',
    type: '角色资产',
    category: 'character',
    src: '/portfolio/visual-assets/characters/character-design-07.png',
    alt: '现代职业女性白色外套多视图设定图',
    imageKind: 'designSheet',
    displayMode: 'designSheet',
    thumbnailStyle: 'landscape',
    thumbAspect: '16 / 9',
    thumbFit: 'contain',
    thumbPosition: 'center',
    lightboxFit: 'contain',
  },
  {
    id: 'visual-scene-01',
    title: '现代酒店入口',
    type: '场景设计',
    category: 'scene',
    src: '/assets/projects/ancient-props/cover.jpg',
    alt: '现代酒店入口夜景场景设计图',
    thumbnailStyle: 'landscape',
    thumbAspect: '16 / 9',
    thumbPosition: 'center',
  },
  {
    id: 'visual-scene-02',
    title: '古风殿内空间',
    type: '场景设计',
    category: 'scene',
    src: '/assets/projects/ancient-props/image-01.jpg',
    alt: '古风殿内空间场景设计图',
    thumbnailStyle: 'landscape',
    thumbAspect: '16 / 9',
    thumbPosition: 'center',
  },
  {
    id: 'visual-scene-03',
    title: '古风庭院空间',
    type: '场景设计',
    category: 'scene',
    src: '/assets/projects/ancient-props/image-02.jpg',
    alt: '古风庭院空间场景设计图',
    thumbnailStyle: 'landscape',
    thumbAspect: '16 / 9',
    thumbPosition: 'center',
  },
  {
    id: 'visual-prop-01',
    title: '金丝甲道具设定',
    type: '道具设定',
    category: 'prop',
    src: '/assets/projects/ancient-props/image-03.jpg',
    alt: '金丝甲道具设定图',
    thumbnailStyle: 'prop',
    thumbAspect: '4 / 5',
    thumbPosition: '50% 18%',
  },
  {
    id: 'visual-prop-02',
    title: '红玉项链道具',
    type: '道具设定',
    category: 'prop',
    src: '/assets/projects/ancient-props/image-04.jpg',
    alt: '红玉项链道具设定图',
    thumbnailStyle: 'prop',
    thumbAspect: '1 / 1',
    thumbPosition: 'center',
  },
  {
    id: 'visual-prop-03',
    title: '短刀道具设定',
    type: '道具设定',
    category: 'prop',
    src: '/assets/projects/ancient-props/image-05.jpg',
    alt: '短刀道具设定图',
    thumbnailStyle: 'prop',
    thumbAspect: '1 / 1',
    thumbPosition: 'center',
  },
  {
    id: 'visual-scene-04',
    title: '暗色会所空间',
    type: '场景设计',
    category: 'scene',
    src: '/portfolio/visual-assets/scenes/scene-design-01.png',
    alt: '暗色会所室内场景设计图',
    thumbnailStyle: 'landscape',
    thumbAspect: '16 / 9',
    thumbPosition: 'center',
  },
  {
    id: 'visual-scene-05',
    title: '夜间餐馆空间',
    type: '场景设计',
    category: 'scene',
    src: '/portfolio/visual-assets/scenes/scene-design-02.png',
    alt: '夜间餐馆室内场景设计图',
    thumbnailStyle: 'landscape',
    thumbAspect: '16 / 9',
    thumbPosition: 'center',
  },
  {
    id: 'visual-scene-06',
    title: '婚纱店外立面',
    type: '场景设计',
    category: 'scene',
    src: '/portfolio/visual-assets/scenes/scene-design-03.png',
    alt: '婚纱店外立面场景设计图',
    thumbnailStyle: 'landscape',
    thumbAspect: '16 / 9',
    thumbPosition: 'center',
  },
];

export const works: Work[] = [
  {
    id: 'short-drama-first',
    title: '第一部公开 AI短剧项目',
    shortTitle: '第一部公开 AI短剧项目',
    type: 'AI短剧制作 / AIGC视频',
    status: '公开作品',
    mediaType: 'mixed',
    publicLevel: '可公开',
    description:
      '参与公开 AI短剧项目制作，负责剧本梳理、轻改编、资产设计、提示词生成、AI视频生成、剪辑成片、返修修改和最终交付整理。',
    role: '剧本阅读与评估、剧情轻改编、资产设计、提示词生成、AI视频生成、剪辑成片、成片修改、文档上传、集数整理、交付导演审核。',
    tools: ['即梦', '豆包', 'GPT', '剪映', 'Premiere Pro'],
    note: '该项目为可公开展示的第一部AI短剧项目。其他AI短剧 / AI漫剧项目因公开素材暂时不可查，仅在经历中作为项目经验说明，不在作品区伪造展示。',
    problemSolving: [
      '剧情衔接',
      '画面连续性',
      '角色一致性',
      '场景逻辑',
      '成片节奏',
      '导演反馈修改',
    ],
    deliverables: ['公开视频片段', '成片修改内容', '交付整理内容'],
    cover: '/assets/projects/short-drama-first/cover.jpg',
    homePreviewImage: '/assets/projects/short-drama-first/cover.jpg',
    heroPreviewImage: '/assets/projects/short-drama-first/still-03.jpg',
    video: '',
    videos: [
      {
        title: '视频片段 01',
        src: '/assets/projects/short-drama-first/preview-01.mp4',
        poster: '/assets/projects/short-drama-first/still-01.jpg',
      },
      {
        title: '视频片段 02',
        src: '/assets/projects/short-drama-first/preview-02.mp4',
        poster: '/assets/projects/short-drama-first/still-02.jpg',
      },
    ],
    gallery: [
      '/assets/projects/short-drama-first/still-01.jpg',
      '/assets/projects/short-drama-first/still-02.jpg',
      '/assets/projects/short-drama-first/still-03.jpg',
      '/assets/projects/short-drama-first/still-04.jpg',
      '/assets/projects/short-drama-first/still-05.jpg',
    ],
    previewImages: [
      '/assets/projects/short-drama-first/still-01.jpg',
      '/assets/projects/short-drama-first/still-02.jpg',
      '/assets/projects/short-drama-first/still-03.jpg',
    ],
    processImages: [],
    tags: ['2个视频片段', '可公开', 'AIGC视频'],
    isReady: true,
    comingSoonText: '',
    tone: 'cold-blue',
    imageFit: 'contain',
    imagePosition: 'center top',
  },
  {
    id: 'character-realization',
    title: '游戏角色真人化图片创作',
    shortTitle: '角色真人化',
    type: 'AI角色真人化 / 图片作品',
    status: '图片作品',
    mediaType: 'image-gallery',
    publicLevel: '可公开',
    description:
      '围绕游戏角色设定进行真人化图片创作，重点控制角色识别锚点、服装特征、真实生活场景、手机照片感和发布适配，让角色像真实出现在现实生活里。',
    role: '角色设定理解、真人化画面生成、身份特征控制、生活场景选择、图片质检优化、发布文案辅助。',
    tools: ['GPT', '即梦', '豆包', 'Photoshop'],
    note: '该项目目前只展示图片，不展示视频，不显示播放按钮。',
    problemSolving: [
      '避免角色变成普通 AI 美女图',
      '保留角色发色、服装、眼神、气质等识别锚点',
      '控制真实手机照片感，减少海报感和棚拍感',
      '辅助标题、简介和评论区发布适配',
    ],
    deliverables: ['真人化图片', '封面图', '发布文案辅助'],
    cover: '/assets/projects/character-realization/cover.jpg',
    homePreviewImage: '/assets/projects/character-realization/cover.jpg',
    heroPreviewImage: '/assets/projects/character-realization/cover.jpg',
    video: '',
    videos: [],
    gallery: [
      '/assets/projects/character-realization/cover.jpg',
      '/assets/projects/character-realization/image-01.jpg',
      '/assets/projects/character-realization/image-02.jpg',
      '/assets/projects/character-realization/image-03.jpg',
      '/assets/projects/character-realization/image-04.jpg',
    ],
    previewImages: [
      '/assets/projects/character-realization/cover.jpg',
      '/assets/projects/character-realization/image-01.jpg',
      '/assets/projects/character-realization/image-02.jpg',
    ],
    processImages: [],
    tags: ['图片作品', '角色真人化', '封面图', 'AI图像生成'],
    isReady: true,
    comingSoonText: '',
    tone: 'violet',
    imageFit: 'contain',
    imagePosition: 'center top',
  },
  {
    id: 'stay-here',
    title: '梦境短片《停在这里》概念开发',
    shortTitle: '停在这里',
    type: '个人影像概念 / 梦境视觉化',
    status: '概念开发中',
    mediaType: 'concept-gallery',
    publicLevel: '部分公开',
    description:
      '基于真实梦境进行空间、氛围和视觉方向规划，整理现代环廊、古代朱红长廊与末端洪水场景的概念图，用于后续短片视觉开发。',
    role: '梦境记录、空间设定、氛围方向、概念图提示词、视觉风格整理。',
    tools: ['GPT', '即梦', '豆包', 'Photoshop'],
    note: '目前仅展示概念图，作为后续创作方向整理。',
    problemSolving: [
      '将梦境记忆整理为空间视觉线索',
      '区分现代环廊、古代长廊和洪水场景的氛围',
      '为后续短片开发建立可延展的视觉方向',
    ],
    deliverables: ['概念图', '空间氛围方向', '视觉参考整理'],
    cover: '/assets/projects/stay-here/cover.jpg',
    homePreviewImage: '/assets/projects/stay-here/cover.jpg',
    heroPreviewImage: '/assets/projects/stay-here/cover.jpg',
    video: '',
    videos: [],
    gallery: [
      '/assets/projects/stay-here/cover.jpg',
      '/assets/projects/stay-here/concept-01.jpg',
      '/assets/projects/stay-here/concept-02.jpg',
    ],
    previewImages: [
      '/assets/projects/stay-here/cover.jpg',
      '/assets/projects/stay-here/concept-01.jpg',
      '/assets/projects/stay-here/concept-02.jpg',
    ],
    processImages: [],
    tags: ['概念开发中', '梦境视觉化', '概念图', '个人影像概念'],
    isReady: true,
    comingSoonText: '',
    tone: 'emerald',
    imageFit: 'scenic-safe',
    imagePosition: 'center',
  },
  {
    id: 'ue5-forest-cabin',
    title: 'UE5 森林小屋场景作品',
    shortTitle: 'UE5森林小屋',
    type: 'UE5场景 / 氛围设计',
    status: '自主作品',
    mediaType: 'video',
    publicLevel: '可公开',
    description:
      '自主制作的 UE5 森林小屋场景，围绕夜间森林环境进行场景搭建、灯光设计、摄像机调度、材质与粒子基础调整，展示基础三维空间、镜头和氛围表达能力。',
    role: 'UE5场景搭建、灯光设计、摄像机调度、材质与粒子基础调整、氛围表达。',
    tools: ['Unreal Engine 5', '剪映', 'Photoshop'],
    note: '这是自主作品。',
    problemSolving: [
      '搭建夜间森林小屋的基础空间关系',
      '通过灯光、雨水和火光组织环境氛围',
      '用摄像机调度呈现场景的空间层次',
    ],
    deliverables: ['UE5场景截图', '场景视频', '氛围展示素材'],
    cover: '/assets/projects/ue5-forest-cabin/cover.jpg',
    homePreviewImage: '/assets/projects/ue5-forest-cabin/cover.jpg',
    video: '',
    videos: [
      {
        title: '森林小屋场景视频',
        src: '/assets/projects/ue5-forest-cabin/preview.mp4',
        poster: '/assets/projects/ue5-forest-cabin/cover.jpg',
      },
    ],
    gallery: [
      '/assets/projects/ue5-forest-cabin/cover.jpg',
    ],
    previewImages: [],
    processImages: [],
    tags: ['自主作品', 'UE5场景', '氛围设计', '视频作品'],
    isReady: true,
    comingSoonText: '',
    tone: 'steel',
    imageFit: 'scenic-safe',
    imagePosition: 'center',
  },
  {
    id: 'ancient-props',
    title: '视觉资产库',
    shortTitle: '视觉资产库',
    type: '图片资产 / AI短剧视觉资产',
    status: '图片作品',
    mediaType: 'image-gallery',
    publicLevel: '部分公开',
    description:
      '整理 AI短剧和 AI视频制作中使用的角色、场景、道具等视觉资产，展示人物设定、场景搭建、道具提示词设计和资产一致性控制能力。',
    role: '角色资产设计、场景设计、道具设定、提示词设计、视觉一致性控制、资产整理。',
    tools: ['GPT', '即梦', '豆包', 'Midjourney', 'Photoshop'],
    note: '该项目以图片资产和设定图为主，用于展示角色、场景、道具方向的提示词设计和资产整理能力。',
    problemSolving: [
      '角色资产一致性',
      '场景空间识别度',
      '道具设定清晰度',
      '提示词可复用性',
    ],
    deliverables: ['角色资产图', '场景图', '提示词方向整理'],
    cover: '/portfolio/covers/visual-assets-cover.png',
    homePreviewImage: '/portfolio/covers/visual-assets-cover.png',
    video: '',
    videos: [],
    gallery: visualAssetItems.map((item) => item.src),
    previewImages: visualAssetItems.slice(0, 3).map((item) => item.src),
    processImages: [],
    tags: ['角色资产', '场景设计', '道具设定', '提示词设计'],
    isReady: true,
    comingSoonText: '',
    tone: 'amber',
    imageFit: 'cover',
    imagePosition: 'center center',
  },
  {
    id: 'tiktok-product',
    title: '海外 TikTok 产品种草短视频',
    shortTitle: 'TikTok短视频',
    type: '短视频剪辑 / 产品种草内容',
    status: '可公开视频',
    mediaType: 'mixed',
    publicLevel: '可公开',
    description:
      '围绕海外 TikTok 产品种草内容进行短视频制作，从对标视频分析、产品选择、拍摄场景搭建、素材拍摄、可用素材筛选，到剪辑成片和上传发布，完成产品卖点的短视频化表达。',
    role: '对标视频分析、产品选择、拍摄场景搭建、素材拍摄、可用素材筛选、节奏剪辑、字幕包装、成片导出、TikTok 上传发布。',
    workflow: [
      '确定对标视频',
      '选择产品',
      '搭建拍摄场景',
      '拍摄素材',
      '挑选可用素材',
      '剪辑成片',
      '上传 TikTok',
    ],
    tools: ['剪映', 'Premiere Pro', 'After Effects', 'Photoshop', 'TikTok'],
    note: '该项目可以公开展示，包含截图和两个视频预览。首页只展示图片封面，视频在详情或弹窗中播放。',
    problemSolving: [
      '根据对标视频拆解产品卖点和镜头节奏',
      '从拍摄素材中筛选可用画面',
      '通过字幕包装和节奏剪辑强化产品表达',
      '适配 TikTok 平台发布标题、简介和视频格式',
    ],
    deliverables: ['产品种草视频', '视频封面', '上传发布素材'],
    cover: '/assets/projects/tiktok-product/cover.jpg',
    homePreviewImage: '/assets/projects/tiktok-product/cover.jpg',
    video: '',
    videos: [
      {
        title: 'TikTok 产品种草视频 01',
        src: '/assets/projects/tiktok-product/preview-01.mp4',
        poster: '/assets/projects/tiktok-product/still-01.jpg',
      },
      {
        title: 'TikTok 产品种草视频 02',
        src: '/assets/projects/tiktok-product/preview-02.mp4',
        poster: '/assets/projects/tiktok-product/still-02.jpg',
      },
    ],
    gallery: [
      '/assets/projects/tiktok-product/cover.jpg',
      '/assets/projects/tiktok-product/still-01.jpg',
      '/assets/projects/tiktok-product/still-02.jpg',
      '/assets/projects/tiktok-product/still-03.jpg',
    ],
    previewImages: [
      '/assets/projects/tiktok-product/still-01.jpg',
      '/assets/projects/tiktok-product/still-02.jpg',
      '/assets/projects/tiktok-product/still-03.jpg',
    ],
    processImages: [],
    tags: ['可公开视频', '产品种草', '短视频剪辑', '拍摄执行', 'TikTok上传'],
    isReady: true,
    comingSoonText: '',
    tone: 'cyan',
    imageFit: 'portrait-safe',
    imagePosition: 'center',
  },
];

export const workflow = [
  '剧本阅读与评估',
  '剧情梳理与轻改编',
  '资产设计',
  '提示词生成',
  'AI视频生成',
  '剪辑成片',
  '成片修改',
  '交付整理',
];

export const skills = [
  'AI短剧视觉创作',
  '分镜与镜头逻辑',
  '场景氛围设计',
  '提示词工程',
  'AI短剧工作流',
  'UE5基础场景制作',
  '剪辑与短视频包装',
  '角色真人化设计',
  '质检与返工优化',
];
