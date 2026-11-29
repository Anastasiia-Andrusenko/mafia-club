/**
 * Prices in UAH, the single source for both languages. Locale strings refer to
 * service prices by key, e.g. "{vipPrice}" (see lib/localize.ts).
 */

/** Event rates outside the holiday season. */
const REGULAR_RATES = {
  corporatePrice: 5400,
  vipPrice: 8000,
  kidsPrice: 4000,
  birthdayPrice: 5400,
  outdoorPrice: 5400,
  /** Surcharge per guest above 15. */
  extraGuestFee: 300,
  vipExtraGuestFee: 300,
};

/** Event rates during HOLIDAY_SEASON (config/features.ts). */
const HOLIDAY_RATES: typeof REGULAR_RATES = {
  corporatePrice: 8700,
  vipPrice: 12000,
  kidsPrice: 6000,
  birthdayPrice: 8700,
  outdoorPrice: 9300,
  extraGuestFee: 500,
  vipExtraGuestFee: 750,
};

/** Extra services and Fun Casino: the same all year. */
const EXTRA_RATES = {
  auctionPrice: 2500,
  bookmakerPrice: 4000,
  photoBannerPrice: 2500,
  thompsonPrice: 1000,
  /** Delivery and setup of casino tables within Kyiv. */
  casinoDeliveryPrice: 6500,
};

/**
 * Shop catalog prices by product id (pages/shop.tsx), the same all year. The
 * cart reprices saved items from this table (context/CartContext.tsx).
 */
export const SHOP_PRICES: Readonly<Record<number, number>> = {
  1: 2499, // gift professional set
  2: 1199, // gift classic set
  3: 2199, // professional set
  4: 849, // classic set
  5: 799, // professional masks, 10 pcs
  6: 249, // cards
  7: 450, // satin masks, 10 pcs
  8: 249, // classic number plates
  9: 1500, // professional number plates
  10: 299, // men's hats
  11: 199, // women's hats
  12: 149, // short gloves
  13: 199, // long gloves
  14: 349, // feather boa
  15: 99, // cigarette holder
  16: 149, // false mustache
  17: 199, // mustache on sticks
  18: 199, // Chicago headband
};

/** 8700 -> "8700", 12000 -> "12 000" (non-breaking space). */
const formatUah = (value: number) =>
  value < 10_000
    ? String(value)
    : String(value).replace(/\B(?=(\d{3})+$)/g, "\u00a0");

/** Every price placeholder with the text it stands for right now. */
export const getPriceValues = (holiday: boolean): Record<string, string> =>
  Object.fromEntries(
    Object.entries({
      ...(holiday ? HOLIDAY_RATES : REGULAR_RATES),
      ...EXTRA_RATES,
      /** "from" price on the home page card for extras and merch. */
      shopMinPrice: Math.min(...Object.values(SHOP_PRICES)),
    }).map(([key, value]) => [key, formatUah(value)]),
  );
