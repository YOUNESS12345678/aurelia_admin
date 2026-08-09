"use client";

import { useScrollAnimation } from '@/lib/useScrollAnimation';
import { Sparkles, Gem, SmilePlus, ScanFace, Sun, HeartPulse } from 'lucide-react';
import type { ReactNode } from 'react';

interface Service {
  icon: ReactNode;
  title: string;
  description: string;
  image: string;
}

const services: Service[] = [
  {
    icon: <Sparkles size={24} />,
    title: 'Cosmetic Dentistry',
    description:
      'From subtle enhancements to complete smile makeovers, we craft results that look effortlessly natural and uniquely you.',
    image: 'https://images.pexels.com/photos/3762453/pexels-photo-3762453.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
  },
  {
    icon: <Gem size={24} />,
    title: 'Porcelain Veneers',
    description:
      'Ultra-thin, custom-designed porcelain shells that transform your smile with a seamless, luminous finish.',
    image: 'https://images.pexels.com/photos/3819213/pexels-photo-3819213.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
  },
  {
    icon: <SmilePlus size={24} />,
    title: 'Dental Implants',
    description:
      'Permanent, natural-looking tooth replacements using cutting-edge guided surgery for precision and comfort.',
    image: 'https://images.pexels.com/photos/33669405/pexels-photo-33669405.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
  },
  {
    icon: <ScanFace size={24} />,
    title: 'Invisalign',
    description:
      'Discreet, comfortable teeth alignment using clear aligner technology. Diamond-tier provider expertise.',
    image: 'https://images.pexels.com/photos/3762402/pexels-photo-3762402.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
  },
  {
    icon: <Sun size={24} />,
    title: 'Teeth Whitening',
    description:
      'Professional-grade whitening that brightens your smile by up to 8 shades in a single, relaxing visit.',
    image: 'https://images.pexels.com/photos/8028166/pexels-photo-8028166.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
  },
  {
    icon: <HeartPulse size={24} />,
    title: 'General & Preventive',
    description:
      'Comprehensive check-ups, cleanings, and preventive care — the foundation of a lifetime of healthy smiles.',
    image: 'https://images.pexels.com/photos/6654713/pexels-photo-6654713.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
  },
];

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <div
      ref={ref}
      className={`group relative bg-white rounded-3xl overflow-hidden transition-all duration-700 hover:shadow-xl hover:shadow-sand/30 hover:-translate-y-1 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
        <div className="absolute bottom-4 left-4 w-12 h-12 rounded-2xl bg-white/90 backdrop-blur-sm flex items-center justify-center text-emerald">
          {service.icon}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 pb-8">
        <h3 className="font-serif text-xl text-charcoal mb-3">{service.title}</h3>
        <p className="font-sans text-stone text-sm leading-relaxed mb-5">{service.description}</p>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 font-sans text-sm font-medium text-emerald hover:text-emerald-light transition-colors group/link"
        >
          Learn More
          <span className="transition-transform duration-300 group-hover/link:translate-x-1">→</span>
        </a>
      </div>
    </div>
  );
}

export default function Services() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation(0.2);

  return (
    <section id="services" className="bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-800 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="font-sans text-sm tracking-[0.2em] uppercase text-emerald-lighter mb-4 block">
            Our Expertise
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl text-charcoal mb-5">
            Services Crafted for <span className="italic">Excellence</span>
          </h2>
          <p className="font-sans text-stone leading-relaxed">
            Each treatment is meticulously planned and delivered with the precision of an artisan
            and the care of a trusted partner in your health.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
