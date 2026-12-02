"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { QRCodeSVG } from "qrcode.react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { LAUNCH } from "@/lib/site-config"
import { GooglePlayBadge, IosSoonBadge, PlayLogo, isLive } from "@/components/sections/launch"
import { ContactModal } from "@/components/modals/contact-modal"

const STORAGE_KEY = "eraksha-launch-popup-seen"
/** Show the popup again to the same visitor after this many days. */
const REMIND_AFTER_DAYS = 7
const DELAY_MS = 1500
const SKIP_PATHS = ["/privacy", "/terms"]

const apps = [
  {
    name: "eRaksha Parents",
    who: "For your phone",
    icon: "/brand/eraksha-parent-icon.png",
    href: LAUNCH.playStoreParents,
  },
  {
    name: "eRaksha Kids",
    who: "For your child's phone",
    icon: "/brand/eraksha-child-icon.png",
    href: LAUNCH.playStoreKids,
  },
]

/**
 * "We're live on Google Play" popup, shown once to each visitor shortly after they land
 * (then again after REMIND_AFTER_DAYS). Rendered from the root layout.
 */
export function LaunchPopup() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!isLive() || SKIP_PATHS.includes(pathname)) return
    try {
      const seen = Number(localStorage.getItem(STORAGE_KEY) || 0)
      if (seen && Date.now() - seen < REMIND_AFTER_DAYS * 24 * 60 * 60 * 1000) return
    } catch {
      // Storage blocked (private mode etc.): still show it once for this page view.
    }
    const t = window.setTimeout(() => setOpen(true), DELAY_MS)
    return () => window.clearTimeout(t)
    // Only decide on the first page of the visit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Keep the cookie banner out of the way while the popup is open (it shows again on close).
  useEffect(() => {
    document.body.classList.toggle("launch-popup-open", open)
    return () => document.body.classList.remove("launch-popup-open")
  }, [open])

  const handleOpenChange = (next: boolean) => {
    setOpen(next)
    if (!next) {
      try {
        localStorage.setItem(STORAGE_KEY, String(Date.now()))
      } catch {}
    }
  }

  if (!isLive()) return null

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent onOpenAutoFocus={(e) => e.preventDefault()} className="max-h-[92vh] gap-0 overflow-y-auto border-border/50 p-0 sm:max-w-xl sm:rounded-2xl [&>button:last-child]:text-white [&>button:last-child]:opacity-80">
        <div className="bg-ink px-6 pb-6 pt-7 text-center text-white sm:px-10 sm:pb-7 sm:pt-8">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/25 px-3 py-1 text-xs font-semibold tracking-wide">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sun opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sun" />
            </span>
            NOW LIVE
          </p>
          <DialogHeader className="mt-4 space-y-3 sm:text-center">
            <DialogTitle className="text-center text-[22px] font-semibold leading-tight text-white sm:text-3xl">
              eRaksha is live on <span className="grad-text">Google Play</span>
            </DialogTitle>
            <DialogDescription className="text-center text-white/70">
              Install eRaksha Parents on your phone and eRaksha Kids on your child&apos;s phone, then pair them with a
              6-digit code.
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="grid gap-3 px-5 pt-5 sm:grid-cols-2 sm:gap-4 sm:px-8 sm:pt-6">
          {apps.map((app) => (
            <div
              key={app.name}
              className="flex items-center gap-3 rounded-2xl border border-hairline bg-page p-3 sm:flex-col sm:gap-0 sm:p-5 sm:text-center"
            >
              <Image src={app.icon} alt="" width={56} height={56} className="h-12 w-12 shrink-0 rounded-2xl sm:h-14 sm:w-14" />
              <div className="min-w-0 sm:mt-3">
                <p className="font-semibold leading-tight text-ink">{app.name}</p>
                <p className="text-sm text-mute">{app.who}</p>
              </div>
              {/* Phones: compact install button. Larger screens: QR code + full badge. */}
              <a
                href={app.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Get ${app.name} on Google Play`}
                className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-black px-3.5 py-2 text-sm font-semibold text-white sm:hidden"
              >
                <PlayLogo className="h-4 w-4" /> Install
              </a>
              <div className="mt-4 hidden rounded-xl bg-white p-2 sm:block">
                <QRCodeSVG value={app.href} size={96} level="M" title={`Scan to download ${app.name}`} />
              </div>
              <div className="mt-4 hidden sm:block">
                <GooglePlayBadge href={app.href} label="Google Play" sub="Get it on" />
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-3 px-6 pb-6 pt-4 text-center sm:px-8 sm:pb-7 sm:pt-5">
          <IosSoonBadge tone="light" />
          <p className="text-sm text-mute">
            On an iPhone or have a question?{" "}
            <ContactModal>
              <button type="button" className="font-semibold text-ember underline underline-offset-4 hover:text-ink">
                Contact us
              </button>
            </ContactModal>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
