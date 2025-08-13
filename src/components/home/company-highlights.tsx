
'use client';

import { useLanguage } from '@/context/language-context';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { siteContent } from '@/content/site-content';

const translations = siteContent.home.companyHighlights;

export function CompanyHighlights() {
  const { language } = useLanguage();
  const content = translations[language];

  return (
    <section>
      <div className="text-center">
        <h2 className="text-3xl font-bold text-primary">{content.title}</h2>
      </div>
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {content.highlights.map((highlight, index) => {
          const Icon = highlight.icon;
          return (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="items-center">
                <div className="bg-accent/20 p-4 rounded-full">
                  <Icon className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="mt-4 text-xl">{highlight.title}</CardTitle>
              </CardHeader>
              <CardDescription className="p-6 pt-0">
                {highlight.description}
              </CardDescription>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
