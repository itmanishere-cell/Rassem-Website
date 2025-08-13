
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/context/language-context';
import { siteContent } from '@/content/site-content';
import { Button } from '@/components/ui/button';
import { ArrowRight, ArrowLeft } from 'lucide-react';

export default function OurProductsPage() {
  const { language } = useLanguage();
  const content = siteContent.products[language];
  const ArrowIcon = language === 'fa' ? ArrowLeft : ArrowRight;
  const viewDetailsText = language === 'fa' ? 'مشاهده جزئیات' : 'View Details';

  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-primary">{content.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">{content.description}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {content.products.map((product) => (
          <div key={product.id} className="group relative flex flex-col bg-card border rounded-lg overflow-hidden shadow-sm transition-shadow hover:shadow-lg">
            <div className="relative w-full aspect-[4/3] bg-muted overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                data-ai-hint={product.hint}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-semibold text-primary">
                    <Link href={`/our-products/${product.id}`}>
                    <span className="absolute inset-0 z-10" aria-hidden="true" />
                    {product.name}
                    </Link>
                </h3>
                <p className="mt-2 text-sm text-muted-foreground flex-grow line-clamp-3">{product.description}</p>
                 <div className="mt-4">
                    <Button variant="ghost" className="p-0 h-auto text-sm font-semibold text-accent hover:text-accent group/button">
                        {viewDetailsText}
                        <ArrowIcon className="ms-2 h-4 w-4 transition-transform duration-300 rtl:group-hover/button:-translate-x-1 ltr:group-hover/button:translate-x-1" />
                    </Button>
                </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
