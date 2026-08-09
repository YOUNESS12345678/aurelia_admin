"use client";

import { Sparkles } from 'lucide-react';

// EDIT ME: keep in sync with PortfolioBanner.tsx
const YOUR_NAME = 'Younes Rafyq';
const CONTACT_LINK = 'https://wa.me/212631421532';

export default function PortfolioCredit() {
  return (
    <a
      href={CONTACT_LINK}
      className="fixed bottom-6 left-6 z-50 hidden lg:inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur border border-sand px-4 py-2.5 shadow-lg shadow-charcoal/10 font-sans text-xs text-charcoal hover:border-gold hover:shadow-gold/20 transition-all duration-300 group"
    >
      <Sparkles size={13} className="text-gold" />
      <span className="text-stone">Designed &amp; built by</span>
      <span className="font-semibold group-hover:text-gold transition-colors">{YOUR_NAME}</span>
    </a>
  );
}
