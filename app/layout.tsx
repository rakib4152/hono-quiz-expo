import type { Metadata } from 'next';
import { Hind_Siliguri, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const hindSiliguri = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hind-siliguri',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'QuizPulse - Mobile Quiz App (Expo & Hono)',
  description:
    'Production-ready Expo React Native & Hono RPC Quiz application featuring dynamic categories, timed challenges, instant state feedback, and score analysis.',
  openGraph: {
    title: 'QuizPulse - Mobile Quiz App (Expo & Hono)',
    description:
      'Production-ready Expo React Native & Hono RPC Quiz application featuring dynamic categories, timed challenges, instant state feedback, and score analysis.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'QuizPulse - Mobile Quiz App (Expo & Hono)',
    description:
      'Production-ready Expo React Native & Hono RPC Quiz application featuring dynamic categories, timed challenges, instant state feedback, and score analysis.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${hindSiliguri.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
