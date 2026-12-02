"use client"

import { ArrowRight, Check, School } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LAUNCH, PRICING, SCHOOLS_WHATSAPP, inr } from "@/lib/site-config"
import { ParticleMorph } from "@/components/motion/particle-morph"
import { PriceCut } from "@/components/motion/price-cut"

type Plan = {
  id: string
  name: string
  price: string
  listPrice?: string
  /** Numeric prices for the animated cut (offer plans only). */
  cut?: { from: number; to: number }
  period: string
  note?: string
  description: string
  features: string[]
  tone: "plain" | "featured" | "school"
}

const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: "₹0",
    period: "forever",
    description: "The essentials, for one child.",
    features: [
      "Web filter for adult and harmful sites",
      "Protection status and uninstall lock",
      "Kind block screens that explain why",
      "Weekly safety report",
      "1 child",
    ],
    tone: "plain",
  },
  {
    id: "premium",
    name: "Premium",
    price: inr(PRICING.premiumMonthly),
    listPrice: inr(PRICING.premiumMonthlyList),
    cut: { from: PRICING.premiumMonthlyList, to: PRICING.premiumMonthly },
    period: "per month, per child",
    note: `Or ${inr(PRICING.premiumAnnual)} a year — an extra ${PRICING.annualExtraDiscountPct}% off with annual billing.`,
    description: "Everything eRaksha does, for one child.",
    features: [
      "Everything in Free",
      "Allow, limit or block any app",
      "Shorts and Reels blocking",
      "Location, SOS and place alerts",
      "Quests, breather and earn-your-time",
      "Ted, a chat buddy whose chats stay private",
      "Weekly patterns and the parent assistant",
      "Priority WhatsApp support",
    ],
    tone: "featured",
  },
  {
    id: "schools",
    name: "Schools",
    price: inr(PRICING.schoolPerChildYear),
    listPrice: inr(PRICING.schoolPerChildYearList),
    cut: { from: PRICING.schoolPerChildYearList, to: PRICING.schoolPerChildYear },
    period: "per child, per year",
    description: "eRaksha for your whole school.",
    features: [
      "eRaksha Premium for every enrolled child",
      "Parent onboarding sessions, run with the school",
      "Cyber Club kit for teachers",
      "School-level reports, never children's chats",
    ],
    tone: "school",
  },
]

const faqs = [
  {
    question: "How much does eRaksha cost?",
    answer: `Free forever for the essentials. Premium is ${inr(PRICING.premiumMonthly)} per month per child (regularly ${inr(PRICING.premiumMonthlyList)}) for a limited time, or ${inr(PRICING.premiumAnnual)} a year with an extra ${PRICING.annualExtraDiscountPct}% off. Schools pay ${inr(PRICING.schoolPerChildYear)} per enrolled child per year (regularly ${inr(PRICING.schoolPerChildYearList)}), and every family in the school gets Premium.`,
  },
  {
    question: "How long does the offer last?",
    answer: "The launch offer is for a limited time only. Prices will return to the regular rates when it ends.",
  },
  {
    question: "When can I start?",
    answer:
      "Today. eRaksha is live on Google Play: install eRaksha Parents on your phone and eRaksha Kids on your child's Android phone. The iPhone (iOS) version is coming soon.",
  },
  {
    question: "How does per-child pricing work?",
    answer: `Each plan covers one child. For two children on Premium, it's ₹${PRICING.premiumMonthly * 2} a month. If your child's school uses eRaksha, you don't pay at all.`,
  },
  {
    question: "How do schools sign up?",
    answer:
      "Message us on WhatsApp. We start with a pilot in a few classes, run a parent session with the school, then roll out to every enrolled child. We're signing pilot schools for 2026-27.",
  },
  {
    question: "Can I switch plans?",
    answer: "Yes. Move between Free and Premium at any time; changes apply from your next billing cycle.",
  },
]

