"use client"

import { useEffect, useRef } from "react"

/**
 * Signature motion graphic: a field of dots rolling like gentle hills,
 * periwinkle in front fading to warm orange at the horizon.
 * Canvas, ~60fps, pauses off-screen, draws a still frame for reduced motion.
 */
export function DotWave({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let raf = 0
    let visible = true
    let w = 0
    let h = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const COLS = 110
    const ROWS = 34
    const blue = [115, 158, 254]
    const orange = [249, 189, 96]

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      for (let r = 0; r < ROWS; r++) {
        const depth = r / (ROWS - 1) // 0 = horizon, 1 = front
        const persp = 0.25 + depth * 0.75
        const rowY = h * 0.18 + Math.pow(depth, 1.4) * h * 0.78
        const mix = depth
        const cr = Math.round(orange[0] + (blue[0] - orange[0]) * mix)
        const cg = Math.round(orange[1] + (blue[1] - orange[1]) * mix)
        const cb = Math.round(orange[2] + (blue[2] - orange[2]) * mix)
        for (let c = 0; c < COLS; c++) {
          const u = c / (COLS - 1) - 0.5
          const x = w / 2 + u * w * (0.7 + persp * 0.9)
          const wave =
            Math.sin(u * 7 + t * 0.6 + r * 0.25) * 0.6 +
            Math.sin(u * 13 - t * 0.4 + r * 0.12) * 0.25 +
            Math.cos(r * 0.35 + t * 0.5) * 0.3
          const y = rowY - wave * 26 * persp
          const size = 0.6 + persp * 1.5
          const alpha = 0.15 + depth * 0.55
          ctx.fillStyle = `rgba(${cr},${cg},${cb},${alpha})`
          ctx.beginPath()
          ctx.arc(x, y, size, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    const loop = (ms: number) => {
      if (visible) draw(ms / 1000)
      raf = requestAnimationFrame(loop)
    }

    if (reduce) draw(2)
    else raf = requestAnimationFrame(loop)

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)
    const ro = new ResizeObserver(() => {
      resize()
      if (reduce) draw(2)
    })
    ro.observe(canvas)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
    }
  }, [])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}
