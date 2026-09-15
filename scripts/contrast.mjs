/**
 * 实测 WCAG 对比度。用法：node scripts/contrast.mjs
 *
 * 不要手算后直接下结论 —— alpha 合成后的实际色值很容易估错。
 *
 * 暗色五页：对每种风格取「最差背景」来测，玻璃卡片和面板都比页面底色更亮，
 *          对浅色文字而言那才是对比度最低的地方。
 * 亮色五页：深色字压在浅底或专色「墨面」上，逐个色对直接实测 ——
 *          亮色页真正会栽的地方不是底色，而是「专色当字色」（黄字 1.5:1、
 *          粉字 2.7:1），所以这里把每个墨面/字色组合都单独列出来。
 */

const srgbToLinear = (c) => {
  const v = c / 255
  return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
}

const luminance = ([r, g, b]) =>
  0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b)

const composite = (fg, bg, alpha) => fg.map((c, i) => alpha * c + (1 - alpha) * bg[i])

const ratio = (fg, bg) => {
  const [a, b] = [luminance(fg), luminance(bg)].sort((x, y) => y - x)
  return (a + 0.05) / (b + 0.05)
}

const hex = (h) => {
  const s = h.replace('#', '')
  return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16))
}

/** 白色叠层后的最差背景（玻璃卡片 / 面板比底色亮，浅色文字对比度更低） */
const overWhite = (bg, alpha) => composite([255, 255, 255], bg, alpha)

const grade = (r, min = 4.5) => (r >= 7 ? 'AAA ✓' : r >= min ? 'AA  ✓' : '不达标 ✗')

let failures = 0

/* ── 暗色五页 ─────────────────────────────────────────── */
const PAGES = [
  {
    name: '01 Deep Space',
    bg: '#05060f',
    worst: overWhite(hex('#05060f'), 0.06),
    ink: '#eef2ff',
    tokens: { dim: 0.7, faint: 0.58 },
  },
  {
    name: '02 Terminal',
    bg: '#050b07',
    worst: hex('#07110a'), // --term-panel，比页面底色亮
    ink: '#b9f2c6',
    tokens: { dim: 0.72, faint: 0.6 },
  },
  {
    name: '03 Bento',
    bg: '#07080d',
    worst: overWhite(hex('#07080d'), 0.06),
    ink: '#eaf6ff',
    tokens: { dim: 0.7, faint: 0.58 },
  },
  {
    name: '04 Swiss',
    bg: '#f4f2ee',
    worst: hex('#f4f2ee'), // 浅底：深色文字的最差情况就是底色本身
    ink: '#0a0a0b',
    tokens: {},
    extra: [{ label: 'ash #6a6a70', color: '#6a6a70' }],
  },
  {
    name: '05 Story',
    bg: '#14100c',
    worst: overWhite(hex('#14100c'), 0.06),
    ink: '#f5eee5',
    tokens: { dim: 0.7, faint: 0.58 },
  },
]

for (const page of PAGES) {
  const ink = hex(page.ink)
  console.log(`\n── ${page.name}   底 ${page.bg}（按最差背景测）`)

  // 主文字色对两种背景都应达标
  for (const [label, alpha] of Object.entries(page.tokens)) {
    const onBase = ratio(composite(ink, hex(page.bg), alpha), hex(page.bg))
    const onWorst = ratio(composite(ink, page.worst, alpha), page.worst)
    const worstRatio = Math.min(onBase, onWorst)
    if (worstRatio < 4.5) failures++
    console.log(
      `   ${label.padEnd(8)} ${String(alpha).padEnd(5)} 底色 ${onBase.toFixed(2).padStart(5)}:1 | 最差 ${onWorst.toFixed(2).padStart(5)}:1  ${grade(worstRatio)}`,
    )
  }

  for (const e of page.extra ?? []) {
    const r = ratio(hex(e.color), page.worst)
    if (r < 4.5) failures++
    console.log(`   ${e.label.padEnd(13)} ${r.toFixed(2).padStart(5)}:1  ${grade(r)}`)
  }
}

/* ── 亮色五页 ─────────────────────────────────────────── */
/* fg 给的是 token 原色，alpha 存在时先按该透明度合成到 bg 上再测。
   每个色对就是页面上真实存在的一处「字压底」组合。 */
