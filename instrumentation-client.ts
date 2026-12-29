import posthog from "posthog-js";

import { isPortfolioHost, projectToken } from "@/lib/posthog-project";

if (isPortfolioHost(window.location.hostname)) {
  posthog.init(projectToken, {
    api_host: "/ingest",
    ui_host: "https://eu.posthog.com",
    defaults: "2026-01-30",
    capture_exceptions: true,
    disable_session_recording: true,
  });
}
