import type { Metadata } from 'next';
import { Outfit, JetBrains_Mono } from 'next/font/google';
import { AppProvider } from '@/context/AppContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingChat from '@/components/FloatingChat';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'HOSTBABYNA.COM - Fast, Secure & Reliable Enterprise Web Hosting',
  description: 'Launch your website and grow your reseller hosting business with enterprise-grade infrastructure powered by LiteSpeed, CloudLinux, Imunify360 and NVMe SSD Storage.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <body 
        suppressHydrationWarning 
        className="font-sans antialiased text-slate-100 bg-slate-950 min-h-screen flex flex-col selection:bg-purple-500/20 selection:text-purple-300"
      >
        <AppProvider>
          <Navbar />
          <main className="flex-1 overflow-x-hidden">
            {children}
          </main>
          <Footer />
          <FloatingChat />
        </AppProvider>
      </body>
    </html>
  );
}
