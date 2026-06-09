/**
 * Elegant haptic feedback for mobile interactions.
 * Safely no-ops on desktop / unsupported browsers.
 */
export function haptic(duration: number = 12): void {
  if (typeof window === "undefined") return;
  const nav = window.navigator as Navigator & {
    vibrate?: (pattern: number | number[]) => boolean;
  };
  if (typeof nav.vibrate !== "function") return;
  try {
    nav.vibrate(duration);
  } catch {
    /* silent fallback */
  }
}
