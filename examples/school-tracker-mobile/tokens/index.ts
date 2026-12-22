/**
 * Design tokens. Source of truth: design/design-system.html (v0.4).
 * Change a value there first, then here. Never hard-code colours or sizes in the app.
 * Rules: D-054, D-055 (light first, dark opt-in), D-071 (no template devices), D-113 (cards
 * with a thin edge, bold headings, visible controls).
 */

export const fontFamily = 'Urbanist';

// ---------------------------------------------------------------- colour

export type ColorScheme = 'light' | 'dark';

export interface Palette {
  /** App ground */
  bg: string;
  /** Cards: white on the pale ground, no shadow, outlined by `edge` (D-113) */
  surface: string;
  /** Wells inside cards */
  surface2: string;
  /** Fields on the ground ("For tomorrow"), tracks */
  surface3: string;
  /** Row rules inside a card */
  line: string;
  /** Quiet borders: secondary buttons, the empty-state frame */
  lineStrong: string;
  /** The thin outline round every card, so a white card holds its shape on the pale ground */
  edge: string;
  /** Things you tap that have no fill: unticked checks, pack boxes, input borders. 3:1. */
  control: string;
  text: string;
  text2: string;
  /** Meta: dates, counts. Meets 4.5:1 on every surface. */
  text3: string;
  /** The one hue: main action, selection, "needs your answer" */
  accent: string;
  accentText: string;
  accentSoft: string;
  onAccent: string;
  /** Overdue, broken */
  danger: string;
  dangerText: string;
  dangerSoft: string;
  /** Slow, attention, highlighted email words */
  warningText: string;
  warningSoft: string;
  /** Done, healthy */
  success: string;
  successText: string;
  successSoft: string;
  /** Child identity, assigned in order. Never used for status. */
  children: readonly [string, string, string, string, string, string];
}

export const palettes: Record<ColorScheme, Palette> = {
  light: {
    bg: '#eef5fb',
    surface: '#ffffff',
    surface2: '#f3f7fb',
    surface3: '#e4edf6',
    line: '#e1e9f1',
    lineStrong: '#c4d2e0',
    edge: '#d6e2ee',
    control: '#74869b',
    text: '#132030',
    text2: '#475668',
    text3: '#526176',
    accent: '#1f74c4',
    accentText: '#1866b0',
    accentSoft: '#d5e7fb',
    onAccent: '#ffffff',
    danger: '#c7354f',
    dangerText: '#b8304a',
    dangerSoft: '#fce8ec',
    warningText: '#94530a',
    warningSoft: '#fdf0dc',
    success: '#1a7f55',
    successText: '#157049',
    successSoft: '#e0f5ec',
    children: ['#2f78c4', '#c2417f', '#5f7a1a', '#0f8079', '#99602f', '#56677a'],
  },
  dark: {
    bg: '#0e1724',
    surface: '#152233',
    surface2: '#1a2a3e',
    surface3: '#1d2f45',
    line: '#22344a',
    lineStrong: '#3a5573',
    edge: '#2a3f58',
    control: '#7089a6',
    text: '#e8eef5',
    text2: '#b3c0cf',
    text3: '#93a3b6',
    accent: '#2470ba',
    accentText: '#8cc6fb',
    accentSoft: '#16314d',
    onAccent: '#ffffff',
    danger: '#c23a52',
    dangerText: '#ff98a8',
    dangerSoft: '#45202a',
    warningText: '#ffc773',
    warningSoft: '#3d2c12',
    success: '#2fae7a',
    successText: '#7fdcb1',
    successSoft: '#143a2c',
    children: ['#5aa2ec', '#e27ab0', '#9cbc4a', '#33b5ac', '#d59a66', '#9fb0c4'],
  },
};

