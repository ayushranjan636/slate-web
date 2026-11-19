/**
 * Launch status, store links and the product film — edit here, the whole site follows.
 */

export const LAUNCH = {
  /**
   * "soon"  → banner + hero say "Coming to Google Play very soon — join the waitlist".
   * "live"  → banner and hero switch to "Now on Google Play" with the badges below.
   */
  status: "soon" as "soon" | "live",
  /** Shown in the banner while status is "soon". Keep it honest and short. */
  soonHeadline: "Launch update: eRaksha arrives on Google Play very soon",
  soonDetail: "We said 14 November. We're taking a few extra days to finish Google Play review and final testing.",
  /** Fill these once the listings are public (or set NEXT_PUBLIC_PLAY_STORE_URL_*). */
  playStoreParents: process.env.NEXT_PUBLIC_PLAY_STORE_URL_PARENTS ?? process.env.NEXT_PUBLIC_PLAY_STORE_URL ?? "",
  playStoreKids: process.env.NEXT_PUBLIC_PLAY_STORE_URL_KIDS ?? "",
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

export const PRICING = {
  premiumMonthly: 349,
  schoolPerChildYear: 1499,
}

export const WAITLIST_COMMUNITY = "https://chat.whatsapp.com/GPwdAcFrLhzFN69qIvPgV0?mode=wwt"
export const DEMO_WHATSAPP =
  "https://wa.me/919025867204?text=Hi,%20I%27d%20like%20to%20schedule%20a%20demo%20for%20eRaksha"
export const SCHOOLS_WHATSAPP =
  "https://wa.me/919025867204?text=Hi,%20I%27m%20from%20a%20school%20and%20would%20like%20to%20pilot%20eRaksha"
