import Link from "next/link"
import { Check, Minus } from "lucide-react"
import { WaitlistModal } from "@/components/modals/waitlist-modal"
import { Button } from "@/components/ui/button"
import { PRICING } from "@/lib/site-config"
import type { Cell } from "@/lib/compare-data"

export function CellView({ value, highlight = false }: { value: Cell; highlight?: boolean }) {
  if (value === true) return <Check className={`mx-auto h-5 w-5 ${highlight ? "text-safe" : "text-ink"}`} aria-label="Yes" />
  if (value === false) return <Minus className="mx-auto h-5 w-5 text-ink/30" aria-label="No" />
  return <span className={`text-sm ${highlight ? "font-medium text-ink" : "text-ink/75"}`}>{value}</span>
}

export function CompareCta() {
  return (
    <div className="rounded-3xl bg-ink p-10 text-center text-white">
      <h2 className="text-2xl font-semibold md:text-3xl">Be first to try eRaksha on Google Play</h2>
      <p className="mx-auto mt-3 max-w-xl text-white/70">
        Free forever, or Premium at ₹{PRICING.premiumMonthly}/month per child during the launch offer (regularly ₹
        {PRICING.premiumMonthlyList}).
      </p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <WaitlistModal>
          <Button size="lg" className="bg-white text-ink hover:bg-white/90">
            Join the waitlist
          </Button>
        </WaitlistModal>
        <Button size="lg" variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10" asChild>
          <Link href="/pricing">See pricing</Link>
        </Button>
      </div>
    </div>
  )
}

export function Disclosure({ checked }: { checked: string }) {
  return (
    <p className="text-sm text-mute">
      Written by the SlateMate team, who make eRaksha. Competitor details come from each company&apos;s own website or
      Google Play listing, checked on {checked}. Prices and features change, so check the official pages before you
      buy. Spotted something out of date? Email{" "}
      <a className="underline" href="mailto:info@slatemate.in">
        info@slatemate.in
      </a>{" "}
      and we&apos;ll fix it.
    </p>
  )
}
