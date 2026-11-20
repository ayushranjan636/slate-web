import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Mail, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Breadcrumbs, JsonLd } from "@/components/seo/json-ld"
import { PRICING, SCHOOLS_WHATSAPP } from "@/lib/site-config"
import { SITE_URL } from "@/lib/seo"
import { ParticleMorph } from "@/components/motion/particle-morph"
import { PriceCut } from "@/components/motion/price-cut"

export const metadata: Metadata = {
  title: "eRaksha for Schools – Protect Every Student | SlateMate",
  description:
    "eRaksha for Schools: eRaksha Premium for every enrolled child, parent sessions run with your school, a Cyber Club kit for teachers and a privacy-safe school summary. ₹999 per child per year (launch offer, regularly ₹1,499).",
  alternates: { canonical: "/schools" },
  openGraph: {
    title: "eRaksha for Schools",
    description: "Protect every student, not just the ones whose parents found an app.",
    url: `${SITE_URL}/schools`,
    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630 }],
  },
}

const programme = [
  {
    t: "eRaksha for every enrolled child",
    b: "The full Premium app: web filter, Shorts and Reels off, app rules, location and SOS, and kind block screens. Families don't pay.",
  },
  {
    t: "Parent sessions, run with you",
    b: "We present at a parent–teacher meeting or online, then help families set up eRaksha on the spot.",
  },
  {
    t: "A Cyber Club kit for teachers",
    b: "Ready session plans built on the 4 C's of online safety (content, contact, conduct, contract) and the 4 R's (recognise, refuse, respond, report).",
  },
  {
    t: "A school-level summary",
    b: "How many families are set up and protected, as anonymous school-wide numbers. Never one child's activity.",
  },
  {
    t: "A clear path when something goes wrong",
    b: "A one-page guide for teachers and parents on what to do and whom to call, including 1930 and 1098.",
  },
]

const pilotSteps = [
  { t: "Intro call", b: "We meet the principal and the counsellor or IT lead." },
  { t: "Pick pilot classes", b: "Start with a few classes rather than the whole school." },
  { t: "Parent session and setup", b: "We run the session and help families install both apps." },
  { t: "Review and decide", b: "Look at the school summary and parent feedback together, then decide on rollout." },
]

const schoolCanSee = [
  "How many families have set up eRaksha",
  "What share of enrolled phones have protection switched on",
  "Anonymous, school-wide trends for parent sessions and Cyber Clubs",
]

const schoolCantSee = [
  "Any child's apps, websites, screen time or location",
  "Messages, photos, or what a child types",
  "Chats with Ted, the child's chat buddy",
  "Anything that identifies one child's activity",
]

const faqs = [
  {
    q: "Does the school need to buy devices?",
    a: "No. eRaksha runs on the Android phones children already use at home. Nothing is installed on school computers.",
  },
  {
    q: "What about families without an Android phone?",
    a: "eRaksha is Android-only today; iPhone support is planned. Those families still benefit from the parent session and the Cyber Club.",
  },
  {
    q: "Who gives consent?",
    a: "Parents do, in the eRaksha Parents app, before anything is set up on their child's phone. That is how India's DPDP rules expect children's data to be handled.",
  },
  {
    q: "Will the school see what students do online?",
    a: "No. Schools see anonymous, school-wide numbers only. Parents see their own child's protection status and patterns, never chats.",
  },
  {
    q: "Can we start small?",
    a: "Yes. Most schools start with a pilot in a few classes, then roll out after reviewing the results.",
  },
  {
    q: "How is it priced?",
    a: `₹${PRICING.schoolPerChildYear.toLocaleString("en-IN")} per enrolled child per year (regularly ₹${PRICING.schoolPerChildYearList.toLocaleString("en-IN")}) as a limited-time launch offer. Families in the programme don't pay anything. Talk to us about pilot terms.`,
  },
]

