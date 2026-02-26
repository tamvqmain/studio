import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShoppingCart, User, Search, ShieldCheck } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <ShieldCheck className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">PrimeKey</span>
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <Link href="/shop" className="hover:text-foreground transition-colors">Catalog</Link>
            <Link href="/shop?cat=subscriptions" className="hover:text-foreground transition-colors">Subscriptions</Link>
            <Link href="/shop?cat=accounts" className="hover:text-foreground transition-colors">Accounts</Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden lg:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search services..." 
              className="h-9 w-64 rounded-full border border-white/10 bg-white/5 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <Link href="/dashboard/wallet">
            <Button variant="ghost" size="sm" className="hidden sm:flex items-center gap-2">
              <span className="text-primary font-semibold">$0.00</span>
            </Button>
          </Link>
          <Link href="/checkout">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-white">0</span>
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button size="sm" className="rounded-full px-5">
              <User className="mr-2 h-4 w-4" />
              Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
