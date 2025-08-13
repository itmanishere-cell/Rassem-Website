
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/context/language-context';
import { siteContent } from '@/content/site-content';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ProductsPage() {
  const { language } = useLanguage();
  const content = siteContent.products[language];

  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-primary">{content.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{content.description}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {content.products.map((product) => (
          <Link key={product.id} href={`/products/${product.id}`} legacyBehavior>
            <a className="block group">
              <Card className="overflow-hidden h-full transition-shadow duration-300 hover:shadow-xl">
                <div className="relative w-full h-60">
                  <Image
                    src={product.image}
                    alt={product.name}
                    data-ai-hint={product.hint}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-lg text-primary">{product.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-3">{product.description}</p>
                </CardContent>
              </Card>
            </a>
          </Link>
        ))}
      </div>
    </div>
  );
}
