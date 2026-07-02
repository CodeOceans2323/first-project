const STEPS = [
  { label: 'Learn', labelFa: 'یادگیری', icon: '📚' },
  { label: 'Build', labelFa: 'ساخت', icon: '🔨' },
  { label: 'Push', labelFa: 'انتشار', icon: '🚀' },
  { label: 'Share', labelFa: 'اشتراک', icon: '🌊' },
]

export default function Roadmap() {
  return (
    <section className="px-4 py-16 sm:px-6" aria-labelledby="roadmap-heading">
      <h2 id="roadmap-heading" className="mb-12 text-center text-2xl font-bold text-white sm:text-3xl">
        مسیر یادگیری
      </h2>

      {/* Desktop horizontal */}
      <div className="mx-auto hidden max-w-3xl items-center justify-between md:flex pr-28">
        {STEPS.map((step, i) => (
          <div key={step.label} className="flex flex-1 items-center">
            <div className="flex flex-col items-center gap-2">
              <div
                className="animate-pulse-step flex h-14 w-14 items-center justify-center rounded-full border border-cyan-400/30 bg-white/5 text-xl backdrop-blur-sm"
                style={{ animationDelay: `${i * 0.6}s` }}
              >
                {step.icon}
              </div>
              <span className="text-sm font-semibold text-cyan-300">{step.label}</span>
              <span className="text-xs text-slate-500">{step.labelFa}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div className="mx-2 h-px flex-1 bg-linear-to-r from-cyan-400/40 to-blue-500/20" />
            )}
          </div>
        ))}
      </div>

      {/* Mobile vertical */}
      <div className="mx-auto flex max-w-xs flex-col gap-0 md:hidden">
        {STEPS.map((step, i) => (
          <div key={step.label} className="flex items-start gap-4">
            <div className="flex flex-col items-center">
              <div
                className="animate-pulse-step flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/30 bg-white/5 text-lg backdrop-blur-sm"
                style={{ animationDelay: `${i * 0.6}s` }}
              >
                {step.icon}
              </div>
              {i < STEPS.length - 1 && (
                <div className="my-1 h-10 w-px bg-linear-to-b from-cyan-400/40 to-blue-500/20" />
              )}
            </div>
            <div className="pt-2">
              <p className="font-semibold text-cyan-300">{step.label}</p>
              <p className="text-sm text-slate-500">{step.labelFa}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
