import { ServiceForm } from '@/components/service/service-form';
import { useLanguage } from '@/context/language-context';
import { Wrench, ShieldCheck, HeartPulse } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Metadata } from 'next';

const translations = {
  en: {
    title: 'After-Sales Service',
    description: 'Our commitment to you continues long after your purchase. We offer comprehensive after-sales services to ensure your equipment operates at peak performance.',
    formTitle: 'Request Service Online',
    services: [
      {
        title: 'Technical Support',
        description: 'Our expert technicians are available to help you with any operational questions or troubleshooting needs. We provide remote assistance to resolve issues quickly.',
        icon: Wrench,
      },
      {
        title: 'Warranty & Repairs',
        description: 'All our products come with a comprehensive warranty. In the unlikely event of a malfunction, our certified engineers will provide prompt and effective repair services.',
        icon: ShieldCheck,
      },
      {
        title: 'Maintenance Plans',
        description: 'Ensure the longevity and reliability of your autoclave with our preventive maintenance plans. Regular servicing helps prevent downtime and costly repairs.',
        icon: HeartPulse,
      },
    ],
  },
  fa: {
    title: 'خدمات پس از فروش',
    description: 'تعهد ما به شما پس از خرید نیز ادامه دارد. ما خدمات پس از فروش جامعی را برای اطمینان از عملکرد بهینه تجهیزات شما ارائه می‌دهیم.',
    formTitle: 'درخواست آنلاین خدمات',
    services: [
      {
        title: 'پشتیبانی فنی',
        description: 'تکنسین‌های متخصص ما برای کمک به شما در مورد هرگونه سوال عملیاتی یا نیاز به عیب‌یابی در دسترس هستند. ما برای حل سریع مشکلات، کمک از راه دور ارائه می‌دهیم.',
        icon: Wrench,
      },
      {
        title: 'گارانتی و تعمیرات',
        description: 'تمام محصولات ما با گارانتی جامع عرضه می‌شوند. در صورت بروز نقص فنی، مهندسان مجاز ما خدمات تعمیر سریع و مؤثری را ارائه خواهند داد.',
        icon: ShieldCheck,
      },
      {
        title: 'برنامه‌های نگهداری',
        description: 'با برنامه‌های نگهداری پیشگیرانه ما، طول عمر و قابلیت اطمینان اتوکلاو خود را تضمین کنید. سرویس منظم به جلوگیری از توقف کار و تعمیرات پرهزینه کمک می‌کند.',
        icon: HeartPulse,
      },
    ],
  },
};


export const metadata: Metadata = {
    title: translations.en.title,
    description: translations.en.description,
};

function LanguageContent() {
    'use client'
    const { t } = useLanguage();

    return (
        <div className="space-y-16">
            <div className="text-center">
                <h1 className="text-4xl font-bold tracking-tight text-primary">{t({ en: translations.en.title, fa: translations.fa.title })}</h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">{t({ en: translations.en.description, fa: translations.fa.description })}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {translations.en.services.map((service, index) => {
                    const Icon = service.icon;
                    return (
                        <Card key={index} className="text-center">
                            <CardHeader>
                                <div className="flex justify-center items-center mb-4">
                                    <Icon className="w-12 h-12 text-accent" />
                                </div>
                                <CardTitle>{t({ en: service.title, fa: translations.fa.services[index].title })}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{t({ en: service.description, fa: translations.fa.services[index].description })}</p>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            <div className="max-w-3xl mx-auto p-8 bg-card rounded-lg shadow-lg">
                <h2 className="text-3xl font-bold text-primary text-center mb-6">{t({ en: translations.en.formTitle, fa: translations.fa.formTitle })}</h2>
                <ServiceForm />
            </div>
        </div>
    );
}

export default function ServicePage() {
  return <LanguageContent />;
}
