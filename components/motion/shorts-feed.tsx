import { Check, Play } from "lucide-react"

/**
 * Motion graphic: an endless short-video feed scrolls, a parent flips one switch,
 * the feed stops and a calm screen says what still works. 9-second CSS loop.
 */
const tints = ["#F4F2EE", "#FFF0DC", "#EFEDE8", "#FFE7C7"]

function FeedCards() {
  return (
    <>
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="relative mb-3 h-[188px] shrink-0 overflow-hidden rounded-2xl"
          style={{ backgroundColor: tints[i % tints.length] }}
        >
          <div className="absolute left-3 top-3 rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-semibold text-ink">Short</div>
          <Play className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 fill-white text-white opacity-90" />
          <div className="absolute bottom-3 left-3 right-10 space-y-1.5">
            <div className="h-2 w-3/4 rounded-full bg-ink/15" />
            <div className="h-2 w-1/2 rounded-full bg-ink/10" />
          </div>
          <div className="absolute bottom-3 right-3 space-y-2">
            <div className="h-4 w-4 rounded-full bg-white/80" />
            <div className="h-4 w-4 rounded-full bg-white/80" />
          </div>
        </div>
      ))}
    </>
  )
}

export function ShortsFeed({ className = "" }: { className?: string }) {
  return (
    <div className={`relative mx-auto w-[300px] ${className}`} role="img" aria-label="A short-video feed scrolls, the parent switches on Block short videos, and the feed stops while long videos and messages keep working">
      {/* parent's switch, floating above the phone */}
      <div className="relative z-20 mx-auto -mb-6 flex w-[270px] items-center justify-between rounded-2xl border border-hairline bg-white px-4 py-3 shadow-soft">
        <div>
          <p className="text-[11px] text-mute">eRaksha Parents</p>
          <p className="text-sm font-semibold text-ink">Block short videos</p>
        </div>
        <div className="relative">
          <span className="tap-ring motion-only absolute -inset-2 rounded-full border-2 border-signal" aria-hidden="true" />
          <div className="toggle-track relative h-6 w-11 rounded-full bg-slate-300">
            <span className="toggle-knob absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow" />
          </div>
        </div>
      </div>

      {/* child's phone */}
      <div className="relative overflow-hidden rounded-[2.4rem] border-[6px] border-ink bg-white p-3 pt-8 shadow-soft">
        <div className="absolute left-1/2 top-2 h-1.5 w-16 -translate-x-1/2 rounded-full bg-ink/20" />
        <div className="relative h-[400px] overflow-hidden">
          <div className="feed-scroll feed-fade flex flex-col">
            <FeedCards />
            <FeedCards />
          </div>
          {/* calm screen after the switch */}
          <div className="calm-in absolute inset-0 flex flex-col justify-center rounded-2xl bg-cream p-5 opacity-0">
            <p className="text-lg font-bold leading-snug text-ink">Short videos are off on this phone</p>
            <p className="mt-1 text-sm text-mute">Everything else still works:</p>
            <ul className="mt-4 space-y-2 text-sm text-ink">
              {["Long videos on YouTube", "Messages and calls", "Search and homework apps"].map((t) => (
                <li key={t} className="flex items-center gap-2 rounded-xl bg-white px-3 py-2">
                  <Check className="h-4 w-4 text-safe" /> {t}
                </li>
              ))}
            </ul>
            <p className="mt-4 rounded-xl bg-sun/40 px-3 py-2 text-center text-xs font-semibold text-ink">Take a 30-second breather</p>
          </div>
        </div>
      </div>
    </div>
  )
}
