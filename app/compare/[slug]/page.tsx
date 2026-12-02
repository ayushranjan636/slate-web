import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Breadcrumbs, JsonLd } from "@/components/seo/json-ld"
import { CellView, CompareCta, Disclosure } from "@/components/compare/compare-ui"
import {
  COMPARE_CHECKED,
  COMPARE_CHECKED_LABEL,
  COMPETITORS,
  ERAKSHA,
  FEATURES,
  comparePath,
  getCompetitor,
} from "@/lib/compare-data"
import { ORG_ID, SITE_URL } from "@/lib/seo"

const PREFIX = "eraksha-vs-"

function fromParam(slug: string) {
  return slug.startsWith(PREFIX) ? getCompetitor(slug.slice(PREFIX.length)) : undefined
}

export const dynamicParams = false

export function generateStaticParams() {
  return COMPETITORS.map((c) => ({ slug: `${PREFIX}${c.slug}` }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = fromParam((await params).slug)
  if (!c) return {}
  const path = comparePath(c.slug)
  const title =
    c.availableInIndia.startsWith("No")
      ? `eRaksha vs ${c.name}: Is ${c.name} Available in India? (2026)`
      : `eRaksha vs ${c.name}: Which Parental Control App Is Better in India? (2026)`
  const description = `An honest 2026 comparison of eRaksha and ${c.name} for Indian parents: price in rupees, web filtering, app limits, Shorts and Reels blocking, location, privacy and who each suits best.`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: "article",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `eRaksha vs ${c.name}` }],
    },
  }
}

export default async function CompareCompetitorPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = fromParam((await params).slug)
  if (!c) notFound()
  const path = comparePath(c.slug)

  const faqs = [
    {
      q: `Is eRaksha better than ${c.name}?`,
      a: `It depends on what you need. Choose ${c.name} if: ${c.chooseThem} Choose eRaksha if: ${c.chooseUs}`,
    },
    ...c.faqs,
    {
      q: "Does eRaksha read my child's messages?",
      a: "No. eRaksha never reads messages on WhatsApp, Instagram or any other app, never takes screenshots, and doesn't save what your child says to Ted. Parents see protection status, usage time, location, counts of blocked items and weekly patterns.",
    },
  ]

  const others = COMPETITORS.filter((o) => o.slug !== c.slug)

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Compare", path: "/compare" },
          { name: `eRaksha vs ${c.name}`, path },
        ]}
      />
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "Article",
              headline: `eRaksha vs ${c.name}`,
              datePublished: COMPARE_CHECKED,
              dateModified: COMPARE_CHECKED,
              author: { "@id": ORG_ID },
              publisher: { "@id": ORG_ID },
              mainEntityOfPage: `${SITE_URL}${path}`,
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
          <h1 className="mb-6 text-4xl font-semibold tracking-tight md:text-5xl">eRaksha vs {c.name}</h1>

          <p className="mb-4 text-lg leading-relaxed text-ink/80">
            <strong>Short answer:</strong> {c.summary}
          </p>
          <p className="mb-12 text-sm text-mute">
            Last checked <time dateTime={COMPARE_CHECKED}>{COMPARE_CHECKED_LABEL}</time>. eRaksha is live on Google Play
            (Android); iOS is coming soon.
          </p>

          <h2 className="mb-6 text-2xl font-semibold">Feature by feature</h2>
          <div className="mb-16 overflow-x-auto rounded-2xl border border-hairline">
            <table className="w-full text-left">
              <thead className="bg-page">
                <tr>
                  <th scope="col" className="p-4 text-sm font-semibold">
                    Feature
                  </th>
                  <th scope="col" className="p-4 text-center text-sm font-semibold">
                    eRaksha
                  </th>
                  <th scope="col" className="p-4 text-center text-sm font-semibold">
                    {c.name}
                  </th>
                </tr>
              </thead>
              <tbody>
                {FEATURES.map((f) => (
                  <tr key={f.id} className="border-t border-hairline">
                    <th scope="row" className="p-4 text-sm font-medium">
                      {f.label}
                    </th>
                    <td className="bg-cream/50 p-4 text-center">
                      <CellView value={ERAKSHA[f.id]} highlight />
                    </td>
                    <td className="p-4 text-center">
                      <CellView value={c.features[f.id]} />
                    </td>
                  </tr>
                ))}
                <tr className="border-t border-hairline">
                  <th scope="row" className="p-4 text-sm font-medium">
                    Sold in India
                  </th>
                  <td className="bg-cream/50 p-4 text-center">
                    <CellView value="Yes, made in Chennai" highlight />
                  </td>
                  <td className="p-4 text-center">
                    <CellView value={c.availableInIndia} />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="-mt-12 mb-16 text-xs text-mute">
            &quot;Not listed&quot; means we couldn&apos;t find the feature on {c.maker}&apos;s own pages. It may exist in a
            form we missed.
          </p>

          <div className="mb-16 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-hairline p-6">
              <h2 className="mb-2 text-xl font-semibold">Choose {c.name} if…</h2>
              <p className="text-ink/80">{c.chooseThem}</p>
            </div>
            <div className="rounded-2xl border-2 border-ink p-6">
              <h2 className="mb-2 text-xl font-semibold">Choose eRaksha if…</h2>
              <p className="text-ink/80">{c.chooseUs}</p>
            </div>
          </div>

          <h2 className="mb-6 text-2xl font-semibold">Frequently asked questions</h2>
          <div className="mb-16 space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-2xl border border-hairline p-6">
                <h3 className="mb-2 font-semibold">{f.q}</h3>
                <p className="text-ink/80">{f.a}</p>
              </div>
            ))}
          </div>

          <h2 className="mb-4 text-2xl font-semibold">More comparisons</h2>
          <ul className="mb-16 flex flex-wrap gap-3">
            <li>
              <Link
                href="/compare/best-parental-control-apps-india"
                className="inline-flex rounded-full border border-ink px-4 py-2 text-sm font-medium hover:bg-ink hover:text-white"
              >
                Best parental control apps in India (2026)
              </Link>
            </li>
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={comparePath(o.slug)}
                  className="inline-flex rounded-full border border-hairline px-4 py-2 text-sm hover:border-ink"
                >
                  eRaksha vs {o.name}
                </Link>
              </li>
            ))}
          </ul>

          <CompareCta />

          <div className="mt-12 space-y-3">
            <Disclosure checked={COMPARE_CHECKED_LABEL} />
            <p className="text-sm text-mute">
              Sources:{" "}
              {c.sources.map((s, i) => (
                <span key={s.url}>
                  {i > 0 && " · "}
                  <a href={s.url} className="underline" target="_blank" rel="noopener noreferrer nofollow">
                    {s.label}
                  </a>
                </span>
              ))}
            </p>
          </div>
        </div>
      </article>
    </>
  )
}
