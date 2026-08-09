"use client";

import { useState, useEffect } from 'react';
import { Menu, X, Phone, Sparkles, ArrowUpRight } from 'lucide-react';

// ─────────────────────────────────────────────────────────────
// EDIT ME: swap in your own name/studio and contact link.
// ─────────────────────────────────────────────────────────────
const YOUR_NAME = 'Younes Rafyq';
const CONTACT_LINK = 'https://wa.me/212631421532';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Results', href: '#gallery' },
  { label: 'Team', href: '#team' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
  { label: 'Location', href: '#location' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-ivory/95 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.05)]'
            : 'bg-transparent'
        }`}
      >
        {/* Portfolio Preview strip */}
        {!bannerDismissed && (
          <div className="bg-deep-charcoal text-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gold/15 flex items-center justify-center">
                    <Sparkles size={12} className="text-gold" />
                  </span>
                  <p className="font-sans text-[11px] sm:text-xs text-white/80 truncate">
                    <span className="font-semibold text-white">Portfolio Preview</span>
                    <span className="hidden sm:inline text-white/50">
                      {' '}— a concept site by {YOUR_NAME}, built to demonstrate design &amp; development quality.
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <a
                    href={CONTACT_LINK}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3.5 py-1.5 text-deep-charcoal font-sans font-semibold text-[11px] sm:text-xs tracking-wide hover:bg-gold-light transition-colors whitespace-nowrap"
                  >
                    Get a site like this
                    <ArrowUpRight size={12} />
                  </a>
                  <button
                    onClick={() => setBannerDismissed(true)}
                    aria-label="Dismiss banner"
                    className="w-6 h-6 rounded-full flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-colors flex-shrink-0"
                  >
                    <X size={13} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 group">
              <div className={`transition-colors duration-500 ${scrolled ? 'text-emerald' : 'text-white'}`}>
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="16" cy="16" r="15" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M10 12C10 12 12 10 16 10C20 10 22 12 22 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M10 16C10 16 12 20 16 20C20 20 22 16 22 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <span
                className={`font-serif text-xl font-semibold tracking-wide transition-colors duration-500 ${
                  scrolled ? 'text-charcoal' : 'text-white'
                }`}
              >
                Aurélia
              </span>
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-sans font-medium tracking-wide transition-colors duration-300 hover:opacity-70 ${
                    scrolled ? 'text-charcoal' : 'text-white/90'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-300 ${
                  scrolled
                    ? 'bg-emerald text-white hover:bg-emerald-light'
                    : 'bg-white/15 text-white backdrop-blur-sm border border-white/20 hover:bg-white/25'
                }`}
              >
                Book a Consultation
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 transition-colors ${scrolled ? 'text-charcoal' : 'text-white'}`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-ivory transition-all duration-500 lg:hidden ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-serif text-2xl text-charcoal hover:text-emerald transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald px-8 py-3 text-white font-medium"
          >
            <Phone size={16} />
            Book a Consultation
          </a>
        </div>
      </div>
    </>
  );
}