export function PricingPageContent() {
  return (
    <div>
      {/* Header */}
      <section className="relative overflow-hidden bg-ink pt-36 pb-24 text-white md:pt-44">
        <div className="container relative mx-auto px-6 text-center">
          <ParticleMorph
            scenes={[{ shape: "family" }, { shape: "shield" }, { shape: "heart" }]}
            tone={0}
            density={4.5}
            className="mx-auto mb-6 h-[170px] w-full max-w-sm md:h-[210px]"
            label="Dots drawing a parent and child, a shield and a heart"
          />
          <h1 className="mx-auto max-w-3xl text-5xl font-semibold tracking-tight md:text-7xl">Fair, simple pricing.</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">
            No ads and no data selling, so families and schools are our only customers. Start free; upgrade when you&apos;re ready.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="-mt-12 pb-20">
        <div className="container mx-auto px-6">
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
            {plans.map((plan) => {
              const featured = plan.tone === "featured"
              const school = plan.tone === "school"
              return (
                <div
                  key={plan.id}
                  id={plan.id}
                  className={`relative flex h-full scroll-mt-32 flex-col rounded-3xl p-8 ${
                    featured
                      ? "border-2 border-signal bg-white shadow-xl"
                      : school
                        ? "border border-hairline bg-cream shadow-soft"
                        : "border border-hairline bg-white"
                  }`}
                >
                  {featured && (
                    <span className="absolute -top-3 left-8 rounded-full bg-signal px-3 py-1 text-xs font-semibold text-white">Most families</span>
                  )}
                  {school && (
                    <span className="absolute -top-3 left-8 rounded-full border border-hairline bg-sun px-3 py-0.5 text-xs font-bold">For schools</span>
                  )}
                  <h2 className={`text-xl font-bold ${school ? "text-2xl" : ""}`}>{plan.name}</h2>
                  <p className="mt-1 text-mute">{plan.description}</p>
                  {plan.listPrice && (
                    <span className="mt-5 inline-flex w-fit rounded-full bg-sun px-3 py-0.5 text-xs font-bold text-ink">
                      {PRICING.offerLabel}
                    </span>
                  )}
                  <div className={plan.listPrice ? "mt-3" : "mt-6"}>
                    {plan.cut ? (
                      <PriceCut from={plan.cut.from} to={plan.cut.to} period={plan.period} />
                    ) : (
                      <p className="flex flex-wrap items-baseline gap-2">
                        <span className="text-5xl font-bold">{plan.price}</span>
                        <span className="text-mute">{plan.period}</span>
                      </p>
                    )}
                  </div>
                  {plan.note && <p className="mt-2 text-sm font-medium text-safe">{plan.note}</p>}
                  <ul className="mt-8 space-y-3">
                    {plan.features.map((f) => (
                      <li key={f} className="flex gap-3">
                        <Check className={`mt-0.5 h-5 w-5 shrink-0 ${featured ? "text-signal" : school ? "text-ink" : "text-safe"}`} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-10">
                    {school ? (
                      <Button asChild variant="sticker" size="lg" className="w-full">
                        <a href="/schools">
                          <School className="mr-2 h-4 w-4" /> See the schools programme
                        </a>
                      </Button>
                    ) : (
                      <Button asChild variant={featured ? "signal" : "glow"} size="lg" className="w-full">
                        <a href={LAUNCH.playStoreParents} target="_blank" rel="noopener noreferrer">
                          Get it on Google Play <ArrowRight className="ml-2 h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-mute">
            Prices in Indian rupees. eRaksha is free to download on Google Play; iOS is coming soon.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-hairline bg-page py-20">
        <div className="container mx-auto max-w-3xl px-6">
          <h2 className="mb-10 text-3xl font-bold md:text-4xl">Pricing questions</h2>
          <div className="divide-y divide-hairline rounded-3xl border border-hairline bg-white">
            {faqs.map((item) => (
              <div key={item.question} className="p-6 md:p-8">
                <h3 className="text-lg font-semibold">{item.question}</h3>
                <p className="mt-2 text-mute">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
