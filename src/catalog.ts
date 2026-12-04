// SPDX-FileCopyrightText: 2026 Reef Ruan
// SPDX-License-Identifier: AGPL-3.0-only

import c200Package from "../style-packs/packages/fuji-film-c200/package.json";
import naturaPackage from "../style-packs/packages/fuji-film-natura-1600/package.json";
import pro160Package from "../style-packs/packages/fuji-film-pro-160ns/package.json";
import pro400Package from "../style-packs/packages/fuji-film-pro-400h/package.json";
import proviaPackage from "../style-packs/packages/fuji-film-provia-100f/package.json";
import superiaPackage from "../style-packs/packages/fuji-film-superia-xtra-400/package.json";
import luminousPackage from "../style-packs/packages/luminous-mist-portrait/package.json";
import skinPackage from "../style-packs/packages/skin-tone-adaptive-fidelity/package.json";
import skinChartClassic from "../style-packs/packages/skin-tone-adaptive-fidelity/references/01.jpg?url";
import skinChartPassport from "../style-packs/packages/skin-tone-adaptive-fidelity/references/02.jpg?url";

type PhotoCredit = {
  author: string;
  source: string;
  license: string;
  licenseUrl: string;
};

export type Preset = {
  id: string;
  name: string;
  en: string;
  version: string;
  category: "胶片" | "模拟" | "黑白" | "效果";
  kind?: "effect";
  image: string;
  references: string[];
  ratio: string;
  description: string;
  note: string;
  tags: string[];
  palette: string[];
  link: string;
  linkBackup?: string;
  number: string;
  release: "正式版" | "BETA" | "候选";
  availability: "本地候选" | "公开预览" | "私有试用";
  photoCredit?: PhotoCredit;
  referenceCredits?: PhotoCredit[];
  sourceLinks?: Array<{ label: string; url: string }>;
  photoLinks?: Array<{ label: string; url: string; credit: string }>;
  adjustmentHints?: string[];
  packageContents?: string;
  downloadLabel?: string;
  downloadUrl?: string;
  downloadUrlBackup?: string;
  packageUrl?: string;
  loadStyleMarkdown?: () => Promise<string>;
  loadSourcesMarkdown?: () => Promise<string>;
  skillPackage?: boolean;
  comparisonBefore?: string;
};

const portalDetail = (id: string) =>
  `https://reefruan.github.io/tonerelay-portal/?preset=${id}#gallery`;
const asset = (id: string, name = "cover.jpg") =>
  `${import.meta.env.BASE_URL}presets/${id}/${name}`;
const references = (id: string) =>
  ["reference-01.jpg", "reference-02.jpg", "reference-03.jpg"].map((name) =>
    asset(id, name),
  );
type PublishedPack = {
  version: string;
  content: { cover_reference: string; references: string[] };
  sources: Array<{ creator: string; url: string; license: string; license_url: string }>;
};
const publishedPacks: Record<string, PublishedPack> = {
  "fuji-film-c200": c200Package,
  "fuji-film-natura-1600": naturaPackage,
  "fuji-film-pro-160ns": pro160Package,
  "fuji-film-pro-400h": pro400Package,
  "fuji-film-provia-100f": proviaPackage,
  "fuji-film-superia-xtra-400": superiaPackage,
};
const previewAsset = (id: string, number: number) =>
  `${import.meta.env.BASE_URL}previews/${id}/${String(number).padStart(2, "0")}.webp`;
const publishedReferences = (id: string) =>
  publishedPacks[id].content.references.map((_, index) => previewAsset(id, index + 1));
const publishedCover = (id: string) => {
  const number = Number(publishedPacks[id].content.cover_reference.match(/(\d+)\.jpg$/)?.[1] ?? "1");
  return previewAsset(id, number);
};
const publishedCredits = (id: string): PhotoCredit[] =>
  publishedPacks[id].sources.map((source) => ({
    author: source.creator,
    source: source.url,
    license: source.license,
    licenseUrl: source.license_url,
  }));
