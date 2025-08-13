
import { Award, Wrench, Microscope, ShieldCheck, HeartPulse, BookUser, FileText, Users, Phone, Package, MessageSquare } from 'lucide-react';

export const siteContent = {
  common: {
    logoUrl: 'https://res.cloudinary.com/do5c49tin/image/upload/v1755084587/LOGO_jgpqdj.png',
    footerLogoUrl: 'https://res.cloudinary.com/do5c49tin/image/upload/v1755084592/cropped-cropped-favicon-w-e1638097464747_rpr8um.png',
  },
  header: {
    en: {
      brand: 'Rasem',
      navLinks: {
        home: 'Home',
        products: 'Our products',
        about: 'About Us',
        service: 'After-Sales Service',
        contact: 'Contact Us',
      },
    },
    fa: {
      brand: 'راسم',
      navLinks: {
        home: 'خانه',
        products: 'محصولات ما',
        about: 'درباره ما',
        service: 'خدمات پس از فروش',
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
      copyright: '© {year} SterilGuard Solutions. All Rights Reserved. | V.01 Beta',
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
      copyright: '© {year} استریل‌گارد سولوشنز. تمام حقوق محفوظ است. | نسخه V.01 Beta',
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
        subheadline: 'Rasm: Leading medical and dental equipment with global quality and reliable service',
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
        src: "https://res.cloudinary.com/do5c49tin/image/upload/v1755077447/freepik__create-a-picture-for-this-title-with-our-autoclave__7984_oqjrte.png",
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
    },
    homeCta: {
      en: {
        title: 'Ready to Elevate Your Standards?',
        description: 'Our team is here to help you find the perfect sterilization solution for your needs. Contact us today for a consultation or a quote.',
        buttonText: 'Contact Us Now'
      },
      fa: {
        title: 'آماده ارتقای استانداردهای خود هستید؟',
        description: 'تیم ما آماده است تا به شما در یافتن بهترین راه‌حل استریلیزاسیون برای نیازهایتان کمک کند. برای مشاوره یا دریافت پیش‌فاکتور همین امروز با ما تماس بگیرید.',
        buttonText: 'اکنون تماس بگیرید'
      }
    },
    socialSection: {
      en: {
        title: 'Follow Us on Social Media',
        description: 'Stay up to date with our latest news, products, and innovations by following us on our social channels.',
        links: {
          instagram: 'https://instagram.com',
          linkedin: 'https://linkedin.com',
          telegram: 'https://telegram.org',
          whatsapp: 'https://whatsapp.com',
        },
      },
      fa: {
        title: 'ما را در شبکه‌های اجتماعی دنبال کنید',
        description: 'با دنبال کردن ما در شبکه‌های اجتماعی، از آخرین اخبار، محصولات و نوآوری‌های ما مطلع شوید.',
        links: {
          instagram: 'https://instagram.com',
          linkedin: 'https://linkedin.com',
          telegram: 'https://telegram.org',
          whatsapp: 'https://whatsapp.com',
        },
      },
      common: {
        image: {
          src: 'https://res.cloudinary.com/do5c49tin/image/upload/v1755085506/freepik__a-bright-explosion-of-light-at-the-center-radiatin__7985_atdcik.png',
          hint: 'social media connection',
          alt: 'Connect with us on social media',
        },
      }
    },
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
  afterSales: {
    en: {
      title: 'After-Sales Services',
      intro: 'The After-Sales and Technical Service Department aims to meet the needs of the medical community and healthcare centers by providing comprehensive services for all our devices, delivered by experienced and specialized personnel.',
      services: [
        {
          icon: BookUser,
          title: 'User Training After Installation',
          description: 'To prevent device misuse, we provide short training videos, a Persian user manual, quick installation guides, and essential operational tips. This ensures maximum efficiency and extends the lifespan of the equipment.',
        },
        {
          icon: FileText,
          title: 'Service and Maintenance Contracts',
          description: 'Through regular, pre-scheduled inspections, we significantly reduce the risk of device failure or downtime. Preventive maintenance avoids potential malfunctions and reduces long-term costs.',
        },
        {
          icon: Users,
          title: 'Ongoing Training for Experts',
          description: 'Our specialized technicians participate in periodic training sessions to stay updated with the latest advancements. We recommend using our certified experts for all repairs to avoid risks.',
        },
        {
          icon: Phone,
          title: 'Real-Time Service Support',
          description: 'Our After-Sales Service Department offers phone troubleshooting, dispatch of skilled and well-equipped technicians, and remote service support when necessary.',
        },
        {
          icon: Package,
          title: 'Spare Parts Forecasting and Supply',
          description: 'Maintaining a stock of spare parts in a secure, mechanized warehouse enables us to deliver services faster and with higher quality, minimizing your downtime.',
        },
        {
          icon: MessageSquare,
          title: 'Customer Complaints and Relationship Management',
          description: 'Our Complaints Department focuses on maximizing customer satisfaction by maintaining two-way communication and implementing corrective measures to improve product and service quality.',
        },
      ],
      cta: {
        title: 'Your Peace of Mind is Our Priority',
        description: 'We are committed to providing high-quality after-sales service to earn your trust. Contact us for any support you need.',
        button: 'Contact Us Now',
      },
    },
    fa: {
      title: 'خدمات پس از فروش',
      intro: 'واحد خدمات پس از فروش و خدمات فنی با هدف تامین نیازهای جامعه محترم پزشکی و مراکز درمانی و بهداشتی و در جهت تکمیل فرایند فروش، خدمات همه جانبه خود را برای کلیه دستگاه‌ها و تجهیزات ارائه می‌نماید.',
      services: [
        {
          icon: BookUser,
          title: 'آموزش کاربر پس از نصب',
          description: 'جهت جلوگیری از عدم استفاده از دستگاه‌ها به دلیل عدم آموزش کافی کاربران، ویدئوهای آموزشی کوتاه، دفترچه راهنمای فارسی، راهنمای نصب سریع و نکات ضروری عملکرد صحیح دستگاه ارائه می‌گردد.',
        },
        {
          icon: FileText,
          title: 'قراردادهای سرویس و نگهداری',
          description: 'بازدیدهای دوره‌ای و برنامه‌ریزی شده، ریسک از کار افتادن دستگاه را به شکل چشمگیری کاهش می‌دهد. مزیت اصلی نگهداری پیشگیرانه، جلوگیری از بروز ایرادات احتمالی در تجهیزات است.',
        },
        {
          icon: Users,
          title: 'آموزش مداوم کارشناسان فروش و خدمات',
          description: 'تکنسین‌های متخصص ما در دوره‌های آموزشی دوره‌ای که توسط نمایندگان رسمی سازنده برگزار می‌شود، شرکت می‌کنند تا همیشه با آخرین پیشرفت‌ها به‌روز باشند.',
        },
        {
          icon: Phone,
          title: 'پشتیبانی خدمات در لحظه',
          description: 'واحد خدمات پس از فروش ما، عیب‌یابی تلفنی، اعزام تکنسین‌های ماهر و مجهز و در صورت لزوم، پشتیبانی از راه دور را ارائه می‌دهد.',
        },
        {
          icon: Package,
          title: 'پیش‌بینی و تامین قطعات یدکی',
          description: 'نگهداری قطعات یدکی در انباری مکانیزه و ایمن، ما را قادر می‌سازد تا خدمات را سریع‌تر و با کیفیت بالاتر ارائه دهیم و زمان توقف دستگاه شما را به حداقل برسانیم.',
        },
        {
          icon: MessageSquare,
          title: 'مدیریت شکایات و ارتباط با مشتریان',
          description: 'واحد رسیدگی به شکایات به منظور به حداکثر رساندن رضایت مشتریان از طریق ارتباط دو سویه و اجرای اقدامات پیشگیرانه و اصلاحی جهت بهبود کیفیت محصولات و خدمات تاسیس گردیده است.',
        },
      ],
      cta: {
        title: 'آرامش خاطر شما اولویت ماست',
        description: 'ما متعهد به ارائه خدمات پس از فروش با کیفیت بالا برای جلب اعتماد شما هستیم. برای هرگونه پشتیبانی با ما تماس بگیرید.',
        button: 'اکنون با ما تماس بگیرید',
      },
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
      products: [
        {
          id: '1',
          name: 'AutoClav Onyx 8.0',
          description: 'The autoclave sterilizes medical instruments and equipment using high-pressure steam, ensuring complete elimination of bacteria, viruses, and spores. It is essential for maintaining hygiene and safety in hospitals and clinics.',
          image: 'https://res.cloudinary.com/do5c49tin/image/upload/v1755077666/Onyx_hhkspz.jpg',
          hint: 'autoclave product',
          features: [
            { title: "High-power vacuum pump", description: "(Pre Vacuum by fractional method – Post Vacuum)"},
            { title: "Dual Head technology", description: "for extended vacuum pump lifespan" },
            { title: "Three-stage incremental vacuum creation", description: "up to 0.9 bar" },
            { title: "Elegant and ergonomic design" },
            { title: "Door lock for enhanced safety", description: "(dynamic, electromagnetic, and electronic)" },
            { title: "Complete drying system", description: "using vacuum pump and double-layer radiator" },
            { title: "Manual and automatic water supply", description: "via direct connection to city water through deionizer system" },
            { title: "Available in 22L and 24L models", description: "suitable for hospitals and clinics" },
            { title: "SD Card slot", description: "for device documentation and updates" },
            { title: "Auto Test system", description: "for automatic testing of all parts during operation" },
            { title: "Operable without an operator present" },
            { title: "Chamber heats up immediately after switching on", description: "reducing preparation time" },
            { title: "Operator recognition system", description: "using username and password" },
            { title: "Very low power consumption" },
            { title: "New cooling system", description: "with double-layer radiator" },
            { title: "Advanced microprocessor system" },
            { title: "Automatic drainage of dirty water tank" },
            { title: "8 kg capacity" },
            { title: "134°C cycle (with or without cover)" },
            { title: "121°C cycle (with or without cover)" },
            { title: "134°C Fast cycle" },
            { title: "134°C Flash cycle" },
            { title: "134°C Safety cycle" },
            { title: "Prion cycle" },
            { title: "Prion Fast cycle" },
            { title: "Bowie & Dick, Helix, and Vacuum Test cycles" }
          ]
        },
        {
          id: '2',
          name: 'Product Model SG-200',
          description: `This is a detailed description for Product Model SG-200.
It is designed for maximum efficiency and reliability.
It also meets all the required safety standards.`,
          image: 'https://placehold.co/800x600.png',
          hint: 'autoclave product',
        },
        {
          id: '3',
          name: 'Product Model SG-300',
          description: 'This is a detailed description for Product Model SG-300. It is designed for maximum efficiency and reliability, meeting all the required safety standards.',
          image: 'https://placehold.co/800x600.png',
          hint: 'autoclave product',
        },
        {
          id: '4',
          name: 'Product Model SG-400',
          description: 'This is a detailed description for Product Model SG-400. It is designed for maximum efficiency and reliability, meeting all the required safety standards.',
          image: 'https://placehold.co/800x600.png',
          hint: 'autoclave product',
        },
        {
          id: '5',
          name: 'Product Model SG-500',
          description: 'This is a detailed description for Product Model SG-500. It is designed for maximum efficiency and reliability, meeting all the required safety standards.',
          image: 'https://placehold.co/800x600.png',
          hint: 'autoclave product',
        },
        {
          id: '6',
          name: 'Product Model SG-600',
          description: 'This is a detailed description for Product Model SG-600. It is designed for maximum efficiency and reliability, meeting all the required safety standards.',
          image: 'https://placehold.co/800x600.png',
          hint: 'autoclave product',
        },
        {
          id: '7',
          name: 'Product Model SG-700',
          description: 'This is a detailed description for Product Model SG-700. It is designed for maximum efficiency and reliability, meeting all the required safety standards.',
          image: 'https://placehold.co/800x600.png',
          hint: 'autoclave product',
        },
        {
          id: '8',
          name: 'Product Model SG-800',
          description: 'This is a detailed description for Product Model SG-800. It is designed for maximum efficiency and reliability, meeting all the required safety standards.',
          image: 'https://placehold.co/800x600.png',
          hint: 'autoclave product',
        },
        {
          id: '9',
          name: 'Product Model SG-900',
          description: 'This is a detailed description for Product Model SG-900. It is designed for maximum efficiency and reliability, meeting all the required safety standards.',
          image: 'https://placehold.co/800x600.png',
          hint: 'autoclave product',
        },
        {
          id: '10',
          name: 'Product Model SG-1000',
          description: 'This is a detailed description for Product Model SG-1000. It is designed for maximum efficiency and reliability, meeting all the required safety standards.',
          image: 'https://placehold.co/800x600.png',
          hint: 'autoclave product',
        },
      ],
    },
    fa: {
      title: 'محصولات ما',
      description: 'مجموعه اتوکلاوهای استریلیزاسیون با کیفیت بالا را بررسی کنید.',
      products: [
        {
          id: '1',
          name: 'اتوکلاو اونیکس ۸.۰',
          description: 'اتوکلاو با استفاده از بخار فشار قوی ابزارها و تجهیزات پزشکی را استریل می‌کند و از بین رفتن کامل باکتری‌ها، ویروس‌ها و اسپورها را تضمین می‌کند. این دستگاه برای حفظ بهداشت و ایمنی در بیمارستان‌ها و کلینیک‌ها ضروری است.',
          image: 'https://res.cloudinary.com/do5c49tin/image/upload/v1755077666/Onyx_hhkspz.jpg',
          hint: 'autoclave product',
          features: [
            { title: "پمپ وکیوم قدرتمند", description: "(Pre Vacuum به روش کسری – Post Vacuum)"},
            { title: "تکنولوژی Dual Head", description: "برای افزایش طول عمر پمپ وکیوم" },
            { title: "ایجاد وکیوم به صورت سه مرحله‌ای", description: "تا 0.9- بار" },
            { title: "طراحی زیبا و ارگونومیک" },
            { title: "قفل درب برای ایمنی بیشتر", description: "(دینامیکی، الکترومغناطیسی و الکترونیکی)" },
            { title: "سیستم خشک‌کن کامل", description: "با استفاده از پمپ وکیوم و رادیاتور دولایه" },
            { title: "آبگیری دستی و اتوماتیک", description: "از طریق اتصال مستقیم به آب شهری با سیستم دیونایزر" },
            { title: "موجود در مدل‌های 22 و 24 لیتری", description: "مناسب برای بیمارستان‌ها و کلینیک‌ها" },
            { title: "اسلات کارت SD", description: "برای مستندسازی و به‌روزرسانی دستگاه" },
            { title: "سیستم Auto Test", description: "برای تست خودکار تمام قطعات حین کار" },
            { title: "قابلیت کار بدون حضور اپراتور" },
            { title: "گرم شدن چمبر بلافاصله پس از روشن شدن", description: "کاهش زمان آماده‌سازی" },
            { title: "سیستم شناسایی اپراتور", description: "با نام کاربری و رمز عبور" },
            { title: "مصرف برق بسیار پایین" },
            { title: "سیستم خنک‌کننده جدید", description: "با رادیاتور دولایه" },
            { title: "سیستم میکروپروسسوری پیشرفته" },
            { title: "تخلیه خودکار مخزن آب کثیف" },
            { title: "ظرفیت 8 کیلوگرم" },
            { title: "سیکل 134 درجه سانتی‌گراد (با و بدون پوشش)" },
            { title: "سیکل 121 درجه سانتی‌گراد (با و بدون پوشش)" },
            { title: "سیکل سریع 134 درجه" },
            { title: "سیکل فلش 134 درجه" },
            { title: "سیکل ایمنی 134 درجه" },
            { title: "سیکل پریون" },
            { title: "سیکل سریع پریون" },
            { title: "سیکل‌های تست Bowie & Dick, Helix و Vacuum" }
          ]
        },
        {
          id: '2',
          name: 'محصول مدل SG-200',
          description: `این توضیحات دقیقی برای محصول مدل SG-200 است.
این دستگاه برای حداکثر کارایی و قابلیت اطمینان طراحی شده است.
همچنین تمام استانداردهای ایمنی مورد نیاز را برآورده می‌کند.`,
          image: 'https://placehold.co/800x600.png',
          hint: 'autoclave product',
        },
        {
          id: '3',
          name: 'محصول مدل SG-300',
          description: 'این توضیحات دقیقی برای محصول مدل SG-300 است. این دستگاه برای حداکثر کارایی و قابلیت اطمینان طراحی شده و تمام استانداردهای ایمنی مورد نیاز را برآورده می‌کند.',
          image: 'https://placehold.co/800x600.png',
          hint: 'autoclave product',
        },
        {
          id: '4',
          name: 'محصول مدل SG-400',
          description: 'این توضیحات دقیقی برای محصول مدل SG-400 است. این دستگاه برای حداکثر کارایی و قابلیت اطمینان طراحی شده و تمام استانداردهای ایمنی مورد نیاز را برآورده می‌کند.',
          image: 'https://placehold.co/800x600.png',
          hint: 'autoclave product',
        },
        {
          id: '5',
          name: 'محصول مدل SG-500',
          description: 'این توضیحات دقیقی برای محصول مدل SG-500 است. این دستگاه برای حداکثر کارایی و قابلیت اطمینان طراحی شده و تمام استانداردهای ایمنی مورد نیاز را برآورده می‌کند.',
          image: 'https://placehold.co/800x600.png',
          hint: 'autoclave product',
        },
        {
          id: '6',
          name: 'محصول مدل SG-600',
          description: 'این توضیحات دقیقی برای محصول مدل SG-600 است. این دستگاه برای حداکثر کارایی و قابلیت اطمینان طراحی شده و تمام استانداردهای ایمنی مورد نیاز را برآورده می‌کند.',
          image: 'https://placehold.co/800x600.png',
          hint: 'autoclave product',
        },
        {
          id: '7',
          name: 'محصول مدل SG-700',
          description: 'این توضیحات دقیقی برای محصول مدل SG-700 است. این دستگاه برای حداکثر کارایی و قابلیت اطمینان طراحی شده و تمام استانداردهای ایمنی مورد نیاز را برآورده می‌کند.',
          image: 'https://placehold.co/800x600.png',
          hint: 'autoclave product',
        },
        {
          id: '8',
          name: 'محصول مدل SG-800',
          description: 'این توضیحات دقیقی برای محصول مدل SG-800 است. این دستگاه برای حداکثر کارایی و قابلیت اطمینان طراحی شده و تمام استانداردهای ایمنی مورد نیاز را برآورده می‌کند.',
          image: 'https://placehold.co/800x600.png',
          hint: 'autoclave product',
        },
        {
          id: '9',
          name: 'محصول مدل SG-900',
          description: 'این توضیحات دقیقی برای محصول مدل SG-900 است. این دستگاه برای حداکثر کارایی و قابلیت اطمینان طراحی شده و تمام استانداردهای ایمنی مورد نیاز را برآورده می‌کند.',
          image: 'https://placehold.co/800x600.png',
          hint: 'autoclave product',
        },
        {
          id: '10',
          name: 'محصول مدل SG-1000',
          description: 'این توضیحات دقیقی برای محصول مدل SG-1000 است. این دستگاه برای حداکثر کارایی و قابلیت اطمینان طراحی شده و تمام استانداردهای ایمنی مورد نیاز را برآورده می‌کند.',
          image: 'https://placehold.co/800x600.png',
          hint: 'autoclave product',
        },
      ],
    },
  }
};
