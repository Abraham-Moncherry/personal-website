import { isPortfolioHost } from "./posthog-project";
import posthog from "posthog-js";

/**
 * Safe wrapper around posthog.capture - no-ops outside the live site so
 * local dev and preview builds don't warn on every interaction.
 */
export function track(event: string, properties?: Record<string, unknown>) {
  if (typeof window === "undefined" || !isPortfolioHost(window.location.hostname)) return;
  posthog.capture(event, properties);
}
