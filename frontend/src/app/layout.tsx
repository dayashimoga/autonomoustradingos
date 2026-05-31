import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { Providers } from '@/components/providers/providers';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'ATIOS — Autonomous Trading Intelligence OS',
  description:
    'Institutional-grade transparent, explainable, and auditable trading intelligence platform. ' +
    'Market monitoring, analysis, forecasting, strategy evaluation, portfolio management, ' +
    'risk management, and trade execution.',
  keywords: [
    'trading', 'intelligence', 'autonomous', 'portfolio management',
    'risk management', 'forecasting', 'backtesting',
  ],
  authors: [{ name: 'ATIOS' }],
  robots: 'noindex, nofollow', // Private trading platform
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
