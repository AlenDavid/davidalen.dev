import Image from "next/image";
import type { ReactNode } from "react";
import {
  Arrow,
  Calendar,
  Chevron,
  GitHub,
  LinkedIn,
  Mail,
  Pin,
} from "@/components/icons";
import {
  about,
  education,
  experience,
  expertise,
  highlights,
  profile,
  skills,
  toolOutlook,
  toolStories,
} from "@/content/profile";
import avatar from "@/public/avatar.jpeg";

const nav = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const socials = [
  { href: profile.links.github, label: "GitHub", icon: GitHub },
  { href: profile.links.linkedin, label: "LinkedIn", icon: LinkedIn },
  { href: profile.links.email, label: "Email", icon: Mail },
];

// Structured data so search engines and AI agents can read the profile without scraping the layout.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.url,
  description: profile.tagline,
  image: `${profile.url}/opengraph-image`,
  jobTitle: profile.role,
  worksFor: { "@type": "Organization", name: profile.company },
  address: { "@type": "PostalAddress", addressCountry: "BR" },
  knowsLanguage: profile.languages,
  knowsAbout: skills.flatMap((s) => s.items.map((i) => i.name)),
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  sameAs: [profile.links.github, profile.links.linkedin],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON built from our own content file
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="mx-auto max-w-5xl px-5 sm:px-8">
        <Hero />
        <Highlights />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#main"
          className="flex items-center gap-2.5 font-display text-lg font-semibold"
        >
          <Image
            src={avatar}
            alt=""
            width={32}
            height={32}
            className="rounded-full"
          />
          {profile.name}
        </a>
        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex gap-1 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="rounded-full px-3 py-1.5 text-muted transition-colors hover:bg-accent-soft hover:text-fg"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={profile.links.calendly}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-2 rounded-full bg-accent-ink px-4 py-2 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 dark:text-bg"
        >
          <Calendar width={16} height={16} />
          <span>
            Book a chat
            <span className="sr-only"> (opens Calendly in a new tab)</span>
          </span>
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="grid items-center gap-10 py-16 sm:py-24 md:grid-cols-[1fr_auto]">
      <div className="rise">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm text-muted">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          Open to mentoring — free, online
        </p>
        <h1 className="font-display text-5xl font-bold tracking-tight text-balance sm:text-6xl">
          Hi, I'm David <span aria-hidden="true">👋</span>
        </h1>
        <p className="mt-3 text-xl text-muted">
          {profile.role} at{" "}
          <span className="font-medium text-fg">{profile.company}</span>
        </p>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty">
          {profile.tagline}
        </p>
        <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted">
          <Pin width={15} height={15} /> {profile.location} ·{" "}
          {profile.languages.join(" & ")}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#experience"
            className="rounded-full bg-fg px-5 py-2.5 font-medium text-bg transition-transform hover:-translate-y-0.5"
          >
            See my work
          </a>
          {socials.map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 font-medium transition-colors hover:border-accent hover:text-accent-ink"
            >
              <Icon /> {label}
            </a>
          ))}
        </div>
      </div>
      <div className="rise mx-auto [animation-delay:120ms] md:mx-0">
        <Image
          src={avatar}
          alt="Hand-drawn portrait of David: curly hair in a bun, glasses, moustache, resting his chin on his hand."
          preload
          fetchPriority="high"
          sizes="(min-width: 768px) 320px, 240px"
          placeholder="blur"
          className="size-60 rotate-2 rounded-[2.5rem] shadow-xl shadow-accent/20 ring-1 ring-black/5 transition-transform duration-500 hover:rotate-0 md:size-80"
        />
      </div>
    </section>
  );
}

