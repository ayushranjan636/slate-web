import Link from "next/link"
import Image from "next/image"
import type { ReactNode } from "react"
import { ArrowRight, ArrowUpRight, Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ParticleMorph } from "@/components/motion/particle-morph"
import { ParticlePortrait } from "@/components/motion/particle-portrait"
import { LogoWaves } from "@/components/motion/logo-waves"
import { Reveal, ChapterMark } from "@/components/motion/reveal"

const team = [
  {
    name: "Ayush Ranjan",
    role: "Founder & CEO",
    bio: "Entrepreneur and IIT Madras (Nirmaan) fellow focusing on child digital wellbeing and AI safety. Contributing toward the vision of Viksit Bharat 2047.",
    image: "/ayush.jpg",
  },
  {
    name: "Prabhat Ranjan",
    role: "CTO",
    bio: "Founding Engineer at WiserStack & former developer at Dobby Ads. Focused on building scalable, secure technology infrastructure and ethical AI systems.",
    image: "/prabhat.jpg",
  },
  {
    name: "Drushti Surkar",
    role: "CPO",
    bio: "Growth Marketer building AI workflows, automation systems, and applied ML models. Expert in product positioning and driving real-world user adoption.",
    image: "/Drushti.jpg",
  },
]

const advisors = [
  {
    name: "Jeyappria Dhevi",
    role: "Mentor",
    bio: "CEO of Kodate Services and Principal at Kriyative International School. Top 100 Women Transforming India (2019) and IIT Madras MBA Alumnus.",
    image: "/Jayapriya.jpg",
  },
  {
    name: "Pranali Joshi",
    role: "Advisor",
    bio: "Founder of Prakriya by Pranali with over 8 years of experience in Child Counseling. Has provided 5,000+ sessions focused on women and child well-being.",
    image: "/Pranalyi.jpg",
  },
]

const values = [
  { title: "Innovation", description: "We continuously push the boundaries of what's possible in educational technology." },
  { title: "Safety", description: "We prioritize student safety and data privacy in every decision we make." },
  { title: "Accessibility", description: "We believe quality education should be accessible to students of all backgrounds." },
  { title: "Personalization", description: "We recognize that every student learns differently and tailor our approach accordingly." },
  { title: "Collaboration", description: "We work closely with educators, parents, and students to create the best possible tools." },
  { title: "Impact", description: "We measure our success by the positive difference we make in students' educational outcomes." },
]

const partners = [
  { src: "/iitmic_logo.jpg", alt: "IIT Madras Incubation Cell" },
  { src: "/IITMRP_logo.jpeg", alt: "IIT Madras Research Park" },
  { src: "/nirmaan.png", alt: "Nirmaan Pre-Incubator, IIT Madras" },
  { src: "/Amazon-Web-Services-AWS-Logo.png", alt: "AWS EdTech Startup Program" },
  { src: "/cfi.jpeg", alt: "Centre for Innovation, IIT Madras" },
  { src: "/sarvam-ai-logo.png", alt: "Sarvam AI" },
]

/** A gallery frame: white mat, hairline edge, orange corner ticks and a numbered caption. */
function Frame({ children, caption, n, className = "", dark = false }: { children: ReactNode; caption?: string; n?: string; className?: string; dark?: boolean }) {
  return (
    <figure className={`group relative ${className}`}>
      <div className={`relative p-2.5 md:p-3.5 ${dark ? "bg-white/[0.04] ring-1 ring-white/15" : "bg-white ring-1 ring-hairline shadow-[0_30px_60px_-35px_rgba(11,11,11,0.35)]"}`}>
        <span aria-hidden="true" className="absolute -left-1.5 -top-1.5 h-5 w-5 border-l-2 border-t-2 border-flame" />
        <span aria-hidden="true" className="absolute -bottom-1.5 -right-1.5 h-5 w-5 border-b-2 border-r-2 border-flame" />
        <div className="relative overflow-hidden">{children}</div>
      </div>
      {caption && (
        <figcaption className={`mt-3 flex items-center gap-3 text-xs font-medium tracking-[0.16em] ${dark ? "text-white/55" : "text-mute"}`}>
          {n && <span className="text-ember">{n}</span>}
          <span className="grad-rule h-[2px] w-6 rounded-full" aria-hidden="true" />
          <span className="uppercase">{caption}</span>
        </figcaption>
      )}
    </figure>
  )
}

function Person({ p, size = "lg" }: { p: (typeof team)[number]; size?: "lg" | "sm" }) {
  return (
    <div>
      <Frame>
        <div className={`relative ${size === "lg" ? "aspect-[4/5]" : "aspect-square"}`}>
          <Image
            src={p.image}
            alt={p.name}
            fill
            sizes={size === "lg" ? "(min-width: 1024px) 360px, 90vw" : "(min-width: 1024px) 280px, 45vw"}
            className="object-cover object-top grayscale transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
          />
        </div>
      </Frame>
      <h3 className="mt-5 text-xl font-semibold">{p.name}</h3>
      <p className="text-sm font-semibold text-ember">{p.role}</p>
      <p className="mt-2 text-sm leading-relaxed text-mute">{p.bio}</p>
    </div>
  )
}

