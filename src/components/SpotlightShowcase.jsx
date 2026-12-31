import React, { useState } from "react";
import { ArrowUpRight, ExternalLink, FolderGit2, GitBranch, Lock, Sparkles } from "lucide-react";
import { FEATURED_SPOTLIGHTS } from "../data/projects";

const SENTIO_SAMPLES = [
  {
    label: "Support praise",
    text: "The support team solved my issue quickly and the experience was excellent!",
    sentiment: "Positive",
    polarity: "+91.4",
    pct: "95.7%",
    tokens: [
      { word: "excellent", w: "+2.41", pos: true },
      { word: "quickly", w: "+1.18", pos: true },
      { word: "solved", w: "+0.94", pos: true },
    ],
    agent: "Support Agent: Acknowledge & reinforce what went well.",
  },
  {
    label: "Delivery complaint",
    text: "My order arrived three days late and customer service stopped replying.",
    sentiment: "Negative",
    polarity: "-84.2",
    pct: "92.1%",
    tokens: [
      { word: "late", w: "-1.89", pos: false },
      { word: "stopped", w: "-1.34", pos: false },
      { word: "order", w: "-0.42", pos: false },
    ],
    agent: "Escalation Agent: Strong negative signal — flag for human review.",
  },
  {
    label: "Factual note",
    text: "The package was delivered on Tuesday afternoon at the front desk.",
    sentiment: "Neutral",
    polarity: "+4.8",
    pct: "52.4%",
    tokens: [
      { word: "delivered", w: "+0.28", pos: true },
      { word: "tuesday", w: "+0.11", pos: true },
    ],
    agent: "Engagement Agent: Neutral band — clarify intent before replying.",
  },
];

const AGRI_PRESETS = [
  {
    region: "Karnataka Coffee Belt",
    npk: "N 101 · P 20 · K 30 · pH 6.8 · 160mm",
    crop: "Coffee",
    confidence: "100.0%",
    fertilizer: "28-28",
  },
  {
    region: "Kaveri Delta Paddy",
    npk: "N 85 · P 48 · K 40 · pH 6.4 · 230mm",
    crop: "Rice",
    confidence: "98.6%",
    fertilizer: "Urea",
  },
  {
    region: "Deccan Black Soil",
    npk: "N 118 · P 46 · K 20 · pH 6.9 · 85mm",
    crop: "Cotton",
    confidence: "99.4%",
    fertilizer: "DAP",
  },
];

const AGRI_LANGS = [
  { code: "EN", label: "English", greeting: "Top Crop Match" },
  { code: "KN", label: "ಕನ್ನಡ", greeting: "ಸೂಕ್ತ ಬೆಳೆ ಶಿಫಾರಸು" },
  { code: "HI", label: "हिन्दी", greeting: "उपयुक्त फसल सुझाव" },
  { code: "TE", label: "తెలుగు", greeting: "సరైన పంట సిఫార్సు" },
  { code: "TA", label: "தமிழ்", greeting: "பொருத்தமான பயிர்" },
];

