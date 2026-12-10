import type { Metadata, Viewport } from 'next';
import { Anton, Inter } from 'next/font/google';
import './globals.css';

const anton = Anton({ weight: '400', subsets: ['latin'], variable: '--font-anton', display: 'swap' });
const inter = Inter({ weight: ['400', '500'], subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  title: 'Mishal Khalid · Software engineer',
  description: 'Portfolio of Mishal Khalid, a computer science student in Karachi building AI-powered apps, dashboards and mobile apps with Python, JavaScript, React Native and machine learning.',
  openGraph: { title: 'Mishal Khalid · Software engineer', description: 'AI-powered apps, dashboards and mobile apps. Open to work and internships.', type: 'website' },
};
export const viewport: Viewport = { themeColor: '#0B6B4B', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} /></head>
      <body>{children}</body>
    </html>
  );
}
