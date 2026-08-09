"use client";

import { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';

export default function FloatingBookButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <a
      href="#contact"
      className={`fixed bottom-6 right-6 z-50 lg:hidden inline-flex items-center gap-2 rounded-full bg-emerald text-white px-6 py-3.5 font-sans font-semibold text-sm shadow-lg shadow-emerald/30 transition-all duration-500 hover:bg-emerald-light ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
      }`}
      aria-label="Book a consultation"
    >
      <Calendar size={18} />
      Book Now
    </a>
  );
}
