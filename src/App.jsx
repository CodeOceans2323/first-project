import { useMouseParallax } from './hooks/useMouseParallax'
import OceanBackground from './components/OceanBackground'
import FloatingSnippets from './components/FloatingSnippets'
import LogoOrbit from './components/LogoOrbit'
import TerminalCard from './components/TerminalCard'
import FeatureCards from './components/FeatureCards'
import Roadmap from './components/Roadmap'
import Footer from './components/Footer'

const BADGES = ['Git', 'GitHub', 'Frontend','Backend' , 'Web Development']

export default function App() {
  const { style } = useMouseParallax(1)

  return (
    <div className="relative min-h-screen">
      <OceanBackground />
      <FloatingSnippets />

      <main className="relative z-10">
        {/* ── Hero ── */}
        <section
          className="flex min-h-screen flex-col items-center justify-center px-4 pt-16 pb-24 sm:px-6"
          aria-label="Hero"
        >
          <LogoOrbit parallaxStyle={style} />

          <div className="mt-8 text-center" style={style(0.4)}>
            <h1
              className="text-gradient mb-4 text-3xl leading-tight font-bold sm:text-4xl md:text-5xl"
              dir="rtl"
            >
              کد بنویس، دریاها رو فتح کن
            </h1>
            <p className="mx-auto max-w-xl text-base text-slate-300 sm:text-lg">
              CodeOceans — Learn coding through clean, visual, and practical tutorials.
            </p>
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4" style={style(0.3)}>
            <a
              href="#features-heading"
              className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition-transform hover:scale-105 hover:shadow-cyan-500/40"
            >
              شروع یادگیری
            </a>
            <a
              href="https://github.com/codeoceans"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-cyan-300/30 bg-white/5 px-7 py-3 text-sm font-semibold text-cyan-300 backdrop-blur-sm transition-all hover:border-cyan-400/50 hover:bg-white/10 hover:shadow-lg hover:shadow-cyan-500/10"
            >
              مشاهده GitHub
            </a>
          </div>

          {/* Badges */}
          <div className="mt-8 flex flex-wrap justify-center gap-2" style={style(0.2)}>
            {BADGES.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-cyan-300/15 bg-white/5 px-3 py-1 text-xs text-cyan-300/80 backdrop-blur-sm"
              >
                {badge}
              </span>
            ))}
          </div>

          {/* Terminal */}
          <div className="mt-14 w-full px-2">
            <TerminalCard parallaxStyle={style} />
          </div>
        </section>

        <FeatureCards />
        <Roadmap />
        <Footer />
      </main>
    </div>
  )
}
