'use client';

import { useLanguage } from '@/context/language-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import { siteContent } from '@/content/site-content';

const translations = siteContent.about;

export default function AboutPage() {
  const { language } = useLanguage();
  const content = translations[language];

  return (
    <div className="space-y-12">
      <h1 className="text-4xl font-bold tracking-tight text-primary text-center">{content.title}</h1>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">{content.historyTitle}</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground leading-relaxed">
          <p>{content.historyText}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">{content.missionTitle}</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground leading-relaxed">
          <p>{content.missionText}</p>
        </CardContent>
      </Card>
      
      <section>
        <h2 className="text-3xl font-bold text-center text-primary mb-8">{content.achievementsTitle}</h2>
        <Card>
          <CardContent className="pt-6">
            <ul className="space-y-4">
              {content.achievements.map((achievement, index) => (
                <li key={index} className="flex items-center space-x-3 rtl:space-x-reverse">
                  <CheckCircle className="h-6 w-6 text-accent flex-shrink-0" />
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
