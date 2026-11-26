/** Daftar event analytics (Technical Stack §23). Tambah event baru di sini dulu sebelum dipakai. */
export const ANALYTICS_EVENTS = [
  "hero_primary_cta_click",
  "hero_secondary_cta_click",
  "nav_cta_click",
  "nav_secondary_cta_click",
  "highlights_cta_click",
  "feature_01_view",
  "feature_02_view",
  "feature_03_view",
  "feature_04_view",
  "feature_05_view",
  "feature_06_view",
  "feature_07_view",
  "feature_progress_chat_view",
  "feature_successor_plan_view",
  "why_adaptify_view",
  "evidence_section_view",
  "closing_cta_click",
  "closing_secondary_cta_click",
] as const;

export type AnalyticsEvent = (typeof ANALYTICS_EVENTS)[number];
