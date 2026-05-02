import React, { useState, useEffect } from 'react'

const NAV_LINKS = [
  { label: 'Technology', href: '#' },
  { label: 'Research', href: '#' },
  { label: 'Analyze', href: '#analyze' },
  { label: 'Docs', href: '#' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass border-b border-white/5 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3 group">
          {/* Animated logo mark */}
          <div className="relative w-8 h-8">
            <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
              <circle
                cx="16"
                cy="16"
                r="14"
                stroke="url(#logoGrad)"
                strokeWidth="1.5"
                fill="none"
              />
              <circle cx="16" cy="16" r="4" fill="url(#logoGrad)" />
              <ellipse
                cx="16"
                cy="16"
                rx="14"
                ry="5"
                stroke="url(#logoGrad)"
                strokeWidth="0.8"
                fill="none"
                opacity="0.5"
              />
              <defs>
                <linearGradient id="logoGrad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#4FACFE" />
                  <stop offset="100%" stopColor="#A78BFA" />
                </linearGradient>
              </defs>
            </svg>
            {/* Glow pulse */}
            <div
              className="absolute inset-0 rounded-full animate-pulse-glow"
              style={{
                background: 'radial-gradient(circle, rgba(79,172,254,0.3) 0%, transparent 70%)',
              }}
            />
          </div>
          <span className="font-syne font-bold text-lg tracking-tight">
            <span className="text-star">Exo</span>
            <span className="text-gradient-blue">Light</span>
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="mono text-xs tracking-[0.15em] text-star/50 hover:text-pulse transition-colors duration-300 uppercase"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#"
            className="mono text-xs text-star/50 hover:text-star transition-colors duration-300 tracking-wider"
          >
            Sign in
          </a>
          <a
            href="#analyze"
            className="btn-primary px-5 py-2 rounded-full text-xs font-syne font-semibold text-white tracking-wide"
          >
            <span>Launch App</span>
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-px w-6 bg-star/60 transition-all duration-300 ${
              mobileOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`block h-px w-4 bg-star/60 transition-all duration-300 ${
              mobileOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block h-px w-6 bg-star/60 transition-all duration-300 ${
              mobileOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass border-t border-white/5 mt-0">
          <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="mono text-sm tracking-[0.15em] text-star/50 hover:text-pulse transition-colors uppercase"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#analyze"
              className="btn-primary px-5 py-3 rounded-full text-sm font-syne font-semibold text-white tracking-wide text-center"
              onClick={() => setMobileOpen(false)}
            >
              <span>Launch App</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
