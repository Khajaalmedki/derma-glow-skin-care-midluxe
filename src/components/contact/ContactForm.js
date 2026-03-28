// src/components/contact/ContactForm.jsx
'use client';

import { useState } from 'react';
import { contactContent, siteConfig } from '@/config/dataConfig';
import ScrollReveal from '@/components/ui/ScrollReveal';
import MagneticButton from '@/components/ui/MagneticButton';
import { MapPin, Clock, Shield, Send, Check } from 'lucide-react';

export default function ContactForm() {
  const { form, info } = contactContent;
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="section-padding bg-[var(--color-sand)]">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Form Side */}
          <div>
            <ScrollReveal>
              <h2 className="font-display text-4xl text-[var(--color-charcoal)] mb-4">
                {form.title}
              </h2>
              <p className="text-[var(--color-charcoal)]/70 mb-12">
                {form.subtitle}
              </p>
            </ScrollReveal>

            {isSubmitted ? (
              <ScrollReveal>
                <div className="bg-[var(--color-sage)]/10 border border-[var(--color-sage)] p-8 rounded-sm text-center">
                  <div className="w-16 h-16 bg-[var(--color-sage)] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-display text-2xl text-[var(--color-charcoal)] mb-2">Thank You</h3>
                  <p className="text-[var(--color-charcoal)]/70">{form.successMessage}</p>
                </div>
              </ScrollReveal>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ScrollReveal delay={0.1}>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[var(--color-charcoal)] uppercase tracking-wider">
                        {form.fields.firstName.label} *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        required={form.fields.firstName.required}
                        placeholder={form.fields.firstName.placeholder}
                        onChange={handleChange}
                        className="w-full px-4 py-4 bg-white border border-[var(--color-charcoal)]/10 focus:border-[var(--color-sage-dark)] focus:outline-none transition-colors duration-300"
                      />
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={0.15}>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[var(--color-charcoal)] uppercase tracking-wider">
                        {form.fields.lastName.label} *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        required={form.fields.lastName.required}
                        placeholder={form.fields.lastName.placeholder}
                        onChange={handleChange}
                        className="w-full px-4 py-4 bg-white border border-[var(--color-charcoal)]/10 focus:border-[var(--color-sage-dark)] focus:outline-none transition-colors duration-300"
                      />
                    </div>
                  </ScrollReveal>
                </div>

                <ScrollReveal delay={0.2}>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[var(--color-charcoal)] uppercase tracking-wider">
                      {form.fields.email.label} *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required={form.fields.email.required}
                      placeholder={form.fields.email.placeholder}
                      onChange={handleChange}
                      className="w-full px-4 py-4 bg-white border border-[var(--color-charcoal)]/10 focus:border-[var(--color-sage-dark)] focus:outline-none transition-colors duration-300"
                    />
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.25}>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[var(--color-charcoal)] uppercase tracking-wider">
                      {form.fields.phone.label} *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required={form.fields.phone.required}
                      placeholder={form.fields.phone.placeholder}
                      onChange={handleChange}
                      className="w-full px-4 py-4 bg-white border border-[var(--color-charcoal)]/10 focus:border-[var(--color-sage-dark)] focus:outline-none transition-colors duration-300"
                    />
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.3}>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[var(--color-charcoal)] uppercase tracking-wider">
                      {form.fields.service.label} *
                    </label>
                    <select
                      name="service"
                      required={form.fields.service.required}
                      onChange={handleChange}
                      className="w-full px-4 py-4 bg-white border border-[var(--color-charcoal)]/10 focus:border-[var(--color-sage-dark)] focus:outline-none transition-colors duration-300 appearance-none cursor-pointer"
                    >
                      <option value="">{form.fields.service.placeholder}</option>
                      {form.fields.service.options.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.35}>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[var(--color-charcoal)] uppercase tracking-wider">
                      {form.fields.preferredDate.label}
                    </label>
                    <input
                      type="date"
                      name="preferredDate"
                      onChange={handleChange}
                      className="w-full px-4 py-4 bg-white border border-[var(--color-charcoal)]/10 focus:border-[var(--color-sage-dark)] focus:outline-none transition-colors duration-300"
                    />
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.4}>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[var(--color-charcoal)] uppercase tracking-wider">
                      {form.fields.message.label}
                    </label>
                    <textarea
                      name="message"
                      rows={form.fields.message.rows}
                      placeholder={form.fields.message.placeholder}
                      onChange={handleChange}
                      className="w-full px-4 py-4 bg-white border border-[var(--color-charcoal)]/10 focus:border-[var(--color-sage-dark)] focus:outline-none transition-colors duration-300 resize-none"
                    />
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.45}>
                  <MagneticButton className="w-full md:w-auto">
                    {form.submitButton}
                    <Send className="w-4 h-4" />
                  </MagneticButton>
                </ScrollReveal>
              </form>
            )}
          </div>

          {/* Info Side */}
          <div className="lg:pl-12">
            <ScrollReveal>
              <h3 className="font-display text-3xl text-[var(--color-charcoal)] mb-6">
                {info.title}
              </h3>
              <p className="text-[var(--color-charcoal)]/70 mb-12 leading-relaxed">
                {info.description}
              </p>
            </ScrollReveal>

            <div className="space-y-8 mb-12">
              {info.features.map((feature, index) => {
                const Icon = { MapPin, Clock, Shield }[feature.icon];
                return (
                  <ScrollReveal key={index} delay={0.2 + (index * 0.1)}>
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-[var(--color-cream)] flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-[var(--color-sage-dark)]" />
                      </div>
                      <div>
                        <h4 className="font-medium text-[var(--color-charcoal)] mb-1">
                          {feature.title}
                        </h4>
                        <p className="text-sm text-[var(--color-charcoal)]/60">
                          {feature.text}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            {/* Map placeholder */}
            <ScrollReveal delay={0.5}>
              <div className="aspect-video bg-[var(--color-charcoal)]/5 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 text-[var(--color-sage-dark)] mx-auto mb-2" />
                    <p className="text-sm text-[var(--color-charcoal)]/60">
                      {siteConfig.contact.address}<br />
                      {siteConfig.contact.city}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}