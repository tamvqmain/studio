import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter, ShoppingCart, Star } from 'lucide-react';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ShopPage() {
  const products = [
    { id: '1', name: 'ChatGPT Plus Upgrade', price: '$12.99', oldPrice: '$20.00', cat: 'AI', image: PlaceHolderImages.find(i => i.id === 'chatgpt-sub')?.imageUrl, rating: 4.9 },
    { id: '2', name: 'YouTube Premium 1Y', price: '$24.00', oldPrice: '$35.00', cat: 'Entertainment', image: PlaceHolderImages.find(i => i.id === 'youtube-premium')?.imageUrl, rating: 4.8 },
    { id: '3', name: 'Google One 2TB Upgrade', price: '$8.50', oldPrice: '$15.00', cat: 'Cloud', image: PlaceHolderImages.find(i => i.id === 'google-one')?.imageUrl, rating: 5.0 },
    { id: '4', name: 'Proton Mail Business', price: '$15.00', oldPrice: '$25.00', cat: 'Security', image: PlaceHolderImages.find(i => i.id === 'proton-mail')?.imageUrl, rating: 4.7 },
    { id: '5', name: 'Netflix Premium 4K', price: '$4.99', oldPrice: '$9.99', cat: 'Entertainment', image: 'https://picsum.photos/seed/netflix/400/300', rating: 4.5 },
    { id: '6', name: 'Midjourney Pro Account', price: '$19.00', oldPrice: '$30.00', cat: 'AI', image: 'https://picsum.photos/seed/mid/400/300', rating: 4.9 },
    { id: '7', name: 'Adobe Creative Cloud', price: '$45.00', oldPrice: '$60.00', cat: 'Tools', image: 'https://picsum.photos/seed/adobe/400/300', rating: 4.8 },
    { id: '8', name: 'Spotify Premium 6M', price: '$12.00', oldPrice: '$20.00', cat: 'Entertainment', image: 'https://picsum.photos/seed/music/400/300', rating: 4.6 },
  ];

  return (
    <>
      <Navbar />
      <main className="container mx-auto max-w-7xl px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">Service Catalog</h1>
            <p className="text-muted-foreground">Browse all available premium digital assets and upgrades.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search services..." className="pl-10 rounded-full bg-white/5 border-white/10 h-11" />
            </div>
            <Select defaultValue="popular">
              <SelectTrigger className="w-full sm:w-40 rounded-full h-11 bg-white/5 border-white/10">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Popularity</SelectItem>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="w-full lg:w-64 shrink-0">
            <div className="glass p-6 rounded-2xl sticky top-24">
              <h3 className="font-semibold mb-6 flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Filter Products
              </h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-4">Category</h4>
                  <div className="space-y-2">
                    {['All Categories', 'AI Services', 'Entertainment', 'Cloud Storage', 'Security', 'Tools'].map((cat, i) => (
                      <button 
                        key={i} 
                        className={`w-full text-left text-sm py-2 px-3 rounded-lg transition-colors ${i === 0 ? 'bg-primary text-white' : 'text-muted-foreground hover:bg-white/5 hover:text-white'}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-4">Price Range</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <Input placeholder="Min" className="bg-white/5 border-white/10 text-xs" />
                    <Input placeholder="Max" className="bg-white/5 border-white/10 text-xs" />
                  </div>
                </div>

                <Button variant="outline" className="w-full rounded-full border-primary/20 text-primary hover:bg-primary/10">
                  Reset Filters
                </Button>
              </div>
            </div>
          </aside>

          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map((p) => (
                <Link href={`/shop/${p.id}`} key={p.id} className="group">
                  <Card className="glass h-full border-none transition-all hover:-translate-y-1">
                    <div className="aspect-[4/3] relative overflow-hidden rounded-t-2xl">
                      <img 
                        src={p.image} 
                        alt={p.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge className="bg-primary/90 backdrop-blur-md border-none">{p.cat}</Badge>
                      </div>
                    </div>
                    <CardContent className="p-5">
                      <div className="flex items-center gap-1 text-xs text-orange-400 mb-2">
                        <Star className="h-3 w-3 fill-current" />
                        <span>{p.rating} (120 reviews)</span>
                      </div>
                      <h3 className="font-bold mb-4 line-clamp-1 text-lg group-hover:text-primary transition-colors">{p.name}</h3>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xl font-bold text-white">{p.price}</span>
                          <span className="ml-2 text-sm text-muted-foreground line-through">{p.oldPrice}</span>
                        </div>
                        <Button size="icon" className="h-9 w-9 rounded-full shadow-lg shadow-primary/20">
                          <ShoppingCart className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
            
            <div className="mt-12 flex justify-center">
              <div className="flex gap-2">
                {[1, 2, 3].map(n => (
                  <Button key={n} variant={n === 1 ? 'default' : 'outline'} className="h-10 w-10 p-0 rounded-lg border-white/5 bg-white/5">
                    {n}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
