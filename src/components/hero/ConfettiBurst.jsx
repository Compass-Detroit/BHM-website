import { useEffect, useRef } from 'react'
import PropTypes from 'prop-types'

const BHM_CONFETTI_COLORS = [
  '#ffcb05',
  '#cfae70',
  '#c1121f',
  '#1b7f3b',
  '#ffffff',
]

const PARTICLE_COUNT = 85
const DURATION_MS = 2600

function ConfettiBurst({ active }) {
  const canvasRef = useRef(null)

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (!active || prefersReducedMotion) return undefined

    const canvas = canvasRef.current
    if (!canvas) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const width = window.innerWidth
    const height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.floor(width * dpr)
    canvas.height = Math.floor(height * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const originX = width / 2
    const originY = height * 0.35

    const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
      const angle = (Math.PI * 2 * i) / PARTICLE_COUNT + Math.random() * 0.4
      const speed = 4 + Math.random() * 9
      return {
        x: originX + (Math.random() - 0.5) * 60,
        y: originY + (Math.random() - 0.5) * 30,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        size: 6 + Math.random() * 6,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        color: BHM_CONFETTI_COLORS[i % BHM_CONFETTI_COLORS.length],
        isCircle: i % 5 === 0,
      }
    })

    const startTime = performance.now()
    let rafId = null

    const render = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / DURATION_MS, 1)

      ctx.clearRect(0, 0, width, height)

      const alpha = progress > 0.7 ? 1 - (progress - 0.7) / 0.3 : 1
      ctx.globalAlpha = Math.max(0, alpha)

      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        p.vx *= 0.985
        p.vy = p.vy * 0.985 + 0.24
        p.rotation += p.vRot

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)
        ctx.fillStyle = p.color
        if (p.isCircle) {
          ctx.beginPath()
          ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6)
        }
        ctx.restore()
      }

      if (progress < 1) {
        rafId = requestAnimationFrame(render)
      } else {
        ctx.clearRect(0, 0, width, height)
      }
    }

    rafId = requestAnimationFrame(render)

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId)
      }
      ctx.clearRect(0, 0, width, height)
    }
  }, [active, prefersReducedMotion])

  if (!active || prefersReducedMotion) {
    return null
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] size-full"
    />
  )
}

ConfettiBurst.propTypes = {
  active: PropTypes.bool.isRequired,
}

export default ConfettiBurst
