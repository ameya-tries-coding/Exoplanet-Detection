import React, { useEffect, useRef } from 'react'

const STATS = [
  { value: '99.4%', label: 'Detection Accuracy' },
  { value: '2.7B', label: 'Light Curves Trained' },
  { value: '< 3s', label: 'Analysis Time' },
  { value: '4,100+', label: 'Confirmed Exoplanets' },
]

function StarField({ count = 80 }) {
  const stars = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    opacity: Math.random() * 0.6 + 0.1,
    delay: Math.random() * 4,
    duration: Math.random() * 3 + 2,
  }))

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            background: star.size > 2 ? '#4FACFE' : '#E8F0FF',
            opacity: star.opacity,
            animation: `pulseGlow ${star.duration}s ease-in-out ${star.delay}s infinite`,
          }}
        />
      ))}
    </div>
  )
}

function OrbitRing({ size, duration, color, delay = 0 }) {
  return (
    <div
      className="absolute rounded-full border"
      style={{
        width: size,
        height: size,
        borderColor: color,
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        animation: `spin ${duration}s linear ${delay}s infinite`,
      }}
    >
      {/* Orbit dot */}
      <div
        className="absolute w-2 h-2 rounded-full"
        style={{
          background: color,
          top: '-4px',
          left: '50%',
          transform: 'translateX(-50%)',
          boxShadow: `0 0 8px ${color}, 0 0 20px ${color}`,
        }}
      />
    </div>
  )
}

