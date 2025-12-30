
"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Languages } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

type Language = "en" | "hi" | "kn" | "tlu";

const languageMap: Record<Language, string> = {
    en: 'English',
    hi: 'हिंदी',
    kn: 'ಕನ್ನಡ',
    tlu: 'ತುಳು'
}

export function Header({ pageTitle }: { pageTitle?: string }) {
  const pathname = usePathname();
  const [language, setLanguage] = useState<Language>("en");
  const { toast } = useToast();

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    toast({
      title: "Language Changed",
      description: `Language set to ${languageMap[lang]}.`,
    });
  };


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
      <h1 className="text-xl font-semibold font-headline flex-1">{getTitle()}</h1>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon">
            <Languages className="h-5 w-5" />
            <span className="sr-only">Change Language</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {Object.entries(languageMap).map(([code, name]) => (
            <DropdownMenuItem key={code} onSelect={() => handleLanguageChange(code as Language)}>
              {name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
