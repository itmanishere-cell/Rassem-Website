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

const translations = {
  en: {
    title: 'Our Main Products',
    products: [
      {
        name: 'SG-100 Medical Autoclave',
        specs: '100L Capacity | Class B | Fast Cycle',
        image: 'https://placehold.co/600x400.png',
        hint: 'medical autoclave'
      },
      {
        name: 'SG-500 Industrial Autoclave',
        specs: '500L Capacity | High Pressure | PLC Control',
        image: 'https://placehold.co/600x400.png',
        hint: 'industrial autoclave'
      },
      {
        name: 'SG-25 Dental Autoclave',
        specs: '25L Capacity | Tabletop | Quiet Operation',
        image: 'https://placehold.co/600x400.png',
        hint: 'dental autoclave'
      },
      {
        name: 'SG-1000 Research Autoclave',
        specs: '1000L Capacity | Custom Cycles | Data Logging',
        image: 'https://placehold.co/600x400.png',
        hint: 'laboratory equipment'
      },
    ],
  },
  fa: {
    title: 'محصولات اصلی ما',
    products: [
      {
        name: 'اتوکلاو پزشکی SG-100',
        specs: 'ظرفیت ۱۰۰ لیتر | کلاس B | چرخه سریع',
        image: 'https://placehold.co/600x400.png',
        hint: 'medical autoclave'
      },
      {
        name: 'اتوکلاو صنعتی SG-500',
        specs: 'ظرفیت ۵۰۰ لیتر | فشار بالا | کنترل PLC',
        image: 'https://placehold.co/600x400.png',
        hint: 'industrial autoclave'
      },
      {
        name: 'اتوکلاو دندانپزشکی SG-25',
        specs: 'ظرفیت ۲۵ لیتر | رومیزی | عملکرد بی‌صدا',
        image: 'https://placehold.co/600x400.png',
        hint: 'dental autoclave'
      },
      {
        name: 'اتوکلاو تحقیقاتی SG-1000',
        specs: 'ظرفیت ۱۰۰۰ لیتر | چرخه‌های سفارشی | ثبت داده',
        image: 'https://placehold.co/600x400.png',
        hint: 'laboratory equipment'
      },
    ],
  },
};

export function ProductShowcase() {
  const { t, language } = useLanguage();
  const products = translations[language].products;

  return (
    <section id="products" className="w-full">
      <h2 className="text-3xl font-bold text-center text-primary mb-8">{t({ en: translations.en.title, fa: translations.fa.title })}</h2>
      <Carousel
        opts={{
          align: 'start',
          loop: true,
          direction: language === 'fa' ? 'rtl' : 'ltr',
        }}
        className="w-full max-w-5xl mx-auto"
      >
        <CarouselContent>
          {products.map((product, index) => (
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
