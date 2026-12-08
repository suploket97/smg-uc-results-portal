import type { Metadata, Viewport } from 'next';
import { Inter, Noto_Sans_Thai, Poppins } from 'next/font/google';
import './globals.css';

// Poster theme: Poppins for headings, Inter for Latin text, Noto Sans Thai for Thai. next/font downloads them at build time and
// serves them from this site, so the venue's network never has to reach Google Fonts.
const poppins = Poppins({ weight: ['500', '600', '700'], subsets: ['latin'], variable: '--font-poppins', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const thai = Noto_Sans_Thai({ subsets: ['thai', 'latin'], weight: ['400', '600', '700', '800'], variable: '--font-thai', display: 'swap' });

export const metadata: Metadata = {
  title: 'Samaggi University Challenge — Results',
  description: 'Draw, bracket and results for the Samaggi University Challenge',
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0b2d4a' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable} ${thai.variable}`}>
      <body>{children}</body>
    </html>
  );
}
