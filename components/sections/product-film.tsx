"use client"

import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import { Play } from "lucide-react"
import { PRODUCT_VIDEO } from "@/lib/site-config"

const youtubeUrl = PRODUCT_VIDEO.youtubeId ? `https://www.youtube-nocookie.com/embed/${PRODUCT_VIDEO.youtubeId}?autoplay=1&rel=0&modestbranding=1` : ""
const driveViewUrl = PRODUCT_VIDEO.driveFileId ? `https://drive.google.com/file/d/${PRODUCT_VIDEO.driveFileId}/view` : ""

/** The 3-minute product film. Loads the player only when someone presses play. */
export function ProductFilm({ heading = true }: { heading?: boolean }) {
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const hasVideo = Boolean(youtubeUrl || PRODUCT_VIDEO.mp4 || driveViewUrl)
  if (!hasVideo) return null

  return (
    <section id="film" className="scroll-mt-28 bg-ink py-20 text-white md:py-28" aria-labelledby="film-title">
      <div className="container mx-auto px-6">
        {heading && (
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="flex items-center justify-center gap-3 text-xs font-medium tracking-[0.2em] text-white/60"><span className="grad-rule h-[2px] w-8 rounded-full" aria-hidden="true" /><span>THE FILM · {PRODUCT_VIDEO.duration.toUpperCase()}</span></p>
            <h2 id="film-title" className="mt-3 text-4xl font-bold md:text-5xl">
              One evening, one family, two phones.
            </h2>
            <p className="mt-4 text-lg text-white/70">See eRaksha the way a family lives with it — from the parent's phone and the child's.</p>
          </div>
        )}

        <div className="relative mx-auto aspect-video w-full max-w-5xl overflow-hidden rounded-3xl border border-white/15 bg-night">
          {playing ? (
            youtubeUrl ? (
              <iframe
                className="h-full w-full"
                src={youtubeUrl}
                title={PRODUCT_VIDEO.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : PRODUCT_VIDEO.mp4 && !failed ? (
              <video
                className="h-full w-full bg-black"
                src={PRODUCT_VIDEO.mp4}
                poster={PRODUCT_VIDEO.poster}
                controls
                autoPlay
                playsInline
                preload="metadata"
                onError={() => setFailed(true)}
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-8 text-center">
                <p className="max-w-sm text-white/75">The film couldn&apos;t load here.</p>
                {driveViewUrl && (
                  <a href={driveViewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:bg-sun">
                    Open the film <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            )
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group absolute inset-0 h-full w-full"
              aria-label={`Play ${PRODUCT_VIDEO.title} (${PRODUCT_VIDEO.duration})`}
            >
              <Image src={PRODUCT_VIDEO.poster} alt="" fill sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover opacity-80 transition-opacity duration-300 group-hover:opacity-60" />
              <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink transition-transform duration-300 ease-standard group-hover:scale-105 md:h-24 md:w-24">
                <Play className="ml-1 h-8 w-8 fill-current md:h-10 md:w-10" />
              </span>
              <span className="absolute bottom-5 left-6 rounded-full bg-black/70 px-3 py-1 text-sm font-medium">
                {PRODUCT_VIDEO.title} · {PRODUCT_VIDEO.duration}
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
