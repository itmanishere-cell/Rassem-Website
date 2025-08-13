
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language-context';
import { siteContent } from '@/content/site-content';
import { Instagram, Linkedin, Send, MessageSquare } from 'lucide-react';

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

    return (
        <section className="bg-card p-8 md:p-12 rounded-lg shadow-lg overflow-hidden">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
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
                <div className="relative w-full h-80 rounded-lg overflow-hidden">
                    <Image
                        src="https://placehold.co/600x400.png"
                        data-ai-hint="social media connection"
                        alt="Connect with us on social media"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>
        </section>
    );
}
