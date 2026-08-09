"use client";

import { useScrollAnimation } from '@/lib/useScrollAnimation';
import { Monitor, Scan, Shield, Music, Armchair, GlassWater } from 'lucide-react';
import type { ReactNode } from 'react';

interface Feature {
  icon: ReactNode;
  title: string;
  description: string;
}

const techFeatures: Feature[] = [
  {
    icon: <Scan size={24} />,
    title: '3D Digital Scanning',
    description: 'Impression-free experience with iTero digital scanners for precise, comfortable treatment planning.',
  },
  {
    icon: <Monitor size={24} />,
    title: 'CBCT 3D Imaging',
    description: 'Cone beam computed tomography for comprehensive diagnostics and guided implant surgery.',
  },
  {
    icon: <Shield size={24} />,
    title: 'Hospital-Grade Sterilization',
    description: 'Exceeding CDC standards with autoclave sterilization and single-use instruments throughout.',
  },
];

const comfortFeatures: Feature[] = [
  {
    icon: <Music size={24} />,
    title: 'Spa-Like Ambiance',
    description: 'Curated ambient music, aromatherapy, and dimmable lighting in every treatment suite.',
  },
  {
    icon: <Armchair size={24} />,
    title: 'Comfort Amenities',
    description: 'Heated blankets, memory foam pillows, noise-cancelling headphones, and streaming entertainment.',
  },
  {
    icon: <GlassWater size={24} />,
    title: 'Refreshment Lounge',
    description: 'Complimentary artisanal teas, infused water, and light refreshments in our relaxation lounge.',
  },
];

function TechFeatureItem({ feature, index }: { feature: Feature; index: number }) {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <div
      ref={ref}
      className={`flex gap-5 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-emerald/8 flex items-center justify-center text-emerald">
        {feature.icon}
      </div>
      <div>
        <h4 className="font-sans font-semibold text-charcoal mb-1">{feature.title}</h4>
        <p className="font-sans text-stone text-sm leading-relaxed">{feature.description}</p>
      </div>
    </div>
  );
}

function ComfortCard({ feature, index }: { feature: Feature; index: number }) {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <div
      ref={ref}
      className={`bg-white rounded-3xl p-8 text-center transition-all duration-700 hover:shadow-lg hover:shadow-sand/20 hover:-translate-y-1 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center text-gold mx-auto mb-5">
        {feature.icon}
      </div>
      <h4 className="font-serif text-lg text-charcoal mb-3">{feature.title}</h4>
      <p className="font-sans text-stone text-sm leading-relaxed">{feature.description}</p>
    </div>
  );
}

export default function Technology() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation(0.2);
  const { ref: imageRef, isVisible: imageVisible } = useScrollAnimation(0.1);

  return (
    <section className="bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-800 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="font-sans text-sm tracking-[0.2em] uppercase text-emerald-lighter mb-4 block">
            Our Environment
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl text-charcoal mb-5">
            Where Technology Meets <span className="italic">Tranquility</span>
          </h2>
          <p className="font-sans text-stone leading-relaxed">
            We invest in the finest equipment and create spaces designed to make every moment
            of your visit feel exceptional.
          </p>
        </div>

        {/* Image + Features */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-20">
          {/* Facility Image */}
          <div
            ref={imageRef}
            className={`transition-all duration-1000 ${
              imageVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="rounded-3xl overflow-hidden aspect-[4/3]">
              <img
                src="https://images.pexels.com/photos/38055774/pexels-photo-38055774.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"
                alt="Modern dental treatment room"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Technology Features */}
          <div className="flex flex-col justify-center">
            <h3 className="font-serif text-2xl text-charcoal mb-8">Advanced Technology</h3>
            <div className="space-y-6">
              {techFeatures.map((feature, i) => (
                <TechFeatureItem key={feature.title} feature={feature} index={i} />
              ))}
            </div>
          </div>
        </div>

        {/* Comfort Features */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {comfortFeatures.map((feature, i) => (
            <ComfortCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
