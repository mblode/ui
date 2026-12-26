"use client";

import {
  ArrowRotateCounterClockwiseIcon,
  ColorPaletteIcon,
  ContrastIcon,
  CornerRadiusIcon,
  DicesIcon,
  HeadingIcon,
  MoonIcon,
  SunIcon,
  TextSizeIcon,
} from "blode-icons-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { CopyIcon, useCopyState } from "@/components/copy-state";
import { HeroScene } from "@/components/sections/hero-scene";
import {
  DEFAULT_CONTRAST_PAIRS,
  evaluateContrastPairs,
  formatRatio,
} from "@/components/theme-visualizer/contrast";
import type { EvaluatedContrastPair, RgbColor } from "@/components/theme-visualizer/contrast";
import {
  buildPreviewStyle,
  buildThemeCss,
  DEFAULT_THEME_STATE,
  getRandomThemeState,
  getFontStack,
  THEME_COLOR_FAMILY_LIST,
  THEME_COLOR_SCALES,
  THEME_RADIUS_LIST,
  THEME_SANS_FONT_OPTIONS,
  THEME_SERIF_FONT_OPTIONS,
  THEME_SHADE_LIST,
  themeFromSearchParams,
  themeToSearchParams,
} from "@/components/theme-visualizer/theme-config";
import type {
  ThemeColorFamily,
  ThemeFontFamily,
  ThemeRadius,
  ThemeShade,
  ThemeState,
} from "@/components/theme-visualizer/theme-config";
import { cn, humanize } from "@/lib/utils";
import { Button } from "@/registry/default/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/registry/default/ui/dialog";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
} from "@/registry/default/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/default/ui/table";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/default/ui/tooltip";

// The preview is live, so its text changes. Fetch every glyph it could need.
const FONT_PREVIEW_TEXT = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 $,.%/’…";

const SAME_AS_TEXT = "same";

const FONT_ITEMS = [...THEME_SANS_FONT_OPTIONS, ...THEME_SERIF_FONT_OPTIONS].map((font) => ({
  label: font.label,
  value: font.family,
}));

const RADIUS_LABELS: Record<ThemeRadius, string> = {
  full: "Full",
  large: "Large",
  medium: "Medium",
  none: "None",
  small: "Small",
};

function getSwatchColor(colorFamily: ThemeColorFamily, shade: ThemeShade): string {
  return `var(--color-${colorFamily}-${shade}, ${THEME_COLOR_SCALES[colorFamily][shade]})`;
}

function getFontStylesheetId(fontFamily: string): string {
  return `theme-preview-font-${fontFamily
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/gu, "-")
    .replaceAll(/^-+|-+$/gu, "")}`;
}

const LOCAL_FONTS = new Set<ThemeFontFamily>(["Inter"]);

function ensureGoogleFontLoaded(fontFamily: ThemeFontFamily): void {
  if (typeof document === "undefined" || LOCAL_FONTS.has(fontFamily)) {
    return;
  }

  const stylesheetId = getFontStylesheetId(fontFamily);
  if (document.querySelector(`#${stylesheetId}`)) {
    return;
  }

  const url = new URL("https://fonts.googleapis.com/css2");
  url.searchParams.set("family", `${fontFamily}:wght@400;500;600;700`);
  url.searchParams.set("display", "swap");
  url.searchParams.set("text", FONT_PREVIEW_TEXT);

  const stylesheet = document.createElement("link");
  stylesheet.id = stylesheetId;
  stylesheet.rel = "stylesheet";
  stylesheet.href = url.toString();
  stylesheet.dataset.themePreviewFont = fontFamily;

  document.head.append(stylesheet);
}

function rgbToCssColor(rgb: RgbColor | null): string {
  if (!rgb) {
    return "transparent";
  }

  const r = Math.round(rgb.r);
  const g = Math.round(rgb.g);
  const b = Math.round(rgb.b);

  return `rgb(${r} ${g} ${b})`;
}

function Swatch({ color }: { color: string }) {
  return (
    <span
      className="size-3.5 shrink-0 rounded-full border border-black/10 dark:border-white/15"
      style={{ backgroundColor: color }}
    />
  );
}

interface IconActionButtonProps {
  children: ReactNode;
  label: string;
  onClick: () => void;
}

