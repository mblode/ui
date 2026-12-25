"use client";

import { useTheme } from "next-themes";
import * as React from "react";

import { trackDemoOpened } from "@/analytics";
import { WALL_THEMES } from "@/components/sections/wall-themes";
import { cn } from "@/lib/utils";
import { ToggleGroup, ToggleGroupItem } from "@/registry/default/ui/toggle-group";

type ThemeConfig = typeof import("@/components/theme-visualizer/theme-config");

// The theme config carries every Tailwind colour scale. Nothing needs it until
// a reader picks a theme, so it stays out of the page's first-load bundle.
const loadThemeConfig = () => import("@/components/theme-visualizer/theme-config");

interface LandingThemeValue {
  /** Fetches the theme config ahead of the click that needs it. */
  prepare: () => void;
  setValue: (value: string) => void;
  /** The picked theme as CSS variables. Undefined for the shipped theme. */
  style?: React.CSSProperties;
  value: string;
}

const LandingThemeContext = React.createContext<LandingThemeValue | null>(null);

export const useLandingTheme = () => {
  const context = React.useContext(LandingThemeContext);
  if (!context) {
    throw new Error("useLandingTheme must be used within <LandingThemeProvider>");
  }
  return context;
};

/**
 * One theme for the hero scene and the component wall. Each theme is a set of
 * CSS variables, the same tokens a project edits after install, so picking one
 * shows what retheming costs: one block of variables, no component changes.
 */
export function LandingThemeProvider({ children }: { children: React.ReactNode }) {
  const { resolvedTheme } = useTheme();
  const [value, setValue] = React.useState("blode");
  const [config, setConfig] = React.useState<ThemeConfig | null>(null);
  const [announcement, setAnnouncement] = React.useState("");
  const opened = React.useRef(false);

  const context = React.useMemo(() => {
    const selected = WALL_THEMES.find((item) => item.value === value) ?? WALL_THEMES[0];
    const prepare = () => {
      if (!config) {
        loadThemeConfig()
          .then(setConfig)
          .catch(() => {
            // The page stays on the Blode theme if the chunk cannot load.
          });
      }
    };

    return {
      prepare,
      setValue: (next: string) => {
        if (!opened.current) {
          opened.current = true;
          trackDemoOpened();
        }
        prepare();
        setValue(next);
        setAnnouncement(`${WALL_THEMES.find((item) => item.value === next)?.label} theme applied`);
      },
      style:
        selected.theme && config
          ? config.buildPreviewStyle({
              ...config.DEFAULT_THEME_STATE,
              ...selected.theme,
              darkMode: resolvedTheme === "dark",
            })
          : undefined,
      value,
    };
  }, [config, resolvedTheme, value]);

  return (
    <LandingThemeContext.Provider value={context}>
      {children}
      <output aria-live="polite" className="sr-only">
        {announcement}
      </output>
    </LandingThemeContext.Provider>
  );
}

export function ThemePicker({
  className,
  compact = false,
}: {
  className?: string;
  /** Swatches alone, with the names kept for assistive technology. */
  compact?: boolean;
}) {
  const { prepare, setValue, value } = useLandingTheme();

  return (
    <ToggleGroup
      aria-label="Theme"
      className={className}
      onFocus={prepare}
      onPointerEnter={prepare}
      onValueChange={(next) => {
        const nextValue = Array.isArray(next) ? next[0] : next;
        // A single-select group can be emptied by clicking the pressed item;
        // keep the current theme instead of falling back to nothing.
        if (nextValue) {
          setValue(nextValue);
        }
      }}
      size="lg"
      spacing={1}
      type="single"
      value={value}
    >
      {WALL_THEMES.map((item) => (
        <ToggleGroupItem
          aria-label={compact ? item.label : undefined}
          className={cn("gap-2 pointer-coarse:h-11", compact ? "w-9 px-0 pointer-coarse:w-11" : "")}
          key={item.value}
          title={compact ? item.label : undefined}
          value={item.value}
        >
          <span
            aria-hidden="true"
            className="size-3 rounded-full ring-1 ring-foreground/15"
            style={{ backgroundColor: item.swatch }}
          />
          {compact ? null : item.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
