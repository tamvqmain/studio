"use client"
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Eye, EyeOff, Search, ShoppingBag, ExternalLink } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function OrdersPage() {
  const [revealedIds, setRevealedIds] = useState<string[]>([]);

  const orders = [
    { id: 'ORD-8291', date: '2024-03-15', product: 'ChatGPT Plus Upgrade', price: '$12.99', status: 'Delivered', payload: 'License: GPT-PLUS-PRO-9281-XJ' },
    { id: 'ORD-8275', date: '2024-03-02', product: 'YouTube Premium 1Y', price: '$24.00', status: 'Delivered', payload: 'Invite: https://yt.premium/inv/8291' },
    { id: 'ORD-8260', date: '2024-02-28', product: 'Google One 2TB Upgrade', price: '$8.50', status: 'Delivered', payload: 'Account: storage.master@gmail.com' },
    { id: 'ORD-8245', date: '2024-02-15', product: 'Proton Mail Account', price: '$15.00', status: 'Processing', payload: 'PENDING PROVISIONING' },
  ];

  const toggleReveal = (id: string) => {
    if (revealedIds.includes(id)) {
      setRevealedIds(revealedIds.filter(i => i !== id));
    } else {
      setRevealedIds([...revealedIds, id]);
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Order History</h1>
          <p className="text-muted-foreground">Access your purchased digital assets and codes.</p>
        </div>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search orders..." className="pl-10 rounded-full bg-white/5 border-white/10" />
        </div>
      </div>

      <Card className="glass border-none">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-white/5">
                <TableHead className="text-muted-foreground font-medium px-6 py-4">Order Details</TableHead>
                <TableHead className="text-muted-foreground font-medium">Status</TableHead>
                <TableHead className="text-muted-foreground font-medium">Asset Access</TableHead>
                <TableHead className="text-muted-foreground font-medium text-right px-6">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id} className="border-white/5 group hover:bg-white/5 transition-colors">
                  <TableCell className="px-6 py-6">
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <ShoppingBag className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">{order.product}</h4>
                        <p className="text-xs text-muted-foreground">{order.id} • {order.date} • {order.price}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={`text-[10px] rounded-full ${order.status === 'Delivered' ? 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20' : 'bg-orange-400/10 text-orange-400 border-orange-400/20'}`}
                    >
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="max-w-[200px] flex items-center gap-2">
                      <code className="text-[10px] bg-white/5 px-2 py-1 rounded border border-white/10 truncate">
                        {revealedIds.includes(order.id) ? order.payload : '••••••••••••••••••••'}
                      </code>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-6 w-6 hover:bg-white/10"
                        onClick={() => toggleReveal(order.id)}
                        disabled={order.status !== 'Delivered'}
                      >
                        {revealedIds.includes(order.id) ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                      </Button>
                    </div>
                  </TableCell>
                  <TableCell className="px-6 text-right">
                    <Button variant="ghost" size="sm" className="rounded-full text-xs">
                      Receipt
                      <ExternalLink className="ml-1 h-3 w-3" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
