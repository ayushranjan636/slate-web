"use client"

import { useEffect } from "react"
import Lenis from "lenis"

/** Lenis (MIT, open source) smooth scrolling, so the scroll story glides. Off with reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const lenis = new Lenis({
      lerp: 0.09,
      anchors: { offset: -96 },
      // let dialogs, the chat window and other inner scroll areas scroll natively
      prevent: (node: HTMLElement) => !!node.closest?.("[role=dialog], [data-radix-scroll-area-viewport], [data-lenis-prevent]"),
    })
    let raf = 0
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [])
  return null
}
