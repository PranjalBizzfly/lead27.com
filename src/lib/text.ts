const KEEP = new Set(["vs.", "vs", "e.g.", "i.e."]);

/** Title Case for headings, labels and buttons: capitalises the first letter of every word (and after hyphens). Leaves brand casing, emails and URLs alone. */
export function toTitleCase(s: string): string {
  return s
    .split(/(\s+)/)
    .map((w) => {
      if (!w.trim() || KEEP.has(w) || /@|:\/\/|^\/|\.com\b/.test(w) || /^[a-z]+[A-Z]/.test(w)) return w;
      return w.replace(/(^|-)([^A-Za-z0-9]*)([a-z])/g, (_m, h: string, p: string, c: string) => h + p + c.toUpperCase());
    })
    .join("");
}
