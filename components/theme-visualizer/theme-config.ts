import type { CSSProperties } from "react";
import tailwindColors from "tailwindcss/colors";

import { contrastBetween } from "@/components/theme-visualizer/contrast";

export const THEME_COLOR_FAMILY_LIST = [
  "red",
  "orange",
  "amber",
  "yellow",
  "lime",
  "green",
  "emerald",
  "teal",
  "cyan",
  "sky",
  "blue",
  "indigo",
  "violet",
  "purple",
  "fuchsia",
  "pink",
  "rose",
  "slate",
  "gray",
  "zinc",
  "neutral",
  "stone",
  "mauve",
  "olive",
  "mist",
  "taupe",
] as const;

export type ThemeColorFamily = (typeof THEME_COLOR_FAMILY_LIST)[number];

export const THEME_SHADE_LIST = [
  "100",
  "200",
  "300",
  "400",
  "500",
  "600",
  "700",
  "800",
  "900",
] as const;

export type ThemeShade = (typeof THEME_SHADE_LIST)[number];
type ThemeScaleShade = ThemeShade | "50" | "950";
export type ThemeColorScale = Record<ThemeScaleShade, string>;

export const THEME_COLOR_SCALES = {
  amber: tailwindColors.amber,
  blue: tailwindColors.blue,
  cyan: tailwindColors.cyan,
  emerald: tailwindColors.emerald,
  fuchsia: tailwindColors.fuchsia,
  gray: tailwindColors.gray,
  green: tailwindColors.green,
  indigo: tailwindColors.indigo,
  lime: tailwindColors.lime,
  mauve: tailwindColors.mauve,
  mist: tailwindColors.mist,
  neutral: tailwindColors.neutral,
  olive: tailwindColors.olive,
  orange: tailwindColors.orange,
  pink: tailwindColors.pink,
  purple: tailwindColors.purple,
  red: tailwindColors.red,
  rose: tailwindColors.rose,
  sky: tailwindColors.sky,
  slate: tailwindColors.slate,
  stone: tailwindColors.stone,
  taupe: tailwindColors.taupe,
  teal: tailwindColors.teal,
  violet: tailwindColors.violet,
  yellow: tailwindColors.yellow,
  zinc: tailwindColors.zinc,
} satisfies Record<ThemeColorFamily, ThemeColorScale>;

export const DEFAULT_THEME_COLOR_FAMILY: ThemeColorFamily = "indigo";
export const DEFAULT_THEME_SHADE: ThemeShade = "600";

export const THEME_RADIUS_LIST = ["none", "small", "medium", "large", "full"] as const;

export type ThemeRadius = (typeof THEME_RADIUS_LIST)[number];

export const THEME_RADIUS_OPTIONS = {
  full: "999rem",
  large: "1rem",
  medium: "0.625rem",
  none: "0rem",
  small: "0.375rem",
} as const satisfies Record<ThemeRadius, `${number}rem`>;

export const DEFAULT_THEME_RADIUS: ThemeRadius = "medium";

export interface ThemeFontOption {
  fallback: string;
  family: string;
  label: string;
}

const SANS_FALLBACK_STACK =
  'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const SERIF_FALLBACK_STACK = 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif';

export const THEME_SANS_FONT_OPTIONS = [
  { fallback: SANS_FALLBACK_STACK, family: "Inter", label: "Inter" },
  { fallback: SANS_FALLBACK_STACK, family: "DM Sans", label: "DM Sans" },
  {
    fallback: SANS_FALLBACK_STACK,
    family: "Instrument Sans",
    label: "Instrument Sans",
  },
  {
    fallback: SANS_FALLBACK_STACK,
    family: "IBM Plex Sans",
    label: "IBM Plex Sans",
  },
  { fallback: SANS_FALLBACK_STACK, family: "Lato", label: "Lato" },
  { fallback: SANS_FALLBACK_STACK, family: "Manrope", label: "Manrope" },
  {
    fallback: SANS_FALLBACK_STACK,
    family: "Nunito Sans",
    label: "Nunito Sans",
  },
  { fallback: SANS_FALLBACK_STACK, family: "Onest", label: "Onest" },
  { fallback: SANS_FALLBACK_STACK, family: "Open Sans", label: "Open Sans" },
  { fallback: SANS_FALLBACK_STACK, family: "Outfit", label: "Outfit" },
  {
    fallback: SANS_FALLBACK_STACK,
    family: "Plus Jakarta Sans",
    label: "Plus Jakarta Sans",
  },
  { fallback: SANS_FALLBACK_STACK, family: "Poppins", label: "Poppins" },
  {
    fallback: SANS_FALLBACK_STACK,
    family: "Public Sans",
    label: "Public Sans",
  },
  { fallback: SANS_FALLBACK_STACK, family: "Roboto", label: "Roboto" },
  { fallback: SANS_FALLBACK_STACK, family: "Rubik", label: "Rubik" },
  {
    fallback: SANS_FALLBACK_STACK,
    family: "Source Sans 3",
    label: "Source Sans 3",
  },
  {
    fallback: SANS_FALLBACK_STACK,
    family: "Space Grotesk",
    label: "Space Grotesk",
  },
] as const satisfies readonly ThemeFontOption[];