function Highlights() {
  return (
    <section aria-label="Highlights" className="pb-8">
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {highlights.map((h) => (
          <li
            key={h.label}
            className="rounded-2xl border border-line bg-surface p-5"
          >
            <p className="font-display text-3xl font-bold text-accent-ink">
              {h.value}
            </p>
            <p className="mt-1 text-sm leading-snug text-muted">{h.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="border-t border-line py-16 sm:py-20"
    >
      <p className="font-mono text-xs tracking-widest text-accent-ink uppercase">
        {eyebrow}
      </p>
      <h2
        id={`${id}-title`}
        className="mt-2 mb-10 font-display text-3xl font-bold tracking-tight sm:text-4xl"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

function About() {
  return (
    <Section id="about" eyebrow="About" title="A little about me">
      <div className="grid gap-10 md:grid-cols-[3fr_2fr]">
        <div className="space-y-5 text-lg leading-relaxed text-pretty">
          {about.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <div className="glow-card self-start rounded-2xl border border-line p-6">
          <h3 className="font-display text-lg font-semibold">
            What I'm good at
          </h3>
          <ul className="mt-4 space-y-2.5">
            {expertise.map((e) => (
              <li key={e} className="flex gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent"
                />
                {e}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've been">
      <ol className="relative space-y-4 border-l-2 border-line pl-6 sm:pl-8">
        {experience.map((job, i) => (
          <li key={`${job.company}-${job.period}`} className="relative">
            <span
              aria-hidden="true"
              className={`absolute top-6 -left-[33px] size-4 rounded-full border-4 border-bg sm:-left-[41px] ${
                i === 0 ? "bg-accent" : "bg-line"
              }`}
            />
            <details
              open={i < 4}
              className="glow-card group rounded-2xl border border-line"
            >
              <summary className="flex cursor-pointer items-start justify-between gap-4 rounded-2xl p-5 sm:p-6">
                <div>
                  <h3 className="font-display text-xl font-semibold">
                    {job.role} <span className="text-muted">·</span>{" "}
                    <span className="text-accent-ink">{job.company}</span>
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {job.period} · {job.location}
                    {i === 0 && (
                      <span className="ml-2 rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                        Current
                      </span>
                    )}
                  </p>
                </div>
                <Chevron className="mt-1.5 shrink-0 text-muted transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-5 pb-6 sm:px-6">
                <p className="leading-relaxed text-pretty">{job.summary}</p>
                {job.points.length > 0 && (
                  <ul className="mt-4 space-y-2 text-muted">
                    {job.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5">
                        <span aria-hidden="true" className="text-accent">
                          →
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <ul
                  className="mt-5 flex flex-wrap gap-2"
                  aria-label="Technologies"
                >
                  {job.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-bg px-3 py-1 font-mono text-xs text-muted"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          </li>
        ))}
      </ol>
      <p className="mt-10 rounded-2xl border border-dashed border-line p-5 text-muted">
        <span className="font-medium text-fg">{education.degree}</span> —{" "}
        {education.school}, {education.period}
      </p>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" eyebrow="Toolbox" title="Things I work with">
      <div className="grid gap-4 md:grid-cols-2">
        {toolStories.map((t) => (
          <article
            key={t.tool}
            className="glow-card flex flex-col rounded-2xl border border-line p-6"
          >
            <p className="font-mono text-xs tracking-widest text-accent-ink uppercase">
              {t.tool}
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold text-balance">
              “{t.take}”
            </h3>
            <dl className="mt-4 space-y-4 leading-relaxed">
              <div>
                <dt className="text-sm font-medium text-muted">How I see it</dt>
                <dd className="mt-1 text-pretty">{t.view}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-muted">In practice</dt>
                <dd className="mt-1 text-pretty">{t.practice}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
      <p className="mt-6 rounded-2xl border border-dashed border-line p-5 text-muted">
        <span className="font-medium text-fg">Next up:</span> {toolOutlook.next}
        . <span className="font-medium text-fg">Taking a break from:</span>{" "}
        {toolOutlook.breakFrom} 😅
      </p>
      <h3 className="mt-14 mb-6 font-display text-2xl font-bold tracking-tight">
        The full kit
      </h3>
      <p className="-mt-2 mb-6 text-muted">
        Self-assessed, on a scale of 1 to 10.
      </p>
      <div className="grid gap-4 md:grid-cols-3">
        {skills.map((s) => (
          <div
            key={s.group}
            className={`glow-card rounded-2xl border border-line p-6 ${s.wide ? "md:col-span-3" : ""}`}
          >
            <h3 className="font-display text-lg font-semibold">{s.group}</h3>
            <ul
              className={`mt-4 grid gap-x-10 gap-y-3 ${s.wide ? "md:grid-cols-2" : ""}`}
            >
              {s.items.map((it) => (
                <li
                  key={it.name}
                  className="grid grid-cols-[1fr_auto] items-center gap-4"
                >
                  <span className="text-sm">{it.name}</span>
                  <SkillMeter level={it.level} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

function SkillMeter({ level }: { level: number }) {
  return (
    <span className="flex items-center gap-2">
      <span aria-hidden="true" className="flex gap-0.5">
        {Array.from({ length: 10 }, (_, n) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: fixed ten-segment meter, never reordered
            key={n}
            className={`h-2.5 w-1.5 rounded-full ${n < level ? "bg-accent" : "bg-line"}`}
          />
        ))}
      </span>
      <span className="w-5 text-right font-mono text-xs text-muted">
        {level}
        <span className="sr-only"> out of 10</span>
      </span>
    </span>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="py-16 sm:py-20"
    >
      <div className="cta-gradient relative overflow-hidden rounded-[2rem] px-6 py-14 text-center text-white sm:px-12 dark:text-fg">
        <h2
          id="contact-title"
          className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl"
        >
          Want to talk shop, careers, or that gnarly system?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-pretty opacity-90">
          I do free mentoring sessions online. Pick a slot that works for you,
          or just drop me a line.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={profile.links.calendly}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-accent-ink transition-transform hover:-translate-y-0.5 dark:bg-accent-ink dark:text-bg"
          >
            <Calendar /> Book a free session
            <span className="sr-only"> (opens Calendly in a new tab)</span>
          </a>
          <a
            href={profile.links.email}
            className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 font-semibold transition-colors hover:bg-white/10 dark:border-line dark:hover:bg-bg/40"
          >
            <Mail /> Send an email
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:px-8">
        <p>© 2026 {profile.name}. Built with Next.js, hosted on Vercel.</p>
        <ul className="flex gap-4">
          {socials.map(({ href, label }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener"
                className="inline-flex items-center gap-1 hover:text-accent-ink"
              >
                {label}
                {href.startsWith("http") && <Arrow width={13} height={13} />}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
