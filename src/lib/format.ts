/** Display form of a collection title: `NEURAL_AUDIO_DECORRELATION` → `Neural Audio Decorrelation`.
 *  Known acronyms (FFT, AI, LVC…) stay upper-case. Titles already in mixed case pass through. */
const ACRONYMS = new Set(['FFT', 'AI', 'LVC', 'GAN', 'DSP', 'API', 'HLA', 'DIS', 'SIL', 'HIL', 'ML', 'GPU', 'CPU', 'SSE', 'HPC', 'IO', 'LLM', 'LLMS']);

export function displayTitle(raw: string): string {
  if (!/_/.test(raw) && raw !== raw.toUpperCase()) return raw;
  return raw
    .split(/[_\s]+/)
    .filter(Boolean)
    .map((w) => (ACRONYMS.has(w) ? w : w.charAt(0) + w.slice(1).toLowerCase()))
    .join(' ');
}

/** Card-style date: 2025.06.15 */
export function cardDate(d: Date): string {
  return d.toISOString().slice(0, 10).replace(/-/g, '.');
}

/** Month + year: Jun 2025 */
export function monthYear(d: Date): string {
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', timeZone: 'UTC' });
}

/** Directory slug from a glob-loaded entry id. */
export function slugOf(id: string): string {
  return id.split('/')[0];
}

/** Stable short report number from a slug, e.g. "TR-4F2". */
export function reportNo(prefix: string, slug: string): string {
  let h = 0;
  for (const c of slug) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return `${prefix}-${(h % 4096).toString(16).toUpperCase().padStart(3, '0')}`;
}
