import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ShieldCheck, Zap, Star, Share2, Heart, CheckCircle2, AlertCircle } from 'lucide-react';
import { generateServiceGuide } from '@/ai/flows/ai-generated-service-guide';

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
  const { id } = await params;

  // Mock product lookup based on ID
  const product = {
    id,
    name: 'ChatGPT Plus Account Upgrade',
    description: 'Get full access to GPT-4, DALL-E 3, and advanced data analysis with our premium account upgrade service. We provide a clean, secure, and personal upgrade to your existing account or a fresh one.',
    price: '$12.99',
    oldPrice: '$20.00',
    cat: 'AI Services',
    rating: 4.9,
    reviewsCount: 1243,
    stock: 42,
    features: [
      'Access to GPT-4o and GPT-4',
      'DALL-E 3 Image Generation',
      'Advanced Data Analysis',
      'Early access to new features',
      'Faster response times'
    ]
  };

  // Trigger GenAI flow for the guide
  const aiGuide = await generateServiceGuide({
    serviceName: product.name,
    serviceDescription: product.description
  });

  return (
    <>
      <Navbar />
      <main className="container mx-auto max-w-7xl px-4 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="space-y-6">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden glass border-white/5">
              <img 
                src="https://picsum.photos/seed/chatplus/800/600" 
                alt={product.name}
                className="h-full w-full object-cover"
                data-ai-hint="digital tech service ai"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden glass border-white/5 cursor-pointer hover:border-primary/50 transition-colors">
                  <img src={`https://picsum.photos/seed/cp${i}/200/200`} alt="Gallery" className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <Badge className="bg-primary/10 text-primary border-primary/20 rounded-full px-4">{product.cat}</Badge>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" className="rounded-full bg-white/5"><Share2 className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" className="rounded-full bg-white/5"><Heart className="h-4 w-4" /></Button>
                </div>
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold mb-2 tracking-tight">{product.name}</h1>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1 text-orange-400">
                  <Star className="h-4 w-4 fill-current" />
                  <span className="font-bold text-sm">{product.rating}</span>
                </div>
                <span className="text-sm text-muted-foreground border-l border-white/10 pl-4">{product.reviewsCount} Customer Reviews</span>
              </div>
              <div className="flex items-baseline gap-3 mb-8">
                <span className="text-4xl font-bold text-white">{product.price}</span>
                <span className="text-lg text-muted-foreground line-through">{product.oldPrice}</span>
                <Badge variant="outline" className="ml-2 border-emerald-500/30 text-emerald-400 bg-emerald-500/5">SAVE 35%</Badge>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-8">{product.description}</p>
            </div>

            <div className="space-y-4 mb-10">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
                <span className="text-sm font-medium">Availability</span>
                <span className="text-sm text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="h-4 w-4" />
                  In Stock ({product.stock} left)
                </span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
                <span className="text-sm font-medium">Delivery Method</span>
                <span className="text-sm text-primary flex items-center gap-1">
                  <Zap className="h-4 w-4 fill-primary" />
                  Instant Activation
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-auto">
              <Button size="lg" className="flex-1 rounded-full h-14 text-lg font-bold shadow-xl shadow-primary/20">Buy Now</Button>
              <Button size="lg" variant="outline" className="flex-1 rounded-full h-14 text-lg border-white/10">Add to Cart</Button>
            </div>

            <div className="mt-8 flex items-center justify-center gap-8 text-[10px] uppercase tracking-widest text-muted-foreground">
              <div className="flex items-center gap-1"><ShieldCheck className="h-3 w-3" /> Secure Payment</div>
              <div className="flex items-center gap-1"><Zap className="h-3 w-3" /> 24/7 Support</div>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <Tabs defaultValue="guide" className="w-full">
            <TabsList className="w-full justify-start bg-transparent border-b border-white/5 rounded-none h-14 p-0">
              <TabsTrigger value="guide" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none h-full px-8 text-base">
                Quick Start Guide (AI)
              </TabsTrigger>
              <TabsTrigger value="details" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none h-full px-8 text-base">
                Specifications
              </TabsTrigger>
              <TabsTrigger value="reviews" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none h-full px-8 text-base">
                Reviews
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="guide" className="py-10">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 space-y-8">
                  <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Zap className="h-5 w-5 text-primary" />
                      5-Step Setup Instructions
                    </h3>
                    <div className="glass p-6 rounded-3xl space-y-6">
                      {aiGuide.quickStartGuide.split('\n').map((line, i) => (
                        line.trim() && <p key={i} className="text-muted-foreground leading-relaxed">{line}</p>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-primary" />
                      Troubleshooting Tips
                    </h3>
                    <div className="bg-white/5 border border-white/5 p-6 rounded-3xl">
                      <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                        {aiGuide.troubleshootingTips}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-bold mb-4">Key Benefits</h3>
                    <div className="space-y-4">
                      {aiGuide.keyBenefits.map((benefit, i) => (
                        <Card key={i} className="glass border-none">
                          <CardContent className="p-4 flex gap-3">
                            <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                            <span className="text-sm font-medium">{benefit}</span>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                  <Card className="bg-primary/5 border-primary/20 rounded-3xl">
                    <CardContent className="p-6 text-center">
                      <p className="text-xs text-primary font-bold uppercase tracking-widest mb-2">Need help?</p>
                      <p className="text-sm text-muted-foreground mb-4">Our support team is available 24/7 to assist with your activation.</p>
                      <Button variant="link" className="text-primary font-bold">Contact Support</Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="details" className="py-10">
              <div className="max-w-2xl">
                <h3 className="text-xl font-bold mb-6">Product Features</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-3 text-muted-foreground text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="py-10">
              <div className="flex flex-col items-center justify-center py-12 glass rounded-3xl">
                <Star className="h-12 w-12 text-muted-foreground opacity-20 mb-4" />
                <p className="text-muted-foreground">Load authentic reviews from our verified users.</p>
                <Button variant="outline" className="mt-4 rounded-full border-white/10">Load More Reviews</Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </>
  );
}
