export interface LocalAnalyticsEvent {
  name: string;
  timestamp: string;
  metadata?: Record<string, any>;
}

const ANALYTICS_KEY = 'whatnow_local_analytics';

export function trackEvent(name: string, metadata?: Record<string, any>) {
  if (typeof window === 'undefined') return;

  try {
    const raw = localStorage.getItem(ANALYTICS_KEY);
    const events: LocalAnalyticsEvent[] = raw ? JSON.parse(raw) : [];

    const newEvent: LocalAnalyticsEvent = {
      name,
      timestamp: new Date().toISOString(),
      metadata,
    };

    // Keep last 50 events locally
    events.push(newEvent);
    if (events.length > 50) events.shift();

    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(events));
  } catch (e) {
    console.warn('Analytics event logging skipped', e);
  }
}
