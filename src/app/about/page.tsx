'use client';

import { useLanguage } from '@/context/language-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { CheckCircle } from 'lucide-react';
import type { Metadata } from 'next';

const translations = {
  en: {
    title: 'About SterilGuard Solutions',
    historyTitle: 'Our History',
    historyText: 'Founded in 1998, SterilGuard Solutions has grown from a small workshop into a leading manufacturer of sterilization autoclaves. Our journey is one of innovation, dedication to quality, and a relentless pursuit of customer satisfaction. We have consistently pushed the boundaries of technology to deliver reliable and efficient sterilization solutions for medical and industrial applications.',
    missionTitle: 'Our Mission & Vision',
    missionText: 'Our mission is to safeguard health and ensure safety by providing state-of-the-art sterilization technology. We envision a world where every medical instrument and industrial component is perfectly sterile, eliminating risks and enhancing outcomes. We are committed to sustainability, ethical practices, and continuous improvement in all aspects of our business.',
    teamTitle: 'Meet Our Team',
    achievementsTitle: 'Certifications & Achievements',
    achievements: [
      'ISO 13485:2016 Certified',
      'CE Marking for Medical Devices',
      'ASME Boiler and Pressure Vessel Code',
      'Good Manufacturing Practice (GMP) Compliant',
      '2022 Innovation in Sterilization Award',
    ],
    team: [
      { name: 'Dr. Arash Kamali', role: 'CEO & Founder' },
      { name: 'Ms. Maryam Heidari', role: 'Head of Engineering' },
      { name: 'Mr. Reza Abbasi', role: 'Sales Director' },
      { name: 'Ms. Shirin Nazari', role: 'Quality Assurance Manager' },
    ],
  },
  fa: {
    title: 'درباره استریل‌گارد سولوشنز',
    historyTitle: 'تاریخچه ما',
    historyText: 'شرکت استریل‌گارد سولوشنز که در سال ۱۳۷۷ تأسیس شد، از یک کارگاه کوچک به یک تولیدکننده پیشرو در زمینه اتوکلاوهای استریلیزاسیون تبدیل شده است. سفر ما داستانی از نوآوری، تعهد به کیفیت و پیگیری بی‌وقفه رضایت مشتری است. ما همواره مرزهای فناوری را برای ارائه راه‌حل‌های استریلیزاسیون قابل اعتماد و کارآمد برای کاربردهای پزشکی و صنعتی جابجا کرده‌ایم.',
    missionTitle: 'مأموریت و چشم‌انداز ما',
    missionText: 'مأموریت ما حفاظت از سلامت و تضمین ایمنی با ارائه فناوری استریلیزاسیون پیشرفته است. ما جهانی را متصوریم که در آن هر ابزار پزشکی و قطعه صنعتی کاملاً استریل باشد، خطرات را از بین ببرد و نتایج را بهبود بخشد. ما به پایداری، شیوه‌های اخلاقی و بهبود مستمر در تمام جنبه‌های کسب‌وکار خود متعهد هستیم.',
    teamTitle: 'با تیم ما آشنا شوید',
    achievementsTitle: 'گواهینامه‌ها و دستاوردها',
    achievements: [
      'دارای گواهینامه ISO 13485:2016',
      'نشان CE برای تجهیزات پزشکی',
      'کد دیگ بخار و مخازن تحت فشار ASME',
      'مطابق با اصول تولید خوب (GMP)',
      'جایزه نوآوری در استریلیزاسیون ۲۰۲۲',
    ],
    team: [
      { name: 'دکتر آرش کمالی', role: 'مدیرعامل و بنیانگذار' },
      { name: 'خانم مریم حیدری', role: 'رئیس بخش مهندسی' },
      { name: 'آقای رضا عباسی', role: 'مدیر فروش' },
      { name: 'خانم شیرین نظری', role: 'مدیر تضمین کیفیت' },
    ],
  },
};

// Even with 'use client', we can still export metadata
// export const metadata: Metadata = {
//   title: translations.en.title,
//   description: translations.en.historyText,
// };


export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="space-y-12">
      <h1 className="text-4xl font-bold tracking-tight text-primary text-center">{t( {en: translations.en.title, fa: translations.fa.title })}</h1>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">{t({ en: translations.en.historyTitle, fa: translations.fa.historyTitle })}</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground leading-relaxed">
          <p>{t({ en: translations.en.historyText, fa: translations.fa.historyText })}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">{t({ en: translations.en.missionTitle, fa: translations.fa.missionTitle })}</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground leading-relaxed">
          <p>{t({ en: translations.en.missionText, fa: translations.fa.missionText })}</p>
        </CardContent>
      </Card>
      
      <section>
        <h2 className="text-3xl font-bold text-center text-primary mb-8">{t({ en: translations.en.teamTitle, fa: translations.fa.teamTitle })}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {translations.en.team.map((member, index) => (
            <Card key={index} className="text-center">
              <CardContent className="pt-6">
                <Image
                  src={`https://placehold.co/400x400.png`}
                  data-ai-hint="professional portrait"
                  alt={t({ en: translations.en.team[index].name, fa: translations.fa.team[index].name})}
                  width={120}
                  height={120}
                  className="rounded-full mx-auto mb-4 border-4 border-secondary"
                />
                <h3 className="text-lg font-semibold text-primary">{t({ en: translations.en.team[index].name, fa: translations.fa.team[index].name })}</h3>
                <p className="text-accent">{t({ en: translations.en.team[index].role, fa: translations.fa.team[index].role })}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-center text-primary mb-8">{t({ en: translations.en.achievementsTitle, fa: translations.fa.achievementsTitle })}</h2>
        <Card>
          <CardContent className="pt-6">
            <ul className="space-y-4">
              {translations.en.achievements.map((achievement, index) => (
                <li key={index} className="flex items-center space-x-3 rtl:space-x-reverse">
                  <CheckCircle className="h-6 w-6 text-accent flex-shrink-0" />
                  <span>{t({ en: translations.en.achievements[index], fa: translations.fa.achievements[index] })}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
