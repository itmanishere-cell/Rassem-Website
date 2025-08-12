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
import { siteContent } from '@/content/site-content';

const translations = siteContent.home.productShowcase;

export function ProductShowcase() {
  const { language } = useLanguage();
  const content = translations[language];

  return (
    <section id="products" className="w-full">
      <h2 className="text-3xl font-bold text-center text-primary mb-8">{content.title}</h2>
      <Carousel
        opts={{
          align: 'start',
          loop: true,
          direction: language === 'fa' ? 'rtl' : 'ltr',
        }}
        className="w-full max-w-5xl mx-auto"
      >
        <CarouselContent>
          {content.products.map((product, index) => (
            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
              <div className="p-1">
                <Card className="overflow-hidden group">
                  <CardContent className="flex flex-col items-center justify-center p-0">
                    <div className="relative w-full h-60">
                        <Image
                            src={product.image}
                            alt={product.name}
                            data-ai-hint={product.hint}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                    </div>
                    <div className="p-6 text-center w-full">
                        <h3 className="font-semibold text-lg text-primary">{product.name}</h3>
                        <p className="text-muted-foreground text-sm mt-1">{product.specs}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </section>
  );
}
