"use client"

import { useState } from "react"
import { ArrowUp, Sparkles } from "lucide-react"

const SUGGESTIONS = [
  "Can it block Reels without blocking Instagram?",
  "Will my child know what I can see?",
  "How does it work for schools?",
  "How do I set up both apps?",
]

type AskWindow = Window & { __erakshaAsk?: string }

/** Sends a question to the eRaksha assistant (the floating chat opens with the answer). */
export function ask(text: string) {
  const w = window as AskWindow
  w.__erakshaAsk = text
  window.dispatchEvent(new CustomEvent("eraksha:ask", { detail: text }))
  // make sure the lazy chat widget loads
  window.dispatchEvent(new Event("pointerdown"))
}

export function AskBar({ tone = "light" }: { tone?: "dark" | "light" }) {
  const [q, setQ] = useState("")
  const dark = tone === "dark"
  return (
    <div className="mx-auto w-full max-w-2xl">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (!q.trim()) return
          ask(q.trim())
          setQ("")
        }}
        className={`flex items-center gap-3 rounded-2xl p-2 pl-5 backdrop-blur-xl ${
          dark ? "border border-white/15 bg-white/10" : "border border-hairline bg-white/90 shadow-[0_1px_0_rgba(0,0,0,0.02),0_12px_40px_-18px_rgba(11,11,11,0.18)] focus-within:border-ink/40"
        }`}
      >
        <Sparkles className={`h-5 w-5 shrink-0 ${dark ? "text-sun" : "text-flame"}`} aria-hidden="true" />
        <label htmlFor="ask-eraksha" className="sr-only">Ask anything about eRaksha</label>
        <input
          id="ask-eraksha"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Ask anything about eRaksha…"
          className={`h-11 flex-1 bg-transparent text-base outline-none ${dark ? "text-white placeholder:text-white/50" : "text-ink placeholder:text-mute"}`}
          autoComplete="off"
        />
        <button type="submit" aria-label="Ask" className="grad-btn flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white">
          <ArrowUp className="h-5 w-5" />
        </button>
      </form>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => ask(s)}
            className={`rounded-full px-3 py-1.5 text-xs transition-colors ${
              dark ? "border border-white/15 text-white/75 hover:bg-white/10 hover:text-white" : "border border-hairline bg-white/70 text-mute hover:border-ink/30 hover:text-ink"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}
