'use client';

import { useLanguage } from '@/context/language-context';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Award, Wrench, Microscope, ShieldCheck } from 'lucide-react';

const translations = {
  en: {
    title: 'Why Choose SterilGuard?',
    highlights: [
      {
        icon: Award,
        title: 'Unmatched Quality',
        description: 'Built with premium materials and certified to meet the highest international standards for safety and reliability.',
      },
      {
        icon: Wrench,
        title: 'Expert Support',
        description: 'Our dedicated after-sales service team ensures your equipment runs smoothly with maintenance and repair services.',
      },
      {
        icon: Microscope,
        title: 'Cutting-Edge Innovation',
        description: 'We continuously invest in R&D to bring you the most advanced and efficient sterilization technology available.',
      },
      {
        icon: ShieldCheck,
        title: 'Proven Reliability',
        description: 'Trusted by hospitals, laboratories, and industries worldwide for critical sterilization applications.',
      },
    ],
  },
  fa: {
    title: 'چرا استریل‌گارد را انتخاب کنید؟',
    highlights: [
      {
        icon: Award,
        title: 'کیفیت بی‌نظیر',
        description: 'ساخته شده با مواد اولیه درجه یک و دارای گواهینامه برای مطابقت با بالاترین استانداردهای بین‌المللی ایمنی و قابلیت اطمینان.',
      },
      {
        icon: Wrench,
        title: 'پشتیبانی متخصص',
        description: 'تیم خدمات پس از فروش متعهد ما با خدمات نگهداری و تعمیر، عملکرد روان تجهیزات شما را تضمین می‌کند.',
      },
      {
        icon: Microscope,
        title: 'نوآوری پیشرفته',
        description: 'ما به طور مداوم در تحقیق و توسعه سرمایه‌گذاری می‌کنیم تا پیشرفته‌ترین و کارآمدترین فناوری استریلیزاسیون را به شما ارائه دهیم.',
      },
      {
        icon: ShieldCheck,
        title: 'قابلیت اطمینان اثبات شده',
        description: 'مورد اعتماد بیمارستان‌ها، آزمایشگاه‌ها و صنایع در سراسر جهان برای کاربردهای حیاتی استریلیزاسیون.',
      },
    ],
  },
};

export function CompanyHighlights() {
  const { t, language } = useLanguage();

  return (
    <section>
      <div className="text-center">
        <h2 className="text-3xl font-bold text-primary">{t({ en: translations.en.title, fa: translations.fa.title })}</h2>
      </div>
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {translations.en.highlights.map((highlight, index) => {
          const Icon = highlight.icon;
          return (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="items-center">
                <div className="bg-accent/20 p-4 rounded-full">
                  <Icon className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="mt-4">{t({ en: highlight.title, fa: translations.fa.highlights[index].title })}</CardTitle>
              </CardHeader>
              <CardDescription className="p-6 pt-0">
                {t({ en: highlight.description, fa: translations.fa.highlights[index].description })}
              </CardDescription>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
