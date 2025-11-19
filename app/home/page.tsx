// app/home/page.tsx – NUMA Home (MVP)

export default function NumaHomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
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
                Your anchor &amp; daily space
              </span>
            </div>
          </div>
        </div>
      </header>

      <section className="flex-1">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:py-10 space-y-10">

          {/* Daily Anchor */}
          <div className="rounded-3xl border border-emerald-500/40 bg-emerald-500/10 p-6 shadow-[0_0_80px_-40px_rgba(16,185,129,0.9)]">
            <p className="text-[11px] text-emerald-200 mb-1">Today&apos;s anchor</p>
            <h1 className="text-lg sm:text-xl font-semibold text-emerald-100 mb-2">
              Take 60 seconds today to sit still and notice your breath.
            </h1>
            <p className="text-[12px] text-emerald-100/80">
              That&apos;s enough. You&apos;re not behind. You&apos;re rebuilding.
            </p>
          </div>

          {/* Mood Reset Button */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <p className="text-[11px] text-slate-400 mb-2">Feeling overwhelmed?</p>
            <a
              href="/reset"
              className="inline-block rounded-xl px-4 py-2 text-sm font-medium bg-cyan-400 text-slate-950 hover:bg-cyan-300 transition"
            >
              Open Mood Reset
            </a>
          </div>

          {/* Quiet Feed */}
          <div className="space-y-4">
            <p className="text-[11px] text-slate-500">Quiet Feed</p>

            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-sm text-slate-300">
              You made it today. That matters.
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-sm text-slate-300">
              Doing one thing gently is more powerful than trying ten things and quitting.
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-sm text-slate-300">
              Remember: you are not the person your old environment forced you to be.
            </div>
          </div>

          {/* Check In */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-6 space-y-4">
            <p className="text-[11px] text-slate-400">How do you feel right now?</p>
            <div className="flex gap-3">
              {["Low", "Okay", "Hopeful", "Growing"].map((emotion) => (
                <button
                  key={emotion}
                  className="rounded-xl px-3 py-2 text-xs border border-slate-700 bg-slate-900 hover:border-emerald-400 transition"
                >
                  {emotion}
                </button>
              ))}
            </div>
          </div>

          {/* Future Rooms */}
          <div className="rounded-2xl border border-slate-900 bg-slate-950/80 p-4">
            <p className="text-[11px] text-slate-500">
              NUMA Rooms coming soon — anonymous support circles.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
