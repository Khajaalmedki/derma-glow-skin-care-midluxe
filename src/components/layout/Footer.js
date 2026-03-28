// src/components/layout/Footer.jsx

import Link from 'next/link';
import { siteConfig } from '@/config/dataConfig';
import { Instagram, Facebook, Twitter, Linkedin, MapPin, Phone, Mail, Clock } from 'lucide-react';
import ScrollReveal from '@/components/ui/ScrollReveal';
import NewsletterForm from './NewsletterForm'; // Import the client component

export default function Footer() {
  const { contact, navigation } = siteConfig;
  const currentYear = new Date().getFullYear();

  const socialIcons = {
    instagram: Instagram,
    facebook: Facebook,
    twitter: Twitter,
    linkedin: Linkedin
  };

  return (
    <footer className="bg-[var(--color-charcoal)] text-white pt-24 pb-8">
      <div className="container-luxury">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <ScrollReveal delay={0}>
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-3xl mb-2">{siteConfig.name}</h3>
                <p className="text-[var(--color-taupe)] text-sm tracking-wider uppercase">
                  {siteConfig.tagline}
                </p>
              </div>
              <p className="text-gray-400 leading-relaxed">
                {siteConfig.description}
              </p>
              <div className="flex gap-4">
                {Object.entries(contact.social).map(([platform, url]) => {
                  const Icon = socialIcons[platform];
                  return (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:border-[var(--color-sage)] hover:text-[var(--color-sage)] transition-all duration-300"
                      aria-label={platform}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          {/* Quick Links */}
          <ScrollReveal delay={0.1}>
            <div>
              <h4 className="font-medium text-lg mb-6 tracking-wide">Explore</h4>
              <ul className="space-y-4">
                {navigation.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link 
                    href="/privacy"
                    className="text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </ScrollReveal>

          {/* Contact Info */}
          <ScrollReveal delay={0.2}>
            <div>
              <h4 className="font-medium text-lg mb-6 tracking-wide">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-gray-400">
                  <MapPin className="w-5 h-5 mt-0.5 text-[var(--color-sage)]" />
                  <span>
                    {contact.address}<br />
                    {contact.city}
                  </span>
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <Phone className="w-5 h-5 text-[var(--color-sage)]" />
                  <a href={`tel:${contact.phone}`} className="hover:text-white transition-colors">
                    {contact.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <Mail className="w-5 h-5 text-[var(--color-sage)]" />
                  <a href={`mailto:${contact.email}`} className="hover:text-white transition-colors">
                    {contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-3 text-gray-400">
                  <Clock className="w-5 h-5 mt-0.5 text-[var(--color-sage)]" />
                  <span>{contact.hours}</span>
                </li>
              </ul>
            </div>
          </ScrollReveal>

          {/* Newsletter - Now uses Client Component */}
          <ScrollReveal delay={0.3}>
            <div>
              <h4 className="font-medium text-lg mb-6 tracking-wide">Stay Updated</h4>
              <p className="text-gray-400 mb-4 text-sm">
                Subscribe to receive exclusive offers and skincare tips.
              </p>
              <NewsletterForm /> {/* Client Component with interactivity */}
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Designed with intention. Built with care.
          </p>
        </div>
      </div>
    </footer>
  );
}