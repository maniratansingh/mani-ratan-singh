/**
 * A tiny, silent tap tick on devices that support vibration (mostly Android).
 * Only fires during a real user gesture, so programmatic clicks never trigger
 * browser warnings.
 */
export function tapFeedback(duration = 8) {
  try {
    if (typeof navigator === "undefined" || typeof navigator.vibrate !== "function") return;
    const activation = (navigator as Navigator & { userActivation?: { isActive: boolean } })
      .userActivation;
    if (activation && !activation.isActive) return;
    navigator.vibrate(duration);
  } catch {
    // Vibration can be blocked by permissions or missing; never let it break the UI.
  }
}
