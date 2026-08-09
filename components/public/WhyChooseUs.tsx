"use client";

import { useScrollAnimation } from '@/lib/useScrollAnimation';
import { Award, Users, Cpu, ShieldCheck, Heart, Coffee } from 'lucide-react';
import type { ReactNode } from 'react';

interface Stat {
  icon: ReactNode;
  value: string;
  label: string;
  description: string;
}

const stats: Stat[] = [
  {
    icon: <Award size={28} />,
    value: '20+',
    label: 'Years of Excellence',
    description: 'Two decades of dedicated practice in cosmetic and restorative dentistry',
  },
  {
    icon: <Users size={28} />,
    value: '15,000+',
    label: 'Smiles Transformed',
    description: 'Thousands of patients trust us with their most confident smile',
  },
  {
    icon: <Cpu size={28} />,
    value: '3D Digital',
    label: 'Advanced Technology',
    description: 'Digital scanning, 3D imaging, and guided surgery for unmatched precision',
  },
  {
    icon: <ShieldCheck size={28} />,
    value: '99.8%',
    label: 'Patient Satisfaction',
    description: 'Consistently rated excellent by patients across all treatment categories',
  },
  {
    icon: <Heart size={28} />,
    value: 'IV & Oral',
    label: 'Sedation Options',
    description: 'Comprehensive comfort solutions for anxiety-free dental experiences',
  },
  {
    icon: <Coffee size={28} />,
    value: 'Full Spa',
    label: 'Comfort Amenities',
    description: 'Warm blankets, noise-cancelling headphones, aromatherapy, and refreshments',
  },
];

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <div
      ref={ref}
      className={`group bg-white/8 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:bg-white/12 transition-all duration-700 hover:-translate-y-1 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="text-gold mb-4">{stat.icon}</div>
      <div className="font-serif text-3xl text-white font-bold mb-1">{stat.value}</div>
      <div className="font-sans text-gold-light font-medium text-sm mb-3">{stat.label}</div>
      <p className="font-sans text-white/55 text-sm leading-relaxed">{stat.description}</p>
    </div>
  );
}

export default function WhyChooseUs() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation(0.2);

  return (
    <section className="bg-emerald py-24 lg:py-32 relative overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-800 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="font-sans text-sm tracking-[0.2em] uppercase text-gold-light mb-4 block">
            The Aurélia Difference
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl text-white mb-5">
            Why Patients <span className="italic text-gold-light">Choose Us</span>
          </h2>
          <p className="font-sans text-white/65 leading-relaxed">
            We&rsquo;ve redefined what it means to visit the dentist — combining clinical excellence
            with an experience that feels more like a retreat.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
