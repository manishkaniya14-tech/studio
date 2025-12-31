"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Mic, MicOff, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { navigateAndInput } from "@/ai/flows/voice-navigation-and-input";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/language-context";
import type { Language } from "@/context/language-context";
import { useVoice } from "@/context/voice-context";


export default function VoiceCommand() {
  const { language, setLanguage, languageMap, translations } = useLanguage();
  const { isListening, toggleListening, recognition } = useVoice();

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    toast({
      title: "Language Changed",
      description: `Language set to ${languageMap[lang]}.`,
    });
  };

  return (
    <div className="fixed bottom-4 right-20 flex items-center gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary" size="icon" className="h-14 w-14 rounded-full shadow-lg">
            <Languages className="h-6 w-6" />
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
        className={cn(
          "h-14 w-14 rounded-full shadow-lg transition-colors duration-300",
          isListening ? "bg-destructive hover:bg-destructive/90" : "bg-primary hover:bg-primary/90"
        )}
        disabled={!recognition}
      >
        {isListening ? <MicOff className="h-7 w-7" /> : <Mic className="h-7 w-7" />}
        <span className="sr-only">{isListening ? translations.stoplistening : translations.startvoicecommand}</span>
      </Button>
    </div>
  );
}
