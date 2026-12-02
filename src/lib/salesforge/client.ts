"use client";
/** Page + UTM data for forms sent by JavaScript. The helper itself is defined by the inline script in the root layout. */
export type Tracking = { page?: { url: string; title: string }; utm?: Record<string, string> };
export function salesforgeTracking(): Tracking {
  try {
    return (window as unknown as { salesforgeTracking?: () => Tracking }).salesforgeTracking?.() ?? {};
  } catch {
    return {};
  }
}
