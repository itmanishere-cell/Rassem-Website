import Link from 'next/link';
import { ShieldCheck, Phone, Mail, MapPin } from 'lucide-react';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity">
              <ShieldCheck className="w-8 h-8" />
              <span className="text-xl font-bold">SterilGuard Solutions</span>
            </Link>
            <p className="text-sm text-primary-foreground/70">
              Advanced Sterilization Autoclaves for Medical & Industrial Use.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li className="flex items-center justify-center md:justify-start gap-2">
                <MapPin className="w-4 h-4" />
                <span>123 Industrial Ave, Tech City, Iran</span>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2">
                <Phone className="w-4 h-4" />
                <a href="tel:+982188888888" className="hover:underline">+98 21 8888 8888</a>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:info@sterilguardsolutions.com" className="hover:underline">info@sterilguardsolutions.com</a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><Link href="/about" className="hover:underline">About Us</Link></li>
              <li><Link href="/service" className="hover:underline">After-Sales Service</Link></li>
              <li><Link href="/contact" className="hover:underline">Contact Us</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-primary-foreground/20 text-center text-sm text-primary-foreground/70">
          <p>&copy; {year} SterilGuard Solutions. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
