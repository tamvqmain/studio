import { Navbar } from '@/components/navbar';
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarFooter } from '@/components/ui/sidebar';
import { LayoutDashboard, Wallet, ShoppingBag, Shield, Settings, LogOut, HelpCircle } from 'lucide-react';
import Link from 'next/link';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <SidebarProvider>
        <div className="flex flex-1 container mx-auto max-w-7xl">
          <Sidebar className="hidden lg:flex w-64 border-r border-white/5 bg-transparent pt-6 h-auto sticky top-16">
            <SidebarContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <Link href="/dashboard" passHref legacyBehavior>
                    <SidebarMenuButton className="py-6 px-4 hover:bg-white/5 rounded-xl">
                      <LayoutDashboard className="h-5 w-5 mr-3" />
                      <span>Overview</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <Link href="/dashboard/wallet" passHref legacyBehavior>
                    <SidebarMenuButton className="py-6 px-4 hover:bg-white/5 rounded-xl">
                      <Wallet className="h-5 w-5 mr-3" />
                      <span>Wallet & Balance</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <Link href="/dashboard/orders" passHref legacyBehavior>
                    <SidebarMenuButton className="py-6 px-4 hover:bg-white/5 rounded-xl">
                      <ShoppingBag className="h-5 w-5 mr-3" />
                      <span>My Orders</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <Link href="/dashboard/security" passHref legacyBehavior>
                    <SidebarMenuButton className="py-6 px-4 hover:bg-white/5 rounded-xl">
                      <Shield className="h-5 w-5 mr-3" />
                      <span>Security & 2FA</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              </SidebarMenu>
              
              <div className="mt-8 px-4">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground px-2 mb-2">Support</p>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton className="py-4 px-4 hover:bg-white/5 rounded-xl">
                      <HelpCircle className="h-5 w-5 mr-3" />
                      <span>Help Center</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton className="py-4 px-4 hover:bg-white/5 rounded-xl">
                      <Settings className="h-5 w-5 mr-3" />
                      <span>Settings</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </div>
            </SidebarContent>
            <SidebarFooter className="p-4">
              <SidebarMenuButton className="w-full text-destructive hover:bg-destructive/10 hover:text-destructive py-6 rounded-xl">
                <LogOut className="h-5 w-5 mr-3" />
                <span>Logout</span>
              </SidebarMenuButton>
            </SidebarFooter>
          </Sidebar>
          <main className="flex-1 p-6 lg:p-10">
            {children}
          </main>
        </div>
      </SidebarProvider>
    </div>
  );
}
