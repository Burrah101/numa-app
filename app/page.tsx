"use client";

import { useMemo, useState } from "react";

const reasons = [
  "I keep going back to something that hurts me.",
  "I feel numb or medicated and not like myself.",
  "My environment drags me back into old patterns.",
  "I feel alone and don’t know the next step.",
  "I just need a quiet place to breathe."
];

const anchors = [
  "Drink a glass of water before you react to anything heavy today.",
  "Take 60 seconds to sit still and notice your breath.",
  "Delete or mute one app / account that drags you down.",
  "Send one kind message—to yourself or someone safe.",
  "Go outside for 3 minutes, even if you just stand there.",
  "Say ‘no’ to one thing you don’t truly want to do today.",
];

const nameAdjectives = [
  "Quiet",
  "Steady",
  "Hidden",
  "Gentle",
  "Bright",
  "Calm",
  "Soft",
  "Wild",
  "Patient",
  "Brave"
];

const nameNouns = [
  "Ember",
  "River",
  "Pulse",
  "Sky",
  "Anchor",
  "Dawn",
  "Root",
  "Wave",
  "Light",
  "North"
];

function generateName(seed: number) {
  const adj = nameAdjectives[seed % nameAdjectives.length];
  const noun = nameNouns[seed % nameNouns.length];
  return `${adj} ${noun}`;
}

