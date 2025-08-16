
'use client';

import Image from 'next/image';
import { useLanguage } from '@/context/language-context';
import { siteContent } from '@/content/site-content';

const translations = siteContent.contact;

export function Map() {
  const { language } = useLanguage();
  const content = translations[language];

  return (
    <div className="h-96 w-full rounded-lg overflow-hidden relative bg-muted">
      <Image
        src={content.image.src}
        data-ai-hint={content.image.hint}
        alt={content.image.alt}
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
        <div className="bg-background/80 p-4 rounded-md text-center">
          <h3 className="font-semibold text-primary">Company Location</h3>
          <p className="text-sm text-muted-foreground">Interactive map will be loaded here.</p>
        </div>
      </div>
    </div>
  );
}
