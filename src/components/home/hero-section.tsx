'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/language-context';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const translations = {
  en: {
    headline: 'Advanced Sterilization for Ultimate Safety',
    subheadline: 'Providing state-of-the-art medical and industrial autoclaves, engineered for reliability and performance.',
    cta_products: 'Explore Products',
    cta_contact: 'Contact Us',
  },
  fa: {
    headline: 'استریلیزاسیون پیشرفته برای ایمنی نهایی',
    subheadline: 'ارائه اتوکلاوهای پیشرفته پزشکی و صنعتی، مهندسی شده برای قابلیت اطمینان و عملکرد بالا.',
    cta_products: 'مشاهده محصولات',
    cta_contact: 'تماس با ما',
  },
};

export function HeroSection() {
  const { t, language } = useLanguage();

  return (
    <section className="relative overflow-hidden rounded-lg bg-card p-8 md:p-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="z-10">
                <h1 className="text-4xl md:text-5xl font-bold text-primary leading-tight">
                    {t({ en: translations.en.headline, fa: translations.fa.headline })}
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    {t({ en: translations.en.subheadline, fa: translations.fa.subheadline })}
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                    <Button size="lg" asChild>
                        <Link href="#products">
                            {t({ en: translations.en.cta_products, fa: translations.fa.cta_products })}
                        </Link>
                    </Button>
                    <Button size="lg" variant="outline" asChild>
                        <Link href="/contact">
                            {t({ en: translations.en.cta_contact, fa: translations.fa.cta_contact })}
                            <ArrowRight className="ms-2 h-5 w-5" />
                        </Link>
                    </Button>
                </div>
            </div>
            <div className="relative h-64 md:h-full w-full">
                <Image
                    src="https://placehold.co/600x400.png"
                    data-ai-hint="autoclave machine"
                    alt="Sterilization Autoclave"
                    fill
                    className="object-cover rounded-lg shadow-lg"
                    priority
                />
            </div>
        </div>
    </section>
  );
}
