"use client"

import { animate, motion, useInView, useReducedMotion } from "framer-motion"
import { useEffect, useRef, useState } from "react"

const fmt = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`

type Props = {
  /** Regular price, struck through. */
  from: number
  /** Offer price the counter lands on. */
  to: number
  /** Text after the price, e.g. "per month, per child". */
  period?: string
  /** Visual theme: "light" for white cards, "dark" for ink sections. */
  theme?: "light" | "dark"
  size?: "md" | "lg"
  className?: string
}

/**
 * The launch-offer moment: a slash draws through the regular price, it dims and
 * drops back, then the price counts down to the offer and a "Save x%" chip pops in.
 * Runs once when scrolled into view; people who ask for less motion see the end state.
 */
export function PriceCut({ from, to, period, theme = "light", size = "md", className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(from)
  const [stage, setStage] = useState<0 | 1 | 2>(0) // 0 idle, 1 slashed, 2 landed
  const save = Math.round((1 - to / from) * 100)

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      setValue(to)
      setStage(2)
      return
    }
    const t1 = setTimeout(() => setStage(1), 250)
    let controls: ReturnType<typeof animate> | undefined
    const t2 = setTimeout(() => {
      controls = animate(from, to, {
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: setValue,
        onComplete: () => setStage(2),
      })
    }, 750)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      controls?.stop()
    }
  }, [inView, reduce, from, to])

  const dark = theme === "dark"
  const big = size === "lg" ? "text-7xl" : "text-5xl"
  const old = size === "lg" ? "text-3xl" : "text-2xl"

  return (
    <div ref={ref} className={className} aria-label={`${fmt(to)} ${period ?? ""}, down from ${fmt(from)}`}>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1" aria-hidden="true">
        {/* Regular price with a hand-drawn-feeling slash */}
        <motion.span
          className={`relative inline-block font-semibold ${old}`}
          initial={false}
          animate={
            stage === 0
              ? { opacity: 1, y: 0, color: dark ? "rgba(255,255,255,0.85)" : "rgba(11,11,11,0.85)" }
              : { opacity: 1, y: 2, color: dark ? "rgba(255,255,255,0.4)" : "rgba(11,11,11,0.4)" }
          }
          transition={{ duration: 0.4 }}
        >
          {fmt(from)}
          <motion.span
            className="absolute left-[-6%] top-1/2 h-[3px] w-[112%] origin-left -rotate-[8deg] rounded-full bg-danger"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: stage >= 1 ? 1 : 0 }}
            transition={{ duration: 0.35, ease: [0.65, 0, 0.35, 1] }}
          />
        </motion.span>

        {/* Offer price counting down, with a little landing bounce */}
        <motion.span
          className={`font-bold tabular-nums ${big} ${dark ? "text-white" : "text-ink"}`}
          initial={false}
          animate={stage === 2 && !reduce ? { scale: [1, 1.08, 1] } : { scale: 1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          style={{ display: "inline-block", transformOrigin: "left bottom" }}
        >
          {fmt(value)}
        </motion.span>

        {period && <span className={dark ? "text-white/60" : "text-mute"}>{period}</span>}
      </div>

      <motion.span
        className={`mt-3 inline-flex rounded-full px-3 py-0.5 text-xs font-bold ${dark ? "bg-safe text-white" : "bg-safe/15 text-safe"}`}
        initial={{ opacity: 0, scale: 0.6, y: 6 }}
        animate={stage === 2 ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.6, y: 6 }}
        transition={{ type: "spring", stiffness: 420, damping: 18 }}
        aria-hidden="true"
      >
        Save {save}%
      </motion.span>
    </div>
  )
}
