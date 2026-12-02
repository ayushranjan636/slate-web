import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs, JsonLd } from "@/components/seo/json-ld"
import { CompareCta, Disclosure } from "@/components/compare/compare-ui"
import { COMPARE_CHECKED, COMPARE_CHECKED_LABEL, COMPETITORS, comparePath } from "@/lib/compare-data"
import { PRICING } from "@/lib/site-config"
import { ORG_ID, SITE_URL } from "@/lib/seo"

const PATH = "/compare/best-parental-control-apps-india"
const TITLE = "Best Parental Control Apps in India (2026): Prices in ₹, Compared"

export const metadata: Metadata = {
  title: TITLE,
  description:
    "The best parental control apps for Indian parents in 2026, compared honestly: Google Family Link, Qustodio, Norton Family, Kaspersky Safe Kids and eRaksha. Prices in rupees, what each does well, and how to choose.",
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: "Family Link, Qustodio, Norton Family, Kaspersky Safe Kids and eRaksha compared for Indian families.",
    url: PATH,
    type: "article",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Best parental control apps in India" }],
  },
}

const sold = COMPETITORS.filter((c) => !c.availableInIndia.startsWith("No"))
const bark = COMPETITORS.find((c) => c.slug === "bark")

type Pick = { name: string; bestFor: string; price: string; devices: string; good: string; watch: string; href?: string; ours?: boolean }

const picks: Pick[] = [
  {
    name: "eRaksha",
    ours: true,
    bestFor: "Short videos and harmful content, without reading your child's chats",
    price: `Free, or ₹${PRICING.premiumMonthly}/month or ₹${PRICING.premiumAnnual.toLocaleString("en-IN")}/year per child (launch offer)`,
    devices: "Android",
    good: "Hides Shorts and Reels inside YouTube, Instagram, Snapchat, Facebook and X while the rest of each app works. Web filter, app limits, location and SOS. A child-side app with kind block screens, quests and a breather. Never reads messages.",
    watch: "Android only for now (iOS coming soon). Priced per child. New on Google Play, so it's newer than the others.",
  },
  ...sold.map<Pick>((c) => ({
    name: c.name,
    bestFor: c.chooseThem,
    price: c.price,
    devices: c.devices,
    good: c.tagline,
    watch:
      c.slug === "google-family-link"
        ? "Filtering is mostly inside Chrome and Google Search. No dedicated Shorts or Reels blocking listed."
        : c.slug === "qustodio"
          ? "The best features sit on the dearer Complete plan. Reading messages may not suit older children."
          : c.slug === "norton-family"
            ? "Paid only, and the renewal price may be higher than the first year."
            : "Shows parents site and YouTube history, which some teens find intrusive.",
    href: comparePath(c.slug),
  })),
]

const faqs = [
  {
    q: "What is the best parental control app in India?",
    a: "There isn't one best app for every family. Google Family Link is the best free option for basic app approvals and limits. Qustodio, Norton Family and Kaspersky Safe Kids suit families who need Windows or Mac support. eRaksha suits families on Android who mainly worry about short videos and harmful content and don't want to read their child's chats.",
  },
  {
    q: "Is there a free parental control app in India?",
    a: "Yes. Google Family Link is fully free. Kaspersky Safe Kids has a free version, Qustodio is free for one device, and eRaksha has a Free plan with the web filter, uninstall lock and weekly report for one child.",
  },
  {
    q: "How do I block YouTube Shorts and Instagram Reels for my child?",
    a: "Most parental control apps can only block the whole YouTube or Instagram app. eRaksha Premium hides the Shorts, Reels and Spotlight buttons and closes short videos, while long videos, messages and search keep working.",
  },
  {
    q: "Is Bark available in India?",
    a: "No. Bark says it supports families in the US, Australia and South Africa only.",
  },
]

