
'use client';

import Image from 'next/image';
import { useLanguage } from '@/context/language-context';
import { siteContent } from '@/content/site-content';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const { language } = useLanguage();
  const product = siteContent.products[language].products.find(p => p.id === params.slug);

  if (!product) {
    notFound();
  }

  const backButtonText = language === 'fa' ? 'بازگشت به محصولات' : 'Back to Products';

  return (
    <div className="space-y-12">
      <div className="flex justify-start">
        <Button asChild variant="outline">
          <Link href="/products">
            <ArrowLeft className="me-2" />
            {backButtonText}
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-start">
        <div className="md:col-span-2">
            <div className="relative aspect-square rounded-lg overflow-hidden shadow-lg">
              <Image
                src={product.image}
                alt={product.name}
                data-ai-hint={product.hint}
                fill
                className="object-cover"
              />
            </div>
        </div>
        <div className="md:col-span-3 space-y-6">
          <h1 className="text-4xl font-bold text-primary">{product.name}</h1>
          <p className="text-lg leading-relaxed text-muted-foreground">{product.description}</p>
          {/* You can add more product details here */}
        </div>
      </div>
    </div>
  );
}
