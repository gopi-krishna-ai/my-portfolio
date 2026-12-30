import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  Copy,
  FileDown,
  Mail,
  MapPin,
  Phone,
  Terminal,
} from "lucide-react";

function GitHubIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}
import portraitImg from "./assets/gopi-portrait.jpg";
import SpotlightShowcase from "./components/SpotlightShowcase";
import FieldNotes from "./components/FieldNotes";
import ProjectArchive from "./components/ProjectArchive";
import {
  EDUCATION_AND_CREDENTIALS,
  EXPERIENCE,
  LEDGER_STATS,
  PROFILE,
  SKILLS,
} from "./data/projects";

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-paper bg-paper-grid font-sans text-ink antialiased">
      {/* ---------------- Header ---------------- */}
      <header
        className={`sticky top-0 z-50 transition-all duration-200 ${
          scrolled
            ? "border-b border-rule bg-paper/90 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <a href="#top" className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-lg border border-rule bg-white font-serif text-base font-bold text-ink shadow-sm">
              {PROFILE.monogram}
            </span>
            <div className="hidden sm:block">
              <div className="text-sm font-bold leading-tight text-ink">{PROFILE.name}</div>
              <div className="font-mono text-[11px] text-ink-faint">{PROFILE.location}</div>
            </div>
          </a>

          <div className="flex flex-wrap items-center justify-end gap-2.5 text-xs font-semibold text-ink-muted sm:gap-6 sm:text-sm">
            <a href="#about" className="transition-colors hover:text-ink">
              About
            </a>
            <a href="#featured" className="transition-colors hover:text-ink">
              Featured
            </a>
            <a href="#projects" className="transition-colors hover:text-ink">
              Projects
            </a>
            <a href="#experience" className="hidden transition-colors hover:text-ink md:inline">
              Experience
            </a>
            <a href="#contact" className="hidden transition-colors hover:text-ink sm:inline">
              Contact
            </a>
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-rule bg-white px-2.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-ink sm:gap-1.5 sm:px-3"
            >
              <FileDown className="h-3.5 w-3.5 text-terra" />
              <span>Resume</span>
            </a>
          </div>
        </nav>
      </header>

      {/* ---------------- Hero ---------------- */}
      <section id="top" className="mx-auto max-w-6xl px-5 pt-10 pb-16 sm:px-6 md:pt-20 md:pb-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-rule bg-white px-3.5 py-1.5 text-xs font-medium leading-snug text-ink-muted shadow-sm sm:rounded-full">
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-600" />
              <span>{PROFILE.status}</span>
            </div>

            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl md:text-6xl">
              I build ML &amp; Python systems that{" "}
              <span className="italic text-terra">actually hold up.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              I love taking an AI idea from a messy dataset or a blank editor all the way to a
              working web app—with honest metrics, real tests, and a clean interface. Lately
              I’ve been deep into grounded RAG harnesses like{" "}
              <strong className="font-semibold text-ink">ContractGuard</strong>, multimodal NLP
              like <strong className="font-semibold text-ink">SentioNet</strong>, and
              full-stack Python &amp; React builds.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#featured"
                className="inline-flex items-center gap-2 rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-cobalt"
              >
                Explore featured work
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-rule bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                <FileDown className="h-4 w-4 text-terra" />
                Resume PDF
              </a>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="grid h-11 w-11 place-items-center rounded-xl border border-rule bg-white text-ink-muted transition-colors hover:border-ink hover:text-ink"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="grid h-11 w-11 place-items-center rounded-xl border border-rule bg-white text-ink-muted transition-colors hover:border-ink hover:text-ink"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Cropped Real Portrait */}
          <div className="min-w-0 lg:col-span-5">
            <div className="mx-auto max-w-sm rounded-2xl border border-rule bg-white p-3.5 shadow-sm">
              <div className="overflow-hidden rounded-xl border border-rule bg-paper-soft">
                <img
                  src={portraitImg}
                  alt="Gopi Krishna N portrait"
                  className="aspect-[4/4.2] w-full object-cover object-top"
                />
              </div>
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 px-1">
                <div>
                  <div className="font-serif text-base font-semibold text-ink">
                    {PROFILE.name}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-ink-faint">
                    <MapPin className="h-3 w-3 text-terra" />
                    {PROFILE.location}
                  </div>
                </div>
                <span className="rounded-md border border-rule bg-paper-soft px-2.5 py-1 font-mono text-[11px] font-medium text-cobalt">
                  Python · FastAPI · Next.js
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Hairline Ledger Stats */}
        <div className="mt-14 grid grid-cols-2 divide-y divide-rule rounded-2xl border border-rule bg-white shadow-sm md:grid-cols-4 md:divide-x md:divide-y-0">
          {LEDGER_STATS.map((s) => (
            <div key={s.label} className="px-6 py-5">
              <div className="font-serif text-3xl font-semibold text-ink">{s.value}</div>
              <div className="mt-1 text-xs text-ink-muted">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- About ---------------- */}
      <section id="about" className="border-t border-rule bg-white py-20 scroll-mt-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-terra">
                How I Approach Work
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink md:text-4xl">
                Built with curiosity, tested until it breaks
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ink-muted">
              I’d rather spend an extra evening finding out why a score looks suspiciously high than
              ship something brittle.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-rule bg-paper p-6">
              <div className="font-mono text-xs font-semibold text-cobalt">01 · Builder energy</div>
              <h3 className="mt-2 font-serif text-xl font-semibold text-ink">
                Full loops, not isolated notebooks
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Nothing beats watching an idea go from raw CSV or PDF parsing into a real FastAPI
                or Next.js app someone can click through, break, and trust.
              </p>
            </div>

            <div className="rounded-2xl border border-rule bg-paper p-6">
              <div className="font-mono text-xs font-semibold text-cobalt">
                02 · Mentoring &amp; debugging
              </div>
              <h3 className="mt-2 font-serif text-xl font-semibold text-ink">
                Hands-on at Pantech Solutions
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Building across 20+ engineering projects—and helping students debug Python code,
                model pipelines, and APIs every day—keeps my own fundamentals sharp and excited.
              </p>
            </div>

            <div className="rounded-2xl border border-rule bg-paper p-6">
              <div className="font-mono text-xs font-semibold text-cobalt">
                03 · Honest evaluation
              </div>
              <h3 className="mt-2 font-serif text-xl font-semibold text-ink">
                Baselines before hype
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Every project compares competing algorithms on the same split, checks calibration
                and edge cases, and reports what actually held up—even when a fix lowers the score.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Featured 3 Case Studies ---------------- */}
      <SpotlightShowcase />

      {/* ---------------- Field Notes ---------------- */}
      <FieldNotes />

      {/* ---------------- Full Catalog & Standalone Repos ---------------- */}
      <ProjectArchive />

      {/* ---------------- Experience, Education & Credentials ---------------- */}
      <section id="experience" className="border-t border-rule bg-white py-20 scroll-mt-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="border-b border-rule pb-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-terra">
              Background &amp; Credentials
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Experience, education &amp; milestones
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Experience Timeline */}
            <div className="min-w-0 space-y-6 lg:col-span-7">
              {EXPERIENCE.map((exp) => (
                <div
                  key={exp.company}
                  className="rounded-2xl border border-rule bg-paper p-6"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-ink">{exp.role}</h3>
                      <div className="text-sm font-medium text-cobalt">
                        {exp.company} · {exp.location}
                      </div>
                    </div>
                    <span className="rounded-full border border-rule bg-white px-3 py-1 font-mono text-xs text-ink-muted">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-muted">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terra" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Education & Credentials */}
            <div className="min-w-0 space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-rule bg-paper p-6">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
                  Education
                </span>
                <h3 className="mt-2 font-serif text-xl font-semibold text-ink">
                  {EDUCATION_AND_CREDENTIALS.school}
                </h3>
                <p className="mt-1 text-sm text-ink-muted">{EDUCATION_AND_CREDENTIALS.degree}</p>
                <div className="mt-3 flex flex-wrap gap-2 font-mono text-xs text-ink-muted">
                  <span className="rounded border border-rule bg-white px-2.5 py-1">
                    {EDUCATION_AND_CREDENTIALS.period}
                  </span>
                  <span className="rounded border border-rule bg-white px-2.5 py-1">
                    CGPA {EDUCATION_AND_CREDENTIALS.cgpa}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-rule bg-paper p-6">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
                  Certifications &amp; Practice
                </span>
                <ul className="mt-3 space-y-3 text-sm text-ink-muted">
                  {EDUCATION_AND_CREDENTIALS.achievements.map((item) => (
                    <li key={item.label} className="flex items-start gap-2.5">
                      <Award className="mt-0.5 h-4 w-4 shrink-0 text-terra" />
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-cobalt hover:decoration-cobalt"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <span>{item.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Skills Toolkit */}
          <div id="skills" className="mt-16 border-t border-rule pt-12 scroll-mt-20">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif text-2xl font-semibold text-ink">
                Stack I build &amp; ship with
              </h3>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-faint">
                <Terminal className="h-3.5 w-3.5 text-terra" />
                Everything listed has shipped in working apps
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SKILLS.map((g) => (
                <div key={g.group} className="rounded-2xl border border-rule bg-paper p-5">
                  <div className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
                    {g.group}
                  </div>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {g.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-rule bg-white px-2.5 py-1 text-xs font-medium text-ink"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Contact ---------------- */}
      <section id="contact" className="mx-auto max-w-6xl px-6 py-20 scroll-mt-20">
        <div className="rounded-3xl border border-rule bg-white p-8 shadow-sm md:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-terra">
                Get in touch
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink md:text-4xl">
                Let’s build something meaningful together.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Open to AI/ML Engineer, LLM Engineer, and Python Full Stack roles in Bengaluru or
                remote. Email is the quickest way to reach me.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-cobalt"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-300" />
                      Copied {PROFILE.email}
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy email address
                    </>
                  )}
                </button>
                <a
                  href={PROFILE.resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-rule bg-paper-soft px-5 py-3 text-xs font-semibold text-ink transition-colors hover:border-ink"
                >
                  <FileDown className="h-4 w-4 text-terra" />
                  Download Resume PDF
                </a>
              </div>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-6">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group rounded-xl border border-rule bg-paper p-4 transition-colors hover:border-ink"
              >
                <Mail className="h-4 w-4 text-terra" />
                <div className="mt-2.5 font-mono text-[11px] uppercase tracking-wider text-ink-faint">
                  Email
                </div>
                <div className="mt-0.5 break-all text-sm font-semibold text-ink group-hover:text-cobalt">
                  {PROFILE.email}
                </div>
              </a>

              <a
                href={`tel:+91${PROFILE.phoneRaw}`}
                className="group rounded-xl border border-rule bg-paper p-4 transition-colors hover:border-ink"
              >
                <Phone className="h-4 w-4 text-terra" />
                <div className="mt-2.5 font-mono text-[11px] uppercase tracking-wider text-ink-faint">
                  Phone
                </div>
                <div className="mt-0.5 text-sm font-semibold text-ink group-hover:text-cobalt">
                  {PROFILE.phone}
                </div>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-rule bg-paper p-4 transition-colors hover:border-ink"
              >
                <GitHubIcon className="h-4 w-4 text-terra" />
                <div className="mt-2.5 font-mono text-[11px] uppercase tracking-wider text-ink-faint">
                  GitHub
                </div>
                <div className="mt-0.5 flex items-center gap-1 text-sm font-semibold text-ink group-hover:text-cobalt">
                  gopi-krishna-ai
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-rule bg-paper p-4 transition-colors hover:border-ink"
              >
                <LinkedInIcon className="h-4 w-4 text-terra" />
                <div className="mt-2.5 font-mono text-[11px] uppercase tracking-wider text-ink-faint">
                  LinkedIn
                </div>
                <div className="mt-0.5 flex items-center gap-1 text-sm font-semibold text-ink group-hover:text-cobalt">
                  in/gopi-krishna-ai
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Footer ---------------- */}
      <footer className="border-t border-rule py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-ink-faint">
          <span>
            © {new Date().getFullYear()} {PROFILE.name} · Crafted in Bengaluru
          </span>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.sectionAHub}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              Section A Live Portal
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              Resume PDF
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
