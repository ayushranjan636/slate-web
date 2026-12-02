/**
 * Launch status, store links and the product film — edit here, the whole site follows.
 */

export const LAUNCH = {
  /**
   * "soon"  → banner + hero say "Coming to Google Play very soon".
   * "live"  → banner and hero switch to "Now on Google Play" with the badges below.
   */
  status: "live" as "soon" | "live",
  /** Shown in the banner while status is "soon". Keep it honest and short. */
  soonHeadline: "Launch update: eRaksha arrives on Google Play very soon",
  soonDetail: "We're finishing Google Play review and final testing.",
  playStoreParents:
    process.env.NEXT_PUBLIC_PLAY_STORE_URL_PARENTS ||
    "https://play.google.com/store/apps/details?id=com.slatemate.eraksha_parents",
  playStoreKids:
    process.env.NEXT_PUBLIC_PLAY_STORE_URL_KIDS ||
    "https://play.google.com/store/apps/details?id=com.slatemate.eraksha.child",
  /** iPhone apps. Set iosStatus to "live" and fill the App Store URLs when they ship. */
  iosStatus: "soon" as "soon" | "live",
  appStoreParents: "",
  appStoreKids: "",
}

/**
 * The product film. Use ONE source:
 *  - youtubeId: best playback (recommended) — e.g. "dQw4w9WgXcQ"
 *  - driveFileId: a Google Drive file shared as "Anyone with the link"
 *  - mp4: a file in /public, e.g. "/videos/eraksha-launch-film.mp4"
 */
export const PRODUCT_VIDEO = {
  title: "eRaksha — the launch film",
  duration: "3 min",
  /** Optional: an unlisted YouTube video id. Used first if set. */
  youtubeId: "",
  /**
   * Self-hosted copy (most reliable). Put the file at public/film/eraksha-launch-film.mp4.
   * Google Drive's own player shows "Unable to load video" for this file, so Drive is only a fallback link now.
   */
  mp4: "/film/eraksha-launch-film.mp4",
  driveFileId: "1gcYvKspVBr9qfk3DnamXWsKA5LNjB1YD", // eRaksha_Launch_Film.mp4 (fallback link only)
  poster: "/film/eraksha-film-poster.webp",
}

/**
 * Limited-time launch offer. `*List` is the regular price shown struck through.
 * Annual = 12 months at the offer price, minus a further 12% (199 × 12 × 0.88 ≈ 2,101).
 */
export const PRICING = {
  offerLabel: "Limited-time launch offer",
  premiumMonthlyList: 349,
  premiumMonthly: 199,
  annualExtraDiscountPct: 12,
  premiumAnnual: Math.round(199 * 12 * 0.88), // 2101
  schoolPerChildYearList: 1499,
  schoolPerChildYear: 999,
}

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`

export const WHATSAPP_COMMUNITY = "https://chat.whatsapp.com/GPwdAcFrLhzFN69qIvPgV0?mode=wwt"
export const DEMO_WHATSAPP =
  "https://wa.me/919025867204?text=Hi,%20I%27d%20like%20to%20schedule%20a%20demo%20for%20eRaksha"
export const SCHOOLS_WHATSAPP =
  "https://wa.me/919025867204?text=Hi,%20I%27m%20from%20a%20school%20and%20would%20like%20to%20pilot%20eRaksha"
