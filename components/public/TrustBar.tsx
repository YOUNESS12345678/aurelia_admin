"use client";

import { useScrollAnimation } from '@/lib/useScrollAnimation';

const trustItems = [
  { name: 'ADA', label: 'American Dental Association' },
  { name: 'AACD', label: 'American Academy of Cosmetic Dentistry' },
  { name: 'AAID', label: 'American Academy of Implant Dentistry' },
  { name: 'Invisalign', label: 'Invisalign Diamond Provider' },
  { name: 'Forbes', label: 'Forbes Health — Top Provider 2025' },
];

export default function TrustBar() {
  const { ref, isVisible } = useScrollAnimation(0.3);

  return (
    <section ref={ref} className="bg-cream/60 border-y border-sand/40">
      <div className="mx-auto max-w-7xl px-6 py-6 lg:px-8">
        <div
          className={`flex flex-wrap items-center justify-center gap-8 md:gap-14 ${
            isVisible ? 'animate-fade-in' : 'opacity-0'
          }`}
        >
          {trustItems.map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-2 text-stone/70 hover:text-stone transition-colors duration-300"
              title={item.label}
            >
              <div className="w-8 h-8 rounded-full bg-sand/50 flex items-center justify-center">
                <span className="text-xs font-semibold font-sans text-stone">
                  {item.name.charAt(0)}
                </span>
              </div>
              <span className="text-xs font-sans font-medium tracking-widest uppercase">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
