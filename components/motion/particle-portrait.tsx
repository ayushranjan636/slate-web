"use client"

import { useEffect, useRef } from "react"

type Dot = { x: number; y: number; vx: number; vy: number; tx: number; ty: number; r: number; c: string; d: number }

/**
 * Turns a photo into small dots. The photo's white background is removed (flood fill from the edges),
 * brighter parts of the picture become larger, brighter dots, and warm skin tones pick up the SlateMate orange.
 * The dots fly in when the portrait scrolls into view and scatter away from the pointer.
 */
export function ParticlePortrait({ src, label, className = "" }: { src: string; label: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let dots: Dot[] = []
    let raf = 0
    let started = false
    let startAt = 0
    let moving = true
    const mouse = { x: -9999, y: -9999 }
    const img = new Image()
    img.src = src

    const build = () => {
      const rect = canvas.getBoundingClientRect()
      if (rect.width < 20 || !img.complete || !img.naturalWidth) return
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // draw the photo "cover"-fitted, aligned to the top, into an off-screen canvas
      const off = document.createElement("canvas")
      off.width = Math.round(w)
      off.height = Math.round(h)
      const o = off.getContext("2d", { willReadFrequently: true })!
      const s = Math.max(w / img.naturalWidth, h / img.naturalHeight)
      const dw = img.naturalWidth * s
      const dh = img.naturalHeight * s
      o.drawImage(img, (w - dw) / 2, 0, dw, dh)
      const data = o.getImageData(0, 0, off.width, off.height).data

      const step = Math.max(2.8, w / 125)
      const cols = Math.floor(w / step)
      const rows = Math.floor(h / step)
      const px = (cx: number, cy: number) => {
        const x = Math.min(off.width - 1, Math.floor((cx + 0.5) * step))
        const y = Math.min(off.height - 1, Math.floor((cy + 0.5) * step))
        const i = (y * off.width + x) * 4
        return [data[i], data[i + 1], data[i + 2], data[i + 3]]
      }
      // background = near-white pixels connected to the edges
      const bg = new Uint8Array(cols * rows)
      const isLight = (cx: number, cy: number) => {
        const [r, g, b, a] = px(cx, cy)
        return a < 20 || (r > 228 && g > 228 && b > 228)
      }
      const queue: number[] = []
      const push = (cx: number, cy: number) => {
        if (cx < 0 || cy < 0 || cx >= cols || cy >= rows) return
        const k = cy * cols + cx
        if (bg[k] || !isLight(cx, cy)) return
        bg[k] = 1
        queue.push(k)
      }
      for (let x = 0; x < cols; x++) {
        push(x, 0)
        push(x, rows - 1)
      }
      for (let y = 0; y < rows; y++) {
        push(0, y)
        push(cols - 1, y)
      }
      while (queue.length) {
        const k = queue.pop()!
        const cx = k % cols
        const cy = (k - cx) / cols
        push(cx + 1, cy)
        push(cx - 1, cy)
        push(cx, cy + 1)
        push(cx, cy - 1)
      }

      const next: Dot[] = []
      for (let cy = 0; cy < rows; cy++)
        for (let cx = 0; cx < cols; cx++) {
          if (bg[cy * cols + cx]) continue
          const [r, g, b] = px(cx, cy)
          const L = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
          const lum = Math.pow(L, 0.8)
          const warmth = Math.max(0, Math.min(1, (r - b - 15) / 70))
          const k = 0.35 + 0.65 * lum
          const cr = Math.round(255 * k + (249 - 255) * warmth * k)
          const cg = Math.round(255 * k + (189 - 255) * warmth * k)
          const cb = Math.round(255 * k + (96 - 255) * warmth * k)
          const tx = (cx + 0.5) * step + (Math.random() - 0.5) * step * 0.35
          const ty = (cy + 0.5) * step + (Math.random() - 0.5) * step * 0.35
          const a = Math.random() * Math.PI * 2
          const dist = Math.max(w, h) * (0.5 + Math.random() * 0.6)
          next.push({
            tx,
            ty,
            x: reduce ? tx : w / 2 + Math.cos(a) * dist,
            y: reduce ? ty : h / 2 + Math.sin(a) * dist,
            vx: 0,
            vy: 0,
            r: step * 0.5 * (0.32 + 0.68 * lum),
            c: `rgb(${cr},${cg},${cb})`,
            d: (ty / h) * 0.5 + Math.random() * 0.35, // top of the head arrives first
          })
        }
      dots = next
      moving = true
      if (reduce) draw()
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of dots) {
        ctx.fillStyle = p.c
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (!started || !moving) return
      const t = (now - startAt) / 1000
      let energy = 0
      for (const p of dots) {
        if (t < p.d) continue
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const d2 = dx * dx + dy * dy
        if (d2 < 1600) {
          const d = Math.sqrt(d2) + 0.01
          const f = (1600 - d2) / 1600
          p.vx += (dx / d) * f * 2.2
          p.vy += (dy / d) * f * 2.2
        }
        p.vx += (p.tx - p.x) * 0.07
        p.vy += (p.ty - p.y) * 0.07
        p.vx *= 0.8
        p.vy *= 0.8
        p.x += p.vx
        p.y += p.vy
        energy += Math.abs(p.vx) + Math.abs(p.vy)
      }
      draw()
      // stop redrawing once everything has settled (saves battery); the pointer wakes it up
      if (t > 1.5 && energy / Math.max(1, dots.length) < 0.01 && mouse.x < -9000) moving = false
    }

    const ready = () => {
      build()
      if (!reduce) raf = requestAnimationFrame(frame)
    }
    if (img.complete && img.naturalWidth) ready()
    else img.onload = ready

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started) {
          started = true
          startAt = performance.now()
          moving = true
        }
      },
      { threshold: 0.25 },
    )
    io.observe(canvas)
    let lastW = 0
    const ro = new ResizeObserver(() => {
      const nw = canvas.getBoundingClientRect().width
      if (Math.abs(nw - lastW) > 24) {
        lastW = nw
        build()
      }
    })
    ro.observe(canvas)
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
      moving = true
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
      moving = true
    }
    canvas.addEventListener("pointermove", onMove)
    canvas.addEventListener("pointerleave", onLeave)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      img.onload = null
      canvas.removeEventListener("pointermove", onMove)
      canvas.removeEventListener("pointerleave", onLeave)
    }
  }, [src])

  return <canvas ref={ref} className={className} role="img" aria-label={label} />
}