export const THEME_SERIF_FONT_OPTIONS = [
  { fallback: SERIF_FALLBACK_STACK, family: "Bitter", label: "Bitter" },
  {
    fallback: SERIF_FALLBACK_STACK,
    family: "DM Serif Display",
    label: "DM Serif Display",
  },
  {
    fallback: SERIF_FALLBACK_STACK,
    family: "Libre Baskerville",
    label: "Libre Baskerville",
  },
  { fallback: SERIF_FALLBACK_STACK, family: "Lora", label: "Lora" },
  {
    fallback: SERIF_FALLBACK_STACK,
    family: "Merriweather",
    label: "Merriweather",
  },
  {
    fallback: SERIF_FALLBACK_STACK,
    family: "Source Serif 4",
    label: "Source Serif 4",
  },
  {
    fallback: SERIF_FALLBACK_STACK,
    family: "Playfair Display",
    label: "Playfair Display",
  },
] as const satisfies readonly ThemeFontOption[];

export const THEME_FONT_OPTIONS = [
  ...THEME_SANS_FONT_OPTIONS,
  ...THEME_SERIF_FONT_OPTIONS,
] as const;

export type ThemeFontFamily = (typeof THEME_FONT_OPTIONS)[number]["family"];

export const DEFAULT_THEME_TEXT_FONT: ThemeFontFamily = "Inter";
export const DEFAULT_THEME_HEADING_FONT: ThemeFontFamily = "Inter";
export const DEFAULT_THEME_IS_FONT_LOCKED = true;
export const DEFAULT_THEME_DARK_MODE = false;

export interface ThemeState {
  colorFamily: ThemeColorFamily;
  darkMode: boolean;
  headingFont: ThemeFontFamily;
  isFontLocked: boolean;
  radius: ThemeRadius;
  shade: ThemeShade;
  textFont: ThemeFontFamily;
}

export const DEFAULT_THEME_STATE: ThemeState = {
  colorFamily: DEFAULT_THEME_COLOR_FAMILY,
  darkMode: DEFAULT_THEME_DARK_MODE,
  headingFont: DEFAULT_THEME_HEADING_FONT,
  isFontLocked: DEFAULT_THEME_IS_FONT_LOCKED,
  radius: DEFAULT_THEME_RADIUS,
  shade: DEFAULT_THEME_SHADE,
  textFont: DEFAULT_THEME_TEXT_FONT,
};

type ThemeVariableRecord = Record<`--${string}`, string>;

const NEUTRAL_COLOR_FAMILY_LIST = [
  "slate",
  "gray",
  "zinc",
  "neutral",
  "stone",
  "mauve",
  "olive",
  "mist",
  "taupe",
] as const;

type NeutralColorFamily = (typeof NEUTRAL_COLOR_FAMILY_LIST)[number];
const THEME_BOOLEAN_LIST = [false, true] as const;
const WHITE_COLOR_FALLBACK = tailwindColors.white;
const SHADE_INDEX_MAP: Record<ThemeShade, number> = {
  "100": 0,
  "200": 1,
  "300": 2,
  "400": 3,
  "500": 4,
  "600": 5,
  "700": 6,
  "800": 7,
  "900": 8,
};

function isNeutralColorFamily(colorFamily: ThemeColorFamily): colorFamily is NeutralColorFamily {
  return NEUTRAL_COLOR_FAMILY_LIST.includes(colorFamily as NeutralColorFamily);
}

function shiftShade(shade: ThemeShade, offset: number): ThemeShade {
  const nextIndex = Math.min(
    Math.max(SHADE_INDEX_MAP[shade] + offset, 0),
    THEME_SHADE_LIST.length - 1,
  );
  return THEME_SHADE_LIST[nextIndex];
}

function getColorVar(colorFamily: ThemeColorFamily, shade: ThemeScaleShade): string {
  return `var(--color-${colorFamily}-${shade}, ${THEME_COLOR_SCALES[colorFamily][shade]})`;
}

/**
 * The text colour for a filled control. White wherever it reads (4.5:1), and
 * otherwise whichever ink reads better: a shade number cannot say, because
 * teal 500 is far lighter than indigo 500.
 */
