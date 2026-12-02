"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { ParticleMorph, type Scene } from "@/components/motion/particle-morph"
import { LAUNCH } from "@/lib/site-config"
import { Button } from "@/components/ui/button"

const LOGO_BOX = { x: 0.04, y: 0.0, w: 0.92, h: 0.36 }
const FULL = { x: 0.05, y: 0.06, w: 0.9, h: 0.88 }

const SCENES: Scene[] = [
  { shape: "family", box: FULL },
  { shape: "phone", box: FULL },
  { shape: "shield", box: FULL },
  { shape: "logoParents", box: LOGO_BOX },
  { shape: "logoKids", box: LOGO_BOX },
  { shape: "together", box: FULL },
]
const N = SCENES.length
const KID_WORLD = 4 // chapter where the page turns white
const MORPH = 0.4 // share of each chapter spent morphing from the previous drawing

type Copy = { tag: string; title: string; accent: string; body: string; extra?: "product" | "download" }
const COPY: Copy[] = [
  { tag: "The family", title: "It starts with", accent: "one phone.", body: "School, friends, games and the whole internet, all on one small screen in your child's hand." },
  { tag: "The feed", title: "And a feed that", accent: "never ends.", body: "Reels and Shorts are built to keep them scrolling. The usual fix is to read their chats. There's a better way." },
  { tag: "The shield", title: "eRaksha stands", accent: "in between.", body: "Raksha Shield checks every request before it loads, in every app and browser. Harmful pages simply stop." },
  { tag: "eRaksha Parents", title: "Know they're safe.", accent: "Without spying.", body: "Protection status, app rules and the week's patterns, on your phone. Never your child's chats." },
  { tag: "eRaksha Kids", title: "Blocked, but", accent: "never scolded.", body: "Every block comes with a reason and something better to do.", extra: "product" },
  { tag: "Together", title: "Safer, and", accent: "still trusted.", body: "Your child sees exactly what you can see. No hidden screenshots, no reading chats.", extra: "download" },
]

/**
 * The home page story, drawn only in dots. Six chapters, one sticky screen:
 * a family → the endless feed → the shield → the Parents logo → (the page turns white) →
 * the Kids logo → the family again. Framer Motion (MIT) drives the scroll values.
 */
export function ScrollStory() {
  const [reduce, setReduce] = useState(false)
  useEffect(() => setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches), [])
  if (reduce) return <StaticStory />
  return <AnimatedStory />
}

function useWide() {
  const [wide, setWide] = useState(true)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)")
    const on = () => setWide(mq.matches)
    on()
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])
  return wide
}

const at = (chapter: number, local: number) => (chapter + local) / N

function AnimatedStory() {
  const ref = useRef<HTMLElement>(null)
  const wide = useWide()
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] })

  // white circle opens as the Kids logo forms
  const wipe = useTransform(p, [at(KID_WORLD, 0), at(KID_WORLD, 0.35)], [0, 150])
  const clip = useTransform(wipe, (r) => (wide ? `circle(${r}% at 72% 50%)` : `circle(${r}% at 50% 70%)`))
  const ui = useTransform(p, [at(KID_WORLD, 0.1), at(KID_WORLD, 0.2)], ["#FFFFFF", "#0B0B0B"])
  const rail = useTransform(p, [at(KID_WORLD, 0.1), at(KID_WORLD, 0.2)], ["rgba(255,255,255,0.18)", "rgba(11,11,11,0.12)"])

  const progress = () => {
    const seg = Math.min(N - 1e-4, p.get() * N)
    const c = Math.floor(seg)
    const local = seg - c
    if (c === 0) return 0
    return local < MORPH ? c - 1 + local / MORPH : c
  }
  const tone = () => Math.min(1, Math.max(0, (p.get() - at(KID_WORLD, 0.05)) / (0.2 / N)))

  return (
    <section ref={ref} className="relative bg-ink" style={{ height: `${N * 115 + 100}vh` }} aria-label="The eRaksha story">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* black world */}
        <div className="absolute inset-0 bg-ink">
          <div className="absolute inset-0 bg-[radial-gradient(45%_50%_at_72%_50%,rgba(249,189,96,0.12),transparent_70%)]" />
        </div>
        {/* white world */}
        <motion.div className="absolute inset-0 bg-white" style={{ clipPath: clip }}>
          <div className="absolute inset-0 bg-[radial-gradient(50%_55%_at_72%_50%,rgba(249,189,96,0.28),rgba(255,217,138,0.1)_45%,transparent_70%)]" />
        </motion.div>

        <div className="container relative mx-auto grid h-full content-start items-center gap-2 px-6 pt-32 lg:grid-cols-2 lg:content-center lg:gap-10 lg:pt-24">
          {/* copy */}
          <div className="relative h-[34vh] lg:h-[60vh]">
            {COPY.map((c, i) => (
              <ChapterCopy key={c.tag} p={p} i={i} copy={c} dark={i < KID_WORLD} />
            ))}
          </div>

          {/* stage */}
          <div className="relative h-[48vh] lg:h-[72vh]">
            <Phone p={p} chapter={3} src="/app/parent/01_home-phone.webp" alt="eRaksha Parents home screen" />
            <Phone p={p} chapter={4} src="/app/child/02_break-phone.webp" alt="eRaksha Kids: short videos are off, with a breather" />
            <ParticleMorph
              scenes={SCENES}
              progress={progress}
              tone={tone}
              density={5}
              className="absolute inset-0 h-full w-full"
              label="Dots that draw a parent and child, a phone feed, a shield and the eRaksha logos"
            />
          </div>
        </div>

        {/* chapter label + progress */}
        <div className="pointer-events-none absolute bottom-7 left-6 z-10 font-medium md:left-10" aria-hidden="true">
          <motion.div style={{ color: ui }} className="relative h-5 text-xs tracking-[0.2em]">
            {COPY.map((c, i) => (
              <ChapterTag key={c.tag} p={p} i={i} text={`${String(i + 1).padStart(2, "0")} / ${String(N).padStart(2, "0")} · ${c.tag.toUpperCase()}`} />
            ))}
          </motion.div>
          <motion.div style={{ background: rail }} className="mt-3 h-[2px] w-44 overflow-hidden rounded-full">
            <motion.div style={{ scaleX: p }} className="grad-rule h-full origin-left" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function ChapterTag({ p, i, text }: { p: MotionValue<number>; i: number; text: string }) {
  const o = useTransform(p, [at(i, 0), at(i, 0.06), at(i, 0.94), at(i, 1)], [i === 0 ? 1 : 0, 1, 1, i === N - 1 ? 1 : 0])
  return (
    <motion.span style={{ opacity: o }} className="absolute left-0 whitespace-nowrap">
      {text}
    </motion.span>
  )
}

