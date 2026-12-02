import type { Metadata } from "next"
import Link from "next/link"
import { ScrollReveal } from "@/components/animations/scroll-reveal"
import { ContactModal } from "@/components/modals/contact-modal"
import { LaunchStatus } from "@/components/sections/launch"
import { Button } from "@/components/ui/button"
import { ArrowRight, Check, X, Lock, MapPin, Trash2, Ban, Server, MessageCircle } from "lucide-react"
import Image from "next/image"
import { Contour } from "@/components/brand/contour"
import { PhoneShot } from "@/components/brand/phone-shot"
import { ShortsFeed } from "@/components/motion/shorts-feed"
import { PairingLine } from "@/components/motion/pairing-line"
import { PARENT_SCREENS, CHILD_SCREENS, PARENT_CAN_SEE, PARENT_CANT_SEE, SHORTS_POINTS } from "@/lib/eraksha-content"
import { LAUNCH, PRICING } from "@/lib/site-config"
import { Breadcrumbs, JsonLd } from "@/components/seo/json-ld"
import { ORG_ID, SITE_URL } from "@/lib/seo"
import { ParticleMorph } from "@/components/motion/particle-morph"

export const metadata: Metadata = {
  title: "eRaksha – AI Child Safety & Parental Control App",
  description:
    "eRaksha is two apps: eRaksha Parents shows protection, app rules and weekly patterns; eRaksha Kids explains every block, offers quests and a breather, and never spies. Shorts & Reels blocking included.",
  keywords: [
    "eRaksha",
    "child safety software",
    "parental control app India",
    "AI child companion",
    "DNS filtering children",
    "cyberbullying prevention",
    "screen time management",
    "digital parenting",
    "child online protection",
    "family internet safety",
    "safe browsing kids",
    "IITMIC incubated startup",
  ],
  openGraph: {
    title: "eRaksha – AI Child Safety & Parental Control Software",
    description: "AI-powered child safety platform with DNS filtering, AI companion, and family dashboard. IITMIC incubated startup.",
    url: "https://www.slatemate.in/product",
    siteName: "SlateMate eRaksha",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "https://www.slatemate.in/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "eRaksha AI Child Safety Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "eRaksha – AI Child Safety & Parental Control Software",
    description: "AI-powered child safety with DNS filtering, AI companion, and family digital wellness.",
    creator: "@slatemate_",
    site: "@slatemate_",
    images: ["https://www.slatemate.in/og-image.jpg"],
  },
  alternates: {
    canonical: "/product",
  },
  robots: {
    index: true,
    follow: true,
  },
}

// Visible on the page AND used for FAQPage schema (Google requires both to match).
const productFaqs = [
  {
    q: "What is eRaksha?",
    a: "eRaksha is a child-safety app from India made of two apps. eRaksha Parents goes on the parent's phone and shows protection status, app rules and weekly patterns. eRaksha Kids goes on the child's phone: it filters harmful sites, applies the parent's app rules, explains every block kindly and offers quests, a breather and a chat buddy called Ted.",
  },
  {
    q: "Can eRaksha block Instagram Reels and YouTube Shorts without blocking the whole app?",
    a: "Yes. One switch in eRaksha Parents hides the Shorts, Reels and Spotlight buttons and closes short videos in YouTube, Instagram, Snapchat, Facebook and X, while the rest of each app keeps working. Apps that are all short videos, like Moj and ShareChat, are blocked outright.",
  },
  {
    q: "Does eRaksha read my child's messages or record the screen?",
    a: "No. eRaksha never reads messages on WhatsApp, Instagram or any other app, never sees photos, contacts or what your child types, and never takes screenshots or records the screen. Your child can see exactly what you can and can't see inside eRaksha Kids.",
  },
  {
    q: "How much does eRaksha cost?",
    a: `eRaksha has a Free plan that is free forever and a Premium plan at ₹${PRICING.premiumMonthly} per month per child (limited-time offer, regularly ₹${PRICING.premiumMonthlyList}), or ₹${PRICING.premiumAnnual.toLocaleString("en-IN")} a year with an extra ${PRICING.annualExtraDiscountPct}% off. Schools can roll it out to every enrolled child at ₹${PRICING.schoolPerChildYear.toLocaleString("en-IN")} per child per year.`,
  },
  {
    q: "When can I download eRaksha?",
    a: "Today. eRaksha is live on Google Play: install eRaksha Parents on your phone and eRaksha Kids on your child's Android phone, then pair them with a 6-digit code. The iPhone (iOS) version is coming soon.",
  },
  {
    q: "Which phones does eRaksha work on?",
    a: "eRaksha works on Android phones running Android 10 or newer. iPhone and web support are planned.",
  },
]

