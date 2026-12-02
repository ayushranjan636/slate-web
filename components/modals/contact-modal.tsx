"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2, CheckCircle2, MessageCircle } from "lucide-react"

const ROLES = ["Parent", "School", "Partner / Media", "Other"] as const
type Role = (typeof ROLES)[number]

const WHATSAPP_URL = "https://wa.me/919025867204?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20eRaksha"

const fieldClass =
  "w-full rounded-md border border-border/50 bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"

export function ContactModal({ children, defaultRole = "Parent" }: { children: React.ReactNode; defaultRole?: Role }) {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setErrorMsg("")

    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      role: formData.get("role") as string,
      message: formData.get("message") as string,
      page: pathname,
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const errorData = await res.json().catch(() => null)
        throw new Error(errorData?.error || "Something went wrong")
      }
      setIsSuccess(true)
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Couldn't send your message. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open)
    if (!open) {
      setTimeout(() => {
        setIsSuccess(false)
        setErrorMsg("")
      }, 300)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[92vh] overflow-y-auto border-border/50 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl">Contact us</DialogTitle>
          <DialogDescription className="text-center">
            Questions about eRaksha, help with setup, or bringing it to your school? Send us a note.
          </DialogDescription>
        </DialogHeader>

        {isSuccess ? (
          <div className="flex flex-col items-center justify-center space-y-4 py-8">
            <div className="mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-emerald/10 text-emerald">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-semibold">Message sent</h3>
            <p className="max-w-[280px] text-center text-sm text-muted-foreground">
              Thanks for writing to us. We&apos;ll get back to you by email soon.
            </p>
            <div className="w-full pt-4">
              <Button asChild className="w-full bg-[#25D366] text-white hover:bg-[#128C7E]">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4" /> Need it faster? WhatsApp us
                </a>
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="contact-name">Full name</Label>
              <Input id="contact-name" name="name" placeholder="Your name" required maxLength={100} className="border-border/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-email">Email</Label>
              <Input id="contact-email" name="email" type="email" placeholder="you@example.com" required className="border-border/50" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="contact-phone">
                  Phone <span className="font-normal text-muted-foreground">(optional)</span>
                </Label>
                <Input id="contact-phone" name="phone" type="tel" placeholder="+91 98765 43210" className="border-border/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-role">I am a</Label>
                <select id="contact-role" name="role" defaultValue={defaultRole} className={`${fieldClass} h-10`}>
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-message">Message</Label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                maxLength={2000}
                placeholder="How can we help?"
                className={`${fieldClass} resize-none`}
              />
            </div>

            {errorMsg && <p className="text-center text-sm text-destructive">{errorMsg}</p>}

            <div className="pt-2">
              <Button type="submit" className="w-full border-0 bg-ink text-white hover:bg-signal" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Send message"
                )}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
