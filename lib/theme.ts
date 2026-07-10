import type { Area, Axis } from "./content";

export type BrandColor = "navy" | "mint" | "purple" | "sky" | "amber" | "coral";

export const AREA_COLOR: Record<Area, BrandColor> = {
  "컴퓨팅과 인공지능": "sky",
  "지식과 데이터": "purple",
  "지능과 알고리즘": "navy",
  "인공지능 설계와 구현": "mint",
  "인공지능과 상호작용": "coral",
  "사회와 인공지능": "amber",
};

export const AXIS_COLOR: Record<Axis, BrandColor> = {
  이해: "sky",
  협력: "mint",
  가치: "amber",
};

const BADGE_CLASSES: Record<BrandColor, string> = {
  navy: "bg-ink-100 text-ink-800",
  mint: "bg-brand-mint-100 text-brand-mint-500",
  purple: "bg-brand-purple-100 text-brand-purple-500",
  sky: "bg-brand-sky-100 text-brand-navy-700",
  amber: "bg-brand-amber-100 text-[#8a5c07]",
  coral: "bg-brand-coral-100 text-[#c23f2b]",
};

export function badgeClass(color: BrandColor): string {
  return `inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-semibold ${BADGE_CLASSES[color]}`;
}

const DOT_CLASSES: Record<BrandColor, string> = {
  navy: "bg-ink-800",
  mint: "bg-brand-mint-500",
  purple: "bg-brand-purple-500",
  sky: "bg-brand-sky-500",
  amber: "bg-brand-amber-500",
  coral: "bg-brand-coral-500",
};

export function dotClass(color: BrandColor): string {
  return `inline-block h-1.5 w-1.5 rounded-full ${DOT_CLASSES[color]}`;
}

export const SOLID_BG_CLASSES: Record<BrandColor, string> = {
  navy: "bg-ink-800",
  mint: "bg-brand-mint-500",
  purple: "bg-brand-purple-500",
  sky: "bg-brand-sky-500",
  amber: "bg-brand-amber-500",
  coral: "bg-brand-coral-500",
};

export const BORDER_TOP_VAR: Record<BrandColor, string> = {
  navy: "var(--color-ink-800)",
  mint: "var(--color-brand-mint-500)",
  purple: "var(--color-brand-purple-500)",
  sky: "var(--color-brand-sky-500)",
  amber: "var(--color-brand-amber-500)",
  coral: "var(--color-brand-coral-500)",
};

// 아이콘 타일(원형 배경 + 아이콘) 배경색 — Card 상단 아이콘 등에 사용
export const TILE_BG_CLASSES: Record<BrandColor, string> = {
  navy: "bg-ink-800",
  mint: "bg-brand-mint-500",
  purple: "bg-brand-purple-500",
  sky: "bg-brand-sky-500",
  amber: "bg-brand-amber-500",
  coral: "bg-brand-coral-500",
};

// 라이트 아이콘 타일 (밝은 배경 + 진한 아이콘 색) — 카드 내부 소형 아이콘용
export const TILE_SOFT_CLASSES: Record<BrandColor, string> = {
  navy: "bg-ink-100 text-ink-800",
  mint: "bg-brand-mint-100 text-brand-mint-500",
  purple: "bg-brand-purple-100 text-brand-purple-500",
  sky: "bg-brand-sky-100 text-brand-navy-700",
  amber: "bg-brand-amber-100 text-[#8a5c07]",
  coral: "bg-brand-coral-100 text-[#c23f2b]",
};

export const TEXT_CLASSES: Record<BrandColor, string> = {
  navy: "text-ink-800",
  mint: "text-brand-mint-500",
  purple: "text-brand-purple-500",
  sky: "text-brand-sky-500",
  amber: "text-[#8a5c07]",
  coral: "text-[#c23f2b]",
};