const structuredData = {
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/product#software`,
      name: "eRaksha",
      description:
        "Child-safety app for families: eRaksha Parents (protection status, app rules, weekly patterns) and eRaksha Kids (web filter, Shorts and Reels blocking, kind block screens, quests).",
      url: `${SITE_URL}/product`,
      image: `${SITE_URL}/og-image.jpg`,
      applicationCategory: "LifestyleApplication",
      applicationSubCategory: "Parental control",
      operatingSystem: "Android",
      installUrl: LAUNCH.playStoreParents,
      inLanguage: "en-IN",
      countriesSupported: "IN",
      offers: [
        { "@type": "Offer", name: "Free Plan", price: "0", priceCurrency: "INR", availability: "https://schema.org/InStock", url: `${SITE_URL}/pricing` },
        {
          "@type": "Offer",
          name: "Premium Plan",
          price: String(PRICING.premiumMonthly),
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/pricing`,
          priceSpecification: { "@type": "UnitPriceSpecification", price: String(PRICING.premiumMonthly), priceCurrency: "INR", unitText: "per month per child", billingDuration: "P1M" },
        },
        {
          "@type": "Offer",
          name: "Premium Plan (Annual)",
          price: String(PRICING.premiumAnnual),
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/pricing`,
          priceSpecification: { "@type": "UnitPriceSpecification", price: String(PRICING.premiumAnnual), priceCurrency: "INR", unitText: "per year per child", billingDuration: "P1Y" },
        },
      ],
      featureList: [
        "Web filter for adult and harmful sites",
        "Allow, limit or block any app",
        "Shorts and Reels blocking without blocking the whole app",
        "Uninstall lock, location and SOS",
        "Weekly patterns for parents",
        "Kind block screens, quests and a 30-second breather for children",
        "No message reading, no screenshots",
      ],
      publisher: { "@id": ORG_ID },
      isFamilyFriendly: true,
      isAccessibleForFree: true,
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/product#faq`,
      mainEntity: productFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
}

const privacyFacts = [
  { icon: Ban, title: "No ads. No data selling.", body: "eRaksha is paid for by families and schools, never by advertisers." },
  { icon: Server, title: "Your family's data stays in India", body: "eRaksha stores family data on servers in India, designed for the DPDP Act." },
  { icon: MessageCircle, title: "Ted's chats stay private", body: "Messages to Ted are sent to our AI provider only to write a reply. They aren't saved by eRaksha or shown to parents." },
  { icon: Lock, title: "Accessibility, used narrowly", body: "Only to hide Shorts and Reels buttons, close apps you blocked and stop eRaksha being removed. It never records the screen." },
  { icon: MapPin, title: "Location for safety, nothing else", body: "So you can find the phone, get SOS alerts with a location, and know when it reaches a place you set." },
  { icon: Trash2, title: "Delete everything, any time", body: "Delete your account in the app or at api.slatemate.in/delete-account, and all your children's data goes with it." },
]

