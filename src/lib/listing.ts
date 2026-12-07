/**
 * The listing's facts, in one place.
 *
 * The price was previously written out in Header, HeroSection and Footer
 * independently, with no currency marker on any of them. That is three places
 * to miss when a price moves, and it is how a site ends up quoting two
 * different numbers. Everything a buyer could quote back at us lives here.
 */

/** Trinidad and Tobago dollars. Never render a bare "$" for this listing:
 *  an unlabelled figure reads as USD to anyone outside T&T, and TT$1.95M and
 *  US$1.95M are not the same conversation. */
export const CURRENCY = "TT$";

export const PRICE = 1_950_000;
export const VALUATION = 2_500_000;

export const SQ_FT = 3_100;
export const LOT_SQ_FT = 10_000;

/** Formatted for display, always with the currency prefix. */
export const money = (n: number) => `${CURRENCY}${n.toLocaleString("en-US")}`;

export const PRICE_TEXT = money(PRICE);
export const VALUATION_TEXT = money(VALUATION);

/**
 * TT$629/sq ft. Worth stating plainly: it is the number a buyer comparing
 * this against other Caroni listings works out on paper anyway, and here it
 * favours us.
 */
export const PRICE_PER_SQ_FT = money(Math.round(PRICE / SQ_FT));

/** How far under the valuation the asking price sits, as a percentage. */
export const BELOW_VALUATION_PCT = Math.round((1 - PRICE / VALUATION) * 100);

export const PHONE_DISPLAY = "(868) 727-7371";
export const PHONE_HREF = "tel:+18687277371";
/** WhatsApp is how property links actually move in Trinidad; a wa.me link
 *  opens a chat directly rather than asking someone to copy the number. */
export const WHATSAPP_HREF =
  "https://wa.me/18687277371?text=" +
  encodeURIComponent("Hi, I saw the house in Kelly Village and I'd like to arrange a viewing.");
export const EMAIL = "house@sonikarustic.com";
export const EMAIL_HREF = `mailto:${EMAIL}`;

export const TITLE = "Spacious Family Home";
export const LOCATION = "Kelly Village, Caroni";

/**
 * Served from public/images, which is deployed with the site.
 *
 * exterior2 rather than exterior1: the latter is a close side angle of the
 * garage wall, which was an odd choice for the one photograph every visitor
 * is guaranteed to see. This one shows the full frontage with the driveway
 * leading in, which is the shot a buyer is actually trying to picture.
 */
export const HERO_IMAGE = "/images/exterior2.png";
