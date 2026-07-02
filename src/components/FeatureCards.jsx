import { useCallback } from 'react'

const FEATURES = [
  {
    title: 'آموزش Git و GitHub',
    description: 'یاد بگیر چطور پروژه‌ات رو مدیریت کنی، کامیت بزنی و روی GitHub منتشر کنی.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
        <circle cx="6" cy="6" r="2.5" />
        <circle cx="6" cy="18" r="2.5" />
        <circle cx="18" cy="12" r="2.5" />
        <path d="M6 8.5v7M8.5 6h5a4.5 4.5 0 014.5 4.5v1.5" />
      </svg>
    ),
  },
  {
    title: 'پروژه‌های واقعی',
    description: 'با ساخت پروژه‌های عملی، مهارت‌هات رو از تئوری به عمل تبدیل کن.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
  },
  {
    title: 'نکات Frontend',
    description: 'از HTML و CSS تا React و Tailwind — همه چیز برای ساخت رابط کاربری مدرن.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    title: 'ابزارهای AI برای برنامه‌نویس‌ها',
    description: 'با هوش مصنوعی سریع‌تر کد بزن، دیباگ کن و ایده‌هات رو به واقعیت تبدیل کن.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
        <path d="M12 2a4 4 0 014 4v1h1a3 3 0 013 3v1a3 3 0 01-3 3h-1v1a4 4 0 01-8 0v-1H7a3 3 0 01-3-3v-1a3 3 0 013-3h1V6a4 4 0 014-4z" />
        <circle cx="9" cy="10" r="1" fill="currentColor" />
        <circle cx="15" cy="10" r="1" fill="currentColor" />
        <path d="M10 14h4" />
      </svg>
    ),
  },
]

function FeatureCard({ feature }) {
  const handleMove = useCallback((e) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const rotateX = ((y - rect.height / 2) / rect.height) * -8
    const rotateY = ((x - rect.width / 2) / rect.width) * 8
    card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
  }, [])

  const handleLeave = useCallback((e) => {
    e.currentTarget.style.transform = 'perspective(600px) rotateX(0) rotateY(0)'
  }, [])

  return (
    <article
      className="glass-card group rounded-2xl border border-cyan-300/20 bg-white/5 p-6 backdrop-blur-xl"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="mb-4 inline-flex rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-3 text-cyan-400 transition-colors group-hover:border-cyan-400/40 group-hover:text-cyan-300">
        {feature.icon}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-white">{feature.title}</h3>
      <p className="text-sm leading-relaxed text-slate-400">{feature.description}</p>
    </article>
  )
}

export default function FeatureCards() {
  return (
    <section className="px-4 py-16 sm:px-6" aria-labelledby="features-heading">
      <h2 id="features-heading" className="mb-10 text-center text-2xl font-bold text-white sm:text-3xl">
        چرا <span className="text-gradient">CodeOceans</span>؟
      </h2>
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2">
        {FEATURES.map((f) => (
          <FeatureCard key={f.title} feature={f} />
        ))}
      </div>
    </section>
  )
}
