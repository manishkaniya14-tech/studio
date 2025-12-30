"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/data";

export function Header({ pageTitle }: { pageTitle?: string }) {
  const pathname = usePathname();

  const getTitle = () => {
    if (pageTitle) return pageTitle;
    const currentLink = navLinks.find(link => pathname.startsWith(link.href) && link.href !== '/dashboard');
    if (pathname === '/dashboard') return 'Dashboard';
    if(currentLink) return currentLink.label;
    
    // Fallback for dynamic routes
    if (pathname.includes('/loans/')) return 'Loan Application';
    if (pathname.includes('/schemes/')) return 'Scheme Details';

    return 'AI Seva';
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 sm:px-6">
      <SidebarTrigger className="md:hidden" />
      <h1 className="text-xl font-semibold font-headline">{getTitle()}</h1>
    </header>
  );
}
