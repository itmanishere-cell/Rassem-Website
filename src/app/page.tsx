import { HeroSection } from '@/components/home/hero-section';
import { ProductShowcase } from '@/components/home/product-showcase';
import { CompanyHighlights } from '@/components/home/company-highlights';
import { HomeCta } from '@/components/home/home-cta';
import { SocialSection } from '@/components/home/social-section';

export default function Home() {
  return (
    <div className="space-y-16 md:space-y-24">
      <HeroSection />
      <ProductShowcase />
      <CompanyHighlights />
      <SocialSection />
      <HomeCta />
    </div>
  );
}
