"use client"

import Link from "next/link"
import { ArrowRight, X } from "lucide-react"
import { useEffect, useState } from "react"
import { QRCodeSVG } from "qrcode.react"
import { LAUNCH } from "@/lib/site-config"
import { WaitlistModal } from "@/components/modals/waitlist-modal"

export function GooglePlayBadge({ href, label = "Google Play", sub = "Get it on" }: { href: string; label?: string; sub?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-3 rounded-xl border border-white/20 bg-black px-5 py-3 text-white transition hover:opacity-90"
      aria-label={`${sub} ${label}`}
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
        <path fill="#34A853" d="M3.6 1.8 13.4 12l-9.8 10.2c-.4-.2-.6-.7-.6-1.2V3c0-.5.2-1 .6-1.2Z" />
        <path fill="#FBBC04" d="m16.8 15.4-3.4-3.4 3.4-3.4 3.9 2.2c1 .6 1 1.9 0 2.4l-3.9 2.2Z" />
        <path fill="#EA4335" d="M16.8 15.4 13.4 12l-9.8 10.2c.4.2.9.2 1.4-.1l11.8-6.7Z" />
        <path fill="#4285F4" d="M16.8 8.6 5 1.9c-.5-.3-1-.3-1.4-.1L13.4 12l3.4-3.4Z" />
      </svg>
      <span className="flex flex-col items-start leading-tight">
        <span className="text-[10px] uppercase tracking-wider opacity-80">{sub}</span>
        <span className="text-lg font-semibold">{label}</span>
      </span>
    </a>
  )
}

/** Thin site-wide bar above the navigation. */
export function LaunchBanner() {
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    try {
      if (sessionStorage.getItem("launch-banner-hidden") === "1") setHidden(true)
    } catch {}
  }, [])
  if (hidden) return null

  const live = LAUNCH.status === "live" && LAUNCH.playStoreParents
  return (
    <div className="relative w-full bg-ink text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-3 px-10 py-2 text-[13px] leading-snug">
        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sun opacity-70" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-sun" />
        </span>
        {live ? (
          <a href={LAUNCH.playStoreParents} target="_blank" rel="noopener noreferrer" className="font-medium underline-offset-4 hover:underline">
            eRaksha is now on Google Play. Get it free →
          </a>
        ) : (
          <WaitlistModal>
            <button type="button" className="text-left font-medium underline-offset-4 hover:underline">
              <span className="hidden sm:inline">{LAUNCH.soonHeadline}. </span>
              <span className="sm:hidden">Coming to Google Play very soon. </span>
              <span className="font-semibold text-sun underline underline-offset-4">Join the waitlist →</span>
            </button>
          </WaitlistModal>
        )}
      </div>
      <button
        type="button"
        onClick={() => {
          setHidden(true)
          try {
            sessionStorage.setItem("launch-banner-hidden", "1")
          } catch {}
        }}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-white/60 hover:text-white"
        aria-label="Hide launch update"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}

/** Launch status block for heroes and CTAs. */
export function LaunchStatus({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const live = LAUNCH.status === "live" && LAUNCH.playStoreParents
  const quiet = tone === "dark" ? "text-white/70" : "text-mute"
  if (live) {
    return (
      <div className="flex flex-wrap items-center gap-6">
        <GooglePlayBadge href={LAUNCH.playStoreParents} label="eRaksha Parents" sub="Get it on Google Play" />
        {LAUNCH.playStoreKids && <GooglePlayBadge href={LAUNCH.playStoreKids} label="eRaksha Kids" sub="Get it on Google Play" />}
        <div className="hidden items-center gap-3 rounded-xl bg-white p-2 md:flex">
          <QRCodeSVG value={LAUNCH.playStoreParents} size={72} level="M" title="Scan to download eRaksha Parents" />
        </div>
      </div>
    )
  }
  return (
    <p className={`max-w-md text-sm leading-relaxed ${quiet}`}>
      <span className={tone === "dark" ? "font-semibold text-white" : "font-semibold text-ink"}>Coming to Google Play very soon.</span>{" "}
      {LAUNCH.soonDetail} Waitlist families get it first.
    </p>
  )
}

/** Pill shown at the top of heroes. */
export function LaunchPill({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const live = LAUNCH.status === "live"
  return (
    <Link
      href="/blog/launch-update"
      className={`group inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold tracking-wide transition-colors duration-300 ${
        tone === "dark" ? "border-white/25 text-white hover:bg-white hover:text-ink" : "border-ink bg-white text-ink hover:bg-ink hover:text-white"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-sun" aria-hidden="true" />
      {live ? "Now on Google Play" : "Launch update · coming to Google Play soon"}
      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  )
}
