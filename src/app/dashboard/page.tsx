import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Wallet, ShoppingBag, Star, ArrowUpRight, Zap, RefreshCcw } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const activeSubs = [
    { id: '1', name: 'ChatGPT Plus', expiry: '2024-12-15', status: 'Active' },
    { id: '2', name: 'YouTube Premium', expiry: '2025-06-01', status: 'Active' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, Alex</h1>
          <p className="text-muted-foreground">Here's what's happening with your digital assets today.</p>
        </div>
        <Link href="/shop">
          <Button className="rounded-full px-6">
            <Zap className="mr-2 h-4 w-4" />
            Buy New Service
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glass overflow-hidden">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-4">
                <Wallet className="h-6 w-6" />
              </div>
              <Link href="/dashboard/wallet">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Wallet Balance</p>
            <h2 className="text-3xl font-bold">$142.50</h2>
          </CardContent>
        </Card>

        <Card className="glass overflow-hidden">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400 mb-4">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <Link href="/dashboard/orders">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Total Orders</p>
            <h2 className="text-3xl font-bold">18</h2>
          </CardContent>
        </Card>

        <Card className="glass overflow-hidden">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400 mb-4">
                <RefreshCcw className="h-6 w-6" />
              </div>
              <Badge variant="outline" className="text-emerald-400 border-emerald-400/20 bg-emerald-400/10">Active</Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Active Services</p>
            <h2 className="text-3xl font-bold">2</h2>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <Card className="glass border-none shadow-none">
          <CardHeader className="px-0 pt-0">
            <CardTitle className="text-xl">Active Subscriptions</CardTitle>
          </CardHeader>
          <CardContent className="px-0 space-y-4">
            {activeSubs.map((sub) => (
              <div key={sub.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 transition-colors hover:border-white/10">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5">
                    <Star className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">{sub.name}</h4>
                    <p className="text-xs text-muted-foreground">Expires on {sub.expiry}</p>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="rounded-full text-xs">Manage</Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="glass border-none shadow-none">
          <CardHeader className="px-0 pt-0">
            <CardTitle className="text-xl">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="px-0 grid grid-cols-2 gap-4">
            <Button variant="outline" className="h-24 flex-col gap-2 rounded-2xl border-white/5 hover:border-primary/50 bg-white/5">
              <Wallet className="h-6 w-6 text-primary" />
              <span>Top Up Wallet</span>
            </Button>
            <Button variant="outline" className="h-24 flex-col gap-2 rounded-2xl border-white/5 hover:border-primary/50 bg-white/5">
              <Shield className="h-6 w-6 text-indigo-400" />
              <span>Security Hub</span>
            </Button>
            <Button variant="outline" className="h-24 flex-col gap-2 rounded-2xl border-white/5 hover:border-primary/50 bg-white/5">
              <ShoppingBag className="h-6 w-6 text-emerald-400" />
              <span>Order History</span>
            </Button>
            <Button variant="outline" className="h-24 flex-col gap-2 rounded-2xl border-white/5 hover:border-primary/50 bg-white/5">
              <RefreshCcw className="h-6 w-6 text-orange-400" />
              <span>Refer & Earn</span>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
