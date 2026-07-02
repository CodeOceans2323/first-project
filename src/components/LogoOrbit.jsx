import logo from "../assets/codeoceans-logo.png"
const ORBIT_ICONS = [
  {
    label: 'Code',
    angle: 0,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
        <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
      </svg>
    ),
  },
  {
    label: 'Git branch',
    angle: 60,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
        <circle cx="6" cy="6" r="2" />
        <circle cx="18" cy="18" r="2" />
        <path d="M6 8v4a4 4 0 004 4h4" />
      </svg>
    ),
  },
  {
    label: 'Terminal',
    angle: 120,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M6 10l3 3-3 3M12 16h6" />
      </svg>
    ),
  },
  {
    label: 'AI',
    angle: 180,
    icon: (
      <span className="font-mono text-[11px] font-black leading-none">AI</span>
    ),
  },
  {
    label: 'Globe',
    angle: 240,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
      </svg>
    ),
  },
  {
    label: 'Play',
    angle: 300,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M8 5v14l11-7z" />
      </svg>
    ),
  },
]

export default function LogoOrbit({ parallaxStyle }) {
  return (
    <div
      className="relative mx-auto flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72"
      style={parallaxStyle?.(0.6)}
    >
      {/* Aura */}
      <div className="absolute h-52 w-52 rounded-full bg-cyan-400/20 blur-3xl sm:h-60 sm:w-60" />
      <div className="absolute h-40 w-40 rounded-full bg-blue-500/20 blur-2xl sm:h-48 sm:w-48" />

      {/* Soft outer ring */}
      <div className="absolute h-[230px] w-[230px] rounded-full border border-cyan-300/15 shadow-[0_0_60px_rgba(34,211,238,0.12)] sm:h-[260px] sm:w-[260px]" />

      {/* Rotating orbit layer */}
      <div
        className="orbit-spin absolute inset-0"
        style={{
          '--orbit-radius': '112px',
          '--orbit-radius-sm': '126px',
          '--orbit-duration': '24s',
        }}
      >
        {ORBIT_ICONS.map((item) => (
          <div
            key={item.label}
            className="orbit-item absolute left-1/2 top-1/2"
            style={{
              '--angle': `${item.angle}deg`,
            }}
          >
            <div
              className="orbit-icon"
              title={item.label}
            >
              {item.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Logo */}
      <img
        src={logo}
        alt="CodeOceans Logo"
        className="relative z-10 h-36 w-36 animate-float object-contain drop-shadow-[0_0_35px_rgba(34,211,238,0.45)] sm:h-44 sm:w-44"
        width={176}
        height={176}
      />
    </div>
  )
}