/** `amount` of colour `a` over colour `b`, like CSS color-mix(in srgb, a amount, b). */
export function mix(a: string, b: string, amount: number): string {
  const x = hexToRgb(a);
  const y = hexToRgb(b);
  const out = x.map((v, i) => Math.round(v * amount + (y[i] ?? 0) * (1 - amount)));
  return `#${out.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

/** Pale avatar fill for a child: 15% of the child's hue over the surface. */
export function childTint(hue: string, surface: string, amount = 0.15): string {
  return mix(hue, surface, amount);
}

// ---------------------------------------------------------------- type

export type FontWeight = '400' | '500' | '600' | '700';

export interface TypeRole {
  fontSize: number;
  /** Absolute line height in px (React Native needs px, not a ratio) */
  lineHeight: number;
  fontWeight: FontWeight;
  /** Absolute letter spacing in px */
  letterSpacing: number;
}

function role(size: number, weight: FontWeight, ratio: number, trackingEm = 0): TypeRole {
  return {
    fontSize: size,
    lineHeight: Math.round(size * ratio),
    fontWeight: weight,
    letterSpacing: Math.round(size * trackingEm * 100) / 100,
  };
}

/**
 * Use a role, never a raw size. Nothing in the app goes above 28px. Titles are bold (700) so a
 * heading always outweighs the semibold labels and medium rows under it (D-113).
 */
export const type = {
  title1: role(28, '700', 1.15, -0.015),
  title2: role(24, '700', 1.2, -0.01),
  title3: role(20, '700', 1.25),
  headline: role(18, '600', 1.3),
  lead: role(18, '500', 1.4),
  bodyStrong: role(16, '600', 1.35),
  body: role(16, '400', 1.5),
  callout: role(14, '400', 1.45),
  label: role(14, '600', 1.3),
  footnote: role(12, '500', 1.35),
} as const satisfies Record<string, TypeRole>;

export type TypeRoleName = keyof typeof type;

// ---------------------------------------------------------------- space, shape, motion

/** 4pt grid. Screen margins are space[4] (16). */
export const space = { 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40 } as const;

/** Soft style chosen once: wells 12, cards 20, every control fully round. */
export const radius = { s: 12, l: 20, pill: 999 } as const;

/** Minimum touch target */
export const touchTarget = 44;

export const motion = {
  /** Press feedback: scale to pressScale */
  pressMs: 120,
  fastMs: 160,
  baseMs: 220,
  slowMs: 280,
  pressScale: 0.97,
  /** cubic-bezier control points for ease-out */
  easeOut: [0.23, 1, 0.32, 1] as const,
};

/** The only shadow: things that float (toast, sheet, menu). CSS box-shadow syntax for RN boxShadow. */
export const floatShadow: Record<ColorScheme, string> = {
  light: '0 12px 32px rgba(25, 45, 70, 0.16), 0 2px 6px rgba(25, 45, 70, 0.08)',
  dark: '0 12px 32px rgba(0, 0, 0, 0.45)',
};

// ---------------------------------------------------------------- contrast

export function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
}

function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio between two hex colours. */
export function contrast(a: string, b: string): number {
  const x = luminance(a);
  const y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/** Every text-on-background pair the app uses. Each must reach 4.5:1 in both themes. */
export const textPairs: ReadonlyArray<[keyof Palette, keyof Palette]> = [
  ['text', 'bg'],
  ['text', 'surface'],
  ['text', 'surface3'],
  ['text', 'accentSoft'],
  ['text2', 'bg'],
  ['text2', 'surface'],
  ['text2', 'surface3'],
  ['text2', 'accentSoft'],
  ['text3', 'surface'],
  ['text3', 'surface2'],
  ['text3', 'surface3'],
  ['text3', 'bg'],
  ['onAccent', 'accent'],
  ['accentText', 'bg'],
  ['accentText', 'surface'],
  ['accentText', 'accentSoft'],
  ['dangerText', 'bg'],
  ['dangerText', 'surface'],
  ['dangerText', 'dangerSoft'],
  ['warningText', 'warningSoft'],
  ['successText', 'successSoft'],
];

/**
 * Marks you tap that carry no words: the unticked check, a pack box, an input border, and the
 * red ring of an overdue check (dangerText, which stays light enough in dark mode). WCAG 1.4.11 asks 3:1 against what they sit on.
 */
export const controlPairs: ReadonlyArray<[keyof Palette, keyof Palette]> = [
  ['control', 'surface'],
  ['control', 'bg'],
  ['dangerText', 'surface'],
];

/**
 * What separates a card from the ground, since nothing at rest casts a shadow (D-071, D-113):
 * a thin edge that must stay visible against both the card and the ground.
 */
export const surfaceSteps: ReadonlyArray<[keyof Palette, keyof Palette, number]> = [
  ['edge', 'surface', 1.2],
  ['edge', 'bg', 1.1],
];