export default function Hero() {
  const canvasRef = useRef(null)

  useEffect(() => {
    // Subtle light curve animation in canvas
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let frame = 0

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      const { width, height } = canvas
      ctx.clearRect(0, 0, width, height)

      // Draw light curve
      ctx.beginPath()
      const points = []
      for (let x = 0; x <= width; x += 2) {
        const t = (x / width) * Math.PI * 4 + frame * 0.008
        let y = height / 2

        // Normal stellar flux
        y -= Math.sin(t * 0.3) * 8

        // Transit dip
        const transitPos = ((frame * 0.008) % (Math.PI * 4)) / (Math.PI * 4)
        const transitX = transitPos * width
        const dist = Math.abs(x - transitX)
        if (dist < 80) {
          const dip = Math.cos((dist / 80) * Math.PI * 0.5)
          y += dip * 35
        }

        // Noise
        y += (Math.random() - 0.5) * 2

        points.push({ x, y })
      }

      // Glow effect
      const gradient = ctx.createLinearGradient(0, 0, width, 0)
      gradient.addColorStop(0, 'rgba(79,172,254,0)')
      gradient.addColorStop(0.3, 'rgba(79,172,254,0.8)')
      gradient.addColorStop(0.7, 'rgba(167,139,250,0.8)')
      gradient.addColorStop(1, 'rgba(167,139,250,0)')

      ctx.strokeStyle = gradient
      ctx.lineWidth = 2
      ctx.shadowBlur = 12
      ctx.shadowColor = '#4FACFE'

      ctx.moveTo(points[0].x, points[0].y)
      for (let i = 1; i < points.length - 1; i++) {
        const xc = (points[i].x + points[i + 1].x) / 2
        const yc = (points[i].y + points[i + 1].y) / 2
        ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc)
      }
      ctx.stroke()

      frame++
      requestAnimationFrame(draw)
    }

    const animId = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 px-6 overflow-hidden">
      <StarField count={100} />

      {/* Hero content */}
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div className="space-y-8">
            {/* Status badge */}
            <div
              className="animate-fade-up inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass"
              style={{ animationDelay: '0s' }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-aurora animate-pulse" />
              <span className="mono text-xs text-aurora tracking-[0.2em] uppercase">
                AI Model v2.4 — Active
              </span>
            </div>

            {/* Headline */}
            <div
              className="animate-fade-up space-y-2"
              style={{ animationDelay: '0.15s' }}
            >
              <h1 className="font-syne font-extrabold text-5xl md:text-6xl xl:text-7xl leading-[0.95] tracking-tight text-star">
                Detect
                <br />
                <span className="font-serif italic font-normal text-gradient">
                  Exoplanets
                </span>
                <br />
                from Light.
              </h1>
            </div>

            {/* Description */}
            <p
              className="animate-fade-up text-star/50 text-lg leading-relaxed max-w-md font-light"
              style={{ animationDelay: '0.3s' }}
            >
              Upload Kepler or TESS photometry data. Our neural network
              identifies planetary transit signatures in seconds — with
              NASA-grade precision.
            </p>

            {/* CTAs */}
            <div
              className="animate-fade-up flex flex-wrap items-center gap-4"
              style={{ animationDelay: '0.45s' }}
            >
              <a
                href="#analyze"
                className="btn-primary px-8 py-3.5 rounded-full font-syne font-semibold text-white text-sm tracking-wide"
              >
                <span>Start Analyzing →</span>
              </a>
              <a
                href="#"
                className="flex items-center gap-2 px-8 py-3.5 rounded-full border border-white/10 hover:border-white/20 font-syne font-medium text-star/60 hover:text-star text-sm transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Watch Demo
              </a>
            </div>

            {/* Stats row */}
            <div
              className="animate-fade-up grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 border-t border-white/5"
              style={{ animationDelay: '0.6s' }}
            >
              {STATS.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <div className="font-syne font-bold text-xl text-gradient-blue">
                    {stat.value}
                  </div>
                  <div className="mono text-[10px] text-star/35 tracking-wider uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual */}
          <div
            className="animate-fade-up relative flex items-center justify-center"
            style={{ animationDelay: '0.3s' }}
          >
            {/* Main orb */}
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              {/* Outer glow rings */}
              <div
                className="absolute inset-[-40px] rounded-full border border-pulse/10 animate-spin"
                style={{ animationDuration: '20s' }}
              />
              <div
                className="absolute inset-[-70px] rounded-full border border-glow/8"
                style={{ animation: 'spin 35s linear reverse infinite' }}
              />
              <div
                className="absolute inset-[-100px] rounded-full border border-flare/5"
                style={{ animation: 'spin 50s linear infinite' }}
              />

              {/* Planet body */}
              <div
                className="absolute inset-0 rounded-full animate-float"
                style={{
                  background:
                    'radial-gradient(circle at 35% 35%, #1a3a6e 0%, #0a1628 40%, #050a14 80%)',
                  boxShadow:
                    '0 0 60px rgba(79,172,254,0.2), 0 0 120px rgba(79,172,254,0.05), inset -20px -20px 40px rgba(0,0,0,0.8)',
                }}
              >
                {/* Atmosphere rim */}
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      'radial-gradient(ellipse at 20% 50%, rgba(79,172,254,0.15) 0%, transparent 60%)',
                  }}
                />
                {/* Surface detail rings */}
                <div
                  className="absolute inset-[20%] rounded-full border border-white/5"
                  style={{ transform: 'rotate(-25deg)' }}
                />
                <div
                  className="absolute inset-[35%] rounded-full border border-white/5"
                  style={{ transform: 'rotate(-25deg)' }}
                />
              </div>

              {/* Star (host) */}
              <div
                className="absolute w-8 h-8 rounded-full"
                style={{
                  top: '-60px',
                  right: '-20px',
                  background: 'radial-gradient(circle, #FFF7E0 0%, #FFD580 40%, #FF8C42 100%)',
                  boxShadow: '0 0 20px rgba(255,200,80,0.6), 0 0 60px rgba(255,200,80,0.2)',
                }}
              />

              {/* Orbital path */}
              <div
                className="absolute rounded-full border border-dashed border-pulse/10"
                style={{
                  width: '110%',
                  height: '110%',
                  top: '-5%',
                  left: '-5%',
                  transform: 'rotate(-20deg)',
                }}
              />
            </div>

            {/* Floating data tags */}
            <div
              className="absolute top-4 right-0 glass px-3 py-2 rounded-xl animate-float"
              style={{ animationDelay: '1s' }}
            >
              <div className="mono text-[10px] text-pulse/70 tracking-wider">STELLAR FLUX</div>
              <div className="font-syne font-bold text-sm text-star">0.9987</div>
            </div>
            <div
              className="absolute bottom-12 left-0 glass px-3 py-2 rounded-xl animate-float"
              style={{ animationDelay: '2s' }}
            >
              <div className="mono text-[10px] text-glow/70 tracking-wider">TRANSIT DEPTH</div>
              <div className="font-syne font-bold text-sm text-star">0.013%</div>
            </div>
            <div
              className="absolute bottom-[-20px] right-8 glass px-3 py-2 rounded-xl animate-float"
              style={{ animationDelay: '0.5s' }}
            >
              <div className="mono text-[10px] text-flare/70 tracking-wider">PERIOD</div>
              <div className="font-syne font-bold text-sm text-star">3.82d</div>
            </div>
          </div>
        </div>

        {/* Live light curve strip */}
        <div
          className="animate-fade-up mt-20 glass rounded-2xl p-6 space-y-3"
          style={{ animationDelay: '0.7s' }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-aurora animate-pulse" />
              <span className="mono text-[11px] text-star/40 tracking-widest uppercase">
                Live Preview — Kepler-452b Light Curve
              </span>
            </div>
            <span className="mono text-[11px] text-pulse/50 tracking-wider">
              Q2–Q16 · 1470 DAYS
            </span>
          </div>
          <canvas
            ref={canvasRef}
            className="w-full h-20 opacity-80"
            style={{ display: 'block' }}
          />
        </div>
      </div>
    </section>
  )
}
