/** Small hand-drawn sky marks used by the family switch and kids sections. */

export function Sun({ className, face = true, spin = false }: { className?: string; face?: boolean; spin?: boolean }) {
  const rays = Array.from({ length: 10 }, (_, i) => (i * 360) / 10)
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <g className={spin ? "sun-turn" : undefined} stroke="#000" strokeWidth={5} strokeLinecap="round">
        {rays.map((a) => {
          const r = (a * Math.PI) / 180
          const x1 = Math.round((60 + Math.cos(r) * 40) * 10) / 10
          const y1 = Math.round((60 + Math.sin(r) * 40) * 10) / 10
          const x2 = Math.round((60 + Math.cos(r) * (a % 72 === 0 ? 55 : 51)) * 10) / 10
          const y2 = Math.round((60 + Math.sin(r) * (a % 72 === 0 ? 55 : 51)) * 10) / 10
          return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} />
        })}
      </g>
      <circle cx="60" cy="60" r="29" fill="#FFD43B" stroke="#000" strokeWidth={5} />
      {face && (
        <g stroke="#000" strokeWidth={4} strokeLinecap="round" fill="none">
          <path d="M45 58 q5 5 10 0" />
          <path d="M65 58 q5 5 10 0" />
          <path d="M52 70 q8 7 16 0" />
        </g>
      )}
    </svg>
  )
}

export function Moon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="currentColor" />
    </svg>
  )
}

export function SunSmall({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="5" fill="#FFD43B" stroke="#000" strokeWidth="1.6" />
      <g stroke="#000" strokeWidth="1.6" strokeLinecap="round">
        <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M5.3 18.7l1.5-1.5M17.2 6.8l1.5-1.5" />
      </g>
    </svg>
  )
}
