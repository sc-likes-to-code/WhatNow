import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { LocationProvider } from '@/context/LocationContext';
import { GlobalChatbot } from '@/components/chat/GlobalChatbot';

export const metadata: Metadata = {
  title: 'WhatNow? — Emergency Response Engine',
  description: 'Something happened? Know what to do next. WhatNow? is a digital first-response platform for everyday emergencies.',
  keywords: [
    'lost phone',
    'stolen card',
    'account hacked',
    'lost passport',
    'missed flight',
    'car accident',
    'emergency checklist',
    'what to do',
  ],
  icons: {
    icon: '/icon.png',
    shortcut: '/favicon.png',
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'WhatNow? — Emergency Response Engine',
    description: 'Something happened? Know what to do next.',
    url: 'https://whatnow.app',
    siteName: 'WhatNow?',
    type: 'website',
    images: [{ url: '/logo.png', width: 512, height: 512, alt: 'WhatNow? Logo' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col antialiased selection:bg-amber-200 selection:text-amber-900">
        <LocationProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <GlobalChatbot />
        </LocationProvider>
      </body>
    </html>
  );
}