export default function OnboardingPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [reasonIndex, setReasonIndex] = useState<number | null>(null);
  const [breathCount, setBreathCount] = useState(0);

  const seed = useMemo(() => {
    if (reasonIndex === null) return 0;
    return reasonIndex + 7; // simple deterministic seed
  }, [reasonIndex]);

  const numaName = useMemo(() => generateName(seed), [seed]);
  const firstAnchor = useMemo(
    () => anchors[seed % anchors.length],
    [seed]
  );

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
      {/* Top */}
      <header className="w-full border-b border-slate-900/70 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto max-w-4xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative h-8 w-8">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-emerald-400 via-cyan-300 to-sky-500 opacity-80 blur-[2px]" />
              <div className="relative h-full w-full rounded-full bg-slate-950 flex items-center justify-center border border-slate-800">
                <div className="h-3.5 w-3.5 rounded-full bg-gradient-to-tr from-emerald-400 to-cyan-300 shadow-[0_0_10px_rgba(45,212,191,0.8)] animate-pulse" />
              </div>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-semibold tracking-tight text-sm sm:text-base">
                NUMA
              </span>
              <span className="text-[11px] text-slate-400">
                Onboarding • Anonymous &amp; gentle
              </span>
            </div>
          </div>
          <div className="hidden sm:block text-[11px] text-slate-400">
            No real names • No public profiles • Ever
          </div>
        </div>
      </header>

      {/* Content */}
      <section className="flex-1">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:py-10 lg:py-14">
          <div className="mb-6 flex items-center gap-2 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900 px-2.5 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Step {step} of 3
            </span>
            <span>Take your time. You&apos;re safe here.</span>
          </div>

          {/* Step 1 – Why you’re here */}
          {step === 1 && (
            <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 sm:p-8 space-y-5 shadow-[0_0_80px_-50px_rgba(16,185,129,0.8)]">
              <h1 className="text-xl sm:text-2xl font-semibold tracking-tight mb-1">
                What brings you to NUMA right now?
              </h1>
              <p className="text-sm text-slate-300 mb-4">
                There&apos;s no wrong answer. You&apos;re not being judged.
                This just helps us shape your first few anchors.
              </p>

              <div className="space-y-2">
                {reasons.map((r, idx) => (
                  <button
                    key={idx}
                    onClick={() => setReasonIndex(idx)}
                    className={`w-full text-left text-xs sm:text-sm rounded-2xl border px-3.5 py-2.5 transition ${
                      reasonIndex === idx
                        ? "border-emerald-400 bg-emerald-500/10 text-emerald-100"
                        : "border-slate-700 bg-slate-900/70 text-slate-200 hover:border-slate-500"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>

              <div className="pt-4 flex justify-between items-center">
                <p className="text-[11px] text-slate-400">
                  You can change this later. This doesn&apos;t define you.
                </p>
                <button
                  disabled={reasonIndex === null}
                  onClick={() => setStep(2)}
                  className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition ${
                    reasonIndex === null
                      ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                      : "bg-emerald-400 text-slate-950 hover:bg-emerald-300"
                  }`}
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 2 – Breath */}
          {step === 2 && (
            <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 sm:p-8 space-y-6 shadow-[0_0_80px_-50px_rgba(56,189,248,0.8)]">
              <h1 className="text-xl sm:text-2xl font-semibold tracking-tight mb-1">
                Before anything else, one small thing.
              </h1>
              <p className="text-sm text-slate-300">
                We&apos;re just going to breathe together for a moment. No big
                technique. Just you and one breath at a time.
              </p>

              <div className="flex flex-col items-center justify-center py-6">
                <div className="relative h-40 w-40 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-emerald-500/10 blur-3xl" />
                  <div className="absolute h-32 w-32 rounded-full border border-emerald-500/40 animate-pulse" />
                  <div className="relative h-20 w-20 rounded-full bg-gradient-to-tr from-emerald-400 to-cyan-300 shadow-[0_0_40px_rgba(45,212,191,0.9)] flex items-center justify-center text-slate-950 text-xs font-semibold">
                    Breathe {breathCount % 3 === 0 ? "in" : "out"}
                  </div>
                </div>
                <button
                  onClick={() => setBreathCount((c) => c + 1)}
                  className="mt-4 rounded-xl px-4 py-2 text-xs sm:text-sm font-medium bg-slate-900 border border-slate-700 text-slate-100 hover:border-emerald-400 transition"
                >
                  Tap each time you breathe
                </button>
                <p className="mt-2 text-[11px] text-slate-400">
                  You&apos;ve taken {breathCount} breath
                  {breathCount === 1 ? "" : "s"} with NUMA.
                </p>
              </div>

              <div className="pt-2 flex justify-between items-center">
                <button
                  onClick={() => setStep(1)}
                  className="text-[11px] text-slate-400 hover:text-slate-200"
                >
                  ← Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="rounded-xl px-4 py-2 text-xs sm:text-sm font-medium bg-emerald-400 text-slate-950 hover:bg-emerald-300 transition"
                >
                  I&apos;m ready to continue
                </button>
              </div>
            </div>
          )}

          {/* Step 3 – NUMA name + first anchor */}
          {step === 3 && (
            <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 sm:p-8 space-y-6 shadow-[0_0_90px_-60px_rgba(16,185,129,1)]">
              <h1 className="text-xl sm:text-2xl font-semibold tracking-tight mb-1">
                Welcome to NUMA.
              </h1>
              <p className="text-sm text-slate-300 mb-3">
                This is your quiet identity in here. Not a performance. Not a
                profile. Just a name that marks this chapter.
              </p>

              <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <p className="text-[11px] text-emerald-200 mb-1">
                    Your NUMA identity
                  </p>
                  <p className="text-lg font-semibold text-emerald-100">
                    {numaName}
                  </p>
                </div>
                <button
                  onClick={() =>
                    setReasonIndex(
                      reasonIndex === null ? 0 : (reasonIndex + 1) % reasons.length
                    )
                  }
                  className="self-start sm:self-auto rounded-xl px-3 py-1.5 text-[11px] font-medium border border-emerald-400/70 text-emerald-100 hover:bg-emerald-500/10 transition"
                >
                  Shuffle name
                </button>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
                <p className="text-[11px] text-slate-400">Your first anchor</p>
                <p className="text-sm text-slate-100">{firstAnchor}</p>
                <p className="text-[11px] text-slate-400 pt-1">
                  That&apos;s it for today. No pressure to fix everything. Just
                  this one action, done with honesty, is enough.
                </p>
              </div>

              <div className="pt-3 flex justify-between items-center">
                <button
                  onClick={() => setStep(2)}
                  className="text-[11px] text-slate-400 hover:text-slate-200"
                >
                  ← Back
                </button>
                <p className="text-[11px] text-slate-500 text-right">
                  Next steps (later): your NUMA home, mood resets &amp; quiet
                  rooms. For now, just try this one anchor. That&apos;s more
                  than enough.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
