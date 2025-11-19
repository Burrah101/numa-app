"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "numa_journal_entry";

const prompts = [
  "What feels heavy right now?",
  "If you could say anything without consequence, what would you say?",
  "What are you proud of yourself for surviving?",
  "What is one thing you wish your younger self knew?",
  "What do you want your future self to remember about today?",
];

export default function NumaJournalPage() {
  const [text, setText] = useState("");
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const [prompt, setPrompt] = useState<string>("");

  // Load saved text on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) setText(stored);

    // pick a random prompt
    setPrompt(prompts[Math.floor(Math.random() * prompts.length)]);
  }, []);

  // Auto-save on change
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, text);
    if (text.trim().length > 0) {
      setSavedAt(new Date());
    }
  }, [text]);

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
                Journal • Private &amp; offline
              </span>
            </div>
          </div>
          <a
            href="/home"
            className="text-[11px] text-slate-400 hover:text-slate-200"
          >
            ← Back to NUMA Home
          </a>
        </div>
      </header>

      {/* Content */}
      <section className="flex-1">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:py-10 lg:py-14 space-y-6">
          <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 sm:p-8 space-y-4 shadow-[0_0_80px_-50px_rgba(16,185,129,0.8)]">
            <div className="flex justify-between items-start gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-semibold tracking-tight mb-1">
                  Your NUMA Journal
                </h1>
                <p className="text-sm text-slate-300">
                  This is just for you. Not for likes, not for performance, not
                  for anyone else&apos;s eyes. Just a place to put what&apos;s
                  inside your head somewhere safe.
                </p>
              </div>
              <div className="text-[11px] text-slate-400 text-right">
                <p>Saved locally only.</p>
                <p>No cloud. No account. No one else.</p>
              </div>
            </div>

            {prompt && (
              <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-3">
                <p className="text-[11px] text-slate-400 mb-1">
                  Today&apos;s prompt
                </p>
                <p className="text-xs text-slate-100">{prompt}</p>
              </div>
            )}

            <div className="mt-4">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="You can start with the prompt above, or ignore it and just write. Nobody will read this but you."
                className="w-full min-h-[260px] sm:min-h-[320px] rounded-2xl bg-slate-950/80 border border-slate-800 px-4 py-3 text-sm text-slate-100 outline-none focus:border-emerald-400 resize-vertical"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setText("")}
                className="rounded-xl px-3 py-2 text-[11px] font-medium border border-slate-700 text-slate-300 hover:border-rose-400 hover:text-rose-200 transition"
              >
                Clear this page
              </button>

              <div className="text-[11px] text-slate-400 text-right">
                {savedAt ? (
                  <>
                    <p>Auto-saved.</p>
                    <p>
                      Last saved at{" "}
                      {savedAt.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                      .
                    </p>
                  </>
                ) : (
                  <p>Your words auto-save as you type.</p>
                )}
              </div>
            </div>
          </div>

          <div className="text-[11px] text-slate-500">
            NUMA Tip: You don&apos;t have to be poetic or smart here. You can
            even just type, &quot;I don&apos;t know what to write.&quot; The
            point is to let some of the pressure leave your head.
          </div>
        </div>
      </section>
    </main>
  );
}
