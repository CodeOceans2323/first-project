const SNIPPETS = [
  { text: 'const learn = true;', top: '12%', left: '4%', duration: '22s', delay: '0s' },
  { text: 'git push origin main', top: '22%', right: '5%', duration: '26s', delay: '3s' },
  { text: 'npm run dev', top: '45%', left: '2%', duration: '20s', delay: '6s' },
  { text: '<CodeOceans />', top: '55%', right: '3%', duration: '24s', delay: '2s' },
  { text: 'AI + Code + Ocean', top: '70%', left: '8%', duration: '28s', delay: '8s' },
  { text: 'function ship() {}', top: '35%', right: '10%', duration: '21s', delay: '5s' },
  { text: 'export default App', top: '80%', right: '12%', duration: '25s', delay: '1s' },
]

export default function FloatingSnippets() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden="true">
      {SNIPPETS.map((s, i) => (
        <code
          key={i}
          className="animate-drift absolute hidden font-mono text-xs text-cyan-300/25 sm:block sm:text-sm"
          style={{
            top: s.top,
            left: s.left,
            right: s.right,
            animationDelay: s.delay,
            '--drift-duration': s.duration,
          }}
        >
          {s.text}
        </code>
      ))}
    </div>
  )
}
