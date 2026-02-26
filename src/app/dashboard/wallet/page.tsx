import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Wallet, Plus, CreditCard, Banknote, History } from 'lucide-react';

export default function WalletPage() {
  const transactions = [
    { id: 'TXN-1029', date: '2024-03-15', amount: '+ $50.00', method: 'Stripe', status: 'Completed' },
    { id: 'TXN-1025', date: '2024-03-02', amount: '- $12.99', method: 'Wallet (ChatGPT)', status: 'Completed' },
    { id: 'TXN-1020', date: '2024-02-28', amount: '+ $100.00', method: 'Crypto', status: 'Completed' },
    { id: 'TXN-1015', date: '2024-02-15', amount: '- $8.50', method: 'Wallet (Google One)', status: 'Completed' },
  ];

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Wallet Management</h1>
        <p className="text-muted-foreground">Add funds and track your spending.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card className="glass bg-primary/10 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
                  <Wallet className="h-5 w-5" />
                </div>
                <span className="font-semibold">Available Balance</span>
              </div>
              <h2 className="text-4xl font-bold mb-4">$142.50</h2>
              <p className="text-xs text-muted-foreground">Last updated: 2 mins ago</p>
            </CardContent>
          </Card>

          <Card className="glass">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Plus className="h-5 w-5 text-primary" />
                Add Funds
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Amount (USD)</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold">$</span>
                  <Input type="number" placeholder="0.00" className="pl-8 rounded-xl bg-white/5 border-white/10" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" className="rounded-xl border-white/5 bg-white/5">$10</Button>
                <Button variant="outline" className="rounded-xl border-white/5 bg-white/5">$25</Button>
                <Button variant="outline" className="rounded-xl border-white/5 bg-white/5">$50</Button>
                <Button variant="outline" className="rounded-xl border-white/5 bg-white/5">$100</Button>
              </div>
              <Button className="w-full rounded-full py-6 mt-4 font-semibold">Proceed to Payment</Button>
              
              <div className="flex justify-center gap-4 mt-6 grayscale opacity-50">
                <CreditCard className="h-6 w-6" />
                <Banknote className="h-6 w-6" />
                <Plus className="h-6 w-6" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="glass h-full">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <History className="h-5 w-5 text-primary" />
                Transaction History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-white/5">
                    <TableHead className="text-muted-foreground font-medium">Transaction ID</TableHead>
                    <TableHead className="text-muted-foreground font-medium">Date</TableHead>
                    <TableHead className="text-muted-foreground font-medium">Method</TableHead>
                    <TableHead className="text-muted-foreground font-medium">Amount</TableHead>
                    <TableHead className="text-muted-foreground font-medium">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.map((txn) => (
                    <TableRow key={txn.id} className="border-white/5 hover:bg-white/5 transition-colors">
                      <TableCell className="font-mono text-xs">{txn.id}</TableCell>
                      <TableCell className="text-sm">{txn.date}</TableCell>
                      <TableCell className="text-sm">{txn.method}</TableCell>
                      <TableCell className={`font-bold text-sm ${txn.amount.startsWith('+') ? 'text-emerald-400' : 'text-white'}`}>
                        {txn.amount}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-emerald-400/10 text-emerald-400 border-emerald-400/20 text-[10px] rounded-full">
                          {txn.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
