'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { submitInquiry } from '@/app/actions';
import { useLanguage } from '@/context/language-context';
import { useToast } from "@/hooks/use-toast"
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Loader2 } from 'lucide-react';

const translations = {
    en: {
        name: 'Full Name',
        email: 'Email Address',
        subject: 'Subject',
        message: 'Your Message',
        submit: 'Send Message',
        submitting: 'Sending...',
        success: 'Message Sent!',
        success_desc: 'Thank you for contacting us. We will get back to you shortly.',
        error: 'Submission Failed',
        error_desc: 'Something went wrong. Please try again.',
        validation: {
            name_required: 'Name is required',
            email_required: 'Email is required',
            email_invalid: 'Invalid email address',
            subject_required: 'Subject is required',
            message_required: 'Message is required',
        }
    },
    fa: {
        name: 'نام کامل',
        email: 'آدرس ایمیل',
        subject: 'موضوع',
        message: 'پیام شما',
        submit: 'ارسال پیام',
        submitting: 'در حال ارسال...',
        success: 'پیام ارسال شد!',
        success_desc: 'از تماس شما متشکریم. به زودی با شما تماس خواهیم گرفت.',
        error: 'ارسال ناموفق بود',
        error_desc: 'خطایی روی داد. لطفا دوباره تلاش کنید.',
        validation: {
            name_required: 'نام الزامی است',
            email_required: 'ایمیل الزامی است',
            email_invalid: 'آدرس ایمیل نامعتبر است',
            subject_required: 'موضوع الزامی است',
            message_required: 'پیام الزامی است',
        }
    }
};

export function ContactForm() {
    const { t, language } = useLanguage();
    const { toast } = useToast();
    const [state, formAction] = useActionState(submitInquiry, null);

    const formSchema = z.object({
        name: z.string().min(1, t({ en: translations.en.validation.name_required, fa: translations.fa.validation.name_required })),
        email: z.string().email(t({ en: translations.en.validation.email_invalid, fa: translations.fa.validation.email_invalid })).min(1, t({ en: translations.en.validation.email_required, fa: translations.fa.validation.email_required })),
        subject: z.string().min(1, t({ en: translations.en.validation.subject_required, fa: translations.fa.validation.subject_required })),
        message: z.string().min(1, t({ en: translations.en.validation.message_required, fa: translations.fa.validation.message_required })),
    });

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: { name: "", email: "", subject: "", message: "" },
    });

    useEffect(() => {
        if (state?.success === true) {
            toast({ title: t({ en: translations.en.success, fa: translations.fa.success }), description: t({ en: translations.en.success_desc, fa: translations.fa.success_desc }) });
            form.reset();
        } else if (state?.success === false) {
            toast({ variant: "destructive", title: t({ en: translations.en.error, fa: translations.fa.error }), description: state.message || t({ en: translations.en.error_desc, fa: translations.fa.error_desc }) });
        }
    }, [state, t, toast, form]);

    return (
        <Form {...form}>
            <form action={formAction} className="space-y-6">
                <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem>
                        <FormLabel>{t({ en: translations.en.name, fa: translations.fa.name })}</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
                 <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem>
                        <FormLabel>{t({ en: translations.en.email, fa: translations.fa.email })}</FormLabel>
                        <FormControl><Input type="email" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
                 <FormField control={form.control} name="subject" render={({ field }) => (
                    <FormItem>
                        <FormLabel>{t({ en: translations.en.subject, fa: translations.fa.subject })}</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
                 <FormField control={form.control} name="message" render={({ field }) => (
                    <FormItem>
                        <FormLabel>{t({ en: translations.en.message, fa: translations.fa.message })}</FormLabel>
                        <FormControl><Textarea rows={5} {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
                <SubmitButton />
            </form>
        </Form>
    );
}

function SubmitButton() {
    const { pending } = useFormStatus();
    const { t } = useLanguage();
    return (
        <Button type="submit" disabled={pending} className="w-full">
            {pending ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t({ en: translations.en.submitting, fa: translations.fa.submitting })}
                </>
            ) : (
                t({ en: translations.en.submit, fa: translations.fa.submit })
            )}
        </Button>
    );
}
