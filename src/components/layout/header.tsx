
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/language-context';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Menu, Languages } from 'lucide-react';
import { cn } from '@/lib/utils';
import { siteContent } from '@/content/site-content';
import Image from 'next/image';
import { useHydration } from '@/hooks/use-hydration';
import { NavigationLoader } from './navigation-loader';

const navLinks = [
  { href: '/', labelKey: 'home' },
  { href: '/our-products', labelKey: 'products' },
  { href: '/about', labelKey: 'about' },
  { href: '/service', labelKey: 'service' },
  { href: '/contact', labelKey: 'contact' },
];

export function Header() {
  const { language, toggleLanguage } = useLanguage();
  const pathname = usePathname();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const content = siteContent.header[language];
  const isHydrated = useHydration();
  
  const getLabel = (key: string) => {
    return content.navLinks[key as keyof typeof content.navLinks];
  }

  return (
    <header className="bg-card shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2 text-primary hover:text-accent transition-colors">
            <Image src={siteContent.common.logoUrl} alt="brand logo" width={170} height={50} priority className="h-[50px] w-auto"/>
          </Link>
          
          {isHydrated && <nav className="hidden md:flex items-center space-x-1 rtl:space-x-reverse">
            {navLinks.map((link) => (
              <Button key={link.href} variant="ghost" asChild className={cn(
                pathname.startsWith(link.href) && link.href !== '/' || pathname === link.href ? 'text-accent font-semibold' : 'text-foreground'
              )}>
                <Link href={link.href}>{getLabel(link.labelKey)}</Link>
              </Button>
            ))}
          </nav>}

          <div className="flex items-center gap-2">
            <NavigationLoader />
            {isHydrated && <Button variant="outline" size="icon" onClick={toggleLanguage} aria-label="Toggle Language">
                <Languages className="h-5 w-5"/>
            </Button>}
            
            <div className="md:hidden">
            {isHydrated &&  <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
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
                                pathname.startsWith(link.href) && link.href !== '/' || pathname === link.href ? 'text-accent font-semibold' : 'text-foreground',
                                'hover:text-accent transition-colors'
                                )}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {getLabel(link.labelKey)}
                            </Link>
                        </SheetClose>
                    ))}
                  </div>
                </SheetContent>
              </Sheet>}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
