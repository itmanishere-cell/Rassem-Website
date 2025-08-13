
'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { submitInquiry } from '@/app/actions';
import { useLanguage } from '@/context/language-context';
import { useToast } from "@/hooks/use-toast";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Loader2 } from 'lucide-react';

const translations = {
  en: {
    name: 'Full Name',
    email: 'Email Address',
    phone: 'Phone Number',
    product_model: 'Product Model',
    serial_number: 'Serial Number (Optional)',
    issue_description: 'Description of Issue',
    submit: 'Submit Request',
    submitting: 'Submitting...',
    success: 'Request Submitted!',
    success_desc: 'Our support team has received your request and will be in touch.',
    error: 'Submission Failed',
    error_desc: 'Something went wrong. Please try again or call us.',
    validation: {
        name_required: 'Name is required',
        email_required: 'Email is required',
        email_invalid: 'Invalid email address',
        phone_required: 'Phone number is required',
        product_model_required: 'Product model is required',
        issue_description_required: 'Please describe the issue',
    }
  },
  fa: {
    name: 'نام کامل',
    email: 'آدرس ایمیل',
    phone: 'شماره تلفن',
    product_model: 'مدل محصول',
    serial_number: 'شماره سریال (اختیاری)',
    issue_description: 'توضیحات مشکل',
    submit: 'ارسال درخواست',
    submitting: 'در حال ارسال...',
    success: 'درخواست ثبت شد!',
    success_desc: 'تیم پشتیبانی ما درخواست شما را دریافت کرد و با شما تماس خواهد گرفت.',
    error: 'ارسال ناموفق بود',
    error_desc: 'خطایی روی داد. لطفاً دوباره تلاش کنید یا با ما تماس بگیرید.',
    validation: {
        name_required: 'نام الزامی است',
        email_required: 'ایمیل الزامی است',
        email_invalid: 'آدرس ایمیل نامعتبر است',
        phone_required: 'شماره تلفن الزامی است',
        product_model_required: 'مدل محصول الزامی است',
        issue_description_required: 'لطفاً مشکل را شرح دهید',
    }
  }
};

export function ServiceForm() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [state, formAction] = useActionState(submitInquiry, null);

  const formSchema = z.object({
    name: z.string().min(1, t({ en: translations.en.validation.name_required, fa: translations.fa.validation.name_required })),
    email: z.string().email(t({ en: translations.en.validation.email_invalid, fa: translations.fa.validation.email_invalid })).min(1, t({ en: translations.en.validation.email_required, fa: translations.fa.validation.email_required })),
    phone: z.string().min(1, t({ en: translations.en.validation.phone_required, fa: translations.fa.validation.phone_required })),
    productModel: z.string().min(1, t({ en: translations.en.validation.product_model_required, fa: translations.fa.validation.product_model_required })),
    serialNumber: z.string().optional(),
    issueDescription: z.string().min(1, t({ en: translations.en.validation.issue_description_required, fa: translations.fa.validation.issue_description_required })),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", phone: "", productModel: "", serialNumber: "", issueDescription: "" },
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField control={form.control} name="name" render={({ field }) => (
            <FormItem><FormLabel>{t({ en: translations.en.name, fa: translations.fa.name })}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="email" render={({ field }) => (
            <FormItem><FormLabel>{t({ en: translations.en.email, fa: translations.fa.email })}</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="phone" render={({ field }) => (
            <FormItem><FormLabel>{t({ en: translations.en.phone, fa: translations.fa.phone })}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="productModel" render={({ field }) => (
            <FormItem><FormLabel>{t({ en: translations.en.product_model, fa: translations.fa.product_model })}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
          )} />
        </div>
        <FormField control={form.control} name="serialNumber" render={({ field }) => (
            <FormItem><FormLabel>{t({ en: translations.en.serial_number, fa: translations.fa.serial_number })}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
        )} />
        <FormField control={form.control} name="issueDescription" render={({ field }) => (
            <FormItem><FormLabel>{t({ en: translations.en.issue_description, fa: translations.fa.issue_description })}</FormLabel><FormControl><Textarea rows={5} {...field} /></FormControl><FormMessage /></FormItem>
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
