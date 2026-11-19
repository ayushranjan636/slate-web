"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Contour } from "@/components/brand/contour"
import { PhoneShot } from "@/components/brand/phone-shot"
import { Moon, SunSmall } from "@/components/brand/sky"

type Mode = "parents" | "kids"

const COPY = {
  parents: {
    eyebrow: "eRaksha Parents, on your phone",
    title: ["Know they're safe.", "Without spying."],
    body:
      "Protection status, app rules and the week's patterns. Never your child's chats.",
    chips: ["Web filter", "Shorts & Reels off", "Uninstall lock", "Location & SOS"],
    front: { src: "/app/parent/01_home-phone.webp", alt: "eRaksha Parents home screen: Aarav is protected, web filter, app and Shorts blocking and uninstall lock are on" },
    back: { src: "/app/parent/04_security-phone.webp", alt: "eRaksha Parents security screen with safety score, screen time and DNS summary" },
  },
  kids: {
    eyebrow: "eRaksha Kids, on your child's phone",
    title: ["Blocked, but", "never scolded."],
    body:
      "Every block comes with a reason and something better to do. Never a telling-off.",
    chips: ["Daily quests", "30-second breather", "Earn extra time", "No secret spying"],
    front: { src: "/app/child/02_break-phone.webp", alt: "eRaksha Kids block screen: short videos are off on this phone, with a breather and ideas for what to do instead" },
    back: { src: "/app/child/01_home-phone.webp", alt: "eRaksha Kids home screen with daily quests and points" },
  },
} as const

export function FamilyStage() {
  const [mode, setMode] = useState<Mode>("parents")
  const dark = mode === "parents"
  const c = COPY[mode]

  return (
    <section
      className={`family-stage relative overflow-hidden py-24 md:py-36 ${dark ? "bg-ink text-white" : "bg-cream text-ink"}`}
      aria-labelledby="stage-title"
    >
      {/* Two layers of contour lines cross-fade with the switch */}
      <Contour
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[70%] w-full transition-opacity duration-700 ${dark ? "opacity-100" : "opacity-0"}`}
        color="#EE8A2A"
        opacity={0.45}
      />
      <Contour
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[70%] w-full transition-opacity duration-700 ${dark ? "opacity-0" : "opacity-100"}`}
        color="#F9BD60"
        opacity={0.75}
        valley={0.4}
      />

      <div className="container relative z-10 mx-auto px-6">
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_1fr]">
          {/* Copy */}
          <div>
            {/* The switch. The thumb slides; moon for the parent's phone, sun for the child's. */}
            <div
              role="radiogroup"
              aria-label="Whose phone are you looking at?"
              className={`relative mt-6 inline-grid grid-cols-2 rounded-full p-1 text-sm font-semibold transition-colors duration-700 ${dark ? "bg-white/10 ring-1 ring-white/15" : "bg-white ring-1 ring-hairline shadow-sm"}`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full transition-all duration-500 ease-enter ${
                  dark ? "translate-x-0 bg-white" : "translate-x-full bg-sun"
                }`}
              />
              {(["parents", "kids"] as const).map((m) => {
                const active = mode === m
                return (
                  <button
                    key={m}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setMode(m)}
                    className={`relative z-10 flex items-center justify-center gap-2 rounded-full px-4 py-2 transition-colors duration-500 ${
                      active ? "text-ink" : dark ? "text-white/70 hover:text-white" : "text-ink/60 hover:text-ink"
                    }`}
                  >
                    {m === "parents" ? <Moon className="h-4 w-4" /> : <SunSmall className="h-4 w-4" />}
                    {m === "parents" ? "Parent's phone" : "Child's phone"}
                  </button>
                )
              })}
            </div>

            <p className={`mt-10 text-sm font-medium transition-colors duration-700 ${dark ? "text-periwinkle" : "text-[#B86E0B]"}`}>{c.eyebrow}</p>
            <h2 id="stage-title" key={mode} className="hero-swap mt-3 text-4xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
              {c.title[0]}
              <br />
              <span className={dark ? "text-periwinkle" : "text-[#E8962A]"}>{c.title[1]}</span>
            </h2>
            <p key={`b-${mode}`} className={`hero-swap mt-6 max-w-md text-lg leading-relaxed ${dark ? "text-white/70" : "text-ink/70"}`}>{c.body}</p>

            <Link href="/product" className={`mt-8 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline ${dark ? "text-white" : "text-ink"}`}>
              See every screen <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Phones: both sets stay mounted and cross-fade, so the switch feels instant */}
          <div className="relative mx-auto h-[560px] w-full max-w-[520px] md:h-[640px]">
            {(["parents", "kids"] as const).map((m) => {
              const set = COPY[m]
              const on = mode === m
              const tone = m === "parents" ? "dark" : "light"
              return (
                <div
                  key={m}
                  aria-hidden={!on}
                  className={`absolute inset-0 transition-all duration-700 ease-enter ${on ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-8 opacity-0"}`}
                >
                  <PhoneShot
                    src={set.back.src}
                    alt={on ? set.back.alt : ""}
                    fade={tone}
                    className="absolute left-0 top-12 w-[54%] -rotate-[5deg] opacity-90"
                    sizes="(min-width: 1024px) 280px, 50vw"
                  />
                  <PhoneShot
                    src={set.front.src}
                    alt={on ? set.front.alt : ""}
                    fade={tone}
                    priority={m === "parents"}
                    className="hero-float absolute right-0 top-0 w-[62%]"
                    sizes="(min-width: 1024px) 320px, 58vw"
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
