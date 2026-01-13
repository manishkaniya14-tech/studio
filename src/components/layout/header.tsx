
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
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/context/language-context";
import type { Language } from "@/context/language-context";
import { ThemeToggle } from "@/components/features/theme-toggle";
import { useVoice } from "@/context/voice-context";
import { useEffect } from "react";

export function Header({ pageTitle }: { pageTitle?: string }) {
  const pathname = usePathname();
  const { setLanguage, translations, languageMap } = useLanguage();
  const { toast } = useToast();
  const { speak, speakPageTitle, hasWelcomed, setHasWelcomed } = useVoice();


  const getTitle = () => {
    if (pageTitle) return pageTitle;
    if (pathname === '/home/profile') return translations.profile;
    const currentLink = navLinks.find(link => pathname.startsWith(link.href) && link.href !== '/home' && link.href !== '/');
    if (pathname === '/home' || pathname === '/') return translations.home;
    if(currentLink) return translations[currentLink.labelKey];
    
    // Fallback for dynamic routes
    if (pathname.includes('/loans/')) return translations.loanapplication;
    if (pathname.includes('/schemes/')) return translations.schemedetails;

    return 'Namma Seva';
  };

  useEffect(() => {
    const title = getTitle();
    
    // Welcome message on first load of home page
    if (pathname === '/home' && !hasWelcomed) {
      // Use a timeout to ensure it plays after the page is fully interactive
      const welcomeTimeout = setTimeout(() => {
        speak(translations.welcomevoice);
        setHasWelcomed(true);
      }, 500);
      return () => clearTimeout(welcomeTimeout);
    }
    
    // Read page title on navigation, but not for the home page itself
    if (title && pathname !== '/home') {
        speakPageTitle(title);
    }
  }, [pathname, hasWelcomed, speak, speakPageTitle, setHasWelcomed, translations.welcomevoice, getTitle]);


  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    toast({
      title: "Language Changed",
      description: `Language set to ${languageMap[lang]}.`,
    });
  };


  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 sm:px-6">
      <SidebarTrigger className="md:hidden" />
      <h1 className="text-xl font-semibold font-headline flex-1">{getTitle()}</h1>
      <ThemeToggle />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon">
            <Languages className="h-5 w-5" />
            <span className="sr-only">{translations.changelanguage}</span>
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
