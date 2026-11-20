/**
 * Facts for the /compare pages. One source so every page says the same thing.
 *
 * Rules for editing:
 *  - Competitor facts come from each company's own site / Google Play listing. Note the date checked.
 *  - Never claim a competitor lacks something unless their own pages show it. Use "Not listed" instead.
 *  - eRaksha facts must match lib/eraksha-content.ts and the pricing page.
 */
import { PRICING } from "@/lib/site-config"

export const COMPARE_CHECKED = "2026-11-20"
export const COMPARE_CHECKED_LABEL = "20 November 2026"

export type Cell = true | false | string

export type Competitor = {
  slug: string
  name: string
  maker: string
  /** One line for listings. */
  tagline: string
  price: string
  devices: string
  availableInIndia: string
  /** Feature values, keyed by FEATURE ids below. */
  features: Record<FeatureId, Cell>
  /** Short answer at the top of the page. */
  summary: string
  chooseThem: string
  chooseUs: string
  /** Extra page-specific FAQs. */
  faqs: Array<{ q: string; a: string }>
  sources: Array<{ label: string; url: string }>
}

export const FEATURES = [
  { id: "price", label: "Price in India" },
  { id: "free", label: "Free plan" },
  { id: "web", label: "Blocks adult and harmful websites" },
  { id: "apps", label: "Allow, limit or block apps" },
  { id: "shorts", label: "Hides Shorts and Reels but keeps the rest of the app" },
  { id: "time", label: "Screen-time limits" },
  { id: "location", label: "Location" },
  { id: "sos", label: "SOS from the child's phone" },
  { id: "messages", label: "Reads the child's texts or chats" },
  { id: "history", label: "Shows parents the sites and videos the child viewed" },
  { id: "child", label: "Child-side app that explains blocks and builds habits" },
  { id: "devices", label: "Child devices" },
] as const

export type FeatureId = (typeof FEATURES)[number]["id"]

const premium = `₹${PRICING.premiumMonthly}/month or ₹${PRICING.premiumAnnual.toLocaleString("en-IN")}/year per child (launch offer)`

export const ERAKSHA: Record<FeatureId, Cell> = {
  price: `Free, or ${premium}`,
  free: "Yes, forever (1 child)",
  web: true,
  apps: "Premium",
  shorts: "Premium (YouTube, Instagram, Snapchat, Facebook, X)",
  time: "Premium",
  location: "Premium",
  sos: "Premium",
  messages: "Never",
  history: "No. Parents see counts and patterns, not a browsing log",
  child: "Yes: kind block screens, quests, a breather and Ted",
  devices: "Android",
}

