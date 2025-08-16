
'use client';

import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import { siteContent } from '@/content/site-content';
import Image from 'next/image';
import { useHydration } from '@/hooks/use-hydration';
import { cn } from '@/lib/utils';

export function Footer() {
  const year = new Date().getFullYear();
  const { language } = useLanguage();
  const isHydrated = useHydration();
  const content = siteContent.footer[language];
  const commonContent = siteContent.footer.common;

  if (!isHydrated) {
    return null;
  }

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left rtl:md:text-right">
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity">
              <Image src={siteContent.common.footerLogoUrl} alt="brand logo" width={170} height={50} className="h-[50px] w-auto" />
            </Link>
            <p className="text-sm text-primary-foreground/70">
              {content.slogan}
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">{content.contactInfo.title}</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li className="flex items-center justify-center md:justify-start gap-2">
                <MapPin className="w-4 h-4" />
                <span>{content.contactInfo.address}</span>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2">
                <Phone className="w-4 h-4" />
                <a href={`tel:${commonContent.phone}`} className="hover:underline">{content.contactInfo.phone}</a>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2">
                <Mail className="w-4 h-4" />
                <a href={`mailto:${commonContent.email}`} className="hover:underline">{content.contactInfo.email}</a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">{content.quickLinks.title}</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              {content.quickLinks.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:underline">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-primary-foreground/20 text-center text-sm text-primary-foreground/70">
          <p>{content.copyright.replace('{year}', year.toString())}</p>
        </div>
      </div>
    </footer>
  );
}
