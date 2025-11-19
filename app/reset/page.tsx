"use client";

import { useState } from "react";

export default function MoodReset() {
  const [count, setCount] = useState(0);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
      {/* Top Nav */}
      <header className="w-full border-b border-slate-900/70 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto max-w-4xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative h-8 w-8">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-emerald-400 via-cyan-300 to-sky-500 opacity-70 blur-[2px]" />
              <div className="relative h-full w-full rounded-full bg-slate-950 flex items-center justify-center border border-slate-800">
                <div className="h-3.5 w-3.5 rounded-full bg-gradient-to-tr from-emerald-400 to-cyan-300 shadow-[0_0_10px_rgba(45,212,191,0.8)] animate-pulse" />
              </div>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-semibold tracking-tight text-sm sm:text-base">
                NUMA
              </span>
              <span className="text-[11px] text-slate-400">
                Mood Reset • Breath & steady
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <section className="flex-1">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:py-14 flex flex-col items-center">

          <p className="text-xs sm:text-sm text-slate-400 mb-8 text-center">
            You’re okay. You’re safe. Let’s settle together.
          </p>

          {/* BREATH ORB */}
          <div className="relative h-64 w-64 flex items-center justify-center mb-6">
            {/* glow */}
            <div className="absolute inset-0 rounded-full bg-emerald-500/20 blur-3xl" />

            {/* breathing circle */}
            <div
              className={`absolute h-48 w-48 rounded-full border border-emerald-400/40 transition-all duration-1500 ease-in-out ${
                count % 2 === 0 ? "scale-125 opacity-80" : "scale-75 opacity-60"
              }`}
            />

            {/* center pulse */}
            <div className="relative h-28 w-28 rounded-full bg-gradient-to-tr from-emerald-400 to-cyan-300 shadow-[0_0_50px_rgba(45,212,191,0.8)] flex items-center justify-center text-slate-950 text-sm font-semibold">
              {count % 2 === 0 ? "Breathe in" : "Breathe out"}
            </div>
          </div>

          {/* TAP BUTTON */}
          <button
            onClick={() => setCount(count + 1)}
            className="rounded-xl px-4 py-2 text-sm font-medium bg-slate-900 border border-slate-700 text-slate-100 hover:border-emerald-400 transition"
          >
            Tap each time you breathe
          </button>

          <p className="mt-3 text-[11px] text-slate-400">
            You’ve taken {count} breath{count === 1 ? "" : "s"} with NUMA.
          </p>

          {/* Back */}
          <div className="mt-10">
            <a
              href="/home"
              className="text-[11px] text-slate-400 hover:text-slate-200"
            >
              ← Back to NUMA Home
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