function ContractGuardPreview({ item }) {
  return (
    <div className="rounded-xl border border-rule bg-paper-soft/75 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-ink-faint">
            Measured Evaluation
          </span>
          <div className="font-serif text-2xl font-semibold text-ink">
            {item.primaryMetric}
          </div>
        </div>
        <span className="rounded-full border border-emerald-700/20 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-medium text-emerald-800">
          {item.primaryMetricLabel}
        </span>
      </div>

      <div className="mt-4 space-y-2">
        {item.pipeline.map((step, idx) => (
          <div
            key={step}
            className="flex items-center gap-3 rounded-lg border border-rule bg-white px-3.5 py-2.5 text-xs"
          >
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded bg-paper-soft font-mono text-[10px] font-semibold text-cobalt">
              0{idx + 1}
            </span>
            <span className="font-medium text-ink">{step}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {item.secondaryMetrics.map((m) => (
          <div key={m.label} className="rounded-lg border border-rule bg-white px-3 py-2">
            <div className="font-mono text-xs font-semibold text-cobalt">{m.value}</div>
            <div className="text-[11px] text-ink-faint">{m.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SentioNetPreview() {
  const [sampleIdx, setSampleIdx] = useState(0);
  const sample = SENTIO_SAMPLES[sampleIdx];

  const badgeTone =
    sample.sentiment === "Positive"
      ? "bg-emerald-700 text-white"
      : sample.sentiment === "Negative"
        ? "bg-rose-700 text-white"
        : "bg-stone-600 text-white";

  const markerLeft =
    sample.sentiment === "Positive" ? "91%" : sample.sentiment === "Negative" ? "11%" : "52%";

  return (
    <div className="rounded-xl border border-rule bg-paper-soft/75 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
        <span className="font-mono text-[11px] uppercase tracking-wider text-ink-faint">
          Interactive Sample Preview
        </span>
        <div className="flex flex-wrap gap-1.5">
          {SENTIO_SAMPLES.map((s, idx) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setSampleIdx(idx)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                sampleIdx === idx
                  ? "bg-ink text-white"
                  : "border border-rule bg-white text-ink-muted hover:text-ink"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-3 rounded-lg border border-rule bg-white px-3.5 py-2.5 text-xs italic text-ink-muted">
        “{sample.text}”
      </p>

      <div className="mt-3.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${badgeTone}`}>
            {sample.sentiment}
          </span>
          <span className="font-mono text-xs text-ink-muted">{sample.pct} confidence</span>
        </div>
        <span className="font-mono text-xs font-semibold text-ink">Polarity {sample.polarity}</span>
      </div>

      <div className="relative mt-2.5 h-2.5 rounded-full bg-gradient-to-r from-rose-400 via-stone-200 to-emerald-500">
        <div
          style={{ left: markerLeft }}
          className="absolute top-1/2 h-4 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded border border-white bg-ink shadow transition-all duration-300"
        />
      </div>

      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {sample.tokens.map((t) => (
          <span
            key={t.word}
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
              t.pos
                ? "border-emerald-700/20 bg-emerald-50 text-emerald-800"
                : "border-rose-700/20 bg-rose-50 text-rose-800"
            }`}
          >
            {t.word} {t.w}
          </span>
        ))}
      </div>

      <div className="mt-3.5 rounded-lg border border-rule bg-white px-3 py-2 text-[11px] text-ink-muted">
        {sample.agent}
      </div>
    </div>
  );
}

function AgriMitraPreview() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [langIdx, setLangIdx] = useState(0);
  const preset = AGRI_PRESETS[presetIdx];
  const lang = AGRI_LANGS[langIdx];

  return (
    <div className="rounded-xl border border-rule bg-paper-soft/75 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
        <span className="font-mono text-[11px] uppercase tracking-wider text-ink-faint">
          Random Forest + 5-Lang UI
        </span>
        <div className="flex flex-wrap gap-1">
          {AGRI_LANGS.map((l, idx) => (
            <button
              key={l.code}
              type="button"
              onClick={() => setLangIdx(idx)}
              className={`rounded px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                langIdx === idx
                  ? "bg-emerald-800 text-white"
                  : "border border-rule bg-white text-ink-muted hover:text-ink"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {AGRI_PRESETS.map((p, idx) => (
          <button
            key={p.region}
            type="button"
            onClick={() => setPresetIdx(idx)}
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
              presetIdx === idx
                ? "bg-ink text-white"
                : "border border-rule bg-white text-ink-muted hover:text-ink"
            }`}
          >
            {p.region}
          </button>
        ))}
      </div>

      <div className="mt-3 rounded-lg border border-rule bg-white p-3.5">
        <div className="font-mono text-[11px] text-ink-faint">{preset.npk}</div>
        <div className="mt-2 flex items-baseline justify-between gap-2">
          <div>
            <div className="text-[11px] font-semibold text-emerald-800">{lang.greeting}</div>
            <div className="font-serif text-2xl font-semibold text-ink">{preset.crop}</div>
          </div>
          <div className="text-right">
            <div className="font-mono text-sm font-semibold text-emerald-800">
              {preset.confidence}
            </div>
            <div className="font-mono text-[11px] text-ink-faint">
              Fert: {preset.fertilizer}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
        <div className="rounded-lg border border-rule bg-white px-3 py-2">
          <div className="font-mono text-xs font-semibold text-emerald-800">99.55%</div>
          <div className="text-[11px] text-ink-faint">22-crop RF</div>
        </div>
        <div className="rounded-lg border border-rule bg-white px-3 py-2">
          <div className="font-mono text-xs font-semibold text-emerald-800">7 grades</div>
          <div className="text-[11px] text-ink-faint">Fertilizer RF</div>
        </div>
        <div className="rounded-lg border border-rule bg-white px-3 py-2">
          <div className="font-mono text-xs font-semibold text-emerald-800">SQLite</div>
          <div className="text-[11px] text-ink-faint">Marketplace</div>
        </div>
      </div>
    </div>
  );
}

export default function SpotlightShowcase() {
  return (
    <section id="featured" className="mx-auto max-w-6xl px-6 py-20 scroll-mt-20">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-6">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-terra">
            Featured Case Studies
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            Three builds I want you to look at first
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-ink-muted">
          Flagship work spanning grounded legal RAG, real-time sentiment &amp; audio NLP, and
          multilingual agritech ML—each verified end to end.
        </p>
      </div>

      <div className="mt-10 space-y-8">
        {FEATURED_SPOTLIGHTS.map((item) => (
          <article
            key={item.id}
            className="grid grid-cols-1 gap-8 rounded-2xl border border-rule bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6 md:p-8 lg:grid-cols-12 lg:items-center"
          >
            <div className="min-w-0 lg:col-span-6">
              <div className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-wider text-cobalt">
                <Sparkles className="h-3.5 w-3.5 text-terra" />
                {item.eyebrow}
              </div>

              <h3 className="mt-3 font-serif text-2xl font-semibold text-ink md:text-3xl">
                {item.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-ink-muted">{item.subtitle}</p>

              <p className="mt-4 text-sm leading-relaxed text-ink-muted">{item.description}</p>

              <blockquote className="mt-4 border-l-2 border-terra pl-3.5 text-xs leading-relaxed text-ink-muted">
                {item.engineeringNote}
              </blockquote>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-rule bg-paper-soft px-2.5 py-1 font-mono text-[11px] font-medium text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {item.liveUrl ? (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-cobalt"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open Live Demo
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="inline-flex max-w-full items-center gap-2 rounded-lg border border-rule bg-paper-soft px-3.5 py-2 font-mono text-xs font-medium leading-snug text-ink-muted">
                    <Lock className="h-3.5 w-3.5 shrink-0 text-terra" />
                    <span>{item.statusNote}</span>
                  </span>
                )}

                {item.sectionUrl && (
                  <a
                    href={item.sectionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-rule bg-white px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-ink"
                  >
                    <FolderGit2 className="h-3.5 w-3.5 text-cobalt" />
                    Section A Folder
                  </a>
                )}

                {item.repoUrl && (
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-rule bg-white px-3.5 py-2 text-xs font-semibold text-ink-muted transition-colors hover:border-ink hover:text-ink"
                  >
                    <GitBranch className="h-3.5 w-3.5" />
                    {item.sectionUrl ? "Standalone Repo" : "GitHub Repo"}
                  </a>
                )}
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              {item.id === "contractguard" && <ContractGuardPreview item={item} />}
              {item.id === "sentionet" && <SentioNetPreview />}
              {item.id === "agrimitra" && <AgriMitraPreview />}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
