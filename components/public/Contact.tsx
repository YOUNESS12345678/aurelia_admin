"use client";

import { useRef, useState, useTransition, type FormEvent } from 'react';
import { useScrollAnimation } from '@/lib/useScrollAnimation';
import { MapPin, Phone, Clock, Send, MessageCircle, CheckCircle, Loader2 } from 'lucide-react';
import { submitAppointmentRequest } from '@/app/actions/public-appointments';

export default function Contact() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation(0.2);
  const { ref: formRef, isVisible: formVisible } = useScrollAnimation(0.1);
  const { ref: infoRef, isVisible: infoVisible } = useScrollAnimation(0.1);
  const [submitted, setSubmitted] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const formElRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      const result = await submitAppointmentRequest(formData);

      if (result.fieldErrors) {
        setFieldErrors(result.fieldErrors);
        return;
      }
      if (result.error) {
        setFormError(result.error);
        return;
      }

      formElRef.current?.reset();
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 6000);
    });
  };

  return (
    <section id="contact" className="bg-ivory py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-800 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="font-sans text-sm tracking-[0.2em] uppercase text-emerald-lighter mb-4 block">
            Get in Touch
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl text-charcoal mb-5">
            Begin Your <span className="italic">Journey</span>
          </h2>
          <p className="font-sans text-stone leading-relaxed">
            Schedule a complimentary consultation to discover how we can help you
            achieve the smile you&rsquo;ve always envisioned.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Form */}
          <div
            ref={formRef}
            className={`lg:col-span-3 transition-all duration-800 ${
              formVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald/10 flex items-center justify-center text-emerald mb-6">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="font-serif text-2xl text-charcoal mb-3">Thank You</h3>
                  <p className="font-sans text-stone max-w-md">
                    Your consultation request has been received. A member of our team will
                    reach out within 24 hours to confirm your appointment.
                  </p>
                </div>
              ) : (
                <form ref={formElRef} onSubmit={handleSubmit} className="space-y-6" noValidate>
                  {formError && (
                    <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-sans text-sm text-red-700">
                      {formError}
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-first-name" className="block font-sans text-sm font-medium text-charcoal mb-2">
                        First Name
                      </label>
                      <input
                        id="contact-first-name"
                        name="first_name"
                        type="text"
                        required
                        aria-invalid={!!fieldErrors.first_name}
                        className="w-full px-4 py-3 rounded-xl border border-sand/60 bg-ivory/50 font-sans text-charcoal placeholder:text-warm-gray focus:outline-none focus:ring-2 focus:ring-emerald/20 focus:border-emerald transition-all"
                        placeholder="Isabelle"
                      />
                      {fieldErrors.first_name && (
                        <p className="mt-1.5 font-sans text-xs text-red-600">{fieldErrors.first_name}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="contact-last-name" className="block font-sans text-sm font-medium text-charcoal mb-2">
                        Last Name
                      </label>
                      <input
                        id="contact-last-name"
                        name="last_name"
                        type="text"
                        required
                        aria-invalid={!!fieldErrors.last_name}
                        className="w-full px-4 py-3 rounded-xl border border-sand/60 bg-ivory/50 font-sans text-charcoal placeholder:text-warm-gray focus:outline-none focus:ring-2 focus:ring-emerald/20 focus:border-emerald transition-all"
                        placeholder="Laurent"
                      />
                      {fieldErrors.last_name && (
                        <p className="mt-1.5 font-sans text-xs text-red-600">{fieldErrors.last_name}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-email" className="block font-sans text-sm font-medium text-charcoal mb-2">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        aria-invalid={!!fieldErrors.email}
                        className="w-full px-4 py-3 rounded-xl border border-sand/60 bg-ivory/50 font-sans text-charcoal placeholder:text-warm-gray focus:outline-none focus:ring-2 focus:ring-emerald/20 focus:border-emerald transition-all"
                        placeholder="you@email.com"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1.5 font-sans text-xs text-red-600">{fieldErrors.email}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block font-sans text-sm font-medium text-charcoal mb-2">
                        Phone
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        className="w-full px-4 py-3 rounded-xl border border-sand/60 bg-ivory/50 font-sans text-charcoal placeholder:text-warm-gray focus:outline-none focus:ring-2 focus:ring-emerald/20 focus:border-emerald transition-all"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-service" className="block font-sans text-sm font-medium text-charcoal mb-2">
                      Service of Interest
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      required
                      aria-invalid={!!fieldErrors.service}
                      className="w-full px-4 py-3 rounded-xl border border-sand/60 bg-ivory/50 font-sans text-charcoal focus:outline-none focus:ring-2 focus:ring-emerald/20 focus:border-emerald transition-all appearance-none"
                      defaultValue=""
                    >
                      <option value="" disabled>Select a service</option>
                      <option>Cosmetic Dentistry</option>
                      <option>Porcelain Veneers</option>
                      <option>Dental Implants</option>
                      <option>Invisalign</option>
                      <option>Teeth Whitening</option>
                      <option>General & Preventive Care</option>
                      <option>Full Smile Makeover</option>
                      <option>Other / Not Sure</option>
                    </select>
                    {fieldErrors.service && (
                      <p className="mt-1.5 font-sans text-xs text-red-600">{fieldErrors.service}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block font-sans text-sm font-medium text-charcoal mb-2">
                      Message <span className="text-warm-gray font-normal">(optional)</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-sand/60 bg-ivory/50 font-sans text-charcoal placeholder:text-warm-gray focus:outline-none focus:ring-2 focus:ring-emerald/20 focus:border-emerald transition-all resize-none"
                      placeholder="Tell us about your smile goals..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isPending}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald text-white font-sans font-semibold py-4 text-sm tracking-wide hover:bg-emerald-light transition-all duration-300 hover:shadow-lg hover:shadow-emerald/20 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isPending ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                    {isPending ? 'Sending…' : 'Request Your Consultation'}
                  </button>

                  <p className="text-center font-sans text-xs text-warm-gray">
                    By submitting, you agree to our Privacy Policy. We&rsquo;ll never share your information.
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Contact Info */}
          <div
            ref={infoRef}
            className={`lg:col-span-2 transition-all duration-800 delay-200 ${
              infoVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="space-y-8">
              {/* Location */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-emerald/8 flex items-center justify-center text-emerald">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-charcoal mb-1">Visit Us</h4>
                  <p className="font-sans text-stone text-sm leading-relaxed">
                    880 Fifth Avenue, Suite 12A<br />
                    New York, NY 10065
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-emerald/8 flex items-center justify-center text-emerald">
                  <Phone size={22} />
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-charcoal mb-1">Call Us</h4>
                  <a href="tel:+12125550180" className="font-sans text-stone text-sm hover:text-emerald transition-colors">
                    +1 (212) 555-0180
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-emerald/8 flex items-center justify-center text-emerald">
                  <MessageCircle size={22} />
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-charcoal mb-1">WhatsApp</h4>
                  <a href="#" className="font-sans text-stone text-sm hover:text-emerald transition-colors">
                    Message us directly
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-emerald/8 flex items-center justify-center text-emerald">
                  <Clock size={22} />
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-charcoal mb-1">Opening Hours</h4>
                  <div className="font-sans text-stone text-sm space-y-1">
                    <div className="flex justify-between gap-8">
                      <span>Monday – Friday</span>
                      <span className="text-charcoal">8:00 AM – 6:00 PM</span>
                    </div>
                    <div className="flex justify-between gap-8">
                      <span>Saturday</span>
                      <span className="text-charcoal">9:00 AM – 3:00 PM</span>
                    </div>
                    <div className="flex justify-between gap-8">
                      <span>Sunday</span>
                      <span className="text-charcoal">Closed</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Embedded Map */}
              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-sand/30 mt-8 relative group">
                <iframe
                  title="Aurélia Dental Studio Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3021.408!2d-73.9685!3d40.7690!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c258f07d5da561%3A0x2bf4c29c41e3c4e5!2s880%205th%20Ave%2C%20New%20York%2C%20NY%2010065!5e0!3m2!1sen!2sus!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>

              {/* Get Directions Button */}
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=880+5th+Ave,+New+York,+NY+10065"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-xl border-2 border-emerald/20 bg-emerald/5 text-emerald font-sans font-semibold py-3.5 text-sm tracking-wide hover:bg-emerald hover:text-white hover:border-emerald transition-all duration-300 group"
              >
                <MapPin size={18} />
                Get Directions
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-1">
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
