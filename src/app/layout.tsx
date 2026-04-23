import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';
import { CursorGlow } from '@/components/cursor-glow';
import { SiteBg } from '@/components/site-bg';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Shamik Dutta Majumdar — Applied Materials Portfolio',
  description:
    'Turning data into operational impact — analytics, process optimization, and execution in complex engineering environments.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <Providers>
          <SiteBg />
          <CursorGlow />
          <div className="noise" />
          {children}
        </Providers>
      </body>
    </html>
  );
}