function IconActionButton({ children, label, onClick }: IconActionButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          aria-label={label}
          className="size-10 rounded-xl"
          onClick={onClick}
          size="icon-sm"
          variant="outline"
        >
          {children}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

function FontOptions() {
  return (
    <>
      <SelectGroup>
        <SelectLabel>Sans serif</SelectLabel>
        {THEME_SANS_FONT_OPTIONS.map((font) => (
          <SelectItem key={font.family} value={font.family}>
            {font.label}
          </SelectItem>
        ))}
      </SelectGroup>
      <SelectSeparator />
      <SelectGroup>
        <SelectLabel>Serif</SelectLabel>
        {THEME_SERIF_FONT_OPTIONS.map((font) => (
          <SelectItem key={font.family} value={font.family}>
            {font.label}
          </SelectItem>
        ))}
      </SelectGroup>
    </>
  );
}

function PassCell({ passes }: { passes: boolean | null }) {
  if (passes === null) {
    return <TableCell>—</TableCell>;
  }
  return (
    <TableCell className={passes ? undefined : "font-medium text-destructive"}>
      {passes ? "Pass" : "Fail"}
    </TableCell>
  );
}

const summariseContrast = (rows: EvaluatedContrastPair[]): string => {
  if (rows.some((row) => row.ratio === null)) {
    return "Some pairs couldn’t be measured.";
  }
  const failures = rows.filter((row) => !row.passesAA).length;
  if (failures === 0) {
    return "Every pair is readable at normal text size.";
  }
  return failures === 1
    ? "1 pair is hard to read at normal text size."
    : `${failures} pairs are hard to read at normal text size.`;
};

const COPY_ANNOUNCEMENT = {
  copied: "Theme CSS copied.",
  error: "Couldn’t copy the theme CSS.",
  idle: "",
};

function ThemeVisualizer({
  onThemeChange,
  theme,
}: {
  onThemeChange: (theme: ThemeState) => void;
  theme: ThemeState;
}) {
  const [isContrastOpen, setIsContrastOpen] = useState(false);
  const [contrastRows, setContrastRows] = useState<EvaluatedContrastPair[]>([]);
  const { copy, state: copyState } = useCopyState();

  const previewRef = useRef<HTMLDivElement>(null);

  const previewStyle = useMemo(
    () => ({ ...buildPreviewStyle(theme), fontFamily: getFontStack(theme.textFont) }),
    [theme],
  );

  useEffect(() => {
    ensureGoogleFontLoaded(theme.textFont);
    if (theme.headingFont) {
      ensureGoogleFontLoaded(theme.headingFont);
    }
  }, [theme.headingFont, theme.textFont]);

  const update = (change: Partial<ThemeState>) => onThemeChange({ ...theme, ...change });

  const handleContrastOpen = () => {
    if (previewRef.current) {
      setContrastRows(evaluateContrastPairs(previewRef.current, DEFAULT_CONTRAST_PAIRS));
    }
    setIsContrastOpen(true);
  };

  return (
    <section className="container py-8 lg:py-12">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-6">
        <div className="flex items-center justify-between gap-4">
          <h1 className="font-semibold text-3xl tracking-tight">Theme Visualiser</h1>
          <Button data-state={copyState} onClick={() => copy(buildThemeCss(theme))}>
            <CopyIcon state={copyState} />
            Copy CSS
          </Button>
          <output aria-live="polite" className="sr-only">
            {COPY_ANNOUNCEMENT[copyState]}
          </output>
        </div>

        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 items-center gap-2 sm:flex sm:flex-wrap">
            <Select<ThemeColorFamily>
              items={THEME_COLOR_FAMILY_LIST.map((family) => ({
                label: humanize(family),
                value: family,
              }))}
              onValueChange={(colorFamily) => update({ colorFamily })}
              value={theme.colorFamily}
            >
              <SelectTrigger aria-label="Colour" className="sm:w-44" size="sm">
                <span className="flex items-center gap-2">
                  <ColorPaletteIcon className="size-4 text-muted-foreground" />
                  {humanize(theme.colorFamily)}
                </span>
              </SelectTrigger>
              <SelectContent>
                {THEME_COLOR_FAMILY_LIST.map((family) => (
                  <SelectItem key={family} value={family}>
                    <span className="flex items-center gap-2">
                      <Swatch color={getSwatchColor(family, theme.shade)} />
                      {humanize(family)}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select<ThemeShade>
              items={THEME_SHADE_LIST.map((shade) => ({ label: shade, value: shade }))}
              onValueChange={(shade) => update({ shade })}
              value={theme.shade}
            >
              <SelectTrigger aria-label="Shade" className="sm:w-32" size="sm">
                <span className="flex items-center gap-2">
                  <Swatch color={getSwatchColor(theme.colorFamily, theme.shade)} />
                  {theme.shade}
                </span>
              </SelectTrigger>
              <SelectContent>
                {THEME_SHADE_LIST.map((shade) => (
                  <SelectItem key={shade} value={shade}>
                    <span className="flex items-center gap-2">
                      <Swatch color={getSwatchColor(theme.colorFamily, shade)} />
                      {shade}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select<ThemeRadius>
              items={THEME_RADIUS_LIST.map((radius) => ({
                label: RADIUS_LABELS[radius],
                value: radius,
              }))}
              onValueChange={(radius) => update({ radius })}
              value={theme.radius}
            >
              <SelectTrigger aria-label="Radius" className="col-span-2 sm:w-36" size="sm">
                <span className="flex items-center gap-2">
                  <CornerRadiusIcon className="size-4 text-muted-foreground" />
                  {RADIUS_LABELS[theme.radius]}
                </span>
              </SelectTrigger>
              <SelectContent>
                {THEME_RADIUS_LIST.map((radius) => (
                  <SelectItem key={radius} value={radius}>
                    {RADIUS_LABELS[radius]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select<ThemeFontFamily>
              items={FONT_ITEMS}
              onValueChange={(textFont) => update({ textFont })}
              value={theme.textFont}
            >
              <SelectTrigger aria-label="Text font" className="col-span-2 sm:w-54" size="sm">
                <span className="flex items-center gap-2">
                  <TextSizeIcon className="size-4 text-muted-foreground" />
                  {theme.textFont}
                </span>
              </SelectTrigger>
              <SelectContent>
                <FontOptions />
              </SelectContent>
            </Select>

            <Select<ThemeFontFamily | typeof SAME_AS_TEXT>
              items={[{ label: "Same as text", value: SAME_AS_TEXT }, ...FONT_ITEMS]}
              onValueChange={(font) => update({ headingFont: font === SAME_AS_TEXT ? null : font })}
              value={theme.headingFont ?? SAME_AS_TEXT}
            >
              <SelectTrigger aria-label="Heading font" className="col-span-2 sm:w-54" size="sm">
                <span className="flex items-center gap-2">
                  <HeadingIcon className="size-4 text-muted-foreground" />
                  {theme.headingFont ?? "Same as text"}
                </span>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={SAME_AS_TEXT}>Same as text</SelectItem>
                <SelectSeparator />
                <FontOptions />
              </SelectContent>
            </Select>

            <div className="col-span-2 flex items-center gap-2 lg:ml-auto">
              <IconActionButton
                label={theme.darkMode ? "Switch to light mode" : "Switch to dark mode"}
                onClick={() => update({ darkMode: !theme.darkMode })}
              >
                {theme.darkMode ? <MoonIcon className="size-4" /> : <SunIcon className="size-4" />}
              </IconActionButton>
              <IconActionButton
                label="Randomise theme"
                onClick={() => onThemeChange(getRandomThemeState(theme))}
              >
                <DicesIcon className="size-4" />
              </IconActionButton>
              <IconActionButton label="Check contrast" onClick={handleContrastOpen}>
                <ContrastIcon className="size-4" />
              </IconActionButton>
              <IconActionButton
                label="Reset theme"
                onClick={() => onThemeChange(DEFAULT_THEME_STATE)}
              >
                <ArrowRotateCounterClockwiseIcon className="size-4" />
              </IconActionButton>
            </div>
          </div>

          <div
            className={cn(
              "rounded-2xl bg-background text-foreground **:data-[slot=card-title]:[font-family:var(--theme-heading-font)]",
              theme.darkMode && "dark",
            )}
            ref={previewRef}
            style={previewStyle}
          >
            <HeroScene />
          </div>
        </div>
      </div>

      <Dialog onOpenChange={setIsContrastOpen} open={isContrastOpen}>
        <DialogContent className="max-h-[85vh] overflow-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Contrast</DialogTitle>
            <DialogDescription>{summariseContrast(contrastRows)}</DialogDescription>
          </DialogHeader>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Pair</TableHead>
                <TableHead>Colours</TableHead>
                <TableHead>Ratio</TableHead>
                <TableHead>AA, 4.5:1</TableHead>
                <TableHead>AAA, 7:1</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {contrastRows.map((pair) => (
                <TableRow key={pair.id}>
                  <TableCell className="font-medium">{pair.label}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Swatch color={rgbToCssColor(pair.foregroundColor)} />
                      <Swatch color={rgbToCssColor(pair.backgroundColor)} />
                    </div>
                  </TableCell>
                  <TableCell className="tabular-figures">
                    {pair.ratio === null ? "—" : formatRatio(pair.ratio)}
                  </TableCell>
                  <PassCell passes={pair.ratio === null ? null : pair.passesAA} />
                  <PassCell passes={pair.ratio === null ? null : pair.passesAAA} />
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </DialogContent>
      </Dialog>
    </section>
  );
}

/** The URL holds the theme, so a link to one opens on it and a reload keeps it. */
const writeThemeToUrl = (theme: ThemeState) => {
  const query = themeToSearchParams(theme).toString();
  const { pathname } = window.location;
  window.history.replaceState(null, "", query ? `${pathname}?${query}` : pathname);
};

function ThemeVisualizerFromUrl() {
  const searchParams = useSearchParams();
  const theme = useMemo(() => themeFromSearchParams(searchParams), [searchParams]);

  return <ThemeVisualizer onThemeChange={writeThemeToUrl} theme={theme} />;
}

/**
 * The query is not known at build time, so the static page is the default
 * theme. It is the same markup, so a shared link changes colour in place.
 */
export default function ThemeVisualizerPage() {
  return (
    <Suspense
      fallback={<ThemeVisualizer onThemeChange={writeThemeToUrl} theme={DEFAULT_THEME_STATE} />}
    >
      <ThemeVisualizerFromUrl />
    </Suspense>
  );
}
