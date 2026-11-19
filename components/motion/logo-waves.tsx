/**
 * The fine wave lines from the eRaksha app icons, drawn as a slow, endless drift.
 * Pure SVG + CSS (no JS). The pattern repeats every W units so the loop is seamless.
 */
const W = 1200
const H = 260
const LINES = 30

function linePath(i: number) {
  const pts: string[] = []
  for (let x = 0; x <= W * 2; x += 20) {
    const t = (x / W) * Math.PI * 2
    const env = 0.5 + 0.5 * Math.cos(t) // lines spread apart, then bunch together
    const y = H * 0.32 + i * (2.2 + 5.2 * env) + 34 * Math.sin(t + i * 0.07) + 14 * Math.sin(2 * t + 0.6)
    pts.push(`${x},${Math.round(y * 10) / 10}`)
  }
  return `M${pts.join(" L")}`
}

const PATHS = Array.from({ length: LINES }, (_, i) => linePath(i))

export function LogoWaves({ className = "", tone = "ink" }: { className?: string; tone?: "ink" | "white" }) {
  const base = tone === "white" ? "#FFFFFF" : "#0B0B0B"
  const id = `lw-${tone}`
  return (
    <div className={`pointer-events-none overflow-hidden ${className}`} aria-hidden="true">
      <svg viewBox={`0 0 ${W * 2} ${H}`} preserveAspectRatio="none" className="wave-drift h-full w-[200%]">
        <defs>
          <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor={base} stopOpacity="0.55" />
            <stop offset="0.3" stopColor="#F9BD60" stopOpacity="0.9" />
            <stop offset="0.5" stopColor={base} stopOpacity="0.55" />
            <stop offset="0.8" stopColor="#EE8A2A" stopOpacity="0.9" />
            <stop offset="1" stopColor={base} stopOpacity="0.55" />
          </linearGradient>
        </defs>
        {PATHS.map((d, i) => (
          <path key={i} d={d} fill="none" stroke={`url(#${id})`} strokeWidth="0.8" vectorEffect="non-scaling-stroke" opacity={0.25 + (i / LINES) * 0.6} />
        ))}
      </svg>
    </div>
  )
}
