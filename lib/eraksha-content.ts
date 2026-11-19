/**
 * Product facts shared by the home and product pages.
 * Wording follows the eRaksha apps (store-assets + in-app copy) so the site never promises more than the app does.
 */

export const PARENT_SCREENS = [
  { src: "/app/parent/01_home.webp", phone: "/app/parent/01_home-phone.webp", title: "Know they're protected, at a glance", body: "Web filter, app blocking and uninstall lock, live." },
  { src: "/app/parent/02_apps.webp", phone: "/app/parent/02_apps-phone.webp", title: "Allow, limit or block any app", body: "Hide Shorts and Reels without blocking the whole app." },
  { src: "/app/parent/03_week.webp", phone: "/app/parent/03_week-phone.webp", title: "Patterns, not surveillance", body: "A weekly view, and one thing worth talking about." },
  { src: "/app/parent/04_security.webp", phone: "/app/parent/04_security-phone.webp", title: "See what was blocked, and why", body: "Harmful sites and apps stopped before they load." },
  { src: "/app/parent/05_bot.webp", phone: "/app/parent/05_bot-phone.webp", title: "Ask about your child's habits", body: "Sleep, screen time and focus, explained simply." },
] as const

export const CHILD_SCREENS = [
  { src: "/app/child/01_home.webp", phone: "/app/child/01_home-phone.webp", title: "Daily quests that feel like a game", body: "Points for focus, check-ins and good habits." },
  { src: "/app/child/02_break.webp", phone: "/app/child/02_break-phone.webp", title: "Blocked, but never scolded", body: "A kind pause, with ideas for what to do instead." },
  { src: "/app/child/03_breathe.webp", phone: "/app/child/03_breathe-phone.webp", title: "A 30-second breather", body: "Calm down before jumping back in." },
  { src: "/app/child/04_timeup.webp", phone: "/app/child/04_timeup-phone.webp", title: "Earn your extra time", body: "Spend quest points, or ask a parent in one tap." },
  { src: "/app/child/05_privacy.webp", phone: "/app/child/05_privacy-phone.webp", title: "No secret spying", body: "Your child sees exactly what you can and can't see." },
] as const

/** Copied from the eRaksha Kids "What your parent can see" screen. */
export const PARENT_CAN_SEE = [
  "How long the phone was used today, and which apps took the most time",
  "Where the phone is, so they can find you if something's wrong",
  "If a protection gets switched off, or the phone goes offline for a long time",
  "Check-ins, SOS, and requests for more time",
  "How many times Shorts or a blocked app got stopped. Just the number",
  "Quests finished and focus sessions completed",
  "Messages sent to them in the “Talk to Parent” chat",
] as const

export const PARENT_CANT_SEE = [
  "What your child says to Ted. Those chats aren't saved or shared",
  "Messages on WhatsApp, Instagram, Snapchat or any other app",
  "Photos, videos, contacts or what they type",
  "Which videos they watch or which websites they visit",
  "The screen. eRaksha never takes screenshots or records it",
] as const

export const SHORTS_POINTS = [
  { title: "Shorts, Reels and Spotlight, hidden", body: "eRaksha hides the short-video buttons and closes short videos in YouTube, Instagram, Snapchat, Facebook and X." },
  { title: "The rest of each app keeps working", body: "Long videos on YouTube, messages and search still work. Only the endless scroll goes." },
  { title: "Short-video apps fully blocked", body: "Apps that are all short videos, like Moj, ShareChat and TikTok-style apps, are blocked outright." },
  { title: "A kind screen, not a dead end", body: "Your child sees why, plus a breather or a quest. You see a count, not what they tried to watch." },
] as const
