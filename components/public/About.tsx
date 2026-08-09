"use client";

import { useScrollAnimation } from '@/lib/useScrollAnimation';

export default function About() {
  const { ref: sectionRef, isVisible } = useScrollAnimation(0.15);

  return (
    <section id="about" className="bg-ivory py-24 lg:py-32" ref={sectionRef}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image */}
          <div
            className={`relative transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5]">
              <img
                src="https://images.pexels.com/photos/4269268/pexels-photo-4269268.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700"
                alt="Luxury dental clinic interior"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            {/* Floating accent card */}
            <div className="absolute -bottom-6 -right-6 lg:-right-10 bg-emerald text-white rounded-2xl p-6 shadow-xl max-w-[220px]">
              <div className="font-serif text-3xl font-bold mb-1">20+</div>
              <div className="font-sans text-sm text-white/80">Years of exceptional care & artistry</div>
            </div>
          </div>

          {/* Content */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <span className="font-sans text-sm tracking-[0.2em] uppercase text-emerald-lighter mb-4 block">
              Our Philosophy
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl text-charcoal leading-tight mb-6">
              Dentistry as an{' '}
              <span className="italic text-emerald">Art Form</span>
            </h2>
            <div className="space-y-5 text-stone font-sans leading-relaxed">
              <p>
                At Aurélia, we believe your smile is your most powerful form of self-expression.
                That&rsquo;s why we&rsquo;ve created a sanctuary where advanced dental science meets the
                refined aesthetics of a five-star atelier.
              </p>
              <p>
                Every detail — from the soft ambient lighting in our treatment suites to the
                bespoke care plans we craft for each patient — is designed to dissolve anxiety
                and elevate your experience beyond the ordinary.
              </p>
              <p>
                Founded by Dr. Isabelle Laurent with a vision to reimagine what dental care can
                be, our studio blends European elegance with cutting-edge technology to deliver
                results that are as natural as they are transformative.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-8">
              {[
                { label: 'Bespoke Care', desc: 'Tailored to you' },
                { label: 'Artistry First', desc: 'Natural aesthetics' },
                { label: 'Total Comfort', desc: 'Spa-like serenity' },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <div className="mt-1 w-2 h-2 rounded-full bg-gold flex-shrink-0" />
                  <div>
                    <div className="font-sans font-semibold text-charcoal text-sm">{item.label}</div>
                    <div className="font-sans text-stone text-sm">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
