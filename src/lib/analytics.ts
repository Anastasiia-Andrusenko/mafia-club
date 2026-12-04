import {
  GA4_MEASUREMENT_ID,
  GOOGLE_CONVERSIONS,
} from "@/constants/analytics";

/**
 * Thin, fail-safe wrappers around `window.gtag`.
 *
 * Routing rules (they are what keeps the two destinations from
 * double-counting each other):
 *   - Google Ads conversions always carry `send_to: AW-.../<label>`, so they
 *     reach ONLY Google Ads.
 *   - GA4 events always carry `send_to: G-...`, so they reach ONLY GA4.
 *
 * Never pass personal data (name, phone, comment) in any params here.
 *
 * Every call is a no-op when gtag is missing (ad blocker, script blocked by
 * CSP/extension) and never throws, so forms and links keep working.
 */

type GtagParams = Record<string, unknown>;

const callGtag = (
  command: string,
  target: string,
  params?: GtagParams,
): boolean => {
  try {
    if (typeof window === "undefined" || typeof window.gtag !== "function") {
      return false;
    }
    window.gtag(command, target, params);
    return true;
  } catch (err) {
    console.warn("[analytics] gtag call failed:", err);
    return false;
  }
};

const trackAdsConversion = (sendTo: string) =>
  callGtag("event", "conversion", { send_to: sendTo });

const trackGa4Event = (name: string, params: GtagParams = {}) =>
  callGtag("event", name, { ...params, send_to: GA4_MEASUREMENT_ID });

/**
 * Service lead accepted by at least one delivery channel (EmailJS / Telegram
 * proxy). Call ONLY after that confirmation - never on click or validation.
 */
export const trackLeadSuccess = ({ services }: { services: string[] }) => {
  trackAdsConversion(GOOGLE_CONVERSIONS.LEAD_SUCCESS);
  trackGa4Event("generate_lead", {
    lead_source: "lead_form",
    // Fixed checkbox values (service names), not user-entered text.
    service_types: services.join(", "),
  });
};

export type PurchaseItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

/**
 * Shop order accepted by at least one delivery channel. GA4 only: a shop order
 * is deliberately NOT the Google Ads "lead" conversion.
 */
export const trackShopPurchase = ({
  transactionId,
  value,
  items,
}: {
  transactionId: string;
  value: number;
  items: PurchaseItem[];
}) => {
  trackGa4Event("purchase", {
    transaction_id: transactionId,
    value,
    currency: "UAH",
    items: items.map((item) => ({
      item_id: String(item.id),
      item_name: item.name,
      price: item.price,
      quantity: item.quantity,
    })),
  });
};

/** Click on a footer `tel:` / Telegram contact link (intent, not a contact). */
export const trackContactClick = (method: "phone" | "telegram") => {
  trackAdsConversion(
    method === "phone"
      ? GOOGLE_CONVERSIONS.PHONE_CLICK
      : GOOGLE_CONVERSIONS.TELEGRAM_CLICK,
  );
  trackGa4Event("contact_click", { contact_method: method });
};

/** The lead form was opened (engagement only, not a conversion). */
export const trackLeadFormOpen = () =>
  callGtag("event", "form_open", {
    event_category: "engagement",
    event_label: "Overlay Order Form Opened",
  });
