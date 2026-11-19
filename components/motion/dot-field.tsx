"use client"

import { useEffect, useRef } from "react"

/**
 * A quiet field of small dots drifting on a slow flow field.
 * A few of them carry the SlateMate orange. Pauses when off-screen; static with reduced motion.
 */
export function DotField({
  className = "",
  color = "11,11,11",
  density = 0.00012,
  warm = 0.12,
}: {
  className?: string
  /** "r,g,b" of the main dots */
  color?: string
  /** dots per square pixel */
  density?: number
  /** share of dots that are orange */
  warm?: number
}) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let raf = 0
    let visible = true
    type D = { x: number; y: number; r: number; a: number; c: string; s: number }
    let dots: D[] = []

    const build = () => {
      const r = canvas.getBoundingClientRect()
      w = r.width
      h = r.height
      if (w < 10 || h < 10) return
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.min(420, Math.round(w * h * density))
      dots = Array.from({ length: n }, () => {
        const isWarm = Math.random() < warm
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.6 + Math.random() * 1.1,
          a: 0.15 + Math.random() * 0.45,
          c: isWarm ? (Math.random() < 0.5 ? "249,189,96" : "238,138,42") : color,
          s: 0.15 + Math.random() * 0.35,
        }
      })
      draw(0)
    }

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h)
      const t = now / 1000
      for (const d of dots) {
        if (!reduce) {
          const ang = Math.sin(d.y * 0.004 + t * 0.15) * 1.4 + Math.cos(d.x * 0.003 - t * 0.1)
          d.x += Math.cos(ang) * d.s
          d.y += Math.sin(ang) * d.s * 0.6
          if (d.x < -4) d.x = w + 4
          if (d.x > w + 4) d.x = -4
          if (d.y < -4) d.y = h + 4
          if (d.y > h + 4) d.y = -4
        }
        ctx.fillStyle = `rgba(${d.c},${d.a})`
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (visible) draw(now)
    }

    build()
    if (!reduce) raf = requestAnimationFrame(loop)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)
    const ro = new ResizeObserver(() => build())
    ro.observe(canvas)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
    }
  }, [color, density, warm])

  return <canvas ref={ref} className={`pointer-events-none ${className}`} aria-hidden="true" />
}
