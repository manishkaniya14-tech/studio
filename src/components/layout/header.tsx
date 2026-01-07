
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
import { Languages, Mic, MicOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/context/language-context";
import type { Language } from "@/context/language-context";
import { ThemeToggle } from "@/components/features/theme-toggle";
import { useVoice } from "@/context/voice-context";
import { cn } from "@/lib/utils";


export function Header({ pageTitle }: { pageTitle?: string }) {
  const pathname = usePathname();
  const { setLanguage, translations, languageMap } = useLanguage();
  const { toast } = useToast();
  const { isListening, toggleListening, recognition } = useVoice();


  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    toast({
      title: "Language Changed",
      description: `Language set to ${languageMap[lang]}.`,
    });
  };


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

       <Button
        onClick={toggleListening}
        size="icon"
        variant="ghost"
        className={cn(
          "h-10 w-10 transition-colors duration-300",
          isListening ? "bg-destructive/20 text-destructive hover:bg-destructive/30" : "text-muted-foreground hover:text-foreground"
        )}
        disabled={!recognition}
      >
        {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
        <span className="sr-only">{isListening ? translations.stoplistening : translations.startvoicecommand}</span>
      </Button>

    </header>
  );
}
