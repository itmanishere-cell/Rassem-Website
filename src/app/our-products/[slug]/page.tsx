
'use client';

import Image from 'next/image';
import { useLanguage } from '@/context/language-context';
import { siteContent } from '@/content/site-content';
import { notFound, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, Thermometer, Zap, Lock, Package, Droplets, User, Power, Wind, Cpu, HardDrive, TestTube2, AlertTriangle, Layers } from 'lucide-react';

export default function ProductDetailPage() {
  const params = useParams();
  const { language } = useLanguage();
  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;
  const product = siteContent.products[language].products.find(p => p.id === slug);


  if (!product) {
    notFound();
  }

  const backButtonText = language === 'fa' ? 'بازگشت به محصولات' : 'Back to Products';

  const icons: { [key: string]: React.ElementType } = {
    "High-power vacuum pump": Zap,
    "Dual Head technology": Layers,
    "Three-stage incremental vacuum creation": Thermometer,
    "Elegant and ergonomic design": Package,
    "Door lock for enhanced safety": Lock,
    "Complete drying system": Wind,
    "Manual and automatic water supply": Droplets,
    "Available in 22L and 24L models": Package,
    "SD Card slot": HardDrive,
    "Auto Test system": TestTube2,
    "Operable without an operator present": User,
    "Chamber heats up immediately after switching on": Power,
    "Operator recognition system": User,
    "Very low power consumption": Power,
    "New cooling system": Wind,
    "Advanced microprocessor system": Cpu,
    "Automatic drainage of dirty water tank": Droplets,
    "8 kg capacity": Package,
    "Bowie & Dick, Helix, and Vacuum Test cycles": TestTube2,
    "Prion cycle": AlertTriangle
  };

  const cycles = product.features?.filter(f => f.title.includes('cycle')) ?? [];
  const otherFeatures = product.features?.filter(f => !f.title.includes('cycle')) ?? [];

  return (
    <div className="space-y-12">
      <div className="flex justify-start">
        <Button asChild variant="outline">
          <Link href="/our-products">
            <ArrowLeft className="me-2" />
            {backButtonText}
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <div className="md:col-span-1 space-y-4">
            <div className="relative aspect-square rounded-lg overflow-hidden shadow-lg max-w-md mx-auto">
              <Image
                src={product.image}
                alt={product.name}
                data-ai-hint={product.hint}
                fill
                className="object-cover"
              />
            </div>
            <p className="text-muted-foreground text-center max-w-md mx-auto">{product.description}</p>
        </div>
        <div className="md:col-span-1 space-y-8">
          <h1 className="text-4xl font-bold text-primary">{product.name}</h1>
          
          <div>
            <h2 className="text-2xl font-semibold text-primary mb-4 border-b pb-2">{language === 'fa' ? 'ویژگی‌های کلیدی' : 'Key Features'}</h2>
            <ul className="space-y-3 text-muted-foreground">
                {otherFeatures.map((feature, index) => {
                    const Icon = icons[feature.title] || CheckCircle;
                    return(
                        <li key={index} className="flex items-start gap-3">
                            <Icon className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                            <div>
                                <span className="font-semibold text-card-foreground">{feature.title}</span>
                                {feature.description && <p className="text-sm">{feature.description}</p>}
                            </div>
                        </li>
                    )
                })}
            </ul>
          </div>

          {cycles.length > 0 && (
            <div>
              <h2 className="text-2xl font-semibold text-primary mb-4 border-b pb-2">{language === 'fa' ? 'سیکل‌های کاری' : 'Working Cycles'}</h2>
              <ul className="space-y-3 text-muted-foreground columns-1 sm:columns-2">
                  {cycles.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                           <CheckCircle className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                          <span>{feature.title}</span>
                      </li>
                  ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
