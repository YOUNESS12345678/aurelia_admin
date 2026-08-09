"use client";

import { useState, useEffect, useCallback } from 'react';
import { useScrollAnimation } from '@/lib/useScrollAnimation';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface Testimonial {
  name: string;
  treatment: string;
  quote: string;
  rating: number;
  initials: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'Alexandra M.',
    treatment: 'Porcelain Veneers',
    quote:
      "Walking into Aurélia feels like entering a luxury spa, not a dental office. Dr. Laurent took the time to understand exactly what I wanted, and the result exceeded my wildest expectations. I can't stop smiling.",
    rating: 5,
    initials: 'AM',
  },
  {
    name: 'Jonathan H.',
    treatment: 'Dental Implants',
    quote:
      'After years of avoiding dentists, I found a place that actually made me feel at ease. The sedation options were a game-changer, and my implants look and feel completely natural. Truly life-changing.',
    rating: 5,
    initials: 'JH',
  },
  {
    name: 'Catherine L.',
    treatment: 'Complete Smile Makeover',
    quote:
      "The attention to detail is extraordinary. From the initial digital design to the final result, every step was thoughtful and meticulous. My colleagues keep asking what's different — it's that natural.",
    rating: 5,
    initials: 'CL',
  },
  {
    name: 'Robert K.',
    treatment: 'Invisalign',
    quote:
      "As someone who travels frequently for business, the convenience of Invisalign combined with Aurélia's flexible scheduling has been perfect. Dr. Park's expertise made the entire process seamless.",
    rating: 5,
    initials: 'RK',
  },
  {
    name: 'Sarah W.',
    treatment: 'Teeth Whitening',
    quote:
      'I was nervous about sensitivity, but the team made sure I was completely comfortable throughout. Eight shades brighter in one visit — I walked out absolutely glowing. The refreshments were a lovely touch!',
    rating: 5,
    initials: 'SW',
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation(0.2);
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation(0.1);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, next]);

  const handleManualNav = (fn: () => void) => {
    setIsAutoPlaying(false);
    fn();
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const t = testimonials[active];

  return (
    <section id="testimonials" className="bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-800 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="font-sans text-sm tracking-[0.2em] uppercase text-emerald-lighter mb-4 block">
            Patient Stories
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl text-charcoal mb-5">
            Words That <span className="italic">Mean Everything</span>
          </h2>
        </div>

        {/* Testimonial Carousel */}
        <div
          ref={contentRef}
          className={`max-w-4xl mx-auto transition-all duration-800 ${
            contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="relative bg-white rounded-3xl p-8 md:p-12 lg:p-16 shadow-sm">
            {/* Quote Icon */}
            <div className="absolute top-8 right-8 md:top-12 md:right-12 text-sand/60">
              <Quote size={48} />
            </div>

            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} size={18} className="fill-gold text-gold" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="font-serif text-xl md:text-2xl lg:text-[1.7rem] text-charcoal leading-relaxed mb-8 relative z-10">
              &ldquo;{t.quote}&rdquo;
            </blockquote>

            {/* Author */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-emerald/10 flex items-center justify-center">
                <span className="font-sans text-sm font-semibold text-emerald">{t.initials}</span>
              </div>
              <div>
                <div className="font-sans font-semibold text-charcoal">{t.name}</div>
                <div className="font-sans text-sm text-stone">{t.treatment}</div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-10 pt-8 border-t border-sand/30">
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setActive(i);
                      setTimeout(() => setIsAutoPlaying(true), 10000);
                    }}
                    className={`h-2 rounded-full transition-all duration-500 ${
                      i === active ? 'w-8 bg-emerald' : 'w-2 bg-sand hover:bg-warm-gray'
                    }`}
                    aria-label={`View testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => handleManualNav(prev)}
                  className="w-10 h-10 rounded-full border border-sand flex items-center justify-center text-stone hover:text-charcoal hover:border-charcoal transition-colors"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => handleManualNav(next)}
                  className="w-10 h-10 rounded-full border border-sand flex items-center justify-center text-stone hover:text-charcoal hover:border-charcoal transition-colors"
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
