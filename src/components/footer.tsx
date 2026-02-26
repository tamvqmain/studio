import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/5 bg-background py-12">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <ShieldCheck className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold">PrimeKey</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Premium digital assets and account provisioning with instant delivery. Trusted by over 10k users worldwide.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Products</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/shop" className="hover:text-primary transition-colors">All Services</Link></li>
              <li><Link href="/shop?cat=ai" className="hover:text-primary transition-colors">AI Accounts</Link></li>
              <li><Link href="/shop?cat=streaming" className="hover:text-primary transition-colors">Streaming Upgrades</Link></li>
              <li><Link href="/shop?cat=tools" className="hover:text-primary transition-colors">Productivity Tools</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary transition-colors">FAQs</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Help Center</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Refund Policy</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Trust</h4>
            <div className="flex flex-wrap gap-4">
              <div className="h-8 w-24 rounded bg-white/5 flex items-center justify-center text-[10px] border border-white/10 uppercase tracking-widest">Stripe</div>
              <div className="h-8 w-24 rounded bg-white/5 flex items-center justify-center text-[10px] border border-white/10 uppercase tracking-widest">PayPal</div>
              <div className="h-8 w-24 rounded bg-white/5 flex items-center justify-center text-[10px] border border-white/10 uppercase tracking-widest">Crypto</div>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© 2024 PrimeKey Digital. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-foreground">Privacy Policy</Link>
            <Link href="#" className="hover:text-foreground">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
