/** Reopens the offer popup from anywhere (e.g. the button in the pricing area). SiteOffer listens for it. */
export const OFFER_EVENT = "l27:open-offer";
export const openOffer = () => window.dispatchEvent(new Event(OFFER_EVENT));

/** Where every "Offers" entry point goes: the Offers tab of the pricing page. */
export const OFFERS_HREF = "/pricing#pricing-offers";
/** The pricing page listens for this to switch to its Offers tab (used when the visitor is already on the page). */
export const SHOW_OFFERS_EVENT = "l27:show-offers";

export const PENDING_VIEW_KEY = "l27:pricing-view";

/** Go to the Offers tab of the pricing page. Already on that page: switch the tab and scroll to it. Anywhere else: navigate
    to /pricing#pricing-offers, which the page reads on load. */
export function goToOffers(push: (href: string) => void) {
  const view = () => document.getElementById("pricing-view");
  if (view()) {
    window.dispatchEvent(new Event(SHOW_OFFERS_EVENT));
    history.replaceState(null, "", OFFERS_HREF);
    const aim = (smooth: boolean) => { const el = view(); if (el) el.scrollIntoView({ behavior: smooth && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto", block: "start" }); };
    window.setTimeout(() => aim(true), 80);
    [900, 1800].forEach((ms) => window.setTimeout(() => aim(false), ms));
    return;
  }
  // A redirect (/pricing to /product/pricing) can drop the #fragment on a client-side navigation, so also leave a one-shot note for the page.
  try { sessionStorage.setItem(PENDING_VIEW_KEY, "offers"); } catch { /* storage blocked: the #fragment still works on a full load */ }
  push(OFFERS_HREF);
}