const LIGHT_PAGES = [
  {
    name: '06 Neo-Brutalism',
    pairs: [
      { label: '墨 / 纸底', fg: '#0a0a0a', bg: '#faf7f0' },
      { label: 'dim / 纸底', fg: '#0a0a0a', bg: '#faf7f0', alpha: 0.74 },
      { label: 'dim / 亮黄卡', fg: '#0a0a0a', bg: '#ffe600', alpha: 0.74 },
      { label: '墨 / 品红卡', fg: '#0a0a0a', bg: '#ff3d7f' },
      { label: '墨 / 亮黄卡', fg: '#0a0a0a', bg: '#ffe600' },
      { label: '纸底字 / 墨块', fg: '#faf7f0', bg: '#0a0a0a' },
    ],
  },
  {
    name: '07 Memphis',
    pairs: [
      { label: '墨 / 纸底', fg: '#1a1a1a', bg: '#fffdf5' },
      { label: 'dim / 纸底', fg: '#1a1a1a', bg: '#fffdf5', alpha: 0.76 },
      { label: 'dim / 白卡', fg: '#1a1a1a', bg: '#ffffff', alpha: 0.76 },
      { label: '墨 / 亮青卡', fg: '#1a1a1a', bg: '#00e5ff' },
      { label: '墨 / 亮粉卡', fg: '#1a1a1a', bg: '#ff2fb9' },
      { label: '墨 / 亮黄卡', fg: '#1a1a1a', bg: '#ffd400' },
      { label: '深紫 / 纸底', fg: '#5b21b6', bg: '#fffdf5' },
      { label: '纸底字 / 深紫块', fg: '#fffdf5', bg: '#5b21b6' },
    ],
  },
  {
    name: '08 Bauhaus',
    pairs: [
      { label: '墨 / 纸底', fg: '#111111', bg: '#f5f1e8' },
      { label: 'dim / 纸底', fg: '#111111', bg: '#f5f1e8', alpha: 0.72 },
      { label: '墨 / 黄块', fg: '#111111', bg: '#f4c430' },
      { label: '墨 / 红块', fg: '#111111', bg: '#e63946' },
      { label: '纸底字 / 蓝块', fg: '#f5f1e8', bg: '#1d4ed8' },
    ],
  },
  {
    name: '09 Pop Comic',
    pairs: [
      { label: '墨 / 纸底', fg: '#111111', bg: '#fffaf0' },
      { label: 'dim / 纸底', fg: '#111111', bg: '#fffaf0', alpha: 0.76 },
      { label: 'dim / 白卡', fg: '#111111', bg: '#ffffff', alpha: 0.76 },
      { label: 'dim / 黄气泡', fg: '#111111', bg: '#ffd400', alpha: 0.76 },
      { label: '墨 / 亮黄格', fg: '#111111', bg: '#ffd400' },
      { label: '墨 / 亮红格', fg: '#111111', bg: '#ff4b3e' },
      { label: '白字 / 蓝标', fg: '#ffffff', bg: '#1f56e0' },
      { label: '亮蓝序号 / 纸底', fg: '#2e6bff', bg: '#fffaf0', large: true },
    ],
  },
  {
    name: '10 Risograph',
    pairs: [
      { label: '墨 / 纸底', fg: '#1b1b1b', bg: '#f2e9dc' },
      { label: '墨 / 浅纸卡', fg: '#1b1b1b', bg: '#faf4e8' },
      { label: 'dim / 浅纸卡', fg: '#1b1b1b', bg: '#faf4e8', alpha: 0.78 },
      { label: '墨 / 荧光粉面', fg: '#1b1b1b', bg: '#ff4c6a' },
      { label: '墨 / 绿面', fg: '#1b1b1b', bg: '#00a95c' },
      { label: '白字 / 深蓝面', fg: '#ffffff', bg: '#1c4fd0' },
    ],
  },
]

for (const page of LIGHT_PAGES) {
  console.log(`\n── ${page.name}   亮底（逐色对实测）`)

  for (const pair of page.pairs) {
    const bg = hex(pair.bg)
    const fg = pair.alpha === undefined ? hex(pair.fg) : composite(hex(pair.fg), bg, pair.alpha)
    const min = pair.large ? 3 : 4.5
    const r = ratio(fg, bg)
    if (r < min) failures++
    const note = pair.large ? '  （≥24px 粗体，按大字号 3:1）' : ''
    console.log(`   ${pair.label.padEnd(15)} ${r.toFixed(2).padStart(5)}:1  ${grade(r, min)}${note}`)
  }
}

/* Swiss 的巨型章节序号是刻意压到几乎看不见的水印，纯装饰、不承载独有信息
   （同组的章标题就在旁边且完全可读），按 WCAG 1.4.3 的 pure decoration 豁免。
   这里只报告数值，不计入失败。 */
console.log('\n── 装饰性元素（豁免，不计入 AA）')

const ghost = ratio(composite(hex('#0a0a0b'), hex('#f4f2ee'), 0.14), hex('#f4f2ee'))
console.log(`   Swiss 巨型章节序号 0.14   ${ghost.toFixed(2).padStart(5)}:1  —— 刻意弱化的水印`)

/* 孔版印刷的套印错位：字身是实心墨（14:1），粉/蓝只是偏出去的边缘 ——
   边缘不承载信息，字腔本身完全可读，按装饰处理。 */
const risoFringe = ratio(hex('#2b6cf6'), hex('#f2e9dc'))
console.log(
  `   Riso 套印错位边缘      ${risoFringe.toFixed(2).padStart(5)}:1  —— 字身墨色未计入本行`,
)

console.log(`\n${failures === 0 ? '所有正文达 AA ✓' : `${failures} 项未达 AA ✗`}`)
if (failures) process.exitCode = 1