export default function AboutContent() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white pt-36 pb-20 md:pt-44 md:pb-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(40%_55%_at_78%_45%,rgba(255,217,138,0.35),transparent_70%)]" />
        <div className="container relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-mute">ABOUT SLATEMATE</p>
            <h1 className="hero-swap mt-5 text-4xl font-semibold leading-[1.06] tracking-tight md:text-6xl">
              Building a safer internet for <span className="grad-text">India&apos;s children.</span>
            </h1>
            <p className="hero-swap mt-6 max-w-xl text-lg leading-relaxed text-mute" style={{ animationDelay: "120ms" }}>
              SlateMate Private Limited is headquartered at the IIT Madras Research Park in Chennai and incubated at the IIT Madras Incubation Cell. We
              make eRaksha, so families and schools can keep children safe online without spying on them.
            </p>
            <ul className="hero-swap mt-8 flex flex-wrap gap-2" style={{ animationDelay: "220ms" }}>
              {["IIT Madras Research Park", "IITMIC incubated", "DPIIT recognised", "Made in India"].map((t) => (
                <li key={t} className="rounded-full border border-hairline bg-white px-3.5 py-1.5 text-xs font-medium text-ink/80">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <ParticleMorph
            scenes={[{ shape: "slatemate" }, { shape: "family" }, { shape: "school" }]}
            tone={1}
            density={4.5}
            className="h-[280px] w-full md:h-[400px]"
            label="Dots drawing the SlateMate mark, a parent and child, and a school"
          />
        </div>
      </section>

      {/* Where we build */}
      <section className="border-t border-hairline bg-page py-24 md:py-32">
        <div className="container mx-auto max-w-6xl px-6">
          <ChapterMark label="Where we build" />
          <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-14">
            <Frame n="01" caption="IIT Madras Research Park, Chennai">
              <div className="relative aspect-[16/10]">
                <Image src="/IIT.jpg" alt="The campus of IIT Madras Research Park" fill sizes="(min-width: 768px) 540px, 90vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" />
              </div>
            </Frame>
            <Frame n="02" caption="Presenting SlateMate" className="md:mt-16">
              <div className="relative aspect-[16/10]">
                <Image src="/mission.jpeg" alt="Ayush Ranjan presenting SlateMate" fill sizes="(min-width: 768px) 540px, 90vw" className="object-cover object-right transition duration-700 group-hover:scale-[1.03]" />
              </div>
            </Frame>
          </div>
          <div className="mt-16 grid gap-12 md:grid-cols-2 md:gap-14">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Company overview</h2>
              <p className="mt-4 leading-relaxed text-ink/75">
                SlateMate Private Limited is headquartered at the IIT Madras Research Park in Chennai, one of India&apos;s premier hubs for technology and
                entrepreneurship. Proudly incubated at the IIT Madras Incubation Cell, a leading deep-tech incubator, we turn research into real-world
                tools for families and schools.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Our vision</h2>
              <p className="mt-4 leading-relaxed text-ink/75">
                To safeguard the digital lives of children and cultivate a healthier online landscape. By bringing together AI, pedagogical expertise and
                human-centred design, we build tools that unite schools, parents, counsellors and students around a secure, empowering digital future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder's message */}
      <section className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <LogoWaves tone="white" className="absolute inset-x-0 bottom-0 h-40 opacity-30" />
        <div className="container relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Frame dark caption="Ayush Ranjan, Founder & CEO" className="mx-auto w-full max-w-sm">
            <div className="relative aspect-[4/5] bg-ink">
              <ParticlePortrait src="/ayush.jpg" label="Portrait of Ayush Ranjan drawn in small dots" className="absolute inset-0 h-full w-full" />
            </div>
          </Frame>
          <div>
            <ChapterMark label="Founder's message" tone="white" align="start" />
            <blockquote className="mt-8">
              <span aria-hidden="true" className="grad-text block text-7xl font-semibold leading-none">&ldquo;</span>
              <p className="mt-2 text-2xl font-medium leading-snug md:text-3xl">
                The future of education extends beyond academics. It requires a secure, supportive and resilient ecosystem where every student can thrive.
              </p>
              <p className="mt-6 text-lg leading-relaxed text-white/70">
                At SlateMate, we are committed to bridging technology and human guidance to create meaningful impact at scale. Our journey is driven by a
                singular purpose: empowering the next generation with the safety, confidence and support they need to realise their full potential.
              </p>
              <p className="mt-6 text-lg font-semibold text-sun">The impact we create today will shape the leaders of tomorrow.</p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Recognition */}
      <section className="bg-white py-24 md:py-32">
        <div className="container mx-auto max-w-6xl px-6">
          <ChapterMark label="Recognition" />
          <h2 className="mt-5 text-center text-3xl font-semibold tracking-tight md:text-5xl">Backed by IIT Madras.</h2>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Reveal>
              <div className="flex h-full flex-col rounded-2xl border border-hairline p-6">
                <Image src="/iitm.png" alt="" width={40} height={40} className="h-10 w-10 object-contain" />
                <h3 className="mt-5 font-semibold">IITM Startup Shatham</h3>
                <p className="mt-2 text-sm text-mute">One of the 112 startups incubated at the IIT Madras Incubation Cell in FY 2025-26.</p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-hairline p-6">
                <Image src="/nirmaan.png" alt="" width={40} height={40} className="h-10 w-10 object-contain" />
                <h3 className="mt-5 font-semibold">Nirmaan, IIT Madras</h3>
                <p className="mt-2 text-sm text-mute">Founder is a fellow of Nirmaan, the IIT Madras pre-incubator.</p>
              </div>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="flex h-full flex-col rounded-2xl border border-hairline p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">IN</span>
                <h3 className="mt-5 font-semibold">DPIIT Recognised</h3>
                <p className="mt-2 text-sm text-mute">Recognised as a startup by the Department for Promotion of Industry and Internal Trade.</p>
              </div>
            </Reveal>
            <Reveal delay={0.24}>
              <Link
                href="https://www.thehindubusinessline.com/news/education/iit-madras-hosts-delta-expo-to-showcase-student-innovations-and-startups/article70743268.ece"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-2xl bg-ink p-6 text-white transition-transform hover:-translate-y-1"
              >
                <span className="font-serif text-2xl font-bold">businessline.</span>
                <h3 className="mt-5 font-semibold">IIT Madras Delta Expo</h3>
                <p className="mt-2 text-sm text-white/65">Featured at the IIT Madras showcase of student innovations and startups.</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-sun">
                  Read the article <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="border-t border-hairline bg-page py-24 md:py-32">
        <div className="container mx-auto max-w-6xl px-6">
          <ChapterMark label="The team" />
          <h2 className="mt-5 text-center text-3xl font-semibold tracking-tight md:text-5xl">
            The people behind <span className="grad-text">eRaksha.</span>
          </h2>
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.1}>
                <Person p={p} />
              </Reveal>
            ))}
          </div>
          <h3 className="mt-24 text-center text-xs font-medium tracking-[0.2em] text-mute">ADVISORS &amp; MENTORS</h3>
          <div className="mx-auto mt-10 grid max-w-3xl gap-10 sm:grid-cols-2">
            {advisors.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.1}>
                <Person p={p} size="sm" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-24 md:py-32">
        <div className="container mx-auto max-w-5xl px-6">
          <ChapterMark label="What we value" />
          <ol className="mt-12 grid gap-x-14 md:grid-cols-2">
            {values.map((v, i) => (
              <li key={v.title} className="flex gap-6 border-b border-hairline py-7">
                <span className="grad-text text-3xl font-semibold leading-none">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-lg font-semibold">{v.title}</h3>
                  <p className="mt-1.5 text-mute">{v.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Partners */}
      <section className="border-y border-hairline bg-page py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <ChapterMark label="Partners" />
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {partners.map((p) => (
              <li key={p.alt} className="group flex h-28 items-center justify-center rounded-2xl border border-hairline bg-white p-5">
                <Image src={p.src} alt={p.alt} width={160} height={80} className="max-h-14 w-auto object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Join */}
      <section className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_60%_at_50%_100%,rgba(249,189,96,0.22),transparent_70%)]" />
        <div className="container relative mx-auto max-w-3xl px-6 text-center">
          <ChapterMark label="From India to the world" tone="white" />
          <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            Join our resolution to <span className="grad-text">make an impact.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
            Are you a school ready to strengthen child wellbeing, or a counsellor who wants to be the human guardrail in our ecosystem? In the spirit of
            Swadeshi, we&apos;re building for the world from Indian soil.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 bg-white px-7 text-ink hover:bg-sun">
              <a href="mailto:ayush@slatemate.in">
                <Mail className="mr-2 h-4 w-4" /> Email us
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 border-white/30 bg-transparent px-7 text-white hover:border-white hover:text-white">
              <a href="tel:+919025867204">
                <Phone className="mr-2 h-4 w-4" /> Call us
              </a>
            </Button>
            <Button asChild variant="ghost" size="lg" className="h-12 px-5 text-white hover:bg-white/10 hover:text-white">
              <Link href="/schools">
                For schools <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
