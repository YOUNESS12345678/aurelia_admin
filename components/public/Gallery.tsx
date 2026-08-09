"use client";

import { useState } from 'react';
import { useScrollAnimation } from '@/lib/useScrollAnimation';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryItem {
  before: string;
  after: string;
  treatment: string;
  description: string;
}

const galleryItems: GalleryItem[] = [
  {
    before: '/images/gallery/case1-before.jpg',
    after: '/images/gallery/case1-after.jpg',
    treatment: 'Porcelain Veneers',
    description: 'Complete smile transformation with ultra-thin porcelain veneers for a brighter, more symmetrical smile',
  },
  {
    before: '/images/gallery/case2-before.jpg',
    after: '/images/gallery/case2-after.jpg',
    treatment: 'Full Mouth Rehabilitation',
    description: 'Worn, chipped, and broken teeth restored with a full arch of custom crowns and veneers',
  },
  {
    before: '/images/gallery/case3-before.jpg',
    after: '/images/gallery/case3-after.jpg',
    treatment: 'Smile Makeover',
    description: 'Enhanced tooth shape, alignment, and shade for a natural, confident smile',
  },
];

export default function Gallery() {
  const [active, setActive] = useState(0);
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation(0.2);
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation(0.1);

  const next = () => setActive((prev) => (prev + 1) % galleryItems.length);
  const prev = () => setActive((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);

  const item = galleryItems[active];

  return (
    <section id="gallery" className="bg-ivory py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-800 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="font-sans text-sm tracking-[0.2em] uppercase text-emerald-lighter mb-4 block">
            Transformations
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl text-charcoal mb-5">
            Real Results, <span className="italic">Real Confidence</span>
          </h2>
          <p className="font-sans text-stone leading-relaxed">
            See the artistry behind every smile we create. These transformations represent the
            precision, care, and beauty our patients experience.
          </p>
        </div>

        {/* Gallery Content */}
        <div
          ref={contentRef}
          className={`transition-all duration-800 ${
            contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Before/After Images */}
            <div className="grid grid-cols-2 gap-4">
              <div className="relative rounded-2xl overflow-hidden aspect-square">
                <img
                  src={item.before}
                  alt="Before treatment"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute bottom-3 left-3 bg-charcoal/80 backdrop-blur-sm text-white text-xs font-sans font-medium px-3 py-1.5 rounded-full">
                  Before
                </div>
              </div>
              <div className="relative rounded-2xl overflow-hidden aspect-square">
                <img
                  src={item.after}
                  alt="After treatment"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute bottom-3 left-3 bg-emerald/90 backdrop-blur-sm text-white text-xs font-sans font-medium px-3 py-1.5 rounded-full">
                  After
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="lg:pl-8">
              <div className="inline-block bg-emerald/10 text-emerald font-sans text-xs font-semibold tracking-wider uppercase px-4 py-2 rounded-full mb-6">
                Case Study {active + 1} of {galleryItems.length}
              </div>
              <h3 className="font-serif text-3xl text-charcoal mb-4">{item.treatment}</h3>
              <p className="font-sans text-stone leading-relaxed mb-8">{item.description}</p>

              {/* Navigation */}
              <div className="flex items-center gap-4">
                <button
                  onClick={prev}
                  className="w-12 h-12 rounded-full border border-sand flex items-center justify-center text-stone hover:text-charcoal hover:border-charcoal transition-colors"
                  aria-label="Previous case"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={next}
                  className="w-12 h-12 rounded-full border border-sand flex items-center justify-center text-stone hover:text-charcoal hover:border-charcoal transition-colors"
                  aria-label="Next case"
                >
                  <ChevronRight size={20} />
                </button>
                {/* Dots */}
                <div className="flex gap-2 ml-4">
                  {galleryItems.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActive(i)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === active ? 'w-8 bg-emerald' : 'w-2 bg-sand hover:bg-warm-gray'
                      }`}
                      aria-label={`View case ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
