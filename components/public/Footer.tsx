"use client";

import { ArrowUpRight, MapPin, Sparkles } from 'lucide-react';

// EDIT ME: keep in sync with Navbar.tsx / PortfolioCredit.tsx
const YOUR_NAME = 'Younes Rafyq';
const CONTACT_LINK = 'https://wa.me/212631421532';

const footerLinks = {
  services: [
    'Cosmetic Dentistry',
    'Porcelain Veneers',
    'Dental Implants',
    'Invisalign',
    'Teeth Whitening',
    'General Care',
  ],
  company: ['About Us', 'Our Team', 'Technology', 'Testimonials', 'Careers'],
  legal: ['Privacy Policy', 'Terms of Service', 'Accessibility', 'Cookie Policy'],
};

export default function Footer() {
  return (
    <footer className="bg-deep-charcoal text-white">
      {/* CTA Banner */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-3xl lg:text-4xl text-white mb-2">
                Ready to <span className="italic text-gold-light">Transform</span> Your Smile?
              </h3>
              <p className="font-sans text-white/50 text-sm">
                Book your complimentary consultation today and take the first step.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-deep-charcoal font-sans font-semibold text-sm tracking-wide hover:bg-gold-light transition-all duration-300 flex-shrink-0"
            >
              Book Now
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gold">
                <circle cx="16" cy="16" r="15" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M10 12C10 12 12 10 16 10C20 10 22 12 22 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M10 16C10 16 12 20 16 20C20 20 22 16 22 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span className="font-serif text-lg font-semibold tracking-wide">Aurélia</span>
            </div>
            <p className="font-sans text-white/40 text-sm leading-relaxed max-w-sm mb-6">
              Premium cosmetic and restorative dentistry in a serene, boutique
              environment. Where artistry meets science.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-white/40 transition-colors"
                aria-label="Instagram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="m16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-white/40 transition-colors"
                aria-label="Facebook"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-white/60 mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link}>
                  <a href="#services" className="font-sans text-sm text-white/40 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-white/60 mb-6">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link}>
                  <a href="#" className="font-sans text-sm text-white/40 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-white/60 mb-6">
              Legal
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link}>
                  <a href="#" className="font-sans text-sm text-white/40 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Portfolio Disclaimer */}
      <div className="border-t border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-center">
            <Sparkles size={13} className="text-gold flex-shrink-0" />
            <p className="font-sans text-xs text-white/40">
              This is a concept project created to showcase web design &amp; development work — not a real business.{' '}
              <a href={CONTACT_LINK} className="text-gold hover:text-gold-light underline underline-offset-2 transition-colors">
                Contact {YOUR_NAME}
              </a>{' '}
              to build something like this for you.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-sans text-xs text-white/30">
              © {new Date().getFullYear()} Aurélia Dental Studio (concept). Portfolio piece by {YOUR_NAME}.
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-xs text-white/30">
              <a
                href="https://www.google.com/maps/place/880+5th+Ave,+New+York,+NY+10065"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-gold transition-colors"
              >
                <MapPin size={12} />
                880 Fifth Avenue, Suite 12A, New York, NY 10065
              </a>
              <span>·</span>
              <a href="tel:+12125550180" className="hover:text-gold transition-colors">
                +1 (212) 555-0180
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
