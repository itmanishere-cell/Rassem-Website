import { ContactForm } from '@/components/contact/contact-form';
import { Map } from '@/components/contact/map';
import { useLanguage } from '@/context/language-context';
import { Phone, Mail, MapPin } from 'lucide-react';
import type { Metadata } from 'next';

const translations = {
    en: {
        title: 'Contact Us',
        description: 'Get in touch with us for sales inquiries, support, or any other questions. We are here to help you.',
        formTitle: 'Send us a Message',
        contactInfo: 'Contact Information',
        address: '123 Industrial Ave, Tech City, 14567, Iran',
        phone: '+98 21 8888 8888',
        email: 'info@sterilguardsolutions.com'
    },
    fa: {
        title: 'تماس با ما',
        description: 'برای سوالات فروش، پشتیبانی یا هر سوال دیگری با ما در تماس باشید. ما اینجا هستیم تا به شما کمک کنیم.',
        formTitle: 'برای ما پیام ارسال کنید',
        contactInfo: 'اطلاعات تماس',
        address: 'خیابان صنعتی ۱۲۳، شهرک فناوری، ۱۴۵۶۷، ایران',
        phone: '۸۸۸۸ ۸۸۸۸ - ۰۲۱',
        email: 'info@sterilguardsolutions.com'
    }
}

export const metadata: Metadata = {
    title: translations.en.title,
    description: translations.en.description,
};

function LanguageContent() {
    'use client'
    const { t } = useLanguage();

    return (
        <div className="space-y-12">
            <div className="text-center">
                <h1 className="text-4xl font-bold tracking-tight text-primary">{t({ en: translations.en.title, fa: translations.fa.title })}</h1>
                <p className="mt-4 text-lg text-muted-foreground">{t({ en: translations.en.description, fa: translations.fa.description })}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <div className="space-y-8">
                    <h2 className="text-2xl font-semibold text-primary">{t({ en: translations.en.contactInfo, fa: translations.fa.contactInfo })}</h2>
                    <div className="space-y-4 text-lg">
                        <div className="flex items-center gap-4">
                            <MapPin className="h-6 w-6 text-accent" />
                            <span>{t({ en: translations.en.address, fa: translations.fa.address })}</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <Phone className="h-6 w-6 text-accent" />
                            <a href={`tel:${translations.en.phone}`} className="hover:text-accent transition-colors">{t({ en: translations.en.phone, fa: translations.fa.phone })}</a>
                        </div>
                        <div className="flex items-center gap-4">
                            <Mail className="h-6 w-6 text-accent" />
                            <a href={`mailto:${translations.en.email}`} className="hover:text-accent transition-colors">{translations.en.email}</a>
                        </div>
                    </div>
                     <div className="mt-8">
                        <Map />
                    </div>
                </div>

                 <div className="p-8 bg-card rounded-lg shadow-lg">
                    <h2 className="text-2xl font-semibold text-primary mb-6">{t({ en: translations.en.formTitle, fa: translations.fa.formTitle })}</h2>
                    <ContactForm />
                </div>
            </div>
        </div>
    );
}


export default function ContactPage() {
    return <LanguageContent />
}
