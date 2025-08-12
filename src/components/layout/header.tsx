'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/language-context';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Menu, X, ShieldCheck, Languages } from 'lucide-react';
import { cn } from '@/lib/utils';

const navTranslations = {
  en: {
    home: 'Home',
    about: 'About Us',
    contact: 'Contact Us',
    service: 'Service',
  },
  fa: {
    home: 'خانه',
    about: 'درباره ما',
    contact: 'تماس با ما',
    service: 'خدمات',
  },
};

export function Header() {
  const { language, toggleLanguage, t } = useLanguage();
  const pathname = usePathname();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', labelKey: 'home' },
    { href: '/about', labelKey: 'about' },
    { href: '/service', labelKey: 'service' },
    { href: '/contact', labelKey: 'contact' },
  ];

  const translatedLinks = {
      home: t({ en: 'Home', fa: 'خانه' }),
      about: t({ en: 'About Us', fa: 'درباره ما' }),
      service: t({ en: 'After-Sales Service', fa: 'خدمات پس از فروش' }),
      contact: t({ en: 'Contact Us', fa: 'تماس با ما' }),
  }

  return (
    <header className="bg-card shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2 text-primary hover:text-accent transition-colors">
            <ShieldCheck className="w-8 h-8" />
            <span className="text-xl font-bold">SterilGuard</span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-1 rtl:space-x-reverse">
            {navLinks.map((link) => (
              <Button key={link.href} variant="ghost" asChild className={cn(
                pathname === link.href ? 'text-accent font-semibold' : 'text-foreground',
                'hover:text-accent'
              )}>
                <Link href={link.href}>{translatedLinks[link.labelKey as keyof typeof translatedLinks]}</Link>
              </Button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={toggleLanguage} aria-label="Toggle Language">
                <Languages className="h-5 w-5"/>
            </Button>
            
            <div className="md:hidden">
              <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side={language === 'fa' ? 'right' : 'left'}>
                  <div className="flex flex-col space-y-6 pt-10">
                    {navLinks.map((link) => (
                        <SheetClose key={link.href} asChild>
                            <Link
                                href={link.href}
                                className={cn(
                                'text-lg',
                                pathname === link.href ? 'text-accent font-semibold' : 'text-foreground',
                                'hover:text-accent transition-colors'
                                )}
                            >
                                {translatedLinks[link.labelKey as keyof typeof translatedLinks]}
                            </Link>
                        </SheetClose>
                    ))}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