export default function BestAppsIndiaPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Compare", path: "/compare" },
          { name: "Best parental control apps in India", path: PATH },
        ]}
      />
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "Article",
              headline: TITLE,
              datePublished: COMPARE_CHECKED,
              dateModified: COMPARE_CHECKED,
              author: { "@id": ORG_ID },
              publisher: { "@id": ORG_ID },
              mainEntityOfPage: `${SITE_URL}${PATH}`,
            },
            {
              "@type": "ItemList",
              name: "Parental control apps for Indian families",
              itemListElement: picks.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name })),
            },
            {
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }}
      />

      <article className="pt-32 pb-24 md:pt-40">
        <div className="container mx-auto max-w-4xl px-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-ember">
            <Link href="/compare" className="hover:underline">
              Compare
            </Link>
          </p>
          <h1 className="mb-6 text-4xl font-semibold tracking-tight md:text-5xl">
            Best parental control apps in India (2026)
          </h1>
          <p className="mb-4 text-lg leading-relaxed text-ink/80">
            <strong>Short answer:</strong> For a free start, use <strong>Google Family Link</strong>. If your child uses a
            Windows PC or Mac, look at <strong>Qustodio</strong>, <strong>Norton Family</strong> or{" "}
            <strong>Kaspersky Safe Kids</strong>. If your child is on Android and endless Shorts and Reels are the real
            problem, try <strong>eRaksha</strong>. It hides short videos without blocking the whole app and never reads
            your child&apos;s chats.
          </p>
          <p className="mb-12 text-sm text-mute">
            Last checked <time dateTime={COMPARE_CHECKED}>{COMPARE_CHECKED_LABEL}</time>. We make eRaksha, so we&apos;ve
            tried to be fair about where other apps are a better fit.
          </p>

          <h2 className="mb-6 text-2xl font-semibold">At a glance</h2>
          <div className="mb-16 overflow-x-auto rounded-2xl border border-hairline">
            <table className="w-full text-left text-sm">
              <thead className="bg-page">
                <tr>
                  <th scope="col" className="p-4 font-semibold">App</th>
                  <th scope="col" className="p-4 font-semibold">Price in India</th>
                  <th scope="col" className="p-4 font-semibold">Child devices</th>
                  <th scope="col" className="p-4 font-semibold">Best for</th>
                </tr>
              </thead>
              <tbody>
                {picks.map((p) => (
                  <tr key={p.name} className={`border-t border-hairline ${p.ours ? "bg-cream/50" : ""}`}>
                    <th scope="row" className="p-4 font-semibold">
                      {p.name}
                      {p.ours && <span className="ml-2 rounded-full bg-sun px-2 py-0.5 text-[10px] font-bold">Ours</span>}
                    </th>
                    <td className="p-4 text-ink/80">{p.price}</td>
                    <td className="p-4 text-ink/80">{p.devices}</td>
                    <td className="p-4 text-ink/80">{p.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="mb-6 text-2xl font-semibold">Each app, in short</h2>
          <div className="mb-16 space-y-6">
            {picks.map((p, i) => (
              <section key={p.name} className={`rounded-2xl p-6 ${p.ours ? "border-2 border-ink" : "border border-hairline"}`}>
                <h3 className="text-xl font-semibold">
                  {i + 1}. {p.name}
                </h3>
                <p className="mt-1 text-sm text-mute">
                  {p.price} · {p.devices}
                </p>
                <p className="mt-4 text-ink/80">
                  <strong>What it does well:</strong> {p.good}
                </p>
                <p className="mt-2 text-ink/80">
                  <strong>Watch out for:</strong> {p.watch}
                </p>
                {p.href && (
                  <Link href={p.href} className="mt-4 inline-block text-sm font-medium underline">
                    eRaksha vs {p.name}, in detail →
                  </Link>
                )}
              </section>
            ))}
          </div>

          {bark && (
            <div className="mb-16 rounded-2xl bg-page p-6">
              <h2 className="text-xl font-semibold">What about Bark?</h2>
              <p className="mt-2 text-ink/80">
                Bark is popular in the US, but it isn&apos;t sold in India. Bark says it only supports families in the US,
                Australia and South Africa.{" "}
                <Link href={comparePath(bark.slug)} className="underline">
                  See Bark alternatives for India
                </Link>
                .
              </p>
            </div>
          )}

          <h2 className="mb-4 text-2xl font-semibold">How to choose</h2>
          <ol className="mb-16 list-decimal space-y-3 pl-6 text-ink/80">
            <li><strong>Start with your child&apos;s device.</strong> Android only? Every app here works. Windows, Mac or iPhone? Look at Qustodio, Norton Family or Kaspersky Safe Kids.</li>
            <li><strong>Name the real worry.</strong> Endless short videos, adult sites, strangers, or simply too much time? Pick the app that is strongest at that.</li>
            <li><strong>Decide how much you want to see.</strong> Some apps show browsing history and messages. Others, like eRaksha, show patterns and keep chats private. Older children often accept rules more readily when they aren&apos;t being read.</li>
            <li><strong>Check the real yearly cost.</strong> Some apps price per family, others per child. Also check whether the renewal price differs from the first year.</li>
            <li><strong>Talk to your child first.</strong> Any app works better when your child knows what it does and why.</li>
          </ol>

          <h2 className="mb-6 text-2xl font-semibold">Frequently asked questions</h2>
          <div className="mb-16 space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-2xl border border-hairline p-6">
                <h3 className="mb-2 font-semibold">{f.q}</h3>
                <p className="text-ink/80">{f.a}</p>
              </div>
            ))}
          </div>

          <CompareCta />
          <div className="mt-12">
            <Disclosure checked={COMPARE_CHECKED_LABEL} />
          </div>
        </div>
      </article>
    </>
  )
}
