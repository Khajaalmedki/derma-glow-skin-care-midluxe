// src/app/layout.js
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import CustomCursor from '@/components/ui/CustomCursor';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata = {
  title: 'Derma Glow | Premium Aesthetic Dermatology',
  description: 'Experience the intersection of medical excellence and aesthetic artistry at Derma Glow Skin Care.',
  metadataBase: new URL('https://dermaglow.com'),
  openGraph: {
    title: 'Derma Glow | Premium Aesthetic Dermatology',
    description: 'Experience the intersection of medical excellence and aesthetic artistry.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased">
        <SmoothScrollProvider>
          <CustomCursor />
          <Navigation />
          <main>{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}