import React, { useMemo, useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, ExternalLink, FolderGit2, GitBranch, Search } from "lucide-react";
import {
  ARCHIVE_CATEGORIES,
  PROFILE,
  SECTION_A_PROJECTS,
  STANDALONE_SYSTEMS,
} from "../data/projects";

export default function ProjectArchive() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const countFor = (id) =>
    id === "all"
      ? SECTION_A_PROJECTS.length
      : SECTION_A_PROJECTS.filter((p) => p.category === id).length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SECTION_A_PROJECTS.filter((p) => {
      const catOk = category === "all" || p.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q) ||
        p.blurb.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  const isFiltered = category !== "all" || query.trim().length > 0;
  const visible = isFiltered || showAll ? filtered : filtered.slice(0, 9);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-20 scroll-mt-20">
      {/* Standalone full-stack & LLM systems */}
      <div className="border-b border-rule pb-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-terra">
          Recent Systems &amp; Earlier Work
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink md:text-4xl">
          Standalone full-stack &amp; LLM builds
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {STANDALONE_SYSTEMS.map((sys) => (
          <div
            key={sys.name}
            className="flex min-w-0 flex-col justify-between rounded-2xl border border-rule bg-white p-6 shadow-sm"
          >
            <div>
              <div className="font-mono text-[11px] font-medium text-cobalt">{sys.tag}</div>
              <h3 className="mt-1.5 font-serif text-xl font-semibold text-ink">{sys.name}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{sys.blurb}</p>

              <div className="mt-4 rounded-lg border border-rule bg-paper-soft px-3.5 py-2.5">
                <div className="font-mono text-sm font-semibold text-ink">{sys.metric}</div>
                <div className="text-[11px] text-ink-faint">{sys.metricNote}</div>
              </div>
            </div>

            <div className="mt-5">
              <div className="flex flex-wrap gap-1.5">
                {sys.stack.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-rule bg-paper px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2 border-t border-rule pt-4">
                <a
                  href={sys.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rule bg-white px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-ink"
                >
                  <GitBranch className="h-3.5 w-3.5" />
                  GitHub Repo
                </a>
                {sys.liveUrl && (
                  <a
                    href={sys.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-cobalt"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Streamlit App
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Complete Section A 22-Project Catalog */}
      <div className="mt-20 flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-6">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-terra">
            Section A Catalog · 22 Verified Projects
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            All applied ML, CV, NLP &amp; web builds
          </h2>
        </div>
        <a
          href={PROFILE.sectionAHub}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-rule bg-white px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-ink"
        >
          Open Section A Portal
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Filter pills + search */}
      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {ARCHIVE_CATEGORIES.map((c) => {
            const active = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-ink text-white"
                    : "border border-rule bg-white text-ink-muted hover:border-ink hover:text-ink"
                }`}
              >
                {c.label}
                <span className={`ml-1.5 font-mono ${active ? "opacity-75" : "opacity-60"}`}>
                  {countFor(c.id)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by stack or topic..."
            className="w-full rounded-lg border border-rule bg-white py-2 pl-9 pr-3 text-xs text-ink placeholder:text-ink-faint focus:border-cobalt focus:outline-none"
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="mt-10 rounded-xl border border-rule bg-white p-8 text-center text-sm text-ink-muted">
          No projects match “{query}”. Try clearing the filter.
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <div
              key={p.folder}
              className="group flex min-w-0 flex-col justify-between rounded-2xl border border-rule bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-ink/40 hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-cobalt">
                      {p.tag}
                    </span>
                    <h3 className="mt-1 font-serif text-lg font-semibold text-ink">{p.name}</h3>
                  </div>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-ink-muted">{p.blurb}</p>

                <div className="mt-4 rounded-lg border border-rule bg-paper-soft px-3.5 py-2.5">
                  <div className="font-mono text-sm font-semibold text-ink">{p.metric}</div>
                  <div className="text-[11px] text-ink-faint">{p.metricNote}</div>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded border border-rule bg-paper px-2 py-0.5 font-mono text-[10px] font-medium text-ink-muted"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-rule pt-3.5">
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-cobalt"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                  <a
                    href={p.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-rule bg-white px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-ink"
                    title="View project inside Section A"
                  >
                    <FolderGit2 className="h-3.5 w-3.5" />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!isFiltered && filtered.length > 9 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-rule bg-white px-5 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-paper-soft"
          >
            {showAll ? (
              <>
                Show fewer projects
                <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                Show all {filtered.length} Section A projects ({filtered.length - 9} more)
                <ChevronDown className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      )}
    </section>
  );
}
