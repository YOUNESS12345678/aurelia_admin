"use client";

import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mount-triggered entrance animation, preserved from the original design
    setLoaded(true);
  }, []);

  return (
    <section id="hero" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/3762400/pexels-photo-3762400.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=2000"
          alt="Beautiful confident smile"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-deep-charcoal/80 via-deep-charcoal/50 to-deep-charcoal/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/60 via-transparent to-deep-charcoal/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          {/* Overline */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <span className="inline-block mb-6 text-gold-light font-sans text-sm tracking-[0.3em] uppercase">
              Premium Dental Studio
            </span>
          </div>

          {/* Headline */}
          <h1
            className={`font-serif text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-6 transition-all duration-1000 delay-500 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Your Smile,{' '}
            <span className="italic text-gold-light">Reimagined</span>
          </h1>

          {/* Subheadline */}
          <p
            className={`font-sans text-lg md:text-xl text-white/75 leading-relaxed mb-10 max-w-lg transition-all duration-1000 delay-700 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Where artistry meets science. Experience dentistry redefined in a
            serene, boutique environment designed around your comfort.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-1000 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-gold px-8 py-4 text-deep-charcoal font-sans font-semibold text-sm tracking-wide hover:bg-gold-light transition-all duration-300 hover:shadow-lg hover:shadow-gold/20"
            >
              Book a Consultation
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-4 text-white font-sans font-medium text-sm tracking-wide hover:bg-white/10 transition-all duration-300"
            >
              Explore Our Services
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-[1500ms] ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <a href="#about" className="flex flex-col items-center gap-2 text-white/50 hover:text-white/80 transition-colors">
          <span className="text-xs font-sans tracking-widest uppercase">Discover</span>
          <ChevronDown size={20} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}
