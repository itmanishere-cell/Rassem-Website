
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language-context';
import { siteContent } from '@/content/site-content';
import { ArrowRight, ArrowLeft } from 'lucide-react';

const translations = siteContent.home.homeCta;

export function HomeCta() {
  const { language } = useLanguage();
  const content = translations[language];
  const ArrowIcon = language === 'fa' ? ArrowLeft : ArrowRight;

  return (
    <section className="bg-card py-12 px-4 sm:px-6 lg:px-8 rounded-lg shadow-lg text-center">
      <h2 className="text-3xl font-bold text-primary">{content.title}</h2>
      <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
        {content.description}
      </p>
      <div className="mt-8">
        <Button size="lg" asChild className="group">
          <Link href="/contact">
            {content.buttonText}
            <ArrowIcon className="ms-2 h-5 w-5 transition-transform duration-300 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
