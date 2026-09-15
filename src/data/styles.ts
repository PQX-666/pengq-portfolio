export interface StyleMeta {
  id: 'deepspace' | 'terminal' | 'bento' | 'swiss' | 'story' | 'brutalism' | 'memphis' | 'bauhaus' | 'pop' | 'riso'
  path: string
  index: string
  name: string
  nameEn: string
  tagline: string
  description: string
  /** 这一页想证明的技术点 */
  stack: string[]
  accent: string
}

export const styles: StyleMeta[] = [
  {
    id: 'deepspace',
    path: '/deepspace',
    index: '01',
    name: '深空星云',
    nameEn: 'DEEP SPACE',
    tagline: '滚动即镜头推进',
    description:
      '手写 GLSL 噪声着色器生成缓慢流动的星云，三千余粒子构成前景星场。滚动位置驱动 3D 相机纵深推进，鼠标带来极轻微的视差错觉。',
    stack: ['three.js', 'GLSL fBm 噪声', '滚动驱动相机', 'DPR 自适应'],
    accent: '#6d5dfc',
  },
  {
    id: 'terminal',
    path: '/terminal',
    index: '02',
    name: '终端',
    nameEn: 'TERMINAL',
    tagline: '把简历做成一门命令行',
    description:
      '真实可交互的 shell —— 支持 Tab 补全、方向键历史、Ctrl+L 清屏。经历被组织成虚拟文件系统，用 ls 浏览、cat 展开任意章节全文。',
    stack: ['命令解析器', '虚拟文件系统', '键盘可达', 'aria-live 输出'],
    accent: '#39ff14',
  },
  {
    id: 'bento',
    path: '/bento',
    index: '03',
    name: '玻璃九宫格',
    nameEn: 'BENTO',
    tagline: '一张个人仪表盘',
    description:
      '非对称 CSS Grid 拼出大小不一的卡片，8px 精致模糊的玻璃质感配 1px 亮边。悬停时卡片轻微 3D 倾斜，边框流光沿 conic-gradient 巡游。',
    stack: ['CSS Grid', 'backdrop-filter', '@property 渐变', '数字滚动'],
    accent: '#22d3ee',
  },
  {
    id: 'swiss',
    path: '/swiss',
    index: '04',
    name: '瑞士排版',
    nameEn: 'SWISS',
    tagline: '零特效，只靠排版',
    description:
      '严格 12 列网格与可见分隔线，超大中文标题流式缩放到 10vw。文字按中文句末标点逐行从遮罩下推入，按 G 键可调出网格叠层。',
    stack: ['12 列网格', 'clamp() 流式排版', '遮罩逐行显现', '悬挂标点'],
    accent: '#e63946',
  },
  {
    id: 'story',
    path: '/story',
    index: '05',
    name: '滚动叙事',
    nameEn: 'SCROLL STORY',
    tagline: '最长的版本，慢慢读',
    description:
      '左侧粘性章节轴随滚动填充、逐章点亮，每章配一幅手绘 SVG 图形。十二个章节，从入学写到现在，以及更远的地方。',
    stack: ['position: sticky', 'IntersectionObserver', 'SVG 手绘', '进度联动'],
    accent: '#f0a868',
  },
  {
    id: 'brutalism',
    path: '/brutalism',
    index: '06',
    name: '新粗野主义',
    nameEn: 'NEO-BRUTALISM',
    tagline: '硬阴影与撞色',
    description:
      '4px 纯黑描边配零模糊硬阴影，悬停时整块抬起、阴影拉长。亮黄与品红直接对撞，没有任何渐变的和事佬。',
    stack: ['零模糊硬阴影', '粗描边', '撞色色块', '无渐变'],
    accent: '#FFE600',
  },
  {
    id: 'memphis',
    path: '/memphis',
    index: '07',
    name: '孟菲斯',
    nameEn: 'MEMPHIS',
    tagline: '八十年代的几何狂欢',
    description:
      'SVG pattern 平铺出圆点与斜纹，卡片以不同角度散落。波浪、三角、锯齿随意堆叠，像贴满贴纸的黑板。',
    stack: ['SVG pattern 平铺', '不规则旋转', '几何装饰', '多色撞色'],
    accent: '#FF2FB9',
  },
  {
    id: 'bauhaus',
    path: '/bauhaus',
    index: '08',
    name: '包豪斯',
    nameEn: 'BAUHAUS',
    tagline: '三原色与基本几何',
    description:
      '红黄蓝三原色，只用圆、方、三角三种形状。clip-path 裁出三角形，半圆靠 border-radius 得到，几何本身就是版面。',
    stack: ['clip-path 几何', '三原色', '非对称网格', '构成主义'],
    accent: '#1D4ED8',
  },
  {
    id: 'pop',
    path: '/pop',
    index: '09',
    name: '波普漫画',
    nameEn: 'POP COMIC',
    tagline: '把经历画成漫画分镜',
    description:
      '半调网点铺底，粗描边字做拟声词。经历被切成大小不一的分镜格，每格配一句气泡台词，翻开就是一页漫画。',
    stack: ['半调网点', 'text-stroke 描边字', '分镜 grid', 'CSS 气泡'],
    accent: '#FF4B3E',
  },
  {
    id: 'riso',
    path: '/riso',
    index: '10',
    name: '孔版印刷',
    nameEn: 'RISOGRAPH',
    tagline: '专色叠印的错版美学',
    description:
      '两种专色用 multiply 叠加，重叠处自己生出第三色。文字故意错开几像素，模拟丝网印刷套印不准的手感。',
    stack: ['mix-blend-mode 叠印', '套印错位', '半调网点', '纸感底色'],
    accent: '#2B6CF6',
  },
]

export const styleById = (id: StyleMeta['id']) => styles.find((s) => s.id === id)!