function getInk(
  colorFamily: ThemeColorFamily,
  shade: ThemeShade,
  neutralFamily: ThemeColorFamily,
): string {
  const fill = THEME_COLOR_SCALES[colorFamily][shade];
  const onWhite = contrastBetween(WHITE_COLOR_FALLBACK, fill);
  const onDark = contrastBetween(THEME_COLOR_SCALES[neutralFamily]["950"], fill);
  return onWhite >= 4.5 || onWhite >= onDark
    ? `var(--color-white, ${WHITE_COLOR_FALLBACK})`
    : getColorVar(neutralFamily, "950");
}

function getFontOption(fontFamily: ThemeFontFamily) {
  const option = THEME_FONT_OPTIONS.find((font) => font.family === fontFamily);
  if (!option) {
    throw new Error(`Unknown theme font family: ${fontFamily}`);
  }
  return option;
}

function getFontStack(fontFamily: ThemeFontFamily): string {
  const option = getFontOption(fontFamily);
  return `"${option.family}", ${option.fallback}`;
}

export function getThemeFontStack(fontFamily: ThemeFontFamily): string {
  return getFontStack(fontFamily);
}

function pickRandom<T>(values: readonly T[], exclude?: T): T {
  if (values.length === 0) {
    throw new Error("Cannot pick a random value from an empty list.");
  }

  if (exclude === undefined || values.length === 1) {
    return values[Math.floor(Math.random() * values.length)];
  }

  const filteredValues = values.filter((value) => value !== exclude);
  if (filteredValues.length === 0) {
    return values[Math.floor(Math.random() * values.length)];
  }

  return filteredValues[Math.floor(Math.random() * filteredValues.length)];
}

function buildCssBlock(selector: string, variables: ThemeVariableRecord): string {
  const declarations = Object.entries(variables)
    .map(([name, value]) => `  ${name}: ${value};`)
    .join("\n");

  return `${selector} {\n${declarations}\n}`;
}

