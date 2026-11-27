export type NematicTheme = {
  surface: string; ink: string; accent: string; controlSurface: string;
  subtleSurface: string; sample: string; rodLow: string; rodHigh: string;
  positiveIon: string; negativeIon: string; neutralIon: string;
};
export const DEFAULT_THEME: Readonly<NematicTheme> = Object.freeze({
  surface: "#edf3fb", ink: "#17243a", accent: "#1557df", controlSurface: "#fbfdff",
  subtleSurface: "#e2ebf7", sample: "#182740", rodLow: "#c2a9ec", rodHigh: "#8ae1eb",
  positiveIon: "#f0a8b1", negativeIon: "#73d7e6", neutralIon: "#b5c5da"
});
export function resolveTheme(theme: Partial<NematicTheme> = {}): NematicTheme {
  const result = { ...DEFAULT_THEME, ...theme };
  for (const [key, value] of Object.entries(result)) {
    if (typeof value !== "string" || !/^#[0-9a-f]{6}$/i.test(value)) throw new TypeError(`Theme ${key} needs a six-digit hex color.`);
  }
  return result;
}
export function rgb(hex: string): number[] { return [1, 3, 5].map(start => parseInt(hex.slice(start, start + 2), 16)); }
export function alpha(hex: string, opacity: number) { return `rgba(${rgb(hex).join(",")},${opacity})`; }
