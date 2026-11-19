import Image from "next/image"

/** Motion graphic: the two apps pair with a 6-digit code (digits type in, the link flows). */
const DIGITS = ["4", "8", "2", "1", "9", "6"]

export function PairingLine({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const dark = tone === "dark"
  return (
    <div className={`flex items-center justify-center gap-3 sm:gap-5 ${className}`} role="img" aria-label="eRaksha Parents and eRaksha Kids pair with a six-digit code">
      <div className="flex flex-col items-center gap-2">
        <Image src="/brand/eraksha-parent-icon.png" alt="" width={56} height={56} className="h-12 w-12 rounded-2xl sm:h-14 sm:w-14" />
        <span className={`text-xs font-medium ${dark ? "text-white/70" : "text-mute"}`}>Parents</span>
      </div>
      <svg viewBox="0 0 120 8" className="h-2 w-10 shrink sm:w-24" aria-hidden="true">
        <line x1="0" y1="4" x2="120" y2="4" stroke="#EE8A2A" strokeWidth="3" strokeDasharray="8 4" strokeLinecap="round" className="dash-flow" />
      </svg>
      <div className={`flex gap-1 rounded-2xl px-3 py-2 sm:gap-1.5 ${dark ? "bg-white/10" : "border border-hairline bg-white shadow-sm"}`}>
        {DIGITS.map((d, i) => (
          <span
            key={i}
            className={`digit flex h-8 w-6 items-center justify-center rounded-lg text-base font-bold tabular-nums sm:h-10 sm:w-8 sm:text-lg ${dark ? "bg-white/10 text-white" : "bg-signal-tint text-ink"}`}
            style={{ animationDelay: `${i * 0.18}s` }}
          >
            {d}
          </span>
        ))}
      </div>
      <svg viewBox="0 0 120 8" className="h-2 w-10 shrink sm:w-24" aria-hidden="true">
        <line x1="0" y1="4" x2="120" y2="4" stroke="#F9BD60" strokeWidth="3" strokeDasharray="8 4" strokeLinecap="round" className="dash-flow" />
      </svg>
      <div className="flex flex-col items-center gap-2">
        <Image src="/brand/eraksha-child-icon.png" alt="" width={56} height={56} className="h-12 w-12 rounded-2xl sm:h-14 sm:w-14" />
        <span className={`text-xs font-medium ${dark ? "text-white/70" : "text-mute"}`}>Kids</span>
      </div>
    </div>
  )
}
