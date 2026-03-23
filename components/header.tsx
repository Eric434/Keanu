'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Events', href: '#events' },
    { name: 'About', href: '#about' },
    { name: 'Films', href: '#films' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-black/95 backdrop-blur supports-[backdrop-filter]:bg-black/80 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Tesla-style logo mark + wordmark */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <svg viewBox="0 0 60 70" className="h-7 w-auto fill-white" xmlns="http://www.w3.org/2000/svg">
              <path d="M30 70 L0 8 Q15 18 30 18 Q45 18 60 8 Z" />
            </svg>
            <span className="text-white font-light tracking-[0.3em] text-sm uppercase">Keanu</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-light tracking-wider text-white/70 hover:text-white transition-colors uppercase"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href="#events"
              className="px-6 py-2 bg-white text-black rounded-sm text-sm font-medium hover:bg-white/90 transition-colors tracking-wider uppercase"
            >
              Get Tickets
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2 border-t border-white/10 pt-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-2 text-white/70 hover:text-white uppercase text-sm tracking-wider transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#events"
              className="block px-3 py-2 bg-white text-black rounded-sm text-sm font-medium hover:bg-white/90 transition-colors text-center mt-4 tracking-wider uppercase"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get Tickets
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}
