"use client";

import { useScrollAnimation } from '@/lib/useScrollAnimation';
import { ExternalLink } from 'lucide-react';

interface TeamMember {
  name: string;
  title: string;
  credentials: string;
  bio: string;
  image: string;
  specialties: string[];
}

const team: TeamMember[] = [
  {
    name: 'Dr. Isabelle Laurent',
    title: 'Founder & Lead Cosmetic Dentist',
    credentials: 'DDS, AAACD',
    bio: "With over 20 years of experience and advanced training in aesthetic dentistry at NYU and the Pankey Institute, Dr. Laurent has earned recognition as one of the nation's leading cosmetic dentists. Her philosophy centers on creating natural, harmonious smiles that enhance each patient's unique features.",
    image: 'https://images.pexels.com/photos/37458130/pexels-photo-37458130.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=500',
    specialties: ['Veneers', 'Smile Design', 'Full Mouth Rehabilitation'],
  },
  {
    name: 'Dr. James Park',
    title: 'Implant Specialist',
    credentials: 'DMD, AAID Fellow',
    bio: 'A diplomat of the American Academy of Implant Dentistry, Dr. Park brings unparalleled precision to every implant procedure. His expertise in guided surgery and digital planning ensures predictable, beautiful outcomes with minimal recovery time.',
    image: 'https://images.pexels.com/photos/37458046/pexels-photo-37458046.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=500',
    specialties: ['Dental Implants', 'Bone Grafting', 'All-on-4'],
  },
  {
    name: 'Dr. Elena Vasquez',
    title: 'Orthodontics & Aligners',
    credentials: 'DDS, Invisalign Diamond',
    bio: 'As a Diamond-tier Invisalign provider, Dr. Vasquez has transformed thousands of smiles with clear aligner therapy. Her keen eye for facial aesthetics ensures that every treatment plan delivers results that complement each patient\'s entire appearance.',
    image: 'https://images.pexels.com/photos/31043311/pexels-photo-31043311.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=500',
    specialties: ['Invisalign', 'Clear Aligners', 'Digital Orthodontics'],
  },
];

function TeamCard({ member, index }: { member: TeamMember; index: number }) {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <div
      ref={ref}
      className={`group transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Portrait */}
      <div className="relative rounded-3xl overflow-hidden aspect-[3/4] mb-6">
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Specialties overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <div className="flex flex-wrap gap-2">
            {member.specialties.map((s) => (
              <span
                key={s}
                className="bg-white/20 backdrop-blur-sm text-white text-xs font-sans font-medium px-3 py-1 rounded-full"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Info */}
      <div>
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-serif text-xl text-charcoal">{member.name}</h3>
            <p className="font-sans text-emerald text-sm font-medium mt-0.5">{member.title}</p>
          </div>
          <button className="mt-1 text-stone/40 hover:text-emerald transition-colors" aria-label={`${member.name} profile`}>
            <ExternalLink size={18} />
          </button>
        </div>
        <p className="font-sans text-xs text-warm-gray font-medium tracking-wider uppercase mt-1">
          {member.credentials}
        </p>
        <p className="font-sans text-stone text-sm leading-relaxed mt-4">{member.bio}</p>
      </div>
    </div>
  );
}

export default function Team() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation(0.2);

  return (
    <section id="team" className="bg-ivory py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-800 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="font-sans text-sm tracking-[0.2em] uppercase text-emerald-lighter mb-4 block">
            Our Team
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl text-charcoal mb-5">
            Meet the <span className="italic">Artisans</span>
          </h2>
          <p className="font-sans text-stone leading-relaxed">
            World-class credentials. Genuine warmth. Our team combines technical mastery
            with a deeply personal approach to every patient relationship.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <TeamCard key={member.name} member={member} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
