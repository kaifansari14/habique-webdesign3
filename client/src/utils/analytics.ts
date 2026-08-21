export type AnalyticsEvent =
  | 'page_view'
  | 'project_view'
  | 'lead_started'
  | 'lead_submitted'
  | 'estimator_started'
  | 'estimator_completed'
  | 'ai_started'
  | 'ai_completed'
  | 'consultation_requested'
  | 'whatsapp_clicked';

class AnalyticsTracker {
  private enabled: boolean;

  constructor() {
    this.enabled = typeof window !== 'undefined';
  }

  public track(event: AnalyticsEvent, properties?: Record<string, any>): void {
    if (!this.enabled) return;

    if (import.meta.env.DEV) {
      console.log(`📊 [Analytics Event]: ${event}`, properties || {});
    }

    // Google Tag Manager / GA4 dispatch if initialized
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', event, properties);
    }
  }

  public trackPageView(path: string, title?: string): void {
    this.track('page_view', { path, title: title || document.title });
  }
}

export const analytics = new AnalyticsTracker();
