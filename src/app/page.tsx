import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Zap, Shield, Sparkles, Star, ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const featuredProducts = [
    { id: '1', name: 'ChatGPT Plus Upgrade', price: '$12.99', badge: 'Popular', image: PlaceHolderImages.find(i => i.id === 'chatgpt-sub')?.imageUrl, cat: 'AI Services' },
    { id: '2', name: 'YouTube Premium 1Y', price: '$24.00', badge: 'Best Value', image: PlaceHolderImages.find(i => i.id === 'youtube-premium')?.imageUrl, cat: 'Entertainment' },
    { id: '3', name: 'Google One 2TB', price: '$8.50', badge: 'Cloud', image: PlaceHolderImages.find(i => i.id === 'google-one')?.imageUrl, cat: 'Storage' },
    { id: '4', name: 'Proton Mail Business', price: '$15.00', badge: 'Security', image: PlaceHolderImages.find(i => i.id === 'proton-mail')?.imageUrl, cat: 'Accounts' },
  ];

  return (
    <>
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(0,123,255,0.1),transparent_50%)]"></div>
          <div className="container mx-auto max-w-7xl px-4 flex flex-col items-center text-center">
            <Badge variant="outline" className="mb-4 bg-primary/10 border-primary/20 text-primary py-1 px-4 rounded-full">
              <Zap className="mr-2 h-3 w-3 fill-primary" />
              Instant Delivery Guaranteed
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 max-w-3xl leading-tight">
              Unlock the Full Potential of <span className="gradient-text">Digital Services</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-10 max-w-2xl">
              PrimeKey provides secure, instant access to premium digital accounts and subscription upgrades. Seamlessly manage all your digital assets in one place.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/shop">
                <Button size="lg" className="rounded-full px-8 h-12 text-base font-semibold transition-transform hover:scale-105">
                  Browse Catalog
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" variant="outline" className="rounded-full px-8 h-12 text-base font-semibold border-white/10 hover:bg-white/5">
                  View Dashboard
                </Button>
              </Link>
            </div>

            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm text-muted-foreground">
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>Secure Payments</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>Instant Activation</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>24/7 Support</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>99.9% Reliability</span>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-20 bg-black/20">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
              <div>
                <h2 className="text-3xl font-bold mb-2">Service Categories</h2>
                <p className="text-muted-foreground">Find the perfect digital solution for your needs.</p>
              </div>
              <Link href="/shop">
                <Button variant="link" className="text-primary p-0 h-auto">View All Products <ArrowRight className="ml-1 h-4 w-4" /></Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'AI & Research', icon: Sparkles, count: '12 Items' },
                { title: 'Streaming', icon: Zap, count: '24 Items' },
                { title: 'Security', icon: Shield, count: '15 Items' },
                { title: 'Social Media', icon: Sparkles, count: '30 Items' },
              ].map((cat, i) => (
                <Card key={i} className="glass group cursor-pointer transition-all hover:border-primary/50">
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                      <cat.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{cat.title}</h3>
                      <p className="text-xs text-muted-foreground">{cat.count}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-24">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Popular Services</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">Top-rated digital assets and upgrades that our community loves.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((p) => (
                <Link href={`/shop/${p.id}`} key={p.id}>
                  <Card className="glass group overflow-hidden h-full flex flex-col transition-all hover:-translate-y-2">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img 
                        src={p.image} 
                        alt={p.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        data-ai-hint="digital tech service"
                      />
                    </div>
                    <CardContent className="p-6 flex flex-col flex-grow">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{p.cat}</span>
                        <Badge variant="secondary" className="bg-white/5 border-white/10 text-[10px]">{p.badge}</Badge>
                      </div>
                      <h3 className="text-lg font-bold mb-4 line-clamp-2">{p.name}</h3>
                      <div className="mt-auto flex items-center justify-between">
                        <span className="text-xl font-bold text-primary">{p.price}</span>
                        <Button size="sm" className="rounded-full">Get Access</Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Badges / Reviews */}
        <section className="py-20 bg-white/5 border-y border-white/5">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              {/* Using text for logos to avoid broken images */}
              <span className="text-2xl font-bold">TRUSTPILOT</span>
              <span className="text-2xl font-bold">FORBES</span>
              <span className="text-2xl font-bold">PRODUCTHUNT</span>
              <span className="text-2xl font-bold">TECHCRUNCH</span>
            </div>
            
            <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((_, i) => (
                <Card key={i} className="glass p-6">
                  <div className="flex gap-1 text-primary mb-4">
                    {[1, 2, 3, 4, 5].map(s => <Star key={s} className="h-4 w-4 fill-current" />)}
                  </div>
                  <p className="text-sm italic text-muted-foreground mb-4 leading-relaxed">
                    "PrimeKey has completely changed how I manage my subscriptions. The delivery was instant and the dashboard makes it so easy to access my credentials."
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/20" />
                    <div>
                      <h4 className="text-sm font-semibold">User #{i + 1042}</h4>
                      <p className="text-[10px] text-muted-foreground uppercase">Verified Purchase</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
