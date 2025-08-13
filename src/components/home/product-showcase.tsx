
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

function ProductCard({ product }: { product: any }) {
    const { language } = useLanguage();
    const buttonText = buttonTranslations[language];
    const ArrowIcon = language === 'fa' ? ArrowLeft : ArrowRight;

    return (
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
            <CardContent className="flex flex-col flex-grow items-center justify-between p-6 text-center w-full">
                <div className='w-full'>
                    <h3 className="font-semibold text-lg text-primary">{product.name}</h3>
                    <p className="text-muted-foreground text-sm mt-2 line-clamp-3 h-[60px]">{product.description}</p>
                </div>
                <Button asChild className="mt-4 group/button">
                    <Link href={`/our-products/${product.id}`}>
                        {buttonText}
                        <ArrowIcon className="ms-2 h-4 w-4 transition-transform duration-300 rtl:group-hover/button:-translate-x-1 ltr:group-hover/button:translate-x-1" />
                    </Link>
                </Button>
            </CardContent>
        </Card>
    )
}

export function ProductShowcase() {
  const { language } = useLanguage();
  const content = translations[language];

  return (
    <section id="products" className="w-full">
      <h2 className="text-3xl font-bold text-center text-primary mb-8">{content.title}</h2>
      
      {language === 'fa' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {content.products.slice(0, 3).map((product, index) => (
                <div key={index} className="p-2">
                    <ProductCard product={product} />
                </div>
            ))}
        </div>
      ) : (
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
                    <div className="p-2">
                        <ProductCard product={product} />
                    </div>
                </CarouselItem>
            ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
        </Carousel>
      )}
    </section>
  );
}
