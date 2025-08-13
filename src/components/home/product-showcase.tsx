
'use client';

import { useLanguage } from '@/context/language-context';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { siteContent } from '@/content/site-content';
import { ArrowRight, ArrowLeft } from 'lucide-react';


const translations = siteContent.products;

const buttonTranslations = {
  en: 'View Details',
  fa: 'مشاهده جزئیات',
};

export function ProductShowcase() {
  const { language } = useLanguage();
  const content = translations[language];
  const buttonText = buttonTranslations[language];
  const ArrowIcon = language === 'fa' ? ArrowLeft : ArrowRight;

  return (
    <section id="products" className="w-full">
      <h2 className="text-3xl font-bold text-center text-primary mb-8">{content.title}</h2>
      <Carousel
        opts={{
          align: 'start',
          loop: true,
          direction: language === 'fa' ? 'rtl' : 'ltr',
        }}
        className="w-full max-w-6xl mx-auto"
      >
        <CarouselContent>
          {content.products.slice(0, 6).map((product, index) => (
            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
              <div className="p-2 h-full">
                <Card className="overflow-hidden group flex flex-col h-full">
                  <div className="relative w-full h-60">
                      <Image
                          src={product.image}
                          alt={product.name}
                          data-ai-hint={product.hint}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                  </div>
                  <CardContent className="flex flex-col items-center justify-between p-6 text-center w-full flex-grow">
                    <div className='w-full'>
                        <h3 className="font-semibold text-lg text-primary">{product.name}</h3>
                        <p className="text-muted-foreground text-sm mt-2 line-clamp-3 h-[60px]">{product.description}</p>
                    </div>
                    <Button asChild className="mt-4 group/button">
                      <Link href={`/products/${product.id}`}>
                        {buttonText}
                        <ArrowIcon className="ms-2 h-4 w-4 transition-transform duration-300 group-hover/button:translate-x-1 rtl:group-hover/button:-translate-x-1" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="start-8" />
        <CarouselNext className="end-8" />
      </Carousel>
    </section>
  );
}
