"use client";

import { useScrollAnimation } from '@/lib/useScrollAnimation';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';

export default function LocationMap() {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section
      id="location"
      ref={ref}
      className={`transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {/* Header Bar */}
      <div className="bg-emerald">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            {/* Left: Title & Address */}
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-gold">
                <MapPin size={26} />
              </div>
              <div>
                <h3 className="font-serif text-2xl lg:text-3xl text-white mb-1">
                  Find Us
                </h3>
                <p className="font-sans text-white/60 text-sm leading-relaxed">
                  880 Fifth Avenue, Suite 12A · New York, NY 10065
                </p>
              </div>
            </div>

            {/* Right: Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=880+5th+Ave,+New+York,+NY+10065"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white text-emerald px-6 py-3 font-sans font-semibold text-sm tracking-wide hover:bg-gold hover:text-deep-charcoal transition-all duration-300 shadow-lg shadow-black/10"
              >
                <Navigation size={16} />
                Get Directions
              </a>
              <a
                href="https://www.google.com/maps/place/880+5th+Ave,+New+York,+NY+10065"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 text-white border border-white/20 px-6 py-3 font-sans font-medium text-sm tracking-wide hover:bg-white/20 transition-all duration-300"
              >
                <ExternalLink size={16} />
                View on Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Map */}
      <div className="w-full h-[400px] md:h-[500px] relative bg-sand/30">
        <iframe
          title="Aurélia Dental Studio — Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3021.408!2d-73.9685!3d40.7690!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c258f07d5da561%3A0x2bf4c29c41e3c4e5!2s880%205th%20Ave%2C%20New%20York%2C%20NY%2010065!5e0!3m2!1sen!2sus!4v1700000000000"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full"
        />

        {/* Floating Info Card on Map */}
        <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 bg-white rounded-2xl shadow-2xl shadow-black/15 p-5 md:p-6 max-w-xs hidden md:block">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald flex items-center justify-center flex-shrink-0">
              <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                <circle cx="16" cy="16" r="15" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M10 12C10 12 12 10 16 10C20 10 22 12 22 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M10 16C10 16 12 20 16 20C20 20 22 16 22 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <div>
              <h4 className="font-serif text-base font-semibold text-charcoal">Aurélia Dental Studio</h4>
              <p className="font-sans text-xs text-stone">Premium Dentistry</p>
            </div>
          </div>
          <p className="font-sans text-sm text-stone leading-relaxed mb-1">
            880 Fifth Avenue, Suite 12A
          </p>
          <p className="font-sans text-sm text-stone mb-3">
            New York, NY 10065
          </p>
          <div className="flex items-center gap-4 text-xs font-sans">
            <span className="flex items-center gap-1 text-emerald font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald inline-block animate-pulse" />
              Open Now
            </span>
            <span className="text-stone">Mon–Fri 8AM–6PM</span>
          </div>
        </div>
      </div>
    </section>
  );
}
