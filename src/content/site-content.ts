import { Award, Wrench, Microscope, ShieldCheck, HeartPulse } from 'lucide-react';

export const siteContent = {
  header: {
    en: {
      brand: 'RaSSem',
      navLinks: {
        home: 'Rassem',
        products: 'Products',
        about: 'About Us',
        service: 'Service',
        contact: 'Contact Us',
      },
    },
    fa: {
      brand: 'استریل‌گارد',
      navLinks: {
        home: 'خانه',
        products: 'محصولات',
        about: 'درباره ما',
        service: 'خدمات',
        contact: 'تماس با ما',
      },
    },
  },
  footer: {
    en: {
      brand: 'SterilGuard Solutions',
      slogan: 'Advanced Sterilization Autoclaves for Medical & Industrial Use.',
      contactInfo: {
        title: 'Contact Info',
        address: '123 Industrial Ave, Tech City, Iran',
        phone: '+98 21 8888 8888',
        email: 'info@sterilguardsolutions.com',
      },
      quickLinks: {
        title: 'Quick Links',
        links: [
          { href: '/about', label: 'About Us' },
          { href: '/service', label: 'After-Sales Service' },
          { href: '/contact', label: 'Contact Us' },
        ],
      },
      copyright: '© {year} SterilGuard Solutions. All Rights Reserved.',
    },
    fa: {
      brand: 'استریل‌گارد سولوشنز',
      slogan: 'اتوکلاوهای استریلیزاسیون پیشرفته برای مصارف پزشکی و صنعتی.',
      contactInfo: {
        title: 'اطلاعات تماس',
        address: 'خیابان صنعتی ۱۲۳، شهرک فناوری، ایران',
        phone: '۸۸۸۸ ۸۸۸۸ - ۰۲۱',
        email: 'info@sterilguardsolutions.com',
      },
      quickLinks: {
        title: 'لینک‌های سریع',
        links: [
          { href: '/about', label: 'درباره ما' },
          { href: '/service', label: 'خدمات پس از فروش' },
          { href: '/contact', label: 'تماس با ما' },
        ],
      },
      copyright: '© {year} استریل‌گارد سولوشنز. تمام حقوق محفوظ است.',
    },
    common: {
      phone: '+982188888888',
      email: 'info@sterilguardsolutions.com',
    }
  },
  home: {
    hero: {
      en: {
        headline: 'Advanced Sterilization for Ultimate Safety',
        subheadline: 'Providing state-of-the-art medical and industrial autoclaves, engineered for reliability and performance.',
        cta_products: 'Explore Products',
        cta_contact: 'Contact Us',
      },
      fa: {
        headline: 'استریلیزاسیون پیشرفته برای ایمنی نهایی',
        subheadline: 'ارائه اتوکلاوهای پیشرفته پزشکی و صنعتی، مهندسی شده برای قابلیت اطمینان و عملکرد بالا.',
        cta_products: 'مشاهده محصولات',
        cta_contact: 'تماس با ما',
      },
      image: {
        src: "https://placehold.co/600x400.png",
        hint: "autoclave machine",
        alt: "Sterilization Autoclave",
      }
    },
    productShowcase: {
      en: {
        title: 'Our Main Products',
        products: [
          { name: 'SG-100 Medical Autoclave', specs: '100L Capacity | Class B | Fast Cycle', image: 'https://placehold.co/600x400.png', hint: 'medical autoclave' },
          { name: 'SG-500 Industrial Autoclave', specs: '500L Capacity | High Pressure | PLC Control', image: 'https://placehold.co/600x400.png', hint: 'industrial autoclave' },
          { name: 'SG-25 Dental Autoclave', specs: '25L Capacity | Tabletop | Quiet Operation', image: 'https://placehold.co/600x400.png', hint: 'dental autoclave' },
          { name: 'SG-1000 Research Autoclave', specs: '1000L Capacity | Custom Cycles | Data Logging', image: 'https://placehold.co/600x400.png', hint: 'laboratory equipment' },
        ],
      },
      fa: {
        title: 'محصولات اصلی ما',
        products: [
          { name: 'اتوکلاو پزشکی SG-100', specs: 'ظرفیت ۱۰۰ لیتر | کلاس B | چرخه سریع', image: 'https://placehold.co/600x400.png', hint: 'medical autoclave' },
          { name: 'اتوکلاو صنعتی SG-500', specs: 'ظرفیت ۵۰۰ لیتر | فشار بالا | کنترل PLC', image: 'https://placehold.co/600x400.png', hint: 'industrial autoclave' },
          { name: 'اتوکلاو دندانپزشکی SG-25', specs: 'ظرفیت ۲۵ لیتر | رومیزی | عملکرد بی‌صدا', image: 'https://placehold.co/600x400.png', hint: 'dental autoclave' },
          { name: 'اتوکلاو تحقیقاتی SG-1000', specs: 'ظرفیت ۱۰۰۰ لیتر | چرخه‌های سفارشی | ثبت داده', image: 'https://placehold.co/600x400.png', hint: 'laboratory equipment' },
        ],
      },
    },
    companyHighlights: {
      en: {
        title: 'Why Choose SterilGuard?',
        highlights: [
          { icon: Award, title: 'Unmatched Quality', description: 'Built with premium materials and certified to meet the highest international standards for safety and reliability.' },
          { icon: Wrench, title: 'Expert Support', description: 'Our dedicated after-sales service team ensures your equipment runs smoothly with maintenance and repair services.' },
          { icon: Microscope, title: 'Cutting-Edge Innovation', description: 'We continuously invest in R&D to bring you the most advanced and efficient sterilization technology available.' },
          { icon: ShieldCheck, title: 'Proven Reliability', description: 'Trusted by hospitals, laboratories, and industries worldwide for critical sterilization applications.' },
        ],
      },
      fa: {
        title: 'چرا استریل‌گارد را انتخاب کنید؟',
        highlights: [
          { icon: Award, title: 'کیفیت بی‌نظیر', description: 'ساخته شده با مواد اولیه درجه یک و دارای گواهینامه برای مطابقت با بالاترین استانداردهای بین‌المللی ایمنی و قابلیت اطمینان.' },
          { icon: Wrench, title: 'پشتیبانی متخصص', description: 'تیم خدمات پس از فروش متعهد ما با خدمات نگهداری و تعمیر، عملکرد روان تجهیزات شما را تضمین می‌کند.' },
          { icon: Microscope, title: 'نوآوری پیشرفته', description: 'ما به طور مداوم در تحقیق و توسعه سرمایه‌گذاری می‌کنیم تا پیشرفته‌ترین و کارآمدترین فناوری استریلیزاسیون را به شما ارائه دهیم.' },
          { icon: ShieldCheck, title: 'قابلیت اطمینان اثبات شده', description: 'مورد اعتماد بیمارستان‌ها، آزمایشگاه‌ها و صنایع در سراسر جهان برای کاربردهای حیاتی استریلیزاسیون.' },
        ],
      },
    }
  },
  about: {
    en: {
        title: 'About SterilGuard Solutions',
        historyTitle: 'Our History',
        historyText: 'Founded in 1998, SterilGuard Solutions has grown from a small workshop into a leading manufacturer of sterilization autoclaves. Our journey is one of innovation, dedication to quality, and a relentless pursuit of customer satisfaction. We have consistently pushed the boundaries of technology to deliver reliable and efficient sterilization solutions for medical and industrial applications.',
        missionTitle: 'Our Mission & Vision',
        missionText: 'Our mission is to safeguard health and ensure safety by providing state-of-the-art sterilization technology. We envision a world where every medical instrument and industrial component is perfectly sterile, eliminating risks and enhancing outcomes. We are committed to sustainability, ethical practices, and continuous improvement in all aspects of our business.',
        achievementsTitle: 'Certifications & Achievements',
        achievements: [
          'ISO 13485:2016 Certified',
          'CE Marking for Medical Devices',
          'ASME Boiler and Pressure Vessel Code',
          'Good Manufacturing Practice (GMP) Compliant',
          '2022 Innovation in Sterilization Award',
        ],
    },
    fa: {
        title: 'درباره استریل‌گارد سولوشنز',
        historyTitle: 'تاریخچه ما',
        historyText: 'شرکت استریل‌گارد سولوشنز که در سال ۱۳۷۷ تأسیس شد، از یک کارگاه کوچک به یک تولیدکننده پیشرو در زمینه اتوکلاوهای استریلیزاسیون تبدیل شده است. سفر ما داستانی از نوآوری، تعهد به کیفیت و پیگیری بی‌وقفه رضایت مشتری است. ما همواره مرزهای فناوری را برای ارائه راه‌حل‌های استریلیزاسیون قابل اعتماد و کارآمد برای کاربردهای پزشکی و صنعتی جابجا کرده‌ایم.',
        missionTitle: 'مأموریت و چشم‌انداز ما',
        missionText: 'مأموریت ما حفاظت از سلامت و تضمین ایمنی با ارائه فناوری استریلیزاسیون پیشرفته است. ما جهانی را متصوریم که در آن هر ابزار پزشکی و قطعه صنعتی کاملاً استریل باشد، خطرات را از بین ببرد و نتایج را بهبود بخشد. ما به پایداری، شیوه‌های اخلاقی و بهبود مستمر در تمام جنبه‌های کسب‌وکار خود متعهد هستیم.',
        achievementsTitle: 'گواهینامه‌ها و دستاوردها',
        achievements: [
          'دارای گواهینامه ISO 13485:2016',
          'نشان CE برای تجهیزات پزشکی',
          'کد دیگ بخار و مخازن تحت فشار ASME',
          'مطابق با اصول تولید خوب (GMP)',
          'جایزه نوآوری در استریلیزاسیون ۲۰۲۲',
        ],
    }
  },
  service: {
    en: {
        title: 'After-Sales Service',
        description: 'Our commitment to you continues long after your purchase. We offer comprehensive after-sales services to ensure your equipment operates at peak performance.',
        formTitle: 'Request Service Online',
        services: [
            { title: 'Technical Support', description: 'Our expert technicians are available to help you with any operational questions or troubleshooting needs. We provide remote assistance to resolve issues quickly.', icon: Wrench },
            { title: 'Warranty & Repairs', description: 'All our products come with a comprehensive warranty. In the unlikely event of a malfunction, our certified engineers will provide prompt and effective repair services.', icon: ShieldCheck },
            { title: 'Maintenance Plans', description: 'Ensure the longevity and reliability of your autoclave with our preventive maintenance plans. Regular servicing helps prevent downtime and costly repairs.', icon: HeartPulse },
        ],
    },
    fa: {
        title: 'خدمات پس از فروش',
        description: 'تعهد ما به شما پس از خرید نیز ادامه دارد. ما خدمات پس از فروش جامعی را برای اطمینان از عملکرد بهینه تجهیزات شما ارائه می‌دهیم.',
        formTitle: 'درخواست آنلاین خدمات',
        services: [
            { title: 'پشتیبانی فنی', description: 'تکنسین‌های متخصص ما برای کمک به شما در مورد هرگونه سوال عملیاتی یا نیاز به عیب‌یابی در دسترس هستند. ما برای حل سریع مشکلات، کمک از راه دور ارائه می‌دهیم.', icon: Wrench },
            { title: 'گارانتی و تعمیرات', description: 'تمام محصولات ما با گارانتی جامع عرضه می‌شوند. در صورت بروز نقص فنی، مهندسان مجاز ما خدمات تعمیر سریع و مؤثری را ارائه خواهند داد.', icon: ShieldCheck },
            { title: 'برنامه‌های نگهداری', description: 'با برنامه‌های نگهداری پیشگیرانه ما، طول عمر و قابلیت اطمینان اتوکلاو خود را تضمین کنید. سرویس منظم به جلوگیری از توقف کار و تعمیرات پرهزینه کمک می‌کند.', icon: HeartPulse },
        ],
    },
  },
  contact: {
    en: {
        title: 'Contact Us',
        description: 'Get in touch with us for sales inquiries, support, or any other questions. We are here to help you.',
        formTitle: 'Send us a Message',
        contactInfo: 'Contact Information',
        address: '123 Industrial Ave, Tech City, 14567, Iran',
        phone: '+98 21 8888 8888',
        email: 'info@sterilguardsolutions.com'
    },
    fa: {
        title: 'تماس با ما',
        description: 'برای سوالات فروش، پشتیبانی یا هر سوال دیگری با ما در تماس باشید. ما اینجا هستیم تا به شما کمک کنیم.',
        formTitle: 'برای ما پیام ارسال کنید',
        contactInfo: 'اطلاعات تماس',
        address: 'خیابان صنعتی ۱۲۳، شهرک فناوری، ۱۴۵۶۷، ایران',
        phone: '۸۸۸۸ ۸۸۸۸ - ۰۲۱',
        email: 'info@sterilguardsolutions.com'
    }
  },
  products: {
    en: {
      title: 'Our Products',
      description: 'Browse our range of high-quality sterilization autoclaves.',
      products: Array.from({ length: 10 }, (_, i) => ({
        id: `${i + 1}`,
        name: `Product Model SG-${(i + 1) * 100}`,
        description: `This is a detailed description for Product Model SG-${(i + 1) * 100}. It is designed for maximum efficiency and reliability, meeting all the required safety standards.`,
        image: 'https://placehold.co/800x600.png',
        hint: 'autoclave product',
      })),
    },
    fa: {
      title: 'محصولات ما',
      description: 'مجموعه اتوکلاوهای استریلیزاسیون با کیفیت بالا را بررسی کنید.',
      products: Array.from({ length: 10 }, (_, i) => ({
        id: `${i + 1}`,
        name: `محصول مدل SG-${(i + 1) * 100}`,
        description: `این توضیحات دقیقی برای محصول مدل SG-${(i + 1) * 100} است. این دستگاه برای حداکثر کارایی و قابلیت اطمینان طراحی شده و تمام استانداردهای ایمنی مورد نیاز را برآورده می‌کند.`,
        image: 'https://placehold.co/800x600.png',
        hint: 'autoclave product',
      })),
    },
  }
};
