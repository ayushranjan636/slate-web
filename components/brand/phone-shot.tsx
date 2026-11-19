import Image from "next/image"

type PhoneShotProps = {
  /** e.g. "/app/parent/01_home-phone.webp" (cropped from the Play Store screenshots) */
  src: string
  alt: string
  className?: string
  /** "dark" for the parent app (fades to black), "light" for the kids app (fades to cream) */
  fade?: "dark" | "light" | "none"
  priority?: boolean
  sizes?: string
}

/** A real app screen inside its own phone frame, fading out at the bottom. */
export function PhoneShot({ src, alt, className = "", fade = "none", priority, sizes = "(min-width: 1024px) 320px, 60vw" }: PhoneShotProps) {
  const fadeTo = fade === "dark" ? "from-ink" : fade === "light" ? "from-cream" : ""
  return (
    <div className={className}>
      <div className="relative">
      <Image
        src={src}
        alt={alt}
        width={600}
        height={1137}
        sizes={sizes}
        priority={priority}
        className="h-auto w-full select-none"
        draggable={false}
      />
      {fade !== "none" && (
        <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t ${fadeTo} to-transparent`} />
      )}
      </div>
    </div>
  )
}
