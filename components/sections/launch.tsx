"use client"

import Link from "next/link"
import { ArrowRight, X } from "lucide-react"
import { useEffect, useState } from "react"
import { LAUNCH } from "@/lib/site-config"
import { ContactModal } from "@/components/modals/contact-modal"

export const isLive = () => LAUNCH.status === "live" && Boolean(LAUNCH.playStoreParents)

export function PlayLogo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#34A853" d="M3.6 1.8 13.4 12l-9.8 10.2c-.4-.2-.6-.7-.6-1.2V3c0-.5.2-1 .6-1.2Z" />
      <path fill="#FBBC04" d="m16.8 15.4-3.4-3.4 3.4-3.4 3.9 2.2c1 .6 1 1.9 0 2.4l-3.9 2.2Z" />
      <path fill="#EA4335" d="M16.8 15.4 13.4 12l-9.8 10.2c.4.2.9.2 1.4-.1l11.8-6.7Z" />
      <path fill="#4285F4" d="M16.8 8.6 5 1.9c-.5-.3-1-.3-1.4-.1L13.4 12l3.4-3.4Z" />
    </svg>
  )
}

export function GooglePlayBadge({ href, label = "Google Play", sub = "Get it on" }: { href: string; label?: string; sub?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-3 rounded-xl border border-white/20 bg-black px-5 py-3 text-white transition hover:opacity-90"
      aria-label={`${sub}: ${label}`}
    >
      <PlayLogo />
      <span className="flex flex-col items-start leading-tight">
        <span className="text-[10px] uppercase tracking-wider opacity-80">{sub}</span>
        <span className="text-lg font-semibold">{label}</span>
      </span>
    </a>
  )
}

/** "iOS coming soon" badge, styled to sit next to the Google Play badges. Becomes a link once iosStatus is "live". */
export function IosSoonBadge({ tone = "light" }: { tone?: "dark" | "light" }) {
  const iosLive = LAUNCH.iosStatus === "live" && Boolean(LAUNCH.appStoreParents)
  const content = (
    <>
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
        <path d="M10.5 18.5h3" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col items-start leading-tight">
        <span className="text-[10px] uppercase tracking-wider opacity-80">{iosLive ? "Download for iPhone" : "iPhone"}</span>
        <span className="text-lg font-semibold">{iosLive ? "App Store" : "iOS coming soon"}</span>
      </span>
    </>
  )
  if (iosLive) {
    return (
      <a
        href={LAUNCH.appStoreParents}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 rounded-xl border border-white/20 bg-black px-5 py-3 text-white transition hover:opacity-90"
      >
        {content}
      </a>
    )
  }
  return (
    <span
      className={`inline-flex items-center gap-3 rounded-xl border border-dashed px-5 py-3 ${
        tone === "dark" ? "border-white/35 text-white/80" : "border-ink/25 text-ink/70"
      }`}
    >
      {content}
    </span>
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

  const live = isLive()
  const link = "font-semibold text-sun underline underline-offset-4 hover:text-white"
  return (
    <div className="relative w-full bg-ink text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-3 px-10 py-2 text-[13px] leading-snug">
        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sun opacity-70" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-sun" />
        </span>
        {live ? (
          <p className="font-medium">
            <span className="hidden sm:inline">eRaksha is live on Google Play: </span>
            <span className="sm:hidden">Live on Google Play: </span>
            <a href={LAUNCH.playStoreParents} target="_blank" rel="noopener noreferrer" className={link}>
              Parents app
            </a>
            <span className="text-white/40"> · </span>
            <a href={LAUNCH.playStoreKids} target="_blank" rel="noopener noreferrer" className={link}>
              Kids app
            </a>
            <span className="hidden text-white/60 sm:inline"> · iOS coming soon</span>
          </p>
        ) : (
          <ContactModal>
            <button type="button" className="text-left font-medium underline-offset-4 hover:underline">
              <span className="hidden sm:inline">{LAUNCH.soonHeadline}. </span>
              <span className="sm:hidden">Coming to Google Play very soon. </span>
              <span className="font-semibold text-sun underline underline-offset-4">Contact us →</span>
            </button>
          </ContactModal>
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

/** Store badges (Parents + Kids on Google Play, iOS coming soon) for heroes and CTAs. */
export function LaunchStatus({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const quiet = tone === "dark" ? "text-white/70" : "text-mute"
  if (isLive()) {
    return (
      <div className={`flex flex-wrap items-center gap-3 ${className}`}>
        <GooglePlayBadge href={LAUNCH.playStoreParents} label="eRaksha Parents" sub="Get it on Google Play" />
        {LAUNCH.playStoreKids && <GooglePlayBadge href={LAUNCH.playStoreKids} label="eRaksha Kids" sub="Get it on Google Play" />}
        <IosSoonBadge tone={tone} />
      </div>
    )
  }
  return (
    <p className={`max-w-md text-sm leading-relaxed ${quiet} ${className}`}>
      <span className={tone === "dark" ? "font-semibold text-white" : "font-semibold text-ink"}>Coming to Google Play very soon.</span>{" "}
      {LAUNCH.soonDetail}
    </p>
  )
}

/** Pill shown at the top of heroes. */
export function LaunchPill({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const live = isLive()
  const cls = `group inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold tracking-wide transition-colors duration-300 ${
    tone === "dark" ? "border-white/25 text-white hover:bg-white hover:text-ink" : "border-ink bg-white text-ink hover:bg-ink hover:text-white"
  }`
  const inner = (
    <>
      <span className="h-1.5 w-1.5 rounded-full bg-sun" aria-hidden="true" />
      {live ? "Now on Google Play" : "Launch update · coming to Google Play soon"}
      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </>
  )
  return live ? (
    <a href={LAUNCH.playStoreParents} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href="/blog/launch-update" className={cls}>
      {inner}
    </Link>
  )
}
