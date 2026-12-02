import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import { ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollStory } from "@/components/motion/scroll-story"
import { ParticleWordmark } from "@/components/motion/particle-wordmark"
import { AskBar } from "@/components/sections/ask-bar"
import { DotField } from "@/components/motion/dot-field"
import { LogoWaves } from "@/components/motion/logo-waves"
import { Reveal, ChapterMark } from "@/components/motion/reveal"
import { ProductFilm } from "@/components/sections/product-film"
import { ShieldFlow } from "@/components/motion/shield-flow"
import { ShortsFeed } from "@/components/motion/shorts-feed"
import { PairingLine } from "@/components/motion/pairing-line"
import { PARENT_CAN_SEE, PARENT_CANT_SEE } from "@/lib/eraksha-content"
import { ContactModal } from "@/components/modals/contact-modal"
import { LaunchStatus } from "@/components/sections/launch"
import { LAUNCH } from "@/lib/site-config"
import { JsonLd } from "@/components/seo/json-ld"
import { SITE_URL } from "@/lib/seo"

export const metadata: Metadata = {
  title: { absolute: "SlateMate eRaksha – AI-Powered Child Safety Platform India" },
  description:
    "eRaksha by SlateMate: two apps, one family. Parents see protection, app rules and weekly patterns without spying; kids get a kind block screen, quests and a chat buddy. Now on Google Play; iOS coming soon.",
  openGraph: {
    title: "SlateMate | AI-Powered Digital Safety for Children",
    description:
      "eRaksha protects children online with AI-powered safety tools, DNS protection, and digital habit guidance. IITMIC incubated startup.",
    url: "https://www.slatemate.in",
    siteName: "SlateMate",
    type: "website",
    images: [
      {
        url: "https://www.slatemate.in/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "eRaksha Digital Safety for Children",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "SlateMate | Digital Safety & AI Child Companion",
    description:
      "Join families using eRaksha to protect children online while building positive digital habits. IITMIC incubated startup.",
    images: ["https://www.slatemate.in/og-image.jpg"],
    site: "@slatemate_",
    creator: "@slatemate_",
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
}



const trustLogos = [
  { src: "/iitmic_logo.jpg", alt: "IIT Madras Incubation Cell", caption: "IITMIC Incubated", width: 400, height: 400, href: "https://incubation.iitm.ac.in" },
  { src: "/IITMRP_logo.jpeg", alt: "IIT Madras Research Park", caption: "Headquarters", width: 597, height: 597, href: "https://respark.iitm.ac.in" },
  { src: "/nirmaan.png", alt: "Nirmaan – The Pre-Incubator, IIT Madras", caption: "Nirmaan Fellow", width: 500, height: 500 },
  { src: "/Amazon-Web-Services-AWS-Logo.png", alt: "Amazon Web Services", caption: "Powered by AWS", width: 3840, height: 2160 },
  { src: "/sarvam-ai-logo.png", alt: "Sarvam AI", caption: "AI Partner", width: 391, height: 129 },
]


/**
 * Testimonials. Add `city`, `childAge`, `photo` (path in /public) and `rating` (1–5)
 * as you collect them. AggregateRating schema is emitted automatically once
 * at least 3 testimonials have a real rating.
 */
type Testimonial = {
  quote: string
  author: string
  role: string
  city?: string
  childAge?: number
  photo?: string
  rating?: number
}

const testimonials: Testimonial[] = [
  {
    quote: "TED feels like a friend, not surveillance.",
    author: "Rishi",
    role: "Child",
  },
  {
    quote: "DNS works silently.",
    author: "Meenu Verma",
    role: "Parent",
  },
  {
    quote: "Waiting for full app.",
    author: "Rajeev Ranjan",
    role: "Parent",
  },
]

const rated = testimonials.filter((t): t is Testimonial & { rating: number } => typeof t.rating === "number")
const aggregateRatingSchema =
  rated.length >= 3
    ? {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/product#software`,
        name: "eRaksha",
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: (rated.reduce((sum, t) => sum + t.rating, 0) / rated.length).toFixed(1),
          ratingCount: rated.length,
          bestRating: 5,
          worstRating: 1,
        },
        review: rated.map((t) => ({
          "@type": "Review",
          reviewBody: t.quote,
          author: { "@type": "Person", name: t.author },
          reviewRating: { "@type": "Rating", ratingValue: t.rating, bestRating: 5 },
        })),
      }
    : null

export default function Home() {
  return (
    <>
      {/* Hero: small black points fly in and write eRaksha */}
      <section className="relative overflow-hidden bg-white pt-36 md:pt-44" aria-labelledby="hero-title">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-x-0 top-0 h-[70%] bg-[radial-gradient(50%_60%_at_50%_30%,rgba(255,217,138,0.28),transparent_70%)]" />
          <DotField className="absolute inset-0 h-full w-full" density={0.00007} warm={0.22} />
        </div>
        <div className="container relative mx-auto px-6 text-center">
          <p className="hero-swap text-[10px] font-medium tracking-[0.18em] text-mute sm:text-xs sm:tracking-[0.2em]">BY SLATEMATE · IIT MADRAS RESEARCH PARK</p>
          <ParticleWordmark className="mx-auto mt-6 block h-[110px] w-full max-w-5xl md:h-[230px]" />
          <h1 id="hero-title" className="hero-swap mx-auto mt-6 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-ink md:text-5xl" style={{ animationDelay: "500ms" }}>
            Every child deserves a <span className="grad-text">safe internet.</span>
          </h1>
          <p className="hero-swap mx-auto mt-5 max-w-xl text-lg text-mute" style={{ animationDelay: "650ms" }}>
            eRaksha stops what&apos;s harmful, explains every block, and never reads your child&apos;s chats.
          </p>
          <div className="hero-swap mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ animationDelay: "800ms" }}>
            <Button asChild size="lg" className="grad-btn h-12 px-7 text-white">
              <a href={LAUNCH.playStoreParents} target="_blank" rel="noopener noreferrer">
                Get it on Google Play <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 border-ink/15 bg-white px-7 text-ink hover:border-ink hover:bg-white">
              <a href="#film"><Play className="mr-2 h-4 w-4" /> Watch the film</a>
            </Button>
          </div>
          <div className="hero-swap mt-12" style={{ animationDelay: "950ms" }}>
            <AskBar />
          </div>
        </div>
        <LogoWaves className="relative mt-16 h-[120px] md:h-[200px]" />
      </section>

      {/* Slim proof row */}
      <section className="border-y border-hairline bg-white py-8" aria-label="Backed by">
        <ul className="container mx-auto flex flex-wrap items-center justify-center gap-x-12 gap-y-6 px-6">
          {trustLogos.map((logo) => (
            <li key={logo.alt}>
              <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} sizes="120px" className="h-9 w-auto object-contain opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0" />
            </li>
          ))}
          <li className="text-sm font-semibold text-mute">DPIIT Recognised</li>
        </ul>
      </section>

      {/* 01 + 02: the story, black (Parents) to white (Kids) */}
      <ScrollStory />

      {/* 03: How it works */}
      <section className="bg-white py-28 md:py-36" aria-labelledby="how">
        <div className="container mx-auto max-w-6xl px-6">
          <Reveal>
            <ChapterMark label="How it works" />
            <h2 id="how" className="mt-5 text-center text-4xl font-semibold tracking-tight md:text-5xl">Two phones. One quiet shield.</h2>
            <p className="mx-auto mt-4 max-w-lg text-center text-lg text-mute">Set up in minutes. Protects in every app and browser.</p>
          </Reveal>
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {[
              { n: "01", t: "Pair the two phones", b: "A 6-digit code links your phone to your child's. No email needed for them.", art: <PairingLine className="scale-[0.72] sm:scale-90" /> },
              { n: "02", t: "Harmful pages stop", b: "Raksha Shield checks every request before it loads, in every app and browser.", art: <ShieldFlow compact className="h-auto w-full" /> },
              { n: "03", t: "Every block is explained", b: "Your child sees why, plus something better to do. You see patterns, not chats.", art: null },
            ].map((c, i) => (
              <Reveal key={c.n} delay={i * 0.12}>
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-hairline bg-white transition-shadow hover:shadow-[0_24px_60px_-30px_rgba(11,11,11,0.25)]">
                  <div className="flex h-64 items-center justify-center overflow-hidden bg-page px-4">
                    {c.art ?? (
                      <Image src="/app/child/02_break-phone.webp" alt="eRaksha Kids block screen with a breather and ideas" width={600} height={1137} sizes="220px" className="mt-24 w-48 rounded-t-[1.6rem] shadow-soft" />
                    )}
                  </div>
                  <div className="p-7">
                    <p className="text-sm font-semibold text-ember">{c.n}</p>
                    <h3 className="mt-2 text-xl font-semibold">{c.t}</h3>
                    <p className="mt-2 text-mute">{c.b}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 04: Shorts & Reels */}
      <section className="relative overflow-hidden bg-cream py-28 md:py-36" aria-labelledby="shorts">
        <DotField className="absolute inset-0 h-full w-full" density={0.00005} warm={0.35} />
        <div className="container relative mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-2">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-mute">
              <span className="grad-rule h-[2px] w-8 rounded-full" aria-hidden="true" />
              <span>SHORTS &amp; REELS</span>
              <span className="rounded-full bg-ink px-2.5 py-0.5 text-[10px] tracking-wider text-white">NEW</span>
            </p>
            <h2 id="shorts" className="mt-5 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Shorts and Reels, <span className="grad-text">off.</span>
              <br />
              Everything else, on.
            </h2>
            <p className="mt-6 max-w-md text-lg text-ink/70">
              One switch ends the endless scroll in YouTube, Instagram, Snapchat and Facebook. Long videos, messages and search keep working.
            </p>
            <Link href="/blog/shorts-reels-blocking" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline">
              How it works <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal delay={0.15}>
            <ShortsFeed />
          </Reveal>
        </div>
      </section>

      {/* 05: No secret spying */}
      <section className="bg-white py-28 md:py-36" aria-labelledby="no-spying">
        <div className="container mx-auto max-w-5xl px-6">
          <Reveal>
            <ChapterMark label="Privacy" />
            <h2 id="no-spying" className="mt-5 text-center text-4xl font-semibold tracking-tight md:text-5xl">No secret spying.</h2>
            <p className="mx-auto mt-4 max-w-lg text-center text-lg text-mute">Your child sees this exact list inside eRaksha Kids.</p>
          </Reveal>
          <div className="mt-16 grid gap-12 md:grid-cols-2">
            <Reveal>
              <h3 className="border-b border-ink pb-3 text-sm font-semibold uppercase tracking-wider text-ink">You can see</h3>
              <ul className="mt-2 divide-y divide-hairline">
                {PARENT_CAN_SEE.slice(0, 5).map((t) => <li key={t} className="py-3 text-ink/80">{t}</li>)}
              </ul>
            </Reveal>
            <Reveal delay={0.12}>
              <h3 className="border-b border-flame pb-3 text-sm font-semibold uppercase tracking-wider text-ember">You can&apos;t see</h3>
              <ul className="mt-2 divide-y divide-hairline">
                {PARENT_CANT_SEE.map((t) => <li key={t} className="py-3 text-ink/80">{t}</li>)}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 06: Film */}
      <ProductFilm />

      {/* 07: Schools + families */}
      <section className="bg-white py-28 md:py-36">
        <div className="container mx-auto max-w-5xl px-6">
          <Reveal>
            <ChapterMark label="Join" />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Reveal>
              <Link href="/schools" className="group relative block h-full overflow-hidden rounded-3xl bg-ink p-10 text-white transition-transform hover:-translate-y-1">
                <LogoWaves tone="white" className="absolute inset-x-0 bottom-0 h-24 opacity-40" />
                <div className="relative">
                  <p className="text-sm font-medium text-white/60">For schools</p>
                  <p className="mt-3 text-2xl font-semibold">Protect every student, with one programme.</p>
                  <p className="mt-3 text-white/70">Pilot, parent sessions, Cyber Club kit.</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-sun">Explore eRaksha for Schools <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </Link>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="grad-kid relative h-full overflow-hidden rounded-3xl p-10 text-ink">
                <LogoWaves className="absolute inset-x-0 bottom-0 h-24 opacity-30" />
                <div className="relative">
                  <p className="text-sm font-medium text-ink/60">For families</p>
                  <p className="mt-3 text-2xl font-semibold">Now live on Google Play.</p>
                  <p className="mt-3 text-ink/70">Parents app on your phone, Kids app on theirs. iOS is coming soon.</p>
                  <LaunchStatus tone="light" className="mt-8" />
                  <p className="mt-5 text-sm text-ink/70">
                    Questions?{" "}
                    <ContactModal>
                      <button type="button" className="font-semibold text-ink underline underline-offset-4">Contact us</button>
                    </ContactModal>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
