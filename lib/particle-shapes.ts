/**
 * Shapes that the dot particles can form. Each shape is drawn in solid black on an
 * off-screen canvas, then sampled into N random points inside the filled area.
 * Everything is hand-drawn with canvas primitives (no images), so it scales to any size.
 */

export type ShapeName =
  | "family"
  | "together"
  | "phone"
  | "shield"
  | "logoParents"
  | "logoKids"
  | "school"
  | "group"
  | "slatemate"
  | "heart"
  | "book"

export type Box = { x: number; y: number; w: number; h: number }

type Ctx = CanvasRenderingContext2D

function rr(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
  ctx.fill()
}
function circle(ctx: Ctx, x: number, y: number, r: number) {
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
}
function limb(ctx: Ctx, x1: number, y1: number, x2: number, y2: number, wdt: number) {
  ctx.beginPath()
  ctx.lineCap = "round"
  ctx.lineWidth = wdt
  ctx.moveTo(x1, y1)
  ctx.lineTo(x2, y2)
  ctx.stroke()
}
function cut(ctx: Ctx, draw: () => void) {
  ctx.save()
  ctx.globalCompositeOperation = "destination-out"
  draw()
  ctx.restore()
}

/** A child figure standing on the ground line gy, height-scaled by u. */
function child(ctx: Ctx, x: number, gy: number, u: number, opts: { phone?: boolean; armTo?: [number, number] } = {}) {
  const head = 0.06 * u
  circle(ctx, x, gy - 0.46 * u, head)
  rr(ctx, x - 0.075 * u, gy - 0.38 * u, 0.15 * u, 0.2 * u, 0.05 * u)
  rr(ctx, x - 0.065 * u, gy - 0.22 * u, 0.055 * u, 0.22 * u, 0.027 * u)
  rr(ctx, x + 0.01 * u, gy - 0.22 * u, 0.055 * u, 0.22 * u, 0.027 * u)
  if (opts.armTo) limb(ctx, x - 0.06 * u, gy - 0.34 * u, opts.armTo[0], opts.armTo[1], 0.042 * u)
  else limb(ctx, x - 0.06 * u, gy - 0.34 * u, x - 0.11 * u, gy - 0.22 * u, 0.042 * u)
  if (opts.phone) {
    limb(ctx, x + 0.06 * u, gy - 0.34 * u, x + 0.12 * u, gy - 0.4 * u, 0.042 * u)
    rr(ctx, x + 0.105 * u, gy - 0.52 * u, 0.06 * u, 0.1 * u, 0.012 * u)
  } else {
    limb(ctx, x + 0.06 * u, gy - 0.34 * u, x + 0.11 * u, gy - 0.22 * u, 0.042 * u)
  }
}

function adult(ctx: Ctx, x: number, gy: number, u: number, handTo?: [number, number]) {
  circle(ctx, x, gy - 0.79 * u, 0.075 * u)
  rr(ctx, x - 0.1 * u, gy - 0.69 * u, 0.2 * u, 0.34 * u, 0.07 * u)
  rr(ctx, x - 0.085 * u, gy - 0.38 * u, 0.075 * u, 0.38 * u, 0.035 * u)
  rr(ctx, x + 0.01 * u, gy - 0.38 * u, 0.075 * u, 0.38 * u, 0.035 * u)
  limb(ctx, x - 0.09 * u, gy - 0.64 * u, x - 0.14 * u, gy - 0.4 * u, 0.05 * u)
  if (handTo) limb(ctx, x + 0.09 * u, gy - 0.64 * u, handTo[0], handTo[1], 0.05 * u)
  else limb(ctx, x + 0.09 * u, gy - 0.64 * u, x + 0.14 * u, gy - 0.4 * u, 0.05 * u)
}

function heartPath(ctx: Ctx, cx: number, cy: number, s: number) {
  ctx.beginPath()
  ctx.moveTo(cx, cy + s * 0.9)
  ctx.bezierCurveTo(cx - s * 1.4, cy + s * 0.05, cx - s * 0.9, cy - s * 1.0, cx, cy - s * 0.35)
  ctx.bezierCurveTo(cx + s * 0.9, cy - s * 1.0, cx + s * 1.4, cy + s * 0.05, cx, cy + s * 0.9)
  ctx.fill()
}

