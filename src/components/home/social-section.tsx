
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language-context';
import { siteContent } from '@/content/site-content';
import { Instagram, Linkedin, Send, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';

const translations = siteContent.home.socialSection;

const socialLinks = [
    { platform: 'instagram', icon: Instagram },
    { platform: 'linkedin', icon: Linkedin },
    { platform: 'telegram', icon: Send },
    { platform: 'whatsapp', icon: MessageSquare },
];


export function SocialSection() {
    const { language } = useLanguage();
    const content = translations[language];

    const directionStyles = language === 'fa' ? 'md:left-0 md:rounded-l-lg' : 'md:right-0 md:rounded-r-lg';
    const contentPadding = language === 'fa' ? 'md:pl-[55%]' : 'md:pr-[55%]';


    return (
        <section className="relative bg-card rounded-lg shadow-lg overflow-hidden min-h-[22rem] flex items-center">
             <div className={cn("absolute top-0 bottom-0 w-full md:w-1/2 h-full", directionStyles)}>
                <div className="relative w-full h-full">
                    <Image
                        src={translations.common.image.src}
                        data-ai-hint={translations.common.image.hint}
                        alt={translations.common.image.alt}
                        fill
                        className="object-cover"
                    />
                     <div className="absolute inset-0 bg-primary/20 md:hidden" />
                </div>
            </div>
            <div className={cn("relative z-10 p-8 md:p-12 w-full", contentPadding)}>
                 <div className="space-y-6 max-w-md">
                    <h2 className="text-3xl font-bold text-primary">{content.title}</h2>
                    <p className="text-lg text-muted-foreground">{content.description}</p>
                    <div className="flex flex-wrap gap-4">
                        {socialLinks.map(({ platform, icon: Icon }) => (
                            <Button key={platform} variant="outline" size="icon" asChild>
                                <Link href={content.links[platform as keyof typeof content.links]} target="_blank" aria-label={platform}>
                                    <Icon className="h-6 w-6" />
                                </Link>
                            </Button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
