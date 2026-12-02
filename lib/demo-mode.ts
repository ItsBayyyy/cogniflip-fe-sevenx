/**
 * Stage-demo mode: adds prepared one-tap lines above the always-available
 * text input on the session page, so a noisy room can't garble the demo.
 *
 * NEXT_PUBLIC_* values are inlined at build time, so toggling them requires a
 * rebuild (a redeploy on Vercel).
 */
const DEMO_MODE_ENABLED = process.env.NEXT_PUBLIC_DEMO_MODE === "true"

/** Prepared lines, separated by "|" in NEXT_PUBLIC_DEMO_LINES. Empty unless demo mode is on. */
export const DEMO_LINES = DEMO_MODE_ENABLED
  ? (process.env.NEXT_PUBLIC_DEMO_LINES || "")
      .split("|")
      .map((line) => line.trim())
      .filter(Boolean)
  : []