export const COMPETITORS: Competitor[] = [
  {
    slug: "google-family-link",
    name: "Google Family Link",
    maker: "Google",
    tagline: "Free supervision tools from Google for Android and Chromebook.",
    price: "Free",
    devices: "Android, Chromebook",
    availableInIndia: "Yes",
    features: {
      price: "Free",
      free: "Yes, fully free",
      web: "Chrome and SafeSearch filters",
      apps: true,
      shorts: "Not listed",
      time: true,
      location: true,
      sos: "Not listed",
      messages: "No",
      history: "App usage reports",
      child: "Not listed",
      devices: "Android, Chromebook",
    },
    summary:
      "Google Family Link is a free, solid choice for approving apps, setting screen-time limits and seeing where your child's phone is. eRaksha adds things Family Link doesn't list: hiding Shorts and Reels without blocking the whole app, filtering harmful sites in every browser, and a child-side app that explains blocks kindly and builds better habits. Many families can use both.",
    chooseThem: "You mainly want free app approvals, daily limits and location, and you're happy with filtering inside Chrome and Google Search.",
    chooseUs: "Endless short videos are the real problem, you want filtering beyond Chrome, and you want your child to understand the rules rather than just hit walls.",
    faqs: [
      {
        q: "Can I use eRaksha and Google Family Link together?",
        a: "Yes. They don't conflict. Some families keep Family Link for app approvals and use eRaksha for web filtering, Shorts and Reels blocking and the child-side app.",
      },
    ],
    sources: [{ label: "Google Family Link (families.google)", url: "https://families.google/familylink/" }],
  },
  {
    slug: "qustodio",
    name: "Qustodio",
    maker: "Qustodio",
    tagline: "Full-featured monitoring across phones, tablets and computers.",
    price: "Free (1 device); Basic about ₹2,270/year (5 devices); Complete about ₹4,050/year (unlimited)",
    devices: "Android, iPhone/iPad, Windows, Mac, Chromebook, Kindle",
    availableInIndia: "Yes",
    features: {
      price: "Free for 1 device; about ₹2,270–₹4,050/year",
      free: "Yes (1 device)",
      web: true,
      apps: true,
      shorts: "Not listed",
      time: true,
      location: true,
      sos: true,
      messages: "Yes, on Complete (calls, SMS and social-media alerts)",
      history: "Yes (browsing and YouTube)",
      child: "Not listed",
      devices: "Android, iPhone/iPad, Windows, Mac, Chromebook, Kindle",
    },
    summary:
      "Qustodio is a mature, full-featured monitoring app that works on almost every device, including Windows and Mac. Its higher plan can show you calls, texts and social-media alerts. eRaksha takes a different approach: it never reads your child's messages or keeps a browsing log, hides Shorts and Reels inside the apps, and gives your child an app that explains blocks and builds habits. It is Android-only and priced per child.",
    chooseThem: "Your child uses a Windows PC, Mac or iPhone, or you want to see browsing history and messages.",
    chooseUs: "Your child is on Android, you want protection without reading their private chats, and short videos are the main worry.",
    faqs: [
      {
        q: "Is Qustodio cheaper than eRaksha?",
        a: `It depends on how many children you have. Qustodio prices per family by number of devices (about ₹2,270 a year for up to 5 devices on Basic). eRaksha Premium is per child: ${premium}. For one child, eRaksha is cheaper; for two or more children, Qustodio Basic may cost less.`,
      },
    ],
    sources: [{ label: "Qustodio features", url: "https://www.qustodio.com/en/features/" }],
  },
  {
    slug: "norton-family",
    name: "Norton Family",
    maker: "Gen Digital (Norton)",
    tagline: "Web, search and video supervision from the antivirus maker.",
    price: "₹1,749 for the first year (renewal may be higher)",
    devices: "Windows, Android 8+, iPhone/iPad",
    availableInIndia: "Yes",
    features: {
      price: "₹1,749 first year",
      free: "No (trial only)",
      web: true,
      apps: "Android and Windows",
      shorts: "Not listed",
      time: true,
      location: "Yes (not in all countries)",
      sos: "Not listed",
      messages: "Not listed",
      history: "Yes (sites, search terms and YouTube videos)",
      child: "Access requests on Windows and iOS",
      devices: "Windows, Android 8+, iPhone/iPad",
    },
    summary:
      "Norton Family focuses on supervision: you can see the sites your child visits, the words they search for and the YouTube videos they watch, plus time limits, instant lock and location. eRaksha deliberately doesn't show you what your child searched or watched. It blocks harmful content, hides Shorts and Reels, and tells you patterns, so your child keeps some privacy. eRaksha also has a free plan.",
    chooseThem: "You already pay for Norton, your child uses Windows, or you want to see search terms and watched videos.",
    chooseUs: "You want protection that doesn't feel like spying, plus a free plan and Shorts and Reels blocking on Android.",
    faqs: [
      {
        q: "Does Norton Family have a free plan?",
        a: "No. Norton Family is paid (₹1,749 for the first year in India at the time we checked), with a trial. eRaksha has a Free plan that stays free.",
      },
    ],
    sources: [
      { label: "Norton Family (India)", url: "https://in.norton.com/products/norton-family" },
      { label: "Norton Family on Google Play", url: "https://play.google.com/store/apps/details?id=com.symantec.familysafety&hl=en_IN" },
    ],
  },
  {
    slug: "kaspersky-safe-kids",
    name: "Kaspersky Safe Kids",
    maker: "Kaspersky",
    tagline: "Affordable family-wide controls with a free version.",
    price: "Free version; Premium ₹1,389/year per account (covers all children)",
    devices: "Windows, macOS, Android, iPhone/iPad",
    availableInIndia: "Yes",
    features: {
      price: "Free; Premium ₹1,389/year per family account",
      free: "Yes",
      web: true,
      apps: true,
      shorts: "Not listed",
      time: true,
      location: "Yes, with safe-area alerts",
      sos: "Not listed",
      messages: "Not listed",
      history: "Yes (sites and YouTube search/watch history)",
      child: "Child mode shows limits and lets them request time",
      devices: "Windows, macOS, Android, iPhone/iPad",
    },
    summary:
      "Kaspersky Safe Kids is good value: one Premium account (₹1,389 a year) covers every child, and it works on computers as well as phones. It shows parents site and YouTube history. eRaksha is Android-only and priced per child, but it hides Shorts and Reels inside the apps, never shows you what your child watched, and includes a child-side app with quests, a breather and Ted.",
    chooseThem: "You have several children or devices, including Windows or Mac, and want one low yearly price.",
    chooseUs: "Short videos are the main problem, and you want your child to feel guided rather than watched.",
    faqs: [
      {
        q: "Is Kaspersky Safe Kids free?",
        a: "It has a free version with basic web and app controls. Premium, which adds time limits and more reports, was ₹1,389 a year per account in India when we checked.",
      },
    ],
    sources: [
      { label: "Kaspersky Safe Kids features (India)", url: "https://www.kaspersky.co.in/safe-kids/features" },
      { label: "Free vs Premium versions", url: "https://support.kaspersky.com/KSK/Win/en-US/136532.htm" },
    ],
  },
  {
    slug: "bark",
    name: "Bark",
    maker: "Bark Technologies",
    tagline: "AI scanning of texts, email and social media. US, Australia and South Africa only.",
    price: "$14/month or $99/year (USD)",
    devices: "Android, iPhone/iPad, Chromebook",
    availableInIndia: "No (US, Australia and South Africa only)",
    features: {
      price: "Not sold in India ($99/year in the US)",
      free: "No (7-day trial)",
      web: true,
      apps: true,
      shorts: "Not listed",
      time: true,
      location: true,
      sos: "Not listed",
      messages: "Yes: scans texts, email and 30+ apps",
      history: "Web searches and saved photos",
      child: "Not listed",
      devices: "Android, iPhone/iPad, Chromebook",
    },
    summary:
      "Bark isn't available in India. Bark says it supports families in the United States, Australia and South Africa only. It works by scanning your child's texts, email and social media for signs of bullying, predators or self-harm, and sometimes needs your child's social-media passwords. eRaksha is built and sold in India and takes the opposite approach: it never reads your child's chats. It blocks harmful sites, hides Shorts and Reels, and tells you patterns.",
    chooseThem: "You live in the US, Australia or South Africa and want AI scanning of your child's messages.",
    chooseUs: "You're in India and want protection that works on your child's Android phone without reading their private chats.",
    faqs: [
      {
        q: "Can I use Bark in India?",
        a: "Not officially. Bark's help centre says it only supports users in the US, Australia and South Africa. Look for apps sold in India, with rupee pricing and support in your time zone.",
      },
      {
        q: "What's a Bark alternative for India?",
        a: "If you want message scanning, look at apps sold in India, and check how they handle your child's privacy and consent under the DPDP rules. If you'd rather not read your child's chats, eRaksha blocks harmful content and short videos and shows you patterns instead.",
      },
    ],
    sources: [
      { label: "Bark international availability", url: "https://barkhelp.zendesk.com/hc/en-us/articles/360049965072-International-availability" },
      { label: "Bark pricing", url: "https://barkhelp.zendesk.com/hc/en-us/articles/360049966332-Pricing" },
    ],
  },
]

export const getCompetitor = (slug: string) => COMPETITORS.find((c) => c.slug === slug)

export const comparePath = (slug: string) => `/compare/eraksha-vs-${slug}`
