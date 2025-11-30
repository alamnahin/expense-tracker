'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { BizViewLogo } from '@/components/icons';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  DollarSign,
  CreditCard,
  Calendar,
  Settings,
  PieChart,
} from 'lucide-react';
import { UserNav } from './user-nav';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/revenue', label: 'Revenue', icon: DollarSign },
  { href: '/expenses', label: 'Expenses', icon: CreditCard },
  { href: '/calendar', label: 'Calendar', icon: Calendar },
  { href: '/reports', label: 'Reports', icon: PieChart },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar className="border-r hidden sm:flex bg-sidebar text-sidebar-foreground">
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <BizViewLogo className="w-7 h-7 text-primary" />
          <span className="font-headline text-2xl font-semibold text-primary">BizView</span>
          <div className="grow" />
          <SidebarTrigger />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon className="h-5 w-5" />
                  <span
                    className={cn(
                      'transition-all duration-200',
                      'group-data-[collapsible=icon]:w-0 group-data-[collapsible=icon]:opacity-0'
                    )}
                  >
                    {item.label}
                  </span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className='mt-auto'>
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith('/settings')}
                    tooltip='Settings'
                    >
                    <Link href='/settings'>
                        <Settings className="h-5 w-5" />
                        <span
                        className={cn(
                            'transition-all duration-200',
                            'group-data-[collapsible=icon]:w-0 group-data-[collapsible=icon]:opacity-0'
                        )}
                        >
                        Settings
                        </span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
