import type { Metadata } from 'next';
import { Inter_Tight, Instrument_Serif } from 'next/font/google';
import './globals.css';

const sans = Inter_Tight({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-sans' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-serif' });

const TITLE = 'ClientOkay — Client approvals in one link';
const DESCRIPTION = 'Approval and reporting for small social-media agencies. Clients approve a month of posts from one WhatsApp link. No login. Join the early access waitlist.';

export const metadata: Metadata = {
  metadataBase: new URL('https://clientokay.pages.dev'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  keywords: ['social media agency', 'client approval', 'content approval', 'social media approval tool', 'WhatsApp approval', 'agency client reporting'],
  openGraph: { type: 'website', url: '/', siteName: 'ClientOkay', title: TITLE, description: DESCRIPTION, locale: 'en_IN' },
  twitter: { card: 'summary', title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
  verification: { google: 'DIRQStHrt09oDHQKHJ1bJgQGirG328A0A-ROcMFX7MA' }, // Google Search Console
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