export default function ProductPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Product", path: "/product" }]} />
      <JsonLd data={structuredData} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-ink pt-36 pb-20 text-white md:pt-44 md:pb-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(40%_50%_at_75%_50%,rgba(249,189,96,0.14),transparent_70%)]" />
        <div className="container relative mx-auto grid items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <h1 className="text-6xl font-semibold leading-none tracking-tight md:text-8xl">eRaksha</h1>
            <p className="mt-6 text-2xl font-semibold md:text-3xl">Two apps. One family. No secret spying.</p>
            <p className="mt-5 max-w-xl text-lg text-white/70">
              eRaksha Parents goes on your phone. eRaksha Kids goes on your child&apos;s. Together they filter harmful sites,
              set fair rules for every app, switch off Shorts and Reels, and turn every block into a kind moment instead of a fight.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-14 bg-white px-8 text-base text-ink hover:bg-sun hover:text-ink">
                <a href={LAUNCH.playStoreParents} target="_blank" rel="noopener noreferrer">
                  Get it on Google Play <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-14 border-white/40 px-7 text-base text-white hover:bg-white hover:text-ink">
                <a href="/#film">Watch the film</a>
              </Button>
            </div>
          </div>
          <ParticleMorph
            scenes={[{ shape: "logoParents", box: { x: 0.04, y: 0.2, w: 0.92, h: 0.55 } }, { shape: "family" }, { shape: "logoKids", box: { x: 0.04, y: 0.2, w: 0.92, h: 0.55 } }, { shape: "together" }]}
            tone={0}
            density={4.5}
            className="h-[320px] w-full md:h-[440px]"
            label="Dots drawing the eRaksha Parents logo, a parent and child, and the eRaksha Kids logo"
          />
        </div>
      </section>

      {/* How it works */}
      <section className="border-b border-hairline bg-white py-20" aria-labelledby="how">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <h2 id="how" className="text-3xl font-bold md:text-4xl">Set up in three steps</h2>
            <PairingLine />
          </div>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-hairline bg-hairline md:grid-cols-3">
            {[
              ["Install eRaksha Parents", "On your own Android phone. Sign in with email, phone or Google."],
              ["Pair your child's phone", "Install eRaksha Kids on their phone and enter the 6-digit code from your app."],
              ["Agree the rules together", "Turn on the web filter, set app limits, switch off Shorts. Your child sees exactly what changed."],
            ].map(([t, b], i) => (
              <li key={t} className="bg-white p-8">
                <span className="text-sm font-semibold text-signal">0{i + 1}</span>
                <h3 className="mt-3 text-xl font-semibold">{t}</h3>
                <p className="mt-2 text-mute">{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Parents app */}
      <section className="relative overflow-hidden bg-ink py-20 text-white md:py-28" aria-labelledby="parents-app">
        <div className="container mx-auto px-6">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <Image src="/brand/eraksha-parent-icon.png" alt="" width={56} height={56} className="rounded-2xl" />
              <h2 id="parents-app" className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">On your phone: eRaksha Parents</h2>
              <p className="mt-4 text-lg text-white/70">Calm, clear and never creepy. Everything you need to know they&apos;re safe, nothing that reads their private life.</p>
            </div>
          </div>
          <div className="rail -mx-6 flex gap-6 overflow-x-auto px-6 pb-2 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
            {PARENT_SCREENS.map((sc) => (
              <figure key={sc.src} className="w-[240px] shrink-0 lg:w-auto">
                <PhoneShot src={sc.phone} alt={`${sc.title}. ${sc.body}`} fade="dark" sizes="240px" />
                <figcaption className="mt-4">
                  <p className="font-semibold">{sc.title}</p>
                  <p className="mt-1 text-sm text-white/60">{sc.body}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Kids app */}
      <section className="relative overflow-hidden bg-cream py-28 md:py-36" aria-labelledby="kids-app">
        <div className="container mx-auto px-6">
          <div className="mb-12 max-w-2xl">
            <Image src="/brand/eraksha-child-icon.png" alt="" width={56} height={56} className="rounded-2xl border border-hairline" />
            <h2 id="kids-app" className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">On their phone: eRaksha Kids</h2>
            <p className="mt-4 text-lg text-ink/70">Playful, kind and honest. It never calls them a kid, never scolds, and always says why.</p>
          </div>
          <div className="rail -mx-6 flex gap-6 overflow-x-auto px-6 pb-4 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
            {CHILD_SCREENS.map((sc) => (
              <figure key={sc.src} className="w-[240px] shrink-0 lg:w-auto">
                <div className="overflow-hidden rounded-[1.6rem]">
                  <PhoneShot src={sc.phone} alt={`${sc.title}. ${sc.body}`} sizes="240px" />
                </div>
                <figcaption className="mt-4">
                  <p className="text-lg font-bold">{sc.title}</p>
                  <p className="mt-1 text-sm text-ink/70">{sc.body}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Shorts */}
      <section className="bg-white py-28 md:py-36" aria-labelledby="shorts">
        <div className="container mx-auto grid items-start gap-12 px-6 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <span className="inline-flex rounded-full bg-signal px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">New</span>
            <h2 id="shorts" className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">Shorts and Reels, off. Everything else, on.</h2>
            <p className="mt-4 text-lg text-mute">The endless scroll is the part parents worry about most. Now it&apos;s one switch.</p>
            <ShortsFeed className="mt-10 lg:ml-0" />
          </div>
          <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {SHORTS_POINTS.map((p) => (
              <div key={p.title} className="border-t-2 border-signal/30 pt-4">
                <dt className="font-semibold">{p.title}</dt>
                <dd className="mt-1.5 text-mute">{p.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Transparency */}
      <section className="bg-cream py-20 md:py-24" aria-labelledby="see">
        <div className="container mx-auto px-6">
          <h2 id="see" className="mx-auto max-w-2xl text-center text-4xl font-semibold tracking-tight md:text-5xl">What you can see. What you can&apos;t.</h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-lg text-ink/70">The same list your child sees inside eRaksha Kids.</p>
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
            <div className="overflow-hidden rounded-3xl border border-hairline bg-white shadow-soft">
              <h3 className="border-b border-hairline px-6 py-4 text-2xl font-bold">You can see</h3>
              <ul className="space-y-3 p-6">{PARENT_CAN_SEE.map((t) => <li key={t} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-safe" />{t}</li>)}</ul>
            </div>
            <div className="overflow-hidden rounded-3xl border border-hairline bg-white shadow-soft">
              <h3 className="border-b border-hairline bg-sun px-6 py-4 text-2xl font-bold">You can&apos;t see</h3>
              <ul className="space-y-3 p-6">{PARENT_CANT_SEE.map((t) => <li key={t} className="flex gap-3"><X className="mt-0.5 h-5 w-5 shrink-0 text-rasp" />{t}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy */}
      <section className="bg-white py-28 md:py-36" aria-labelledby="privacy">
        <div className="container mx-auto px-6">
          <div className="mb-12 max-w-2xl">
            <h2 id="privacy" className="text-4xl font-semibold tracking-tight md:text-5xl">Privacy you can check, not just trust.</h2>
            <p className="mt-4 text-lg text-mute">The full detail is in our <Link href="/privacy" className="font-semibold text-signal underline-offset-4 hover:underline">privacy policy</Link>.</p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-3">
            {privacyFacts.map((f) => (
              <div key={f.title} className="bg-white p-8">
                <f.icon className="h-6 w-6 text-signal" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-mute">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-hairline bg-page py-20" aria-labelledby="product-faq">
        <div className="container mx-auto max-w-3xl px-6">
          <h2 id="product-faq" className="mb-10 text-3xl font-bold md:text-4xl">eRaksha: common questions</h2>
          <div className="divide-y divide-hairline rounded-3xl border border-hairline bg-white">
            {productFaqs.map((f) => (
              <div key={f.q} className="p-6 md:p-8">
                <h3 className="text-lg font-semibold">{f.q}</h3>
                <p className="mt-2 leading-relaxed text-mute">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-ink py-24 text-white">
        <Contour className="pointer-events-none absolute inset-0 h-full w-full" color="#EE8A2A" opacity={0.25} valley={0.45} />
        <div className="container relative mx-auto px-6 text-center">
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">Get eRaksha on Google Play.</h2>
          <LaunchStatus tone="dark" className="mt-9 justify-center" />
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <ContactModal>
              <Button size="lg" className="h-14 bg-white px-8 text-base text-ink hover:bg-periwinkle hover:text-white">Contact us <ArrowRight className="ml-2 h-5 w-5" /></Button>
            </ContactModal>
            <Button asChild variant="outline" size="lg" className="h-14 border-white/40 px-7 text-base text-white hover:bg-white hover:text-ink">
              <Link href="https://wa.me/919025867204?text=Hi,%20I%27d%20like%20to%20schedule%20a%20demo%20for%20eRaksha" target="_blank" rel="noopener noreferrer">Book a demo</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
