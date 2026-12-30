/**
 * Privacy-friendly analytics event helper.
 * Fires to Umami when configured, and always emits a local DOM event
 * so you can verify tracking in DevTools without sending data anywhere.
 */
export type AnalyticsEventName =
  | 'start_project_click'
  | 'form_submit'
  | 'email_click'
  | 'x_click'
  | 'case_study_open'
  | 'video_play'
  | 'format_switch'
  | 'filter_used'
  | 'scroll_depth'
  | 'theme_toggle';

declare global {
  interface Window {
    umami?: {
      track: (eventName: string, data?: Record<string, string | number>) => void;
    };
  }
}

export function trackEvent(name: AnalyticsEventName, data?: Record<string, string | number>): void {
  if (typeof window === 'undefined') return;

  try {
    if (window.umami && typeof window.umami.track === 'function') {
      window.umami.track(name, data);
    }
    window.dispatchEvent(new CustomEvent('k1ra:track', { detail: { name, data } }));
  } catch {
    // Analytics must never break UX
  }
}