function logo(ctx: Ctx, b: Box, sub: string) {
  const cx = b.x + b.w / 2
  let size = b.h * 0.5
  ctx.font = `600 ${size}px Poppins, system-ui, sans-serif`
  const mw = ctx.measureText("eRaksha").width
  if (mw > b.w * 0.9) size = (size * b.w * 0.9) / mw
  ctx.font = `600 ${size}px Poppins, system-ui, sans-serif`
  const tw = ctx.measureText("eRaksha").width
  ctx.textAlign = "center"
  ctx.textBaseline = "alphabetic"
  const base = b.y + b.h * 0.52
  ctx.fillText("eRaksha", cx, base)
  ctx.font = `600 ${size * 0.34}px Poppins, system-ui, sans-serif`
  ctx.textAlign = "right"
  ctx.fillText(sub, cx + tw / 2, base + size * 0.42)
  // the fine wave lines from the app icon, under the word
  ctx.lineWidth = Math.max(1.2, size * 0.016)
  for (let i = 0; i < 4; i++) {
    ctx.beginPath()
    for (let x = 0; x <= tw * 1.1; x += 4) {
      const t = x / (tw * 1.1)
      const y = base + size * (0.74 + i * 0.07) + Math.sin(t * Math.PI * 2 + i * 0.35) * size * 0.08 * (1 - t * 0.5)
      if (x === 0) ctx.moveTo(cx - tw * 0.55 + x, y)
      else ctx.lineTo(cx - tw * 0.55 + x, y)
    }
    ctx.stroke()
  }
}

export function drawShape(ctx: Ctx, name: ShapeName, b: Box) {
  const cx = b.x + b.w / 2
  const cy = b.y + b.h / 2
  const u = Math.min(b.w, b.h)
  ctx.fillStyle = "#000"
  ctx.strokeStyle = "#000"

  switch (name) {
    case "family":
    case "together": {
      const k = name === "together" ? 0.86 : 1
      const uu = u * k
      const gy = cy + 0.44 * uu + (name === "together" ? 0.06 * u : 0)
      const xa = cx - 0.14 * uu
      const xc = cx + 0.16 * uu
      const hand: [number, number] = [cx + 0.01 * uu, gy - 0.4 * uu]
      adult(ctx, xa, gy, uu, hand)
      child(ctx, xc, gy, uu, { armTo: hand, phone: name === "family" })
      if (name === "together") heartPath(ctx, cx + 0.01 * uu, gy - 1.0 * uu, 0.09 * uu)
      break
    }
    case "phone": {
      const w = 0.42 * u
      const h = 0.84 * u
      const x = cx - w / 2
      const y = cy - h / 2
      ctx.lineWidth = 0.028 * u
      ctx.beginPath()
      ctx.roundRect(x, y, w, h, 0.07 * u)
      ctx.stroke()
      rr(ctx, cx - 0.05 * u, y + 0.03 * u, 0.1 * u, 0.02 * u, 0.01 * u)
      for (let i = 0; i < 3; i++) {
        const ty = y + 0.09 * u + i * 0.245 * u
        rr(ctx, x + 0.05 * u, ty, w - 0.1 * u, 0.2 * u, 0.03 * u)
        cut(ctx, () => {
          ctx.beginPath()
          ctx.moveTo(cx - 0.035 * u, ty + 0.06 * u)
          ctx.lineTo(cx + 0.045 * u, ty + 0.1 * u)
          ctx.lineTo(cx - 0.035 * u, ty + 0.14 * u)
          ctx.closePath()
          ctx.fill()
        })
      }
      break
    }
    case "shield": {
      const k = (0.86 * u) / 24
      ctx.save()
      ctx.translate(cx - 12 * k, cy - 12 * k)
      ctx.scale(k, k)
      ctx.fill(new Path2D("M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"))
      ctx.globalCompositeOperation = "destination-out"
      ctx.lineWidth = 2.1
      ctx.lineCap = "round"
      ctx.lineJoin = "round"
      ctx.stroke(new Path2D("m8.5 12.2 2.4 2.4 4.6-4.8"))
      ctx.restore()
      break
    }
    case "logoParents":
      logo(ctx, b, "Parents")
      break
    case "logoKids":
      logo(ctx, b, "kids")
      break
    case "school": {
      const w = 0.78 * u
      const top = cy - 0.06 * u
      rr(ctx, cx - w / 2, top, w, 0.42 * u, 0.02 * u)
      ctx.beginPath()
      ctx.moveTo(cx - w / 2 - 0.05 * u, top + 0.01 * u)
      ctx.lineTo(cx, top - 0.3 * u)
      ctx.lineTo(cx + w / 2 + 0.05 * u, top + 0.01 * u)
      ctx.closePath()
      ctx.fill()
      limb(ctx, cx, top - 0.3 * u, cx, top - 0.46 * u, 0.018 * u)
      rr(ctx, cx, top - 0.46 * u, 0.13 * u, 0.08 * u, 0.008 * u)
      cut(ctx, () => {
        circle(ctx, cx, top - 0.12 * u, 0.055 * u)
        rr(ctx, cx - 0.065 * u, top + 0.2 * u, 0.13 * u, 0.22 * u, 0.06 * u)
        for (const dx of [-0.3, -0.18, 0.1, 0.22]) rr(ctx, cx + dx * u, top + 0.08 * u, 0.08 * u, 0.09 * u, 0.012 * u)
        for (const dx of [-0.3, 0.22]) rr(ctx, cx + dx * u, top + 0.24 * u, 0.08 * u, 0.09 * u, 0.012 * u)
      })
      break
    }
    case "group": {
      const gy = cy + 0.34 * u
      child(ctx, cx - 0.27 * u, gy, u * 0.82)
      child(ctx, cx, gy, u, { phone: true })
      child(ctx, cx + 0.27 * u, gy, u * 0.9)
      break
    }
    case "slatemate": {
      const L = 0.8 * u
      const x0 = cx - L / 2
      const y0 = cy - L / 2
      const right = x0 + 0.92 * L
      rr(ctx, x0 + 0.38 * L, y0 + 0.16 * L, right - (x0 + 0.38 * L), 0.13 * L, 0.01 * L)
      rr(ctx, x0 + 0.24 * L, y0 + 0.36 * L, right - (x0 + 0.24 * L), 0.18 * L, 0.01 * L)
      rr(ctx, x0 + 0.08 * L, y0 + 0.61 * L, right - (x0 + 0.08 * L), 0.26 * L, 0.01 * L)
      break
    }
    case "heart":
      heartPath(ctx, cx, cy + 0.04 * u, 0.3 * u)
      break
    case "book": {
      const w = 0.36 * u
      const h = 0.5 * u
      ctx.save()
      ctx.translate(cx, cy)
      for (const side of [-1, 1]) {
        ctx.beginPath()
        ctx.moveTo(0, -h / 2 + 0.04 * u)
        ctx.quadraticCurveTo(side * w * 0.5, -h / 2 - 0.04 * u, side * w, -h / 2)
        ctx.lineTo(side * w, h / 2)
        ctx.quadraticCurveTo(side * w * 0.5, h / 2 - 0.08 * u, 0, h / 2 + 0.02 * u)
        ctx.closePath()
        ctx.fill()
      }
      ctx.globalCompositeOperation = "destination-out"
      ctx.lineWidth = 0.014 * u
      for (const side of [-1, 1])
        for (let i = 0; i < 5; i++) {
          const yy = -h / 2 + 0.08 * u + i * 0.075 * u
          ctx.beginPath()
          ctx.moveTo(side * 0.05 * u, yy + 0.02 * u)
          ctx.quadraticCurveTo(side * w * 0.5, yy - 0.02 * u, side * (w - 0.05 * u), yy)
          ctx.stroke()
        }
      ctx.restore()
      break
    }
  }
}