const publishedCoverCredit = (id: string) => {
  const number = Number(publishedPacks[id].content.cover_reference.match(/(\d+)\.jpg$/)?.[1] ?? "1");
  return publishedCredits(id)[number - 1];
};
const packageDirectory = (id: string) =>
  `https://github.com/ReefRuan/tonerelay-portal/tree/main/style-packs/packages/${id}`;
const packageDownload = (id: string) =>
  `https://github.com/ReefRuan/tonerelay-portal/raw/refs/heads/main/style-packs/downloads/${id}-v${publishedPacks[id].version}.zip`;
const packageDownloadBackup = (id: string) =>
  `https://gitee.com/ReefRuan/tonerelay-portal/raw/main/style-packs/downloads/${id}-v${publishedPacks[id].version}.zip`;
const effectPackageDirectory = (id: string) =>
  `https://github.com/ReefRuan/tonerelay-portal/tree/main/style-packs/packages/${id}`;
const effectPackageDownload = (id: string, version: string, linksOnly = false) =>
  `https://github.com/ReefRuan/tonerelay-portal/raw/refs/heads/main/style-packs/downloads/${id}-v${version}${linksOnly ? "-links" : ""}.zip`;

const effectCover = (title: string, subtitle: string, status: string, colors: [string, string, string], label = "效果包") => {
  const [dark, middle, light] = colors;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1100">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${dark}"/><stop offset=".6" stop-color="${middle}"/><stop offset="1" stop-color="${light}"/></linearGradient></defs>
    <rect width="900" height="1100" fill="url(#g)"/>
    <path d="M90 250h720M90 520h720M90 790h720" stroke="white" stroke-opacity=".28" stroke-width="2"/>
    <circle cx="450" cy="520" r="230" fill="none" stroke="white" stroke-opacity=".58" stroke-width="3"/>
    <circle cx="450" cy="520" r="135" fill="none" stroke="white" stroke-opacity=".32" stroke-width="3"/>
    <circle cx="450" cy="520" r="9" fill="white"/>
    <text x="90" y="105" fill="white" font-family="sans-serif" font-size="24" letter-spacing="7">${label} · ${status}</text>
    <text x="90" y="940" fill="white" font-family="serif" font-size="64">${title}</text>
    <text x="90" y="994" fill="white" fill-opacity=".75" font-family="monospace" font-size="20" letter-spacing="5">${subtitle}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

export const presets: Preset[] = [
  ...([
    ["film-400h-original", "400H", "温和连贯的中上调，保留暖光、冷影与干净中性。", "#354348", "#91a095", "#e0c7bd"],
    ["film-800z-original", "800Z", "抬起暗部、收住白端，保留暖材料与冷色环境的分离。", "#243d42", "#838669", "#d3ae83"],
    ["film-160ns-original", "160NS", "中调与阴影偏青绿，保留受光暖材料和场景亮度。", "#2d4845", "#8d9c87", "#dbd1b5"],
    ["film-ilford-hp5", "ILFORD HP5", "黑白灰阶中保留中间调与暗部的层次。", "#222222", "#777777", "#d5d5d5"],
    ["film-general-a-soft-clear", "柔和轻透", "保留天空和水的冷色，暗部柔和可读。", "#344a57", "#90a8a5", "#ebd2b5"],
    ["film-general-b-dense-separation", "浓郁分色", "冷暖分离、保留中性材料与暗部密度。", "#283c42", "#7d826b", "#cfaa82"],
  ] as const).map(([id, name, description, dark, middle, light], index): Preset => ({
    id, name, en: name, version: "2026-12-04", category: id === "film-ilford-hp5" ? "黑白" : "胶片",
    image: `${import.meta.env.BASE_URL}film-comparisons/${id}.webp`,
    comparisonBefore: `${import.meta.env.BASE_URL}film-comparisons/${["film-800z-original", "film-160ns-original", "film-general-a-soft-clear"].includes(id) ? "before-5364.webp" : "before.webp"}`, references: [], ratio: "3 / 2",
    description, note: "Skill 完整包包含正文与相对路径参考图；交给 Agent 使用。",
    tags: ["Film Skill", "Lightroom"], palette: [dark, middle, light], link: portalDetail(id),
    number: `S0${index + 1}`, release: "候选", availability: "公开预览", skillPackage: true,
    downloadUrl: `https://reefruan.github.io/tonerelay-portal/film-skills/${id}-20261204-v2.zip`,
    loadStyleMarkdown: () => import(`./film-skills/${id}.md?raw`).then((module) => module.default),
    loadSourcesMarkdown: () => import(`./film-skills/${id}-reference.md?raw`).then((module) => module.default),
  })),
  {
    id: "skin-tone-adaptive-fidelity",
    name: "自适应肤色保护",
    en: "ADAPTIVE SKIN FIDELITY",
    version: `v${skinPackage.version}`,
    category: "效果",
    kind: "effect",
    image: effectCover("自适应肤色", "ADAPTIVE SKIN FIDELITY", "公开候选", ["#202c38", "#506d78", "#b4a79a"]),
    references: [skinChartClassic, skinChartPassport],
    ratio: "4 / 5",
    description: "人物整体偏色而背景应保留时，先在独立工作副本核验原生主体蒙版，再小步局部修正；用同图数字采样板检查肤色、衣物、蒙版边缘和背景，同时尊重现场光与现有风格。",
    note: "公开候选。已有单张照片的原生主体创建与参数回读记录，但当前 MCP 没有通用独立工作副本创建工具；缺少副本就停止此路径。主体不等于皮肤选区，覆盖与边缘仍须看图。色卡照片只展示实体外观；多肤色、同拍色卡及 Lightroom 成对效果尚未验证，不能宣称已实测提高色准。",
    tags: ["Skin Tone", "Color Check", "Style Guard"],
    palette: [],
    link: portalDetail("skin-tone-adaptive-fidelity"),
    number: "E01",
    release: "候选",
    availability: "公开预览",
    referenceCredits: [
      { author: "ColorScientist", source: "https://commons.wikimedia.org/wiki/File:ColorChecker100423.jpg", license: "Public domain (PD-self)", licenseUrl: "https://commons.wikimedia.org/wiki/File:ColorChecker100423.jpg" },
      { author: "Robert Cooke", source: "https://commons.wikimedia.org/wiki/File:X-Rite_ColorChecker_Passport_-_27_Jan._2013.jpg", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/" },
    ],
    adjustmentHints: ["先检查主体蒙版，肤色自然、背景少动", "保留现在的风格，只修正脸颈断色", "主体包含衣服时，不要直接给整个人调肤色", "按同场色卡检查色准"],
    packageContents: "包含原生主体蒙版操作提示词、来源与照片署名、两张获许可的实体色卡外观照片；色卡照片不提供标准色值。",
    downloadLabel: "下载完整效果包 ZIP",
    packageUrl: effectPackageDirectory("skin-tone-adaptive-fidelity"),
    downloadUrl: effectPackageDownload("skin-tone-adaptive-fidelity", skinPackage.version),
    loadStyleMarkdown: () => import("../style-packs/packages/skin-tone-adaptive-fidelity/effect.md?raw").then((module) => module.default),
    loadSourcesMarkdown: () => import("../style-packs/packages/skin-tone-adaptive-fidelity/sources.md?raw").then((module) => module.default),
  },
  {
    id: "luminous-mist-portrait",
    name: "朦胧发光人像",
    en: "LUMINOUS MIST PORTRAIT",
    version: `v${luminousPackage.version}`,
    category: "效果",
    kind: "effect",
    image: effectCover("朦胧发光", "LUMINOUS MIST PORTRAIT", "链接版候选", ["#222932", "#6d756f", "#d2bc9a"]),
    references: [],
    ratio: "4 / 5",
    description: "从照片已有的亮源塑造柔和光晕与空气感，保留人物清晰度、自然肤色和背景层次；可单独使用，也可与风格包组合。",
    note: "公开链接版候选：可阅读或下载完整提示词，并从原站直链查看六张教程照片；包与网页均不托管这些照片。Lightroom 成对效果尚未验证。黑柔、金柔、白柔只是可选观感方向，尚无实体滤镜的同场对照。",
    tags: ["Glow", "Mist", "Portrait", "Forest", "Black Mist", "Gold Mist", "White Mist"],
    palette: [],
    link: portalDetail("luminous-mist-portrait"),
    number: "E02",
    release: "候选",
    availability: "公开预览",
    adjustmentHints: ["高光更发光", "更朦胧，但人清楚", "更黑柔", "更金柔", "更白柔", "更森系", "肤色自然，背景少动"],
    photoLinks: [
      { label: "01 · 高光泛光成片", url: "https://phlearn.com/wp-content/uploads/2026/08/top-image-after-4.jpg", credit: "PHLEARN；照片署名 A.C.／Hannah Popowski，单张待核" },
      { label: "02 · 同图编辑前", url: "https://phlearn.com/wp-content/uploads/2026/08/top-image-before-4.jpg", credit: "PHLEARN；照片署名 A.C.／Hannah Popowski，单张待核" },
      { label: "03 · 柔焦人像", url: "https://k.sinaimg.cn/n/tech/crawl/20170704/q6nC-fyhskrq2572915.jpg/w700d1q75cms.jpg?by=cms_fixed_width", credit: "蜂鸟网／新浪；摄影师待核" },
      { label: "04 · 同教程近肖像", url: "https://k.sinaimg.cn/n/tech/crawl/20170704/U3Q2-fyhskrq2572944.jpg/w700d1q75cms.jpg?by=cms_fixed_width", credit: "蜂鸟网／新浪；摄影师待核" },
      { label: "05 · 森林暖光成片", url: "https://phlearn.com/wp-content/uploads/2025/02/top-image-after_f20559.jpg", credit: "PHLEARN；照片 Luca Storelli" },
      { label: "06 · 同图编辑前", url: "https://phlearn.com/wp-content/uploads/2025/02/top-image-before_cca829.jpg", credit: "PHLEARN；照片 Luca Storelli" },
    ],
    sourceLinks: [
      { label: "PHLEARN：人像高光泛光前后图（Photoshop）", url: "https://phlearn.com/tutorial/cinematic-highlight-glow-in-photoshop/" },
      { label: "蜂鸟网／新浪：复古柔焦人像", url: "https://tech.sina.cn/digi/dc/2017-07-04/detail-ifyhrxsk1681640.d.html?vt=4" },
      { label: "PHLEARN：森系人像蒙版塑光前后图（Lightroom）", url: "https://phlearn.com/tutorial/30-days-lightroom-day-6/" },
    ],
    packageContents: "包含效果提示词、来源索引和六张教程照片的原站链接；ZIP 不包含照片文件。",
    downloadLabel: "下载文字链接包 ZIP",
    packageUrl: effectPackageDirectory("luminous-mist-portrait"),
    downloadUrl: effectPackageDownload("luminous-mist-portrait", luminousPackage.version, true),
    loadStyleMarkdown: () => import("../style-packs/packages/luminous-mist-portrait/effect.md?raw").then((module) => module.default),
    loadSourcesMarkdown: () => import("../style-packs/packages/luminous-mist-portrait/sources.md?raw").then((module) => module.default),
  },
  {
    id: "fuji-film-c200",
    name: "C200",
    en: "FUJICOLOR C200",
    version: "v1.1.0",
    category: "胶片",
    image: publishedCover("fuji-film-c200"),
    references: publishedReferences("fuji-film-c200"),
    ratio: "4 / 5",
    description: "服务于日常人物、旅行与环境叙事的清爽彩色负片关系。",
    note: "适合日常人物、旅行与环境记录，颜色亲近、清爽，有生活感。",
    tags: ["Film Stock", "Everyday"],
    palette: ["#263e51", "#7f966e", "#c77950", "#e0b27c"],
    link: portalDetail("fuji-film-c200"),
    number: "R01",
    release: "正式版",
    availability: "公开预览",
    photoCredit: publishedCoverCredit("fuji-film-c200"),
    referenceCredits: publishedCredits("fuji-film-c200"),
    downloadUrl: packageDownload("fuji-film-c200"),
    downloadUrlBackup: packageDownloadBackup("fuji-film-c200"),
    packageUrl: packageDirectory("fuji-film-c200"),
    loadStyleMarkdown: () => import("../style-packs/packages/fuji-film-c200/style.md?raw").then((module) => module.default),
  },
  {
    id: "fuji-film-natura-1600",
    name: "NATURA 1600",
    en: "FUJICOLOR NATURA 1600",
    version: "v1.1.0",
    category: "胶片",
    image: publishedCover("fuji-film-natura-1600"),
    references: publishedReferences("fuji-film-natura-1600"),
    ratio: "4 / 5",
    description: "在可用光有限、色温混杂或明暗跨度很大时保留现场关系。",
    note: "适合可用光、夜间街景和混合光，保留环境的暗部重量与局部颜色。",
    tags: ["Film Stock", "Low Light"],
    palette: ["#111a24", "#30505b", "#8c5944", "#d09a67"],
    link: portalDetail("fuji-film-natura-1600"),
    number: "R02",
    release: "正式版",
    availability: "公开预览",
    photoCredit: publishedCoverCredit("fuji-film-natura-1600"),
    referenceCredits: publishedCredits("fuji-film-natura-1600"),
    downloadUrl: packageDownload("fuji-film-natura-1600"),
    downloadUrlBackup: packageDownloadBackup("fuji-film-natura-1600"),
    packageUrl: packageDirectory("fuji-film-natura-1600"),
    loadStyleMarkdown: () => import("../style-packs/packages/fuji-film-natura-1600/style.md?raw").then((module) => module.default),
  },
  {
    id: "fuji-film-pro-160ns",
    name: "PRO 160NS",
    en: "FUJIFILM PRO 160NS",
    version: "v1.2.0",
    category: "胶片",
    image: publishedCover("fuji-film-pro-160ns"),
    references: publishedReferences("fuji-film-pro-160ns"),
    ratio: "4 / 5",
    description: "以主体可读性、亮部余量和场景内颜色关系为先的彩色负片。",
    note: "适合人物与高反差场景，保护肤色、白色材料和深色主体的层次。",
    tags: ["Film Stock", "Portrait"],
    palette: ["#516b6e", "#829184", "#ad9381", "#e5d0b9"],
    link: portalDetail("fuji-film-pro-160ns"),
    number: "R03",
    release: "正式版",
    availability: "公开预览",
    photoCredit: publishedCoverCredit("fuji-film-pro-160ns"),
    referenceCredits: publishedCredits("fuji-film-pro-160ns"),
    downloadUrl: packageDownload("fuji-film-pro-160ns"),
    downloadUrlBackup: packageDownloadBackup("fuji-film-pro-160ns"),
    packageUrl: packageDirectory("fuji-film-pro-160ns"),
    loadStyleMarkdown: () => import("../style-packs/packages/fuji-film-pro-160ns/style.md?raw").then((module) => module.default),
  },
  {
    id: "fuji-film-pro-400h",
    name: "PRO 400H",
    en: "FUJICOLOR PRO 400H",
    version: "v1.1.0",
    category: "胶片",
    image: publishedCover("fuji-film-pro-400h"),
    references: publishedReferences("fuji-film-pro-400h"),
    ratio: "4 / 5",
    description: "柔和连续的色调为人物、白色材料与冷色环境留出各自位置。",
    note: "适合人物、婚礼与柔和环境，色调连续但不会把所有画面染成同一种颜色。",
    tags: ["Film Stock", "Soft"],
    palette: ["#37535a", "#7da08e", "#bf9284", "#e4c9ae"],
    link: portalDetail("fuji-film-pro-400h"),
    number: "R04",
    release: "正式版",
    availability: "公开预览",
    photoCredit: publishedCoverCredit("fuji-film-pro-400h"),
    referenceCredits: publishedCredits("fuji-film-pro-400h"),
    downloadUrl: packageDownload("fuji-film-pro-400h"),
    downloadUrlBackup: packageDownloadBackup("fuji-film-pro-400h"),
    packageUrl: packageDirectory("fuji-film-pro-400h"),
    loadStyleMarkdown: () => import("../style-packs/packages/fuji-film-pro-400h/style.md?raw").then((module) => module.default),
  },
  {
    id: "fuji-film-provia-100f",
    name: "PROVIA 100F",
    en: "FUJICHROME PROVIA 100F",
    version: "v1.1.0",
    category: "胶片",
    image: publishedCover("fuji-film-provia-100f"),
    references: publishedReferences("fuji-film-provia-100f"),
    ratio: "4 / 5",
    description: "认真安排曝光位置，让现场暖色、冷色与中性物彼此清楚。",
    note: "适合光线明确的风景与城市画面，颜色清楚、有边界，不过度追求饱和。",
    tags: ["Slide Film", "Color"],
    palette: ["#183f63", "#39789a", "#629084", "#e1b36a"],
    link: portalDetail("fuji-film-provia-100f"),
    number: "R05",
    release: "正式版",
    availability: "公开预览",
    photoCredit: publishedCoverCredit("fuji-film-provia-100f"),
    referenceCredits: publishedCredits("fuji-film-provia-100f"),
    downloadUrl: packageDownload("fuji-film-provia-100f"),
    downloadUrlBackup: packageDownloadBackup("fuji-film-provia-100f"),
    packageUrl: packageDirectory("fuji-film-provia-100f"),
    loadStyleMarkdown: () => import("../style-packs/packages/fuji-film-provia-100f/style.md?raw").then((module) => module.default),
  },
  {
    id: "fuji-film-superia-xtra-400",
    name: "SUPERIA X-TRA 400",
    en: "FUJICOLOR SUPERIA X-TRA 400",
    version: "v1.1.0",
    category: "胶片",
    image: publishedCover("fuji-film-superia-xtra-400"),
    references: publishedReferences("fuji-film-superia-xtra-400"),
    ratio: "4 / 5",
    description: "为街头、旅行和家庭记录保留不同现场光线的日用负片观感。",
    note: "适合街头、旅行和家庭记录，保留现场差异，带有自然的日常感。",
    tags: ["Film Stock", "Everyday"],
    palette: ["#233f4c", "#668a67", "#b96545", "#d79a59"],
    link: portalDetail("fuji-film-superia-xtra-400"),
    number: "R06",
    release: "正式版",
    availability: "公开预览",
    photoCredit: publishedCoverCredit("fuji-film-superia-xtra-400"),
    referenceCredits: publishedCredits("fuji-film-superia-xtra-400"),
    downloadUrl: packageDownload("fuji-film-superia-xtra-400"),
    downloadUrlBackup: packageDownloadBackup("fuji-film-superia-xtra-400"),
    packageUrl: packageDirectory("fuji-film-superia-xtra-400"),
    loadStyleMarkdown: () => import("../style-packs/packages/fuji-film-superia-xtra-400/style.md?raw").then((module) => module.default),
  },
  {
    id: "beta-fuji-film-c200",
    name: "C200",
    en: "FUJICOLOR C200",
    version: "v1.0",
    category: "胶片",
    image: asset("fuji-film-c200"),
    references: references("fuji-film-c200"),
    ratio: "1024 / 685",
    description: "柔和但仍有颜色，像一卷认真记录日常的彩色负片。",
    note: "明亮处温和过渡，暗部保留环境层次；蓝绿、红黄与肤色保持生活化分离，不把所有场景推成复古棕。",
    tags: ["Color Negative", "Daylight", "Everyday"],
    palette: ["#314a60", "#718869", "#b76f4a", "#e7d3ae"],
    link: portalDetail("beta-fuji-film-c200"),
    number: "B01",
    release: "BETA",
    availability: "公开预览",
  },
  {
    id: "fuji-film-superia-venus-800",
    name: "SUPERIA VENUS 800",
    en: "SUPERIA VENUS 800",
    version: "v1.0",
    category: "胶片",
    image: asset("fuji-film-superia-venus-800"),
    references: references("fuji-film-superia-venus-800"),
    ratio: "1023 / 678",
    description: "为可用光、旅行记录与夜间抓拍保留现场的颜色关系。",
    note: "暖灯、雨夜反光与冷绿环境按场景保留；暗部有重量但仍能看见主体，不把每张照片统一成夜景蓝。",
    tags: ["High Speed Film", "Low Light", "Travel"],
    palette: ["#17222a", "#315f5a", "#a4674a", "#dcaf73"],
    link: portalDetail("fuji-film-superia-venus-800"),
    number: "B02",
    release: "BETA",
    availability: "公开预览",
  },
  {
    id: "fuji-x100v-astia",
    name: "柔雅",
    en: "ASTIA / SOFT",
    version: "v1.0",
    category: "模拟",
    image: asset("fuji-x100v-astia"),
    references: references("fuji-x100v-astia"),
    ratio: "16 / 9",
    description: "柔和的对比与清楚的色彩并存，让人物和日常场景更从容。",
    note: "优先保护肤色与高光，把饱和度留在主体而非全局；适合人像、阴天环境与室内混合光。",
    tags: ["Film Simulation", "Portrait", "Soft"],
    palette: ["#516d6c", "#a27c69", "#cfad91", "#ede0c9"],
    link: portalDetail("fuji-x100v-astia"),
    number: "B03",
    release: "BETA",
    availability: "公开预览",
  },
  {
    id: "fuji-x100v-classic-chrome",
    name: "经典铬色",
    en: "CLASSIC CHROME",
    version: "v1.0",
    category: "模拟",
    image: asset("fuji-x100v-classic-chrome"),
    references: references("fuji-x100v-classic-chrome"),
    ratio: "3 / 2",
    description: "克制的饱和度和有分量的中间调，适合街头与纪实观看。",
    note: "压住过亮颜色但保留红、蓝、绿的辨识度；灰天、砖墙与城市表面保持自然密度。",
    tags: ["Film Simulation", "Street", "Muted"],
    palette: ["#384247", "#727a73", "#9c8067", "#c7c1ae"],
    link: portalDetail("fuji-x100v-classic-chrome"),
    number: "B04",
    release: "BETA",
    availability: "公开预览",
  },
  {
    id: "fuji-x100v-classic-negative",
    name: "经典负片",
    en: "CLASSIC NEGATIVE",
    version: "v1.0",
    category: "模拟",
    image: asset("fuji-x100v-classic-negative"),
    references: references("fuji-x100v-classic-negative"),
    ratio: "3 / 2",
    description: "颜色有记忆感，亮暗两端更有性格，却不牺牲主体层次。",
    note: "用色相之间的距离建立旧照片气质，保护肤色和白色高光；混合光与户外场景分别判断。",
    tags: ["Film Simulation", "Negative", "Memory"],
    palette: ["#244e51", "#777951", "#b56f45", "#d7c4a1"],
    link: portalDetail("fuji-x100v-classic-negative"),
    number: "B05",
    release: "BETA",
    availability: "公开预览",
  },
  {
    id: "fuji-x100v-eterna",
    name: "永恒电影",
    en: "ETERNA / CINEMA",
    version: "v1.0",
    category: "模拟",
    image: asset("fuji-x100v-eterna"),
    references: references("fuji-x100v-eterna"),
    ratio: "4 / 5",
    description: "低反差、低饱和，但阴影与亮部仍各自留有叙事空间。",
    note: "高光缓慢落下，中间调连续，现场色温不过度校正；适合人物、阴天风景与低照度城市。",
    tags: ["Film Simulation", "Cinema", "Low Contrast"],
    palette: ["#2d4145", "#647775", "#9a8170", "#c8bca6"],
    link: portalDetail("fuji-x100v-eterna"),
    number: "B06",
    release: "BETA",
    availability: "公开预览",
  },
  {
    id: "fuji-x100v-monochrome",
    name: "单色",
    en: "MONOCHROME",
    version: "v1.0",
    category: "黑白",
    image: asset("fuji-x100v-monochrome"),
    references: references("fuji-x100v-monochrome"),
    ratio: "16 / 9",
    description: "让光线、结构与表面纹理接管画面，而不是只追求纯黑纯白。",
    note: "中灰承担主体信息，高光保留质地，暗部不轻易封死；适合建筑、环境和日常细节。",
    tags: ["Film Simulation", "Monochrome", "Structure"],
    palette: ["#242625", "#5f625f", "#9c9d96", "#dcdbd3"],
    link: portalDetail("fuji-x100v-monochrome"),
    number: "B07",
    release: "BETA",
    availability: "公开预览",
  },
  {
    id: "fuji-x100v-provia",
    name: "标准正片",
    en: "PROVIA / STANDARD",
    version: "v1.0",
    category: "模拟",
    image: asset("fuji-x100v-provia"),
    references: references("fuji-x100v-provia"),
    ratio: "16 / 9",
    description: "自然、清楚、不过度表演，作为可靠的标准色彩起点。",
    note: "中间调通透，蓝天、植被、红黄与肤色彼此分开；先保持可信，再按题材增加局部表达。",
    tags: ["Film Simulation", "Standard", "Natural"],
    palette: ["#42647a", "#6f8a64", "#b06b48", "#d8c8a5"],
    link: portalDetail("fuji-x100v-provia"),
    number: "B08",
    release: "BETA",
    availability: "公开预览",
  },
  {
    id: "fuji-x100v-velvia",
    name: "鲜艳正片",
    en: "VELVIA / VIVID",
    version: "v1.0",
    category: "模拟",
    image: asset("fuji-x100v-velvia"),
    references: references("fuji-x100v-velvia"),
    ratio: "16 / 9",
    description: "强烈、直接，让自然与城市里的蓝、绿、红、黄迅速建立重点。",
    note: "暗部更有重量，彩色主体更饱满，但白色与灰天仍是限幅器；适合风景与明确的色彩主体。",
    tags: ["Film Simulation", "Vivid", "Landscape"],
    palette: ["#245984", "#527d43", "#b33f32", "#e0ac36"],
    link: portalDetail("fuji-x100v-velvia"),
    number: "B09",
    release: "BETA",
    availability: "公开预览",
  },
];

// 保留旧 BETA 数据；当前展示正式风格与标明状态的效果候选。
// Lead the public gallery with photographic style covers. Effect packages still
// remain in the same catalog and appear after styles in the default view.
export const visiblePresets = presets.filter((preset) => preset.skillPackage);

export const categories = ["全部", "胶片", "黑白"] as const;
export type Category = (typeof categories)[number] | "模拟" | "效果";
