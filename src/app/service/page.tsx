
'use client';

import Image from 'next/image';
import { useLanguage } from '@/context/language-context';
import { siteContent } from '@/content/site-content';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const translations = siteContent.afterSales;

export default function AfterSalesPage() {
  const { language } = useLanguage();
  const content = translations[language];

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="relative -mx-4 -mt-8 sm:-mx-6 lg:-mx-8">
        <div className="relative h-64 w-full">
          <Image
            src="https://placehold.co/1600x600.png"
            data-ai-hint="customer service team"
            alt="After-Sales Service"
            className="object-cover"
            fill
            priority
          />
          <div className="absolute inset-0 bg-primary/70" />
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-primary-foreground p-4">
          <h1 className="text-4xl md:text-5xl font-bold">{content.title}</h1>
          <p className="mt-4 max-w-3xl text-lg text-primary-foreground/80">{content.intro}</p>
        </div>
      </section>

      {/* Services Accordion */}
      <section className="max-w-4xl mx-auto">
        <Accordion type="single" collapsible className="w-full">
          {content.services.map((service, index) => {
            const Icon = service.icon;
            return (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-xl hover:no-underline">
                  <div className="flex items-center gap-4">
                    <Icon className="h-8 w-8 text-accent" />
                    {service.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground leading-relaxed pl-12">
                  {service.description}
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </section>

      {/* Call to Action Section */}
      <section className="text-center bg-card p-12 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-primary">{content.cta.title}</h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          {content.cta.description}
        </p>
        <div className="mt-8">
          <Button size="lg" asChild className="group">
            <Link href="/contact">
              {content.cta.button}
              <ArrowRight className="ms-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
