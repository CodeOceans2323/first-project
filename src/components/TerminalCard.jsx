import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

const COMMANDS = [
  'git init',
  'git add .',
  'git commit -m "first commit"',
  'git branch -M main',
  'git remote add origin git@github.com:codeoceans/demo.git',
  'git push -u origin main',
]

const SUCCESS_MSG = 'Project pushed successfully 🚀'

export default function TerminalCard({ parallaxStyle }) {
  const reduced = useReducedMotion()
  const [lines, setLines] = useState([])
  const [currentLine, setCurrentLine] = useState('')
  const [cmdIndex, setCmdIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [done, setDone] = useState(false)
  const [showCursor, setShowCursor] = useState(true)
  const bodyRef = useRef(null)

  useEffect(() => {
    if (reduced) {
      setLines(COMMANDS)
      setDone(true)
      setShowCursor(false)
      return
    }

    const cmd = COMMANDS[cmdIndex]
    if (!cmd) {
      const timer = setTimeout(() => setDone(true), 600)
      return () => clearTimeout(timer)
    }

    const timer = setTimeout(() => {
      if (charIndex < cmd.length) {
        setCurrentLine(cmd.slice(0, charIndex + 1))
        setCharIndex((c) => c + 1)
      } else {
        setLines((prev) => [...prev, cmd])
        setCurrentLine('')
        setCharIndex(0)
        setCmdIndex((i) => i + 1)
      }
    }, 45)

    return () => clearTimeout(timer)
  }, [cmdIndex, charIndex, reduced])

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [lines, currentLine, done])

  return (
    <div
      className="mx-auto w-full max-w-lg rounded-xl border border-cyan-300/20 bg-white/5 p-1 shadow-lg shadow-cyan-500/10 backdrop-blur-xl"
      style={parallaxStyle?.(0.3)}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 rounded-t-lg border-b border-cyan-300/10 bg-black/30 px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-red-500/80" />
        <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
        <span className="h-3 w-3 rounded-full bg-green-500/80" />
        <span className="mr-auto ml-2 font-mono text-xs text-cyan-300/60">terminal — bash</span>
      </div>

      {/* Body */}
      <div
        ref={bodyRef}
        className="terminal-body max-h-52 overflow-y-auto rounded-b-lg bg-black/40 px-4 py-3 font-mono text-sm leading-relaxed sm:max-h-56"
        dir="ltr"
      >
        <p className="mb-2 text-cyan-400/50">
          <span className="text-green-400">codeoceans@ocean</span>
          <span className="text-white/40">:</span>
          <span className="text-blue-400">~/demo</span>
          <span className="text-white/60">$</span>
        </p>

        {lines.map((line, i) => (
          <div key={i} className="mb-1">
            <span className="text-white/40">$ </span>
            <span className="text-cyan-100">{line}</span>
          </div>
        ))}

        {!done && (
          <div className="mb-1">
            <span className="text-white/40">$ </span>
            <span className="text-cyan-100">{currentLine}</span>
            {showCursor && <span className="animate-blink ml-0.5 inline-block h-4 w-2 bg-cyan-400 align-middle" />}
          </div>
        )}

        {done && (
          <p className="mt-3 font-semibold text-green-400">{SUCCESS_MSG}</p>
        )}
      </div>
    </div>
  )
}
