import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/* ----------------------------- color helpers ----------------------------- */
function clamp(n: number, lo = 0, hi = 255) {
  return Math.max(lo, Math.min(hi, n));
}
function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const v =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)];
}
function rgbToHex(r: number, g: number, b: number) {
  return "#" + [r, g, b].map((n) => clamp(Math.round(n)).toString(16).padStart(2, "0")).join("");
}
/** Mix a color toward white (amt>0) or black (amt<0). */
function shade(hex: string, amt: number): string {
  const [r, g, b] = hexToRgb(hex);
  const t = amt < 0 ? 0 : 255;
  const p = Math.abs(amt);
  return rgbToHex(r + (t - r) * p, g + (t - g) * p, b + (t - b) * p);
}

/* --------------------------------- types --------------------------------- */
export type FontPairing = "forged" | "manuscript" | "technical";
export type Density = "compact" | "comfortable";

export interface ThemeState {
  accent: string;
  ember: string;
  glow: number; // 0..1
  radius: number; // px
  font: FontPairing;
  density: Density;
  motion: boolean;
  embers: boolean;
}

const FONT_MAP: Record<FontPairing, { display: string; body: string }> = {
  forged: { display: '"Cinzel", serif', body: '"Barlow Condensed", sans-serif' },
  manuscript: { display: '"Spectral", serif', body: '"Barlow Condensed", sans-serif' },
  technical: { display: '"JetBrains Mono", monospace', body: '"Barlow Condensed", sans-serif' },
};

const DEFAULTS: ThemeState = {
  accent: "#9dbf3c",
  ember: "#e0621a",
  glow: 0.05,
  radius: 2,
  font: "forged",
  density: "comfortable",
  motion: true,
  embers: true,
};

const KEY = "darkin-theme-v1";

interface Ctx extends ThemeState {
  set: <K extends keyof ThemeState>(k: K, v: ThemeState[K]) => void;
  applyPreset: (p: { accent: string; ember: string }) => void;
  reset: () => void;
}

const ThemeCtx = createContext<Ctx | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ThemeState>(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return { ...DEFAULTS, ...JSON.parse(raw) };
    } catch {
      /* ignore */
    }
    return DEFAULTS;
  });

  const set = useCallback(<K extends keyof ThemeState>(k: K, v: ThemeState[K]) => {
    setState((s) => ({ ...s, [k]: v }));
  }, []);
  const applyPreset = useCallback((p: { accent: string; ember: string }) => {
    setState((s) => ({ ...s, accent: p.accent, ember: p.ember }));
  }, []);
  const reset = useCallback(() => setState(DEFAULTS), []);

  // Persist + push CSS variables onto :root whenever state changes.
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
    const root = document.documentElement;
    root.style.setProperty("--accent", state.accent);
    root.style.setProperty("--accent-2", shade(state.accent, 0.28));
    root.style.setProperty("--accent-dark", shade(state.accent, -0.42));
    root.style.setProperty("--ember", state.ember);
    root.style.setProperty("--glow", String(state.glow));
    root.style.setProperty("--radius", `${state.radius}px`);
    root.style.setProperty("--pad", state.density === "compact" ? "0.72" : "1");
    root.style.setProperty("--font-display", FONT_MAP[state.font].display);
    root.style.setProperty("--font-body", FONT_MAP[state.font].body);
    document.body.classList.toggle("no-motion", !state.motion);
  }, [state]);

  const value = useMemo<Ctx>(() => ({ ...state, set, applyPreset, reset }), [state, set, applyPreset, reset]);
  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeCtx);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
