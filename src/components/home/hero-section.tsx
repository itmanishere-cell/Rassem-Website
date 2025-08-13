
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/language-context';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { siteContent } from '@/content/site-content';
import { cn } from '@/lib/utils';

const translations = siteContent.home.hero;

export function HeroSection() {
  const { t, language } = useLanguage();
  const content = translations[language];

  return (
    <section className="relative overflow-hidden rounded-lg bg-card p-8 md:p-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="z-10">
                <h1 className={cn(
                    "font-bold text-primary leading-relaxed",
                    language === 'fa' ? 'text-2xl md:text-3xl' : 'text-3xl md:text-4xl'
                )}>
                    {content.headline}
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    {content.subheadline}
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                    <Button size="lg" asChild>
                        <Link href="/products">
                            {content.cta_products}
                        </Link>
                    </Button>
                    <Button size="lg" variant="outline" asChild>
                        <Link href="/contact">
                            {content.cta_contact}
                            <ArrowRight className="ms-2 h-5 w-5" />
                        </Link>
                    </Button>
                </div>
            </div>
            <div className="relative h-64 md:h-full w-full">
                <Image
                    src={translations.image.src}
                    data-ai-hint={translations.image.hint}
                    alt={translations.image.alt}
                    fill
                    className="object-cover rounded-lg shadow-lg"
                    priority
                />
            </div>
        </div>
    </section>
  );
}
