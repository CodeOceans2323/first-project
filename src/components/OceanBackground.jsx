const BUBBLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${5 + (i * 5.3) % 90}%`,
  size: 3 + (i % 5) * 2,
  delay: `${(i * 1.7) % 12}s`,
  duration: `${10 + (i % 7) * 2}s`,
}))

export default function OceanBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true" dir="ltr">
      {/* Deep gradient sky */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-[#0a1628] to-[#0c1a3a]" />

      {/* Ambient glow orbs */}
      <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-cyan-500/5 blur-3xl" />
      <div className="absolute top-1/3 right-1/4 h-80 w-80 rounded-full bg-blue-600/8 blur-3xl" />

      {/* Rising bubbles */}
      {BUBBLES.map((b) => (
        <span
          key={b.id}
          className="animate-particle-rise absolute bottom-0 rounded-full bg-cyan-400/30"
          style={{
            left: b.left,
            width: b.size,
            height: b.size,
            animationDelay: b.delay,
            '--rise-duration': b.duration,
          }}
        />
      ))}

      {/* Wave layers */}
      <div className="absolute right-0 bottom-0 left-0 h-48 sm:h-64">
        <svg
          className="animate-wave absolute bottom-0 h-full w-[200%] opacity-20"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          style={{ animationDuration: '18s' }}
        >
          <path
            fill="url(#waveGrad1)"
            d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
          <defs>
            <linearGradient id="waveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
          </defs>
        </svg>

        <svg
          className="animate-wave absolute bottom-0 h-[85%] w-[200%] opacity-30"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          style={{ animationDuration: '14s', animationDirection: 'reverse' }}
        >
          <path
            fill="url(#waveGrad2)"
            d="M0,256L48,240C96,224,192,192,288,186.7C384,181,480,203,576,213.3C672,224,768,224,864,208C960,192,1056,160,1152,154.7C1248,149,1344,171,1392,181.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
          <defs>
            <linearGradient id="waveGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
          </defs>
        </svg>

        <svg
          className="animate-wave absolute bottom-0 h-[70%] w-[200%] opacity-40"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          style={{ animationDuration: '10s' }}
        >
          <path
            fill="url(#waveGrad3)"
            d="M0,288L48,272C96,256,192,224,288,213.3C384,203,480,213,576,224C672,235,768,245,864,234.7C960,224,1056,192,1152,181.3C1248,171,1344,181,1392,186.7L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
          <defs>
            <linearGradient id="waveGrad3" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.6" />
            </linearGradient>
          </defs>
        </svg>

        {/* Glowing wave crest line */}
        <div className="absolute right-0 bottom-16 left-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent blur-sm" />
        <div className="absolute right-0 bottom-8 left-0 h-24 bg-gradient-to-t from-cyan-500/10 to-transparent" />
      </div>
    </div>
  )
}
