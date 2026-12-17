/*
 * Seasonal visual themes for offers and campaigns. A theme is only colour: a deep gradient (white text stays readable on it),
 * one accent, and an optional soft pattern of lights. Kept deliberately restrained for a B2B product.
 */
export type OfferThemeId =
  | "brand"
  | "christmas"
  | "newyear"
  | "valentine"
  | "holi"
  | "tricolor"
  | "festive"
  | "diwali"
  | "blackfriday"
  | "summer"
  | "monsoon"
  | "spring";

export interface OfferTheme {
  id: OfferThemeId;
  label: string;
  /** Deep background, dark enough for white text. */
  gradient: string;
  /** Accent for chips, countdown digits and highlights on the gradient. */
  accent: string;
  /** Optional soft pattern drawn over the gradient (festive lights, rain, sparkle). */
  lights?: string;
  lightsSize?: string;
  /** Optional thin bar along the top edge. */
  stripe?: string;
}

const dots = (rgb: string, a: number, r = 1.6) => `radial-gradient(circle, rgba(${rgb},${a}) 0 ${r}px, transparent ${r + 1.2}px)`;

export const OFFER_THEMES: Record<OfferThemeId, OfferTheme> = {
  brand: {
    id: "brand",
    label: "Lead27",
    gradient: "linear-gradient(135deg,#0b1437,#1e3a8a 50%,#4f46e5)",
    accent: "#5eead4",
  },
  christmas: {
    id: "christmas",
    label: "Christmas",
    gradient: "linear-gradient(135deg,#0a1530,#12356b 52%,#0f766e)",
    accent: "#99f6e4",
    lights: `${dots("153,246,228", 0.75)} 0 0/84px 64px, ${dots("199,210,254", 0.6)} 42px 32px/84px 64px`,
  },
  newyear: {
    id: "newyear",
    label: "New Year",
    gradient: "linear-gradient(135deg,#070d24,#1e1b6b 55%,#3730a3)",
    accent: "#c7d2fe",
    lights: `${dots("153,246,228", 0.8, 1.2)} 0 0/70px 54px, ${dots("199,210,254", 0.55, 1)} 35px 27px/70px 54px`,
  },
  valentine: {
    id: "valentine",
    label: "Valentine's",
    gradient: "linear-gradient(135deg,#0d1240,#312e81 55%,#4f46e5)",
    accent: "#c7d2fe",
    lights: `${dots("199,210,254", 0.35, 3)} 0 0/110px 80px`,
  },
  holi: {
    id: "holi",
    label: "Holi",
    gradient: "linear-gradient(135deg,#0b1437,#2547c9 40%,#4f46e5 70%,#0f9d8f)",
    accent: "#99f6e4",
    lights: `${dots("153,246,228", 0.5, 3)} 0 0/96px 72px, ${dots("165,180,252", 0.45, 3)} 48px 36px/96px 72px`,
  },
  tricolor: {
    id: "tricolor",
    label: "National day",
    gradient: "linear-gradient(135deg,#0a1a3a,#12306b 60%,#0b2a52)",
    accent: "#99f6e4",
    stripe: "linear-gradient(90deg,#ff9933 0 33.3%,#ffffff 33.3% 66.6%,#138808 66.6%)",
  },
  festive: {
    id: "festive",
    label: "Festival",
    gradient: "linear-gradient(135deg,#0b1437,#1e40af 55%,#4338ca)",
    accent: "#a5f3fc",
    lights: `${dots("199,210,254", 0.5, 2)} 0 0/90px 70px`,
  },
  diwali: {
    id: "diwali",
    label: "Diwali",
    gradient: "linear-gradient(135deg,#0a1230,#1e2f8f 50%,#4f46e5)",
    accent: "#99f6e4",
    lights: `${dots("153,246,228", 0.85, 2)} 0 0/76px 60px, ${dots("199,210,254", 0.6, 1.4)} 38px 30px/76px 60px`,
  },
  blackfriday: {
    id: "blackfriday",
    label: "Black Friday",
    gradient: "linear-gradient(135deg,#050816,#0f1a3d 60%,#0b1437)",
    accent: "#7dd3fc",
    lights: "repeating-linear-gradient(135deg, rgba(255,255,255,.05) 0 2px, transparent 2px 16px)",
  },
  summer: {
    id: "summer",
    label: "Summer",
    gradient: "linear-gradient(135deg,#0b3a8f,#0e7490 55%,#0f9d8f)",
    accent: "#a5f3fc",
    lights: `${dots("186,230,253", 0.4, 2.5)} 0 0/120px 90px`,
  },
  monsoon: {
    id: "monsoon",
    label: "Monsoon",
    gradient: "linear-gradient(135deg,#0b1d3a,#1e3a8a 55%,#155e75)",
    accent: "#7dd3fc",
    lights: "repeating-linear-gradient(105deg, rgba(186,230,253,.16) 0 1px, transparent 1px 18px)",
  },
  spring: {
    id: "spring",
    label: "Spring",
    gradient: "linear-gradient(135deg,#0b2f5c,#0f766e 55%,#14b8a6)",
    accent: "#bbf7d0",
    lights: `${dots("187,247,208", 0.4, 2.5)} 0 0/110px 84px`,
  },
};

export const themeOf = (id?: OfferThemeId): OfferTheme => OFFER_THEMES[id ?? "brand"];