function ChapterCopy({ p, i, copy, dark }: { p: MotionValue<number>; i: number; copy: Copy; dark: boolean }) {
  const last = i === N - 1
  const o = useTransform(p, [at(i, i === 0 ? 0 : 0.32), at(i, i === 0 ? 0.08 : 0.5), at(i, 0.86), at(i, 0.98)], [i === 0 ? 1 : 0, 1, 1, last ? 1 : 0])
  const y = useTransform(p, [at(i, 0.32), at(i, 0.5), at(i, 0.86), at(i, 0.98)], [i === 0 ? 0 : 30, 0, 0, last ? 0 : -30])
  const pe = useTransform(o, (v) => (v > 0.5 ? "auto" : "none"))
  return (
    <motion.div style={{ opacity: o, y, pointerEvents: pe }} className={`absolute inset-0 flex flex-col justify-center ${dark ? "text-white" : "text-ink"}`}>
      <p className={`text-xs font-medium tracking-[0.2em] ${dark ? "text-white/55" : "text-ink/55"}`}>{copy.tag.toUpperCase()}</p>
      <h2 className="mt-3 text-3xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
        {copy.title}
        <br />
        <span className="grad-text">{copy.accent}</span>
      </h2>
      <p className={`mt-3 max-w-md text-base md:mt-5 md:text-lg ${dark ? "text-white/70" : "text-ink/65"}`}>{copy.body}</p>
      {copy.extra === "product" && (
        <Link href="/product" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline">
          See every screen <ArrowRight className="h-4 w-4" />
        </Link>
      )}
      {copy.extra === "download" && (
        <div className="mt-6">
          <Button asChild size="lg" className="grad-btn h-12 px-7 text-white">
            <a href={LAUNCH.playStoreParents} target="_blank" rel="noopener noreferrer">
              Get it on Google Play <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      )}
    </motion.div>
  )
}

function Phone({ p, chapter, src, alt }: { p: MotionValue<number>; chapter: number; src: string; alt: string }) {
  const y = useTransform(p, [at(chapter, 0.3), at(chapter, 0.75)], ["80%", "0%"])
  const o = useTransform(p, [at(chapter, 0.3), at(chapter, 0.5), at(chapter, 0.88), at(chapter, 1)], [0, 1, 1, 0])
  return (
    <div className="absolute inset-x-0 bottom-0 flex justify-center">
      <motion.div style={{ y, opacity: o }} className="w-[44%] max-w-[230px]">
        <Image src={src} alt={alt} width={600} height={1137} sizes="230px" className="h-auto w-full" />
      </motion.div>
    </div>
  )
}

function StaticStory() {
  return (
    <section className="bg-white" aria-label="The eRaksha story">
      <div className="container mx-auto grid max-w-6xl gap-px overflow-hidden px-6 py-24 md:grid-cols-2 lg:grid-cols-3">
        {COPY.map((c, i) => (
          <div key={c.tag} className={`p-10 ${i < KID_WORLD ? "bg-ink text-white" : "bg-page text-ink"}`}>
            <p className="text-xs font-medium tracking-[0.2em] opacity-60">
              {String(i + 1).padStart(2, "0")} · {c.tag.toUpperCase()}
            </p>
            <h2 className="mt-3 text-2xl font-semibold">
              {c.title} <span className="grad-text">{c.accent}</span>
            </h2>
            <p className="mt-3 opacity-70">{c.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