export function getThemeVariables(state: ThemeState = DEFAULT_THEME_STATE): {
  root: ThemeVariableRecord;
  dark: ThemeVariableRecord;
} {
  const neutralFamily: ThemeColorFamily = isNeutralColorFamily(state.colorFamily)
    ? state.colorFamily
    : "slate";
  const primaryShade = state.shade;
  const darkPrimaryShade = shiftShade(state.shade, -2);
  const primaryForeground = getInk(state.colorFamily, primaryShade, neutralFamily);
  const darkPrimaryForeground = getInk(state.colorFamily, darkPrimaryShade, neutralFamily);

  const root: ThemeVariableRecord = {
    "--accent": getColorVar(state.colorFamily, shiftShade(primaryShade, -3)),
    "--accent-foreground": getColorVar(neutralFamily, "900"),
    "--background": getColorVar(neutralFamily, "100"),
    "--border": getColorVar(neutralFamily, "300"),
    "--card": `var(--color-white, ${WHITE_COLOR_FALLBACK})`,
    "--card-foreground": getColorVar(neutralFamily, "900"),
    "--chart-1": getColorVar(state.colorFamily, shiftShade(primaryShade, -2)),
    "--chart-2": getColorVar(state.colorFamily, shiftShade(primaryShade, -1)),
    "--chart-3": getColorVar(state.colorFamily, primaryShade),
    "--chart-4": getColorVar(state.colorFamily, shiftShade(primaryShade, 1)),
    "--chart-5": getColorVar(state.colorFamily, shiftShade(primaryShade, 2)),
    "--destructive": `var(--color-red-600, ${THEME_COLOR_SCALES.red["600"]})`,
    "--destructive-foreground": `var(--color-white, ${WHITE_COLOR_FALLBACK})`,
    "--font-sans": getFontStack(state.textFont),
    "--foreground": getColorVar(neutralFamily, "900"),
    "--input": getColorVar(neutralFamily, "300"),
    "--muted": getColorVar(neutralFamily, "200"),
    "--muted-foreground": getColorVar(neutralFamily, "700"),
    "--popover": `var(--color-white, ${WHITE_COLOR_FALLBACK})`,
    "--popover-foreground": getColorVar(neutralFamily, "900"),
    "--primary": getColorVar(state.colorFamily, primaryShade),
    "--primary-foreground": primaryForeground,
    "--radius": THEME_RADIUS_OPTIONS[state.radius],
    "--ring": getColorVar(state.colorFamily, shiftShade(primaryShade, -1)),
    "--secondary": getColorVar(state.colorFamily, shiftShade(primaryShade, -4)),
    "--secondary-foreground": getColorVar(neutralFamily, "900"),
    "--sidebar": getColorVar(neutralFamily, "100"),
    "--sidebar-accent": getColorVar(state.colorFamily, shiftShade(primaryShade, -4)),
    "--sidebar-accent-foreground": getColorVar(neutralFamily, "900"),
    "--sidebar-border": getColorVar(neutralFamily, "300"),
    "--sidebar-foreground": getColorVar(neutralFamily, "900"),
    "--sidebar-primary": getColorVar(state.colorFamily, primaryShade),
    "--sidebar-primary-foreground": primaryForeground,
    "--sidebar-ring": getColorVar(state.colorFamily, shiftShade(primaryShade, -1)),
    "--theme-heading-font": getFontStack(state.headingFont),
  };

  const dark: ThemeVariableRecord = {
    "--accent": getColorVar(state.colorFamily, shiftShade(primaryShade, -1)),
    "--accent-foreground": getColorVar(neutralFamily, "100"),
    "--background": getColorVar(neutralFamily, "900"),
    "--border": getColorVar(neutralFamily, "700"),
    "--card": getColorVar(neutralFamily, "800"),
    "--card-foreground": getColorVar(neutralFamily, "100"),
    "--chart-1": getColorVar(state.colorFamily, shiftShade(primaryShade, -4)),
    "--chart-2": getColorVar(state.colorFamily, shiftShade(primaryShade, -3)),
    "--chart-3": getColorVar(state.colorFamily, shiftShade(primaryShade, -2)),
    "--chart-4": getColorVar(state.colorFamily, shiftShade(primaryShade, -1)),
    "--chart-5": getColorVar(state.colorFamily, primaryShade),
    "--destructive": `var(--color-red-500, ${THEME_COLOR_SCALES.red["500"]})`,
    "--destructive-foreground": `var(--color-white, ${WHITE_COLOR_FALLBACK})`,
    "--foreground": getColorVar(neutralFamily, "100"),
    "--input": getColorVar(neutralFamily, "700"),
    "--muted": getColorVar(neutralFamily, "800"),
    "--muted-foreground": getColorVar(neutralFamily, "300"),
    "--popover": getColorVar(neutralFamily, "800"),
    "--popover-foreground": getColorVar(neutralFamily, "100"),
    "--primary": getColorVar(state.colorFamily, darkPrimaryShade),
    "--primary-foreground": darkPrimaryForeground,
    "--ring": getColorVar(state.colorFamily, shiftShade(primaryShade, -2)),
    "--secondary": getColorVar(neutralFamily, "800"),
    "--secondary-foreground": getColorVar(neutralFamily, "100"),
    "--sidebar": getColorVar(neutralFamily, "900"),
    "--sidebar-accent": getColorVar(neutralFamily, "800"),
    "--sidebar-accent-foreground": getColorVar(neutralFamily, "100"),
    "--sidebar-border": getColorVar(neutralFamily, "700"),
    "--sidebar-foreground": getColorVar(neutralFamily, "100"),
    "--sidebar-primary": getColorVar(state.colorFamily, darkPrimaryShade),
    "--sidebar-primary-foreground": darkPrimaryForeground,
    "--sidebar-ring": getColorVar(state.colorFamily, shiftShade(primaryShade, -2)),
  };

  return { dark, root };
}

export function buildThemeCss(state: ThemeState = DEFAULT_THEME_STATE): string {
  const { root, dark } = getThemeVariables(state);
  return `${buildCssBlock(":root", root)}\n\n${buildCssBlock(".dark", dark)}`;
}

export function buildPreviewStyle(state: ThemeState = DEFAULT_THEME_STATE): CSSProperties {
  const { root, dark } = getThemeVariables(state);
  const activeVariables = state.darkMode ? { ...root, ...dark } : root;
  return activeVariables as CSSProperties;
}

export function getRandomThemeState(current?: ThemeState): ThemeState {
  const colorFamily = pickRandom(THEME_COLOR_FAMILY_LIST, current?.colorFamily);
  const shade = pickRandom(THEME_SHADE_LIST, current?.shade);
  const radius = pickRandom(THEME_RADIUS_LIST, current?.radius);
  const isFontLocked = pickRandom(THEME_BOOLEAN_LIST, current?.isFontLocked);
  const darkMode = pickRandom(THEME_BOOLEAN_LIST, current?.darkMode);

  const currentTextFont = current ? getFontOption(current.textFont) : undefined;
  const currentHeadingFont = current ? getFontOption(current.headingFont) : undefined;
  const textFont = pickRandom(THEME_FONT_OPTIONS, currentTextFont).family;
  const headingFont = isFontLocked
    ? textFont
    : pickRandom(THEME_FONT_OPTIONS, currentHeadingFont).family;

  return {
    colorFamily,
    darkMode,
    headingFont,
    isFontLocked,
    radius,
    shade,
    textFont,
  };
}
