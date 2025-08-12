import { HeroSection } from '@/components/home/hero-section';
import { ProductShowcase } from '@/components/home/product-showcase';
import { CompanyHighlights } from '@/components/home/company-highlights';

export default function Home() {
  return (
    <div className="space-y-16 md:space-y-24">
      <HeroSection />
      <ProductShowcase />
      <CompanyHighlights />
    </div>
  );
}
