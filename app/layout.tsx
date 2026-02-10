import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LinguaLearn - Master Any Language',
  description: 'The most effective way to learn a new language. Join millions of learners and become fluent with gamified lessons, AI conversations, and personalized learning.',
  keywords: 'language learning, Spanish, French, German, Japanese, Chinese, Korean, learn languages, vocabulary, grammar, flashcards',
  authors: [{ name: 'LinguaLearn' }],
  openGraph: {
    title: 'LinguaLearn - Master Any Language',
    description: 'The most effective way to learn a new language',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LinguaLearn - Master Any Language',
    description: 'The most effective way to learn a new language',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#0f172a',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
