"use client"

import { useEffect, useRef } from "react"
import { sampleShape, type Box, type ShapeName } from "@/lib/particle-shapes"

export type Scene = {
  shape: ShapeName
  /** where the shape sits inside the canvas, as fractions of its size */
  box?: { x: number; y: number; w: number; h: number }
}

type Props = {
  scenes: Scene[]
  className?: string
  /** Scroll mode: returns a float scene index, e.g. 2.4 = 40% of the way from scene 2 to 3. Omit for auto mode. */
  progress?: () => number
  /** 0 = white dots (for dark backgrounds), 1 = black dots (for light backgrounds). Number or live getter. */
  tone?: number | (() => number)
  /** seconds each scene holds in auto mode */
  hold?: number
  /** dots per 1000 px² of canvas, clamped */
  density?: number
  label?: string
}

const WARM = ["249,189,96", "238,138,42", "255,217,138"]

/**
 * Small dots that flow from one drawing to the next: a parent and child, a phone, a shield,
 * the eRaksha logo. Scroll-driven or self-playing. Pauses off-screen; respects reduced motion.
 */
export function ParticleMorph({ scenes, className = "", progress, tone = 1, hold = 3.4, density = 1.7, label }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  const progressRef = useRef(progress)
  const toneRef = useRef(tone)
  progressRef.current = progress
  toneRef.current = tone
  const key = scenes.map((s) => s.shape + JSON.stringify(s.box ?? "")).join("|")

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let n = 0
    let targets: Float32Array[] = []
    let px = new Float32Array(0)
    let py = new Float32Array(0)
    let seed = new Float32Array(0)
    let size = new Float32Array(0)
    let warm: (string | null)[] = []
    let raf = 0
    let visible = true
    let built = false
    const mouse = { x: -9999, y: -9999 }
    const t0 = performance.now()

    const build = () => {
      const r = canvas.getBoundingClientRect()
      if (r.width < 20 || r.height < 20) return
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const nextN = Math.round(Math.min(3200, Math.max(700, ((w * h) / 1000) * density)))
      targets = scenes.map((s) => {
        const b = s.box ?? { x: 0.08, y: 0.08, w: 0.84, h: 0.84 }
        const box: Box = { x: b.x * w, y: b.y * h, w: b.w * w, h: b.h * h }
        return sampleShape(s.shape, w, h, box, nextN)
      })
      if (nextN !== n) {
        n = nextN
        px = new Float32Array(n)
        py = new Float32Array(n)
        seed = new Float32Array(n)
        size = new Float32Array(n)
        warm = []
        for (let i = 0; i < n; i++) {
          const a = Math.random() * Math.PI * 2
          const d = Math.max(w, h) * (0.4 + Math.random() * 0.5)
          px[i] = w / 2 + Math.cos(a) * d
          py[i] = h / 2 + Math.sin(a) * d
          seed[i] = Math.random()
          size[i] = 0.75 + Math.random() * 0.85
          warm.push(Math.random() < 0.13 ? WARM[Math.floor(Math.random() * WARM.length)] : null)
        }
      }
      built = true
    }

    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

    const currentIndex = (now: number) => {
      if (progressRef.current) return Math.max(0, Math.min(scenes.length - 1, progressRef.current()))
      if (reduce || scenes.length < 2) return 0
      // auto: hold, then morph for 1.6s, looping
      const cycle = hold + 1.6
      const t = Math.max(0, (now - t0) / 1000) // rAF time can be slightly earlier than t0
      const i = Math.floor(t / cycle)
      const local = t - i * cycle
      const f = local < hold ? 0 : (local - hold) / 1.6
      return (i % scenes.length) + f
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (!visible || !built) return
      const f = currentIndex(now)
      const i0 = ((Math.floor(f) % scenes.length) + scenes.length) % scenes.length
      const i1 = (i0 + 1) % scenes.length
      const e = ease(f - Math.floor(f))
      const A = targets[i0]
      const B = targets[i1]
      const swirl = Math.sin(Math.PI * e)
      const amp = Math.min(w, h) * 0.09
      const tv = typeof toneRef.current === "function" ? toneRef.current() : toneRef.current
      const c = Math.round(255 - (255 - 11) * Math.max(0, Math.min(1, tv)))
      const base = `${c},${c},${c}`
      const k = reduce ? 1 : 0.12
      ctx.clearRect(0, 0, w, h)
      const time = now / 1000
      for (let i = 0; i < n; i++) {
        const s = seed[i]
        let tx = A[i * 2] + (B[i * 2] - A[i * 2]) * e
        let ty = A[i * 2 + 1] + (B[i * 2 + 1] - A[i * 2 + 1]) * e
        if (!reduce) {
          tx += Math.sin(s * 40 + e * 3) * amp * swirl * (0.4 + s)
          ty += Math.cos(s * 31 + e * 3) * amp * swirl * (0.4 + s)
          // tiny breathing so a resting shape still feels alive
          tx += Math.sin(time * 1.3 + s * 20) * 0.8
          ty += Math.cos(time * 1.1 + s * 17) * 0.8
        }
        px[i] += (tx - px[i]) * k
        py[i] += (ty - py[i]) * k
        if (!reduce) {
          const dx = px[i] - mouse.x
          const dy = py[i] - mouse.y
          const d2 = dx * dx + dy * dy
          if (d2 < 3600) {
            const d = Math.sqrt(d2) + 0.01
            const push = ((3600 - d2) / 3600) * 9
            px[i] += (dx / d) * push
            py[i] += (dy / d) * push
          }
        }
        const col = warm[i] ?? base
        ctx.fillStyle = `rgba(${col},${0.55 + 0.45 * s})`
        ctx.beginPath()
        ctx.arc(px[i], py[i], size[i], 0, Math.PI * 2)
        ctx.fill()
      }
    }

    let cancelled = false
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts
    ;(fonts ? fonts.load("600 100px Poppins") : Promise.resolve()).finally(() => {
      if (cancelled) return
      build()
      raf = requestAnimationFrame(frame)
    })

    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting))
    io.observe(canvas)
    let lastW = 0
    let lastH = 0
    const ro = new ResizeObserver(() => {
      const r = canvas.getBoundingClientRect()
      if (Math.abs(r.width - lastW) > 30 || Math.abs(r.height - lastH) > 60) {
        lastW = r.width
        lastH = r.height
        if (built || r.width > 20) build()
      }
    })
    ro.observe(canvas)
    const onMove = (ev: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = ev.clientX - r.left
      mouse.y = ev.clientY - r.top
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }
    canvas.addEventListener("pointermove", onMove)
    canvas.addEventListener("pointerleave", onLeave)
    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      canvas.removeEventListener("pointermove", onMove)
      canvas.removeEventListener("pointerleave", onLeave)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, hold, density])

  return <canvas ref={ref} className={className} role="img" aria-label={label ?? scenes.map((s) => s.shape).join(", ")} />
}