const structuredData = {
  "@graph": [
    {
      "@type": "Service",
      "@id": `${SITE_URL}/schools#service`,
      name: "eRaksha for Schools",
      provider: { "@type": "Organization", name: "SlateMate", url: SITE_URL },
      areaServed: "IN",
      audience: { "@type": "EducationalAudience", educationalRole: "school" },
      offers: {
        "@type": "Offer",
        price: String(PRICING.schoolPerChildYear),
        priceCurrency: "INR",
        priceSpecification: { "@type": "UnitPriceSpecification", price: String(PRICING.schoolPerChildYear), priceCurrency: "INR", unitText: "per enrolled child per year" },
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/schools#faq`,
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
}

export default function SchoolsPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Schools", path: "/schools" }]} />
      <JsonLd data={structuredData} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-white pt-36 pb-24 md:pt-44 md:pb-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 45% at 50% 10%, rgba(255,217,138,0.35) 0%, rgba(255,217,138,0) 70%)",
          }}
        />
        <div className="container relative mx-auto max-w-4xl px-6 text-center">
          <p className="text-xs font-medium tracking-[0.2em] text-mute">ERAKSHA FOR SCHOOLS</p>
          <ParticleMorph
            scenes={[{ shape: "school" }, { shape: "group" }, { shape: "shield" }]}
            tone={1}
            density={4.5}
            className="mx-auto mt-6 h-[200px] w-full max-w-md md:h-[240px]"
            label="Dots drawing a school, three students and a shield"
          />
          <h1 className="hero-swap mt-6 text-5xl font-semibold leading-[1.05] tracking-tight text-ink md:text-7xl">
            Protect every student, not just a few.
          </h1>
          <p className="hero-swap mx-auto mt-6 max-w-2xl text-lg text-mute md:text-xl" style={{ animationDelay: "120ms" }}>
            One programme for your school: eRaksha for every enrolled child, parent sessions run with you, and a Cyber Club kit for teachers.
          </p>
          <div className="hero-swap mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ animationDelay: "220ms" }}>
            <Button asChild size="lg" className="grad-btn h-12 px-7 text-white hover:text-ink">
              <a href={SCHOOLS_WHATSAPP} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" /> Book a pilot call
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 px-7">
              <a href="mailto:info@slatemate.in?subject=eRaksha%20for%20Schools">
                <Mail className="mr-2 h-4 w-4" /> info@slatemate.in
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Why now */}
      <section className="border-y border-hairline bg-white" aria-labelledby="why-now">
        <h2 id="why-now" className="sr-only">Why now</h2>
        <div className="container mx-auto grid max-w-6xl divide-y divide-hairline px-6 md:grid-cols-3 md:divide-x md:divide-y-0">
          {[
            {
              k: "Policy",
              t: "India's Economic Survey 2025-26 asks for parental-control workshops through schools.",
              src: "https://www.theweek.in/wire-updates/business/2026/01/29/make-online-firms-responsible-for-age-verification-promote-simpler-devices-for-kids-eco-survey.html",
              s: "PTI, Jan 2026",
            },
            {
              k: "Law",
              t: "From around May 2027, apps need verifiable parental consent for anyone under 18.",
              src: "https://www.india-briefing.com/news/dpdp-rules-2025-india-data-protection-law-compliance-40769.html",
              s: "DPDP Rules 2025",
            },
            {
              k: "Reality",
              t: "60% of 1,200 children surveyed use a shared phone, not their own.",
              src: "",
              s: "The Dialogue survey, presented at TASI 2026",
            },
          ].map((f) => (
            <div key={f.k} className="py-10 md:px-8 md:first:pl-0 md:last:pr-0">
              <p className="text-sm font-medium text-periwinkle">{f.k}</p>
              <p className="mt-3 text-lg font-medium leading-snug">{f.t}</p>
              {f.src ? (
                <a href={f.src} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-xs text-mute underline underline-offset-2">{f.s}</a>
              ) : (
                <p className="mt-3 text-xs text-mute">{f.s}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Programme */}
      <section className="bg-white py-28 md:py-36" aria-labelledby="programme">
        <div className="container mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-40 lg:self-start">
            <h2 id="programme" className="text-4xl font-semibold tracking-tight md:text-5xl">What your school gets</h2>
            <p className="mt-4 max-w-sm text-lg text-mute">Everything needed to protect students at home, where most of their phone time happens.</p>
          </div>
          <ol className="divide-y divide-hairline border-y border-hairline">
            {programme.map((p, i) => (
              <li key={p.t} className="grid grid-cols-[3rem_1fr] gap-4 py-8">
                <span className="text-sm font-medium text-periwinkle">0{i + 1}</span>
                <div>
                  <h3 className="text-xl font-semibold">{p.t}</h3>
                  <p className="mt-2 text-mute">{p.b}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pilot timeline with a travelling dot */}
      <section className="bg-page py-28 md:py-36" aria-labelledby="pilot">
        <div className="container mx-auto max-w-6xl px-6">
          <h2 id="pilot" className="text-center text-4xl font-semibold tracking-tight md:text-5xl">How a pilot runs</h2>
          <p className="mx-auto mt-4 max-w-md text-center text-lg text-mute">Four steps, and you decide at the end.</p>
          <div className="relative mt-20">
            <div className="absolute left-0 right-0 top-[11px] hidden h-px bg-hairline md:block" aria-hidden="true" />
            <div className="pilot-dot absolute top-[5px] hidden h-3.5 w-3.5 rounded-full bg-sun md:block" aria-hidden="true" />
            <ol className="grid gap-10 md:grid-cols-4 md:gap-8">
              {pilotSteps.map((s, i) => (
                <li key={s.t} className="relative">
                  <span className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full border border-periwinkle bg-white text-[11px] font-semibold text-periwinkle">{i + 1}</span>
                  <h3 className="mt-6 text-lg font-semibold">{s.t}</h3>
                  <p className="mt-2 text-mute">{s.b}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Privacy */}
      <section className="bg-white py-28 md:py-36" aria-labelledby="school-privacy">
        <div className="container mx-auto max-w-5xl px-6">
          <h2 id="school-privacy" className="text-center text-4xl font-semibold tracking-tight md:text-5xl">What the school sees.</h2>
          <p className="mx-auto mt-4 max-w-lg text-center text-lg text-mute">Enough to run the programme. Nothing about any one child.</p>
          <div className="mt-16 grid gap-12 md:grid-cols-2">
            <div>
              <h3 className="border-b border-hairline pb-3 text-sm font-semibold uppercase tracking-wider text-periwinkle">The school can see</h3>
              <ul className="mt-2 divide-y divide-hairline">{schoolCanSee.map((t) => <li key={t} className="py-3 text-ink/80">{t}</li>)}</ul>
            </div>
            <div>
              <h3 className="border-b border-hairline pb-3 text-sm font-semibold uppercase tracking-wider text-[#E8962A]">The school can&apos;t see</h3>
              <ul className="mt-2 divide-y divide-hairline">{schoolCantSee.map((t) => <li key={t} className="py-3 text-ink/80">{t}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-ink py-28 text-white md:py-36" aria-labelledby="school-pricing">
        <div className="container mx-auto grid max-w-5xl items-center gap-12 px-6 md:grid-cols-2">
          <div>
            <h2 id="school-pricing" className="text-sm font-medium text-periwinkle">Pricing</h2>
            <p className="mt-4 inline-flex rounded-full bg-sun px-3 py-0.5 text-xs font-bold text-ink">{PRICING.offerLabel}</p>
            <PriceCut
              from={PRICING.schoolPerChildYearList}
              to={PRICING.schoolPerChildYear}
              theme="dark"
              size="lg"
              className="mt-4"
            />
            <p className="mt-2 text-lg text-white/60">per enrolled child, per year.</p>
          </div>
          <ul className="space-y-4 text-white/80">
            <li className="border-b border-white/10 pb-4">Families in the programme pay nothing</li>
            <li className="border-b border-white/10 pb-4">Parent sessions and the Cyber Club kit included</li>
            <li>Ask us about pilot terms</li>
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-28 md:py-36" aria-labelledby="school-faq">
        <div className="container mx-auto max-w-3xl px-6">
          <h2 id="school-faq" className="text-4xl font-semibold tracking-tight md:text-5xl">Questions principals ask</h2>
          <div className="mt-12 divide-y divide-hairline border-y border-hairline">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium">
                  {f.q}
                  <span className="text-2xl font-light text-mute transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl text-mute">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-page py-28" aria-labelledby="school-cta">
        <div className="container mx-auto max-w-3xl px-6 text-center">
          <h2 id="school-cta" className="text-4xl font-semibold tracking-tight md:text-5xl">Bring eRaksha to your school.</h2>
          <p className="mx-auto mt-4 max-w-md text-lg text-mute">We&apos;re signing pilot schools for 2026-27 in Delhi and Chennai.</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="grad-btn h-12 px-7 text-white hover:text-ink">
              <a href={SCHOOLS_WHATSAPP} target="_blank" rel="noopener noreferrer">Book a pilot call <ArrowRight className="ml-2 h-4 w-4" /></a>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 px-7">
              <Link href="/resources">Free resources for teachers</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
