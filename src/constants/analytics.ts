export const GOOGLE_ADS_TAG = "AW-16676671483";

/**
 * GA4 web stream. Configured through the same gtag.js loader as the Ads tag
 * (see `_app.tsx`) - never load a second gtag.js for it.
 */
export const GA4_MEASUREMENT_ID = "G-RGY36XMWCR";

export const GOOGLE_CONVERSIONS = {
  LEAD_SUCCESS: `${GOOGLE_ADS_TAG}/Kd3CCLbwjq4dEPufh5A-`,
  PHONE_CLICK: `${GOOGLE_ADS_TAG}/e7E6CIjykq4dEPufh5A-`,
  TELEGRAM_CLICK: `${GOOGLE_ADS_TAG}/gxoYCIvykq4dEPufh5A-`,
};
