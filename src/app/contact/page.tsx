
'use client'

import { Map } from '@/components/contact/map';
import { useLanguage } from '@/context/language-context';
import { Phone, Mail, MapPin } from 'lucide-react';
import { siteContent } from '@/content/site-content';

const translations = siteContent.contact;

function EmbeddedContactForm() {
  return (
    <div className="rounded-3xl overflow-hidden mt-8">
      <iframe
        onLoad={(e) => {
          if (typeof parent !== 'undefined') {
              parent.scrollTo(0, 0);
          }
        }}
        height="550"
        allowtransparency="true"
        frameBorder="0"
        scrolling="yes"
        style={{ width: '100%', border: 'none' }}
        src="https://arvand.formaloo.co/hms835"
        id="formalooIframe"
        title="Contact Form"
      ></iframe>
    </div>
  );
}


export default function ContactPage() {
    const { language } = useLanguage();
    const content = translations[language];

    return (
        <div className="space-y-12">
            <div className="text-center">
                <h1 className="text-4xl font-bold tracking-tight text-primary">{content.title}</h1>
                <p className="mt-4 text-lg text-muted-foreground">{content.description}</p>
            </div>

            <div className="w-full">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-semibold text-primary">{content.formTitle}</h2>
                </div>
                <EmbeddedContactForm />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start pt-8">
                <div className="space-y-8">
                    <h2 className="text-2xl font-semibold text-primary">{content.contactInfo}</h2>
                    <div className="space-y-4 text-lg">
                        <div className="flex items-center gap-4">
                            <MapPin className="h-6 w-6 text-accent" />
                            <span>{content.address}</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <Phone className="h-6 w-6 text-accent" />
                            <a href={`tel:${translations.en.phone}`} className="hover:text-accent transition-colors">{content.phone}</a>
                        </div>
                        <div className="flex items-center gap-4">
                            <Mail className="h-6 w-6 text-accent" />
                            <a href={`mailto:${translations.en.email}`} className="hover:text-accent transition-colors">{content.email}</a>
                        </div>
                    </div>
                </div>

                <div className="w-full">
                    <Map />
                </div>
            </div>
        </div>
    );
}
