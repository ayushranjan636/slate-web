import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Breadcrumbs } from "@/components/seo/json-ld"
import { COMPETITORS, comparePath } from "@/lib/compare-data"

export const metadata: Metadata = {
  title: "Compare eRaksha with Other Parental Control Apps",
  description:
    "Honest side-by-side comparisons of eRaksha with Google Family Link, Qustodio, Norton Family, Kaspersky Safe Kids and Bark for Indian parents.",
  alternates: { canonical: "/compare" },
}

export default function CompareHubPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Compare", path: "/compare" }]} />
      <section className="pt-32 pb-24 md:pt-40">
        <div className="container mx-auto max-w-4xl px-6">
          <h1 className="mb-4 text-4xl font-semibold tracking-tight md:text-5xl">Compare parental control apps</h1>
          <p className="mb-12 max-w-2xl text-lg text-ink/75">
            Side-by-side comparisons for Indian parents, with prices in rupees. We make eRaksha, so we say plainly where
            another app is a better fit.
          </p>

          <Link
            href="/compare/best-parental-control-apps-india"
            className="group mb-6 flex items-center justify-between rounded-3xl bg-ink p-8 text-white"
          >
            <div>
              <p className="text-sm text-white/60">Roundup</p>
              <h2 className="mt-1 text-2xl font-semibold">Best parental control apps in India (2026)</h2>
            </div>
            <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
          </Link>

          <ul className="grid gap-4 sm:grid-cols-2">
            {COMPETITORS.map((c) => (
              <li key={c.slug}>
                <Link
                  href={comparePath(c.slug)}
                  className="group flex h-full flex-col rounded-2xl border border-hairline p-6 transition-colors hover:border-ink"
                >
                  <h2 className="text-xl font-semibold">eRaksha vs {c.name}</h2>
                  <p className="mt-2 flex-1 text-sm text-mute">{c.tagline}</p>
                  <span className="mt-4 inline-flex items-center text-sm font-medium">
                    Read the comparison <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