/** Sample n random points inside the filled pixels of a shape. Returns [x0,y0,x1,y1,...]. */
export function sampleShape(name: ShapeName, width: number, height: number, box: Box, n: number): Float32Array {
  const off = document.createElement("canvas")
  off.width = Math.max(1, Math.round(width))
  off.height = Math.max(1, Math.round(height))
  const ctx = off.getContext("2d", { willReadFrequently: true })!
  drawShape(ctx, name, box)
  const data = ctx.getImageData(0, 0, off.width, off.height).data
  const step = Math.max(1, Math.round(Math.min(width, height) / 320))
  const cand: number[] = []
  for (let y = 0; y < off.height; y += step)
    for (let x = 0; x < off.width; x += step) if (data[(y * off.width + x) * 4 + 3] > 128) cand.push(x, y)
  const out = new Float32Array(n * 2)
  const m = cand.length / 2
  if (m === 0) {
    for (let i = 0; i < n; i++) {
      out[i * 2] = width / 2
      out[i * 2 + 1] = height / 2
    }
    return out
  }
  for (let i = 0; i < n; i++) {
    const k = Math.floor(Math.random() * m)
    out[i * 2] = cand[k * 2] + (Math.random() - 0.5) * step
    out[i * 2 + 1] = cand[k * 2 + 1] + (Math.random() - 0.5) * step
  }
  return out
}
