"use client"

import { MotionConfig, motion } from "framer-motion"
import type { ReactNode } from "react"

/** Each chapter of the page rises in as it reaches the viewport (Framer Motion, MIT). */
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  // reducedMotion="user": people who ask for less motion get a plain fade, no movement
  return (
    <MotionConfig reducedMotion="user">
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
    </MotionConfig>
  )
}

/** Small chapter marker: "03 — How it works" with a short orange rule. */
export function ChapterMark({ n, label, tone = "ink", align = "center" }: { n?: string; label: string; tone?: "ink" | "white"; align?: "center" | "start" }) {
  return (
    <p className={`flex items-center ${align === "start" ? "justify-start" : "justify-center"} gap-3 text-xs font-medium tracking-[0.2em] ${tone === "white" ? "text-white/60" : "text-mute"}`}>
      {n && <span>{n}</span>}
      <span className="grad-rule h-[2px] w-8 rounded-full" aria-hidden="true" />
      <span className="uppercase">{label}</span>
    </p>
  )
}
