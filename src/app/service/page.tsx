'use client';

import { ServiceForm } from '@/components/service/service-form';
import { useLanguage } from '@/context/language-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { siteContent } from '@/content/site-content';

const translations = siteContent.service;

export default function ServicePage() {
    const { language } = useLanguage();
    const content = translations[language];

    return (
        <div className="space-y-16">
            <div className="text-center">
                <h1 className="text-4xl font-bold tracking-tight text-primary">{content.title}</h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">{content.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {content.services.map((service, index) => {
                    const Icon = service.icon;
                    return (
                        <Card key={index} className="text-center">
                            <CardHeader>
                                <div className="flex justify-center items-center mb-4">
                                    <Icon className="w-12 h-12 text-accent" />
                                </div>
                                <CardTitle>{service.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{service.description}</p>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            <div className="max-w-3xl mx-auto p-8 bg-card rounded-lg shadow-lg">
                <h2 className="text-3xl font-bold text-primary text-center mb-6">{content.formTitle}</h2>
                <ServiceForm />
            </div>
        </div>
    );
}
