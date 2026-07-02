import { useCallback, useEffect, useState } from 'react'

export function useMouseParallax(intensity = 1) {
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handleMove = useCallback(
    (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * intensity
      const y = (e.clientY / window.innerHeight - 0.5) * intensity
      setOffset({ x, y })
    },
    [intensity],
  )

  useEffect(() => {
    window.addEventListener('mousemove', handleMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMove)
  }, [handleMove])

  const style = (factor = 1) => ({
    transform: `translate(${offset.x * factor * 20}px, ${offset.y * factor * 20}px)`,
    transition: 'transform 0.15s ease-out',
  })

  return { offset, style }
}
