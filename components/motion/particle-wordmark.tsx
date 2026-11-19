"use client"

import { useEffect, useRef } from "react"

type P = { x: number; y: number; tx: number; ty: number; vx: number; vy: number; u: number; r: number; d: number }

// SlateMate orange gradient: honey -> orange -> flame
const WARM: Array<[number, number, number]> = [
  [255, 217, 138],
  [249, 189, 96],
  [238, 138, 42],
]
const INK: [number, number, number] = [11, 11, 11]

function mix(a: [number, number, number], b: [number, number, number], k: number) {
  return `rgb(${Math.round(a[0] + (b[0] - a[0]) * k)},${Math.round(a[1] + (b[1] - a[1]) * k)},${Math.round(a[2] + (b[2] - a[2]) * k)})`
}
function warmAt(u: number): [number, number, number] {
  const i = u < 0.5 ? 0 : 1
  const k = u < 0.5 ? u / 0.5 : (u - 0.5) / 0.5
  const a = WARM[i]
  const b = WARM[i + 1]
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]
}

/**
 * Small black points fly in and write the word, the way the app icons are drawn in fine lines.
 * A band of SlateMate orange then sweeps through the letters every few seconds.
 * Move the pointer through it and the points scatter, then settle back.
 */
export function ParticleWordmark({ text = "eRaksha", className = "" }: { text?: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let parts: P[] = []
    let w = 0
    let h = 0
    let raf = 0
    let visible = true
    const mouse = { x: -9999, y: -9999 }
    let start = performance.now()

    const build = () => {
      const r = canvas.getBoundingClientRect()
      w = r.width
      h = r.height
      if (w < 10 || h < 10) {
        parts = []
        return
      }
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // render the word off-screen and sample its pixels
      const off = document.createElement("canvas")
      off.width = Math.round(w)
      off.height = Math.round(h)
      const o = off.getContext("2d", { willReadFrequently: true })!
      let size = h * 0.82
      o.font = `700 ${size}px Poppins, system-ui, sans-serif`
      const maxW = w * 0.96
      const mw = o.measureText(text).width
      if (mw > maxW) size = (size * maxW) / mw
      o.font = `700 ${size}px Poppins, system-ui, sans-serif`
      o.textAlign = "center"
      o.textBaseline = "middle"
      o.fillStyle = "#fff"
      o.fillText(text, w / 2, h / 2 + size * 0.04)
      const data = o.getImageData(0, 0, off.width, off.height).data
      const gap = Math.max(2.5, size / 64)
      const next: P[] = []
      const tw = o.measureText(text).width
      const left = w / 2 - tw / 2
      for (let y = 0; y < off.height; y += gap) {
        for (let x = 0; x < off.width; x += gap) {
          if (data[(Math.floor(y) * off.width + Math.floor(x)) * 4 + 3] > 140) {
            const u = Math.min(1, Math.max(0, (x - left) / tw))
            const ang = Math.random() * Math.PI * 2
            const dist = Math.max(w, h) * (0.6 + Math.random() * 0.6)
            next.push({
              x: reduce ? x : w / 2 + Math.cos(ang) * dist,
              y: reduce ? y : h / 2 + Math.sin(ang) * dist,
              tx: x + (Math.random() - 0.5) * gap * 0.7,
              ty: y + (Math.random() - 0.5) * gap * 0.7,
              vx: 0,
              vy: 0,
              u,
              r: gap * (0.26 + Math.random() * 0.14),
              d: Math.random() * 0.6, // stagger
            })
          }
        }
      }
      parts = next
      start = performance.now()
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (!visible) return
      const t = (now - start) / 1000
      ctx.clearRect(0, 0, w, h)
      for (const p of parts) {
        if (!reduce) {
          const active = t > p.d
          const k = active ? 0.06 : 0
          // pointer scatter
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const d2 = dx * dx + dy * dy
          if (d2 < 4900) {
            const f = (4900 - d2) / 4900
            p.vx += (dx / Math.sqrt(d2 + 0.01)) * f * 2.4
            p.vy += (dy / Math.sqrt(d2 + 0.01)) * f * 2.4
          }
          p.vx += (p.tx - p.x) * k
          p.vy += (p.ty - p.y) * k
          p.vx *= 0.82
          p.vy *= 0.82
          p.x += p.vx
          p.y += p.vy
        }
        // warm band sweeping left to right every ~5s, after the word has formed
        const sweep = ((t - 1.6) / 5) % 1
        const band = t > 1.6 ? 1 - Math.min(1, Math.abs(p.u - (sweep * 1.6 - 0.3)) / 0.16) : 0
        ctx.fillStyle = band > 0 ? mix(INK, warmAt(p.u), Math.min(1, band * 1.4)) : "#0B0B0B"
        ctx.globalAlpha = 0.85 + 0.15 * Math.sin(now / 700 + p.tx * 0.05)
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    let cancelled = false
    const fontsReady = (document as Document & { fonts?: FontFaceSet }).fonts?.load("700 100px Poppins") ?? Promise.resolve()
    fontsReady.finally(() => {
      if (cancelled) return
      build()
      raf = requestAnimationFrame(frame)
    })

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)
    let lastW = 0
    const ro = new ResizeObserver(() => {
      const nw = canvas.getBoundingClientRect().width
      if (Math.abs(nw - lastW) > 40) {
        lastW = nw
        build()
      }
    })
    ro.observe(canvas)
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
  }, [text])

  return <canvas ref={ref} className={className} role="img" aria-label={text} />
}
