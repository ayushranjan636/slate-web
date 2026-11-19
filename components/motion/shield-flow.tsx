import type React from "react"
/**
 * Motion graphic: how Raksha Shield works.
 * Requests leave the child's phone; safe ones pass through the shield,
 * a harmful one stops at the shield and the child gets an explanation instead.
 * Pure SVG (SMIL), no JavaScript. A static version shows for reduced motion.
 */
const BLUE = "#EE8A2A"
const NAVY = "#0B0B0B"
const ORANGE = "#F9BD60"
const RED = "#E63946"
const LINE = "#CBD5E1"

const toSafe1 = "M168 140 L414 140 M414 140 L486 140 C600 140 640 70 760 70"
const toSafe2 = "M168 140 L414 140 M414 140 L486 140 L760 140"

export function ShieldFlow({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const Label = (props: React.SVGProps<SVGTextElement>) => (compact ? null : <text {...props} />)
  return (
    <svg viewBox={compact ? "70 30 780 230" : "0 0 900 280"} className={className} role="img" aria-label="Safe requests pass through Raksha Shield; a harmful one is stopped and your child sees why">
      {/* wires */}
      <g fill="none" strokeWidth={2} strokeLinecap="round">
        <path d="M168 140 L414 140" stroke={LINE} />
        <path d="M486 140 C600 140 640 70 760 70" stroke={LINE} />
        <path d="M486 140 L760 140" stroke={LINE} />
        <path d="M486 140 C600 140 640 210 760 210" stroke={RED} strokeOpacity={0.35} strokeDasharray="4 8" />
      </g>

      {/* the child's phone */}
      <g>
        <rect x="88" y="52" width="80" height="176" rx="18" fill="#fff" stroke={NAVY} strokeWidth={2.5} />
        <rect x="114" y="62" width="28" height="5" rx="2.5" fill={NAVY} opacity={0.2} />
        <rect x="100" y="84" width="56" height="10" rx="5" fill={BLUE} opacity={0.25} />
        <rect x="100" y="102" width="40" height="10" rx="5" fill={NAVY} opacity={0.08} />
        <rect x="100" y="120" width="50" height="10" rx="5" fill={NAVY} opacity={0.08} />
        <Label x="128" y="258" textAnchor="middle" fontSize="15" fontWeight={600} fill={NAVY}>Your child&apos;s phone</Label>
      </g>

      {/* shield */}
      <g>
        <circle cx="450" cy="140" r="44" fill={BLUE} opacity={0.12} />
        <circle cx="450" cy="140" r="44" fill="none" stroke={ORANGE} strokeWidth={2} opacity={0} className="motion-only">
          <animate attributeName="r" values="44;44;66" keyTimes="0;0.5;1" dur="3s" begin="0.6s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;0.9;0" keyTimes="0;0.5;1" dur="3s" begin="0.6s" repeatCount="indefinite" />
        </circle>
        <path d="M450 110 L476 120 V140 C476 158 465 170 450 176 C435 170 424 158 424 140 V120 Z" fill={NAVY} />
        <path d="M439 141 L447 149 L462 132" fill="none" stroke="#fff" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
        <Label x="450" y="216" textAnchor="middle" fontSize="15" fontWeight={600} fill={NAVY}>Raksha Shield</Label>
      </g>

      {/* destinations */}
      <g fontSize="14" fill={NAVY}>
        <circle cx="770" cy="70" r="9" fill={BLUE} />
        <Label x="788" y="75">Learning site</Label>
        <circle cx="770" cy="140" r="9" fill={BLUE} />
        <Label x="788" y="145">Video call</Label>
        <circle cx="770" cy="210" r="9" fill="none" stroke={RED} strokeWidth={2} strokeDasharray="3 4" />
        <Label x="788" y="215" fill={RED}>Harmful site</Label>
      </g>

      {/* moving requests */}
      <g className="motion-only">
        <circle r="7" fill={BLUE}>
          <animateMotion dur="3s" begin="0s" repeatCount="indefinite" path={toSafe1} />
        </circle>
        <circle r="7" fill={BLUE}>
          <animateMotion dur="3s" begin="1.5s" repeatCount="indefinite" path={toSafe2} />
        </circle>
        {/* the harmful one stops at the shield */}
        <circle r="7" fill={ORANGE} stroke={NAVY} strokeWidth={1.5}>
          <animateMotion dur="3s" begin="0.6s" repeatCount="indefinite" path="M168 140 L404 140" keyPoints="0;1;1" keyTimes="0;0.5;1" calcMode="linear" />
          <animate attributeName="opacity" values="1;1;0;0" keyTimes="0;0.5;0.62;1" dur="3s" begin="0.6s" repeatCount="indefinite" />
        </circle>
        {/* explanation pops up for the child */}
        <g opacity={0}>
          <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.52;0.6;0.92;1" dur="3s" begin="0.6s" repeatCount="indefinite" />
          {compact ? (
            <>
              <rect x="190" y="58" width="180" height="56" rx="16" fill="#fff" stroke={ORANGE} strokeWidth={3} />
              <text x="280" y="95" textAnchor="middle" fontSize="26" fontWeight={600} fill={NAVY}>Explained</text>
            </>
          ) : (
            <>
              <rect x="190" y="70" width="190" height="44" rx="12" fill="#fff" stroke={ORANGE} strokeWidth={2} />
              <text x="285" y="89" textAnchor="middle" fontSize="13" fontWeight={600} fill={NAVY}>Blocked, and explained</text>
              <text x="285" y="105" textAnchor="middle" fontSize="11.5" fill="#5B6676">“Here’s why, and something better”</text>
            </>
          )}
        </g>
      </g>

      {/* static frame for reduced motion */}
      <g className="static-only">
        <circle cx="300" cy="140" r="7" fill={BLUE} />
        <circle cx="620" cy="140" r="7" fill={BLUE} />
        <circle cx="404" cy="140" r="7" fill={ORANGE} stroke={NAVY} strokeWidth={1.5} />
        <rect x="190" y="70" width="190" height="44" rx="12" fill="#fff" stroke={ORANGE} strokeWidth={2} />
        <text x="285" y="89" textAnchor="middle" fontSize="13" fontWeight={600} fill={NAVY}>Blocked, and explained</text>
        <text x="285" y="105" textAnchor="middle" fontSize="11.5" fill="#5B6676">“Here’s why, and something better”</text>
      </g>
    </svg>
  )
}
