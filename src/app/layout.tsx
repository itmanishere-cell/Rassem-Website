import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '@/context/language-context';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from "@/components/ui/toaster";
import { cn } from '@/lib/utils';
import { Vazirmatn } from 'next/font/google';
import { Suspense } from 'react';
import { NavigationProgress } from '@/components/layout/navigation-progress';

export const metadata: Metadata = {
  title: 'SterilGuard Solutions | Advanced Sterilization Autoclaves',
  description: 'Leading manufacturer of medical and industrial sterilization autoclaves. Offering high-quality, reliable solutions with comprehensive after-sales service.',
  keywords: ['autoclave', 'sterilization', 'medical equipment', 'industrial autoclave', 'Rassem Company'],
};

const vazirmatn = Vazirmatn({
  subsets: ['latin', 'arabic'],
  display: 'swap',
  variable: '--font-vazirmatn',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("font-body antialiased bg-background text-foreground", vazirmatn.variable)}>
        <LanguageProvider>
          <Suspense>
            <NavigationProgress />
          </Suspense>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
              {children}
            </main>
            <Footer />
          </div>
          <Toaster />
        </LanguageProvider>
      </body>
    </html>
  );
}
