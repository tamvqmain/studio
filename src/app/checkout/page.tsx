"use client"
import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ShieldCheck, Zap, CreditCard, Wallet, ShoppingBag } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function CheckoutPage() {
  const [paymentMethod, setPaymentMethod] = useState('wallet');

  const handleCompleteOrder = () => {
    toast({
      title: "Order Successful",
      description: "Your digital asset has been provisioned and is available in your dashboard.",
    });
  };

  return (
    <>
      <Navbar />
      <main className="container mx-auto max-w-7xl px-4 py-12 lg:py-20 animate-in fade-in duration-500">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-2">Secure Checkout</h1>
          <p className="text-muted-foreground">Finalize your purchase and get instant access.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <Card className="glass border-none overflow-hidden">
              <CardHeader className="bg-white/5 border-b border-white/5">
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-primary" />
                  Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <RadioGroup defaultValue="wallet" onValueChange={setPaymentMethod} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Label 
                    htmlFor="wallet" 
                    className={`flex items-center gap-4 p-6 rounded-2xl border-2 cursor-pointer transition-all ${paymentMethod === 'wallet' ? 'border-primary bg-primary/5' : 'border-white/5 hover:border-white/10'}`}
                  >
                    <RadioGroupItem value="wallet" id="wallet" className="hidden" />
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Wallet className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-bold">PrimeKey Wallet</p>
                      <p className="text-xs text-muted-foreground">Balance: $142.50</p>
                    </div>
                  </Label>
                  <Label 
                    htmlFor="card" 
                    className={`flex items-center gap-4 p-6 rounded-2xl border-2 cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-primary bg-primary/5' : 'border-white/5 hover:border-white/10'}`}
                  >
                    <RadioGroupItem value="card" id="card" className="hidden" />
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5">
                      <CreditCard className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-bold">Credit / Debit Card</p>
                      <p className="text-xs text-muted-foreground">Stripe Secure</p>
                    </div>
                  </Label>
                </RadioGroup>
              </CardContent>
            </Card>

            <Card className="glass border-none overflow-hidden">
              <CardHeader className="bg-white/5 border-b border-white/5">
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  Delivery Details
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">Delivery Email</Label>
                    <Input placeholder="alex@example.com" className="rounded-xl h-12 bg-white/5 border-white/10" />
                    <p className="text-[10px] text-muted-foreground">Credentials will also be shown in your dashboard.</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">Account Note (Optional)</Label>
                    <Input placeholder="E.g. existing email to upgrade" className="rounded-xl h-12 bg-white/5 border-white/10" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="glass sticky top-24 border-none overflow-hidden">
              <CardHeader className="bg-white/5 border-b border-white/5">
                <CardTitle className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-primary" />
                  Order Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">ChatGPT Plus Upgrade</span>
                    <span className="font-semibold">$12.99</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Platform Fee</span>
                    <span className="font-semibold text-emerald-400">FREE</span>
                  </div>
                  <Separator className="bg-white/5" />
                  <div className="flex justify-between items-center text-xl font-bold">
                    <span>Total</span>
                    <span className="text-primary">$12.99</span>
                  </div>
                </div>

                <Button onClick={handleCompleteOrder} size="lg" className="w-full rounded-full h-14 font-bold text-lg mb-4">
                  Confirm & Pay
                </Button>

                <p className="text-[10px] text-center text-muted-foreground leading-relaxed">
                  By clicking "Confirm & Pay", you agree to our Terms of Service and acknowledge the digital nature of this product (no physical delivery).
                </p>

                <div className="mt-8 pt-6 border-t border-white/5 flex flex-col items-center gap-2">
                  <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
                    <ShieldCheck className="h-4 w-4" />
                    Encrypted Payment
                  </div>
                  <div className="flex gap-2 opacity-50 grayscale">
                    <div className="h-6 w-10 bg-white/10 rounded" />
                    <div className="h-6 w-10 bg-white/10 rounded" />
                    <div className="h-6 w-10 bg-white/10 rounded" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
