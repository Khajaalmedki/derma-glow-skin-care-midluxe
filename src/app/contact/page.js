// src/app/contact/page.js
import ContactHero from '@/components/contact/ContactHero';
import ContactForm from '@/components/contact/ContactForm';

export const metadata = {
  title: 'Contact | Derma Glow',
  description: 'Schedule your consultation at Derma Glow.',
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactForm />
    </>
  );
}