import React from "react";
import { FIELD_NOTES } from "../data/projects";

export default function FieldNotes() {
  return (
    <section id="notes" className="border-y border-rule bg-paper-soft/55 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-6">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-terra">
              Engineering Field Notes
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Bugs I caught before calling a model done
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            First numbers lie surprisingly often. These are real trade-offs and data leaks I
            fixed while building and testing.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {FIELD_NOTES.map((note) => (
            <article
              key={note.title}
              className="rounded-2xl border border-rule bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                <span className="rounded bg-rose-50 px-2 py-0.5 text-rose-800 border border-rose-700/15">
                  {note.before}
                </span>
                <span className="text-ink-faint">→</span>
                <span className="rounded bg-emerald-50 px-2 py-0.5 text-emerald-800 border border-emerald-700/15 font-semibold">
                  {note.after}
                </span>
              </div>

              <h3 className="mt-3.5 font-serif text-xl font-semibold text-ink">{note.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{note.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
