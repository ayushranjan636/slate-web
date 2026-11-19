/**
 * The eRaksha contour lines, drawn in code from the logo's flowing hairlines:
 * gentle hills that pinch into a valley. Deterministic, so server and client match.
 */
type ContourProps = {
  /** Stroke colour of the lines (any CSS colour). */
  color?: string
  /** Number of lines. */
  lines?: number
  /** 0–1: where the valley sits across the width. */
  valley?: number
  className?: string
  /** Slow horizontal drift (respects reduced motion via globals.css). */
  drift?: boolean
  opacity?: number
}

function buildPaths(lines: number, valley: number) {
  const W = 1600
  const H = 900
  const paths: string[] = []
  for (let i = 0; i < lines; i++) {
    const t = i / (lines - 1) // 0 top line … 1 bottom line
    const base = 380 + t * 520
    let d = ""
    for (let x = -40; x <= W + 40; x += 16) {
      const u = x / W
      // broad rolling hills
      const hills = Math.sin(u * Math.PI * 2.1 + t * 1.3) * (38 + 26 * t) + Math.sin(u * Math.PI * 4.7 + 0.6) * 10 * (1 - t)
      // the valley: lines dip and bunch together near `valley`
      const g = Math.exp(-Math.pow((u - valley) / 0.13, 2))
      const dip = g * (150 - t * 120)
      // left rise like the logo's lower-left bank
      const bank = Math.exp(-Math.pow(u / 0.22, 2)) * (90 - t * 60)
      const y = base + hills + dip - bank
      d += `${x === -40 ? "M" : "L"}${x} ${Math.round(y * 2) / 2}`
    }
    paths.push(d)
  }
  return { paths, W, H }
}

export function Contour({ color = "currentColor", lines = 46, valley = 0.62, className, drift = true, opacity = 1 }: ContourProps) {
  const { paths, W, H } = buildPaths(lines, valley)
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g className={drift ? "contour-drift" : undefined} fill="none" stroke={color} strokeWidth={1.1} opacity={opacity}>
        {paths.map((d, i) => (
          <path key={i} d={d} strokeOpacity={Math.round((0.25 + 0.75 * Math.pow(i / (paths.length - 1), 1.6)) * 100) / 100} />
        ))}
      </g>
    </svg>
  )
}
