import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';

// Poster theme: Poppins for headings, Inter for Latin text, Noto Sans Thai for Thai. The font files live in app/fonts
// and are served from this site, so neither the build nor the venue's network has to reach Google Fonts.
const poppins = localFont({
  src: [
    { path: './fonts/Poppins-Medium.woff', weight: '500', style: 'normal' },
    { path: './fonts/Poppins-SemiBold.woff', weight: '600', style: 'normal' },
    { path: './fonts/Poppins-Bold.woff', weight: '700', style: 'normal' },
  ],
  variable: '--font-poppins',
  display: 'swap',
});
const inter = localFont({
  src: [
    { path: './fonts/Inter-Regular.woff', weight: '400', style: 'normal' },
    { path: './fonts/Inter-Medium.woff', weight: '500', style: 'normal' },
    { path: './fonts/Inter-SemiBold.woff', weight: '600', style: 'normal' },
    { path: './fonts/Inter-Bold.woff', weight: '700', style: 'normal' },
    { path: './fonts/Inter-ExtraBold.woff', weight: '800', style: 'normal' },
  ],
  variable: '--font-inter',
  display: 'swap',
});
const thai = localFont({
  src: './fonts/NotoSansThai-Variable.woff',
  weight: '100 900',
  variable: '--font-thai',
  display: 'swap',
});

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
