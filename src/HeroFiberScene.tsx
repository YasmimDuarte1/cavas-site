import { useEffect, useRef } from 'react'

/** Animated optical-fiber strands drawn on a canvas (hero background). */
export default function HeroFiberScene() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, raf = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const STRANDS = 220
    const strands = Array.from({ length: STRANDS }, (_, i) => ({
      offset: (i / STRANDS - 0.5) * 2,
      phase: Math.random() * Math.PI * 2,
      speed: 0.25 + Math.random() * 0.5,
      hue: 205 + Math.random() * 25,
      light: 45 + Math.random() * 30,
      width: 0.3 + Math.random() * 0.9,
      dots: Array.from({ length: Math.random() < 0.6 ? 1 : 2 }, () => Math.random()),
    }))

    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const point = (s: typeof strands[0], t: number, time: number) => {
      // strands sweep from top-right, bend through the middle and fan out to the bottom-right
      const spread = 0.12 + t * 0.55
      const x = w * (0.98 - 0.42 * Math.sin(t * Math.PI * 0.95)) + s.offset * spread * w * 0.35
      const y = h * (-0.05 + t * 1.15) + Math.sin(t * 6 + s.phase + time * s.speed) * 14 * (0.3 + t)
      return [x, y]
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'
      for (const s of strands) {
        ctx.beginPath()
        for (let k = 0; k <= 60; k++) {
          const [x, y] = point(s, k / 60, time)
          k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)
        }
        ctx.strokeStyle = `hsla(${s.hue}, 95%, ${s.light}%, 0.28)`
        ctx.lineWidth = s.width
        ctx.stroke()
        for (const d of s.dots) {
          const t = (d + time * 0.04 * s.speed) % 1
          const [x, y] = point(s, t, time)
          const r = 0.5 + t * 1.6
          const g = ctx.createRadialGradient(x, y, 0, x, y, r * 4)
          g.addColorStop(0, `hsla(${s.hue - 20}, 100%, 75%, 0.75)`)
          g.addColorStop(1, 'hsla(200, 100%, 60%, 0)')
          ctx.fillStyle = g
          ctx.beginPath(); ctx.arc(x, y, r * 4, 0, Math.PI * 2); ctx.fill()
        }
      }
      ctx.globalCompositeOperation = 'source-over'
    }

    const loop = (ms: number) => { draw(ms / 1000); raf = requestAnimationFrame(loop) }
    if (reduce) draw(0); else raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])

  return <canvas ref={ref} className="hero-fibers" aria-hidden="true" />
}
