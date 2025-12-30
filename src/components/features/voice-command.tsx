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


export default function VoiceCommand() {
  const [isListening, setIsListening] = useState(false);
  const { language, setLanguage, languageMap, translations } = useLanguage();
  const router = useRouter();
  const { toast } = useToast();
  
  // SpeechRecognition is browser-specific
  const [recognition, setRecognition] = useState<SpeechRecognition | null>(null);

  useEffect(() => {
    // This code runs only on the client
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognitionInstance = new SpeechRecognition();
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      setRecognition(recognitionInstance);
    } else {
      console.warn("Speech Recognition not supported by this browser.");
    }
  }, []);

  useEffect(() => {
    if (!recognition) return;

    recognition.lang = language;
    recognition.onstart = () => {
      setIsListening(true);
      toast({ title: translations.listening, description: translations.speakcommand });
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error);
      toast({
        title: "Voice Error",
        description: `Error: ${event.error}. Please try again.`,
        variant: "destructive",
      });
      setIsListening(false);
    };

    recognition.onresult = async (event) => {
      const voiceCommand = event.results[0][0].transcript;
      toast({ title: translations.processing, description: `${translations.heard}: "${voiceCommand}"` });
      
      try {
        const result = await navigateAndInput({ voiceCommand, language });
        toast({ title: translations.actionconfirmed, description: result.confirmationPrompt });

        if (result.action === 'navigate') {
          // Simple navigation mapping
          const targetMap: { [key: string]: string } = {
            'home': '/home',
            'loans': '/home/loans',
            'payments': '/home/payments',
            'schemes': '/home/schemes',
            'support': '/home/support',
          };
          const path = targetMap[result.target.toLowerCase()];
          if (path) {
            router.push(path);
          } else {
             toast({ title: translations.navigationfailed, description: `${translations.couldnotfindpage}: ${result.target}`, variant: "destructive" });
          }
        } else if (result.action === 'input') {
          // Input is complex to handle globally, so we'll just show the result for now.
           toast({ title: translations.inputreceived, description: `${translations.target}: ${result.target}, ${translations.data}: ${result.data}` });
        }
      } catch (error) {
        console.error(translations.aiflowerror, error);
        toast({ title: "AI Error", description: translations.couldnotprocess, variant: "destructive" });
      }
    };
  }, [recognition, language, router, toast, translations]);

  const toggleListening = () => {
    if (!recognition) {
        toast({ title: translations.notsupported, description: translations.voicenotsupported, variant: "destructive" });
        return;
    };
    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
  };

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
