"use client"
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Shield, Key, Smartphone, AlertTriangle } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function SecurityPage() {
  const [is2faEnabled, setIs2faEnabled] = useState(false);

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Password Updated",
      description: "Your account security settings have been updated successfully.",
    });
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Security Settings</h1>
        <p className="text-muted-foreground">Manage your account protection and 2FA.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="glass border-none">
          <CardHeader>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary mb-2">
              <Key className="h-5 w-5" />
            </div>
            <CardTitle>Change Password</CardTitle>
            <CardDescription>We recommend using a unique password you don't use elsewhere.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleUpdatePassword} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Current Password</label>
                <Input type="password" underline="false" className="rounded-xl bg-white/5 border-white/10" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">New Password</label>
                <Input type="password" underline="false" className="rounded-xl bg-white/5 border-white/10" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Confirm New Password</label>
                <Input type="password" underline="false" className="rounded-xl bg-white/5 border-white/10" />
              </div>
              <Button type="submit" className="w-full rounded-full py-6 font-semibold mt-4">Update Password</Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="glass border-none">
            <CardHeader>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 mb-2">
                <Smartphone className="h-5 w-5" />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>Two-Factor Authentication</CardTitle>
                  <CardDescription>Add an extra layer of security to your account.</CardDescription>
                </div>
                <Switch 
                  checked={is2faEnabled} 
                  onCheckedChange={(val) => {
                    setIs2faEnabled(val);
                    toast({
                      title: val ? "2FA Enabled" : "2FA Disabled",
                      description: `Authenticator security has been ${val ? 'enabled' : 'disabled'}.`
                    });
                  }} 
                />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                When 2FA is enabled, you'll be asked for a secure code from your authenticator app (like Google Authenticator or Authy) when you log in.
              </p>
            </CardContent>
          </Card>

          <Card className="glass border-none bg-orange-500/5">
            <CardContent className="p-6">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-orange-400 mb-1">Backup Recovery Codes</h4>
                  <p className="text-xs text-muted-foreground mb-4">
                    Store these codes safely. They can be used to access your account if you lose your 2FA device.
                  </p>
                  <Button variant="outline" size="sm" className="rounded-full border-orange-500/20 text-orange-400 hover:bg-orange-500/10">
                    Generate Codes
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
