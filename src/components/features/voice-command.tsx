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

type Language = "en" | "hi" | "kn" | "tlu";

const languageMap: Record<Language, string> = {
    en: 'English',
    hi: 'हिंदी',
    kn: 'ಕನ್ನಡ',
    tlu: 'ತುಳು'
}

export default function VoiceCommand() {
  const [isListening, setIsListening] = useState(false);
  const [language, setLanguage] = useState<Language>("en");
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
      toast({ title: "Listening...", description: "Please speak your command." });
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
      toast({ title: "Processing...", description: `Heard: "${voiceCommand}"` });
      
      try {
        const result = await navigateAndInput({ voiceCommand, language });
        toast({ title: "Action Confirmed!", description: result.confirmationPrompt });

        if (result.action === 'navigate') {
          // Simple navigation mapping
          const targetMap: { [key: string]: string } = {
            'dashboard': '/dashboard',
            'loans': '/dashboard/loans',
            'payments': '/dashboard/payments',
            'schemes': '/dashboard/schemes',
            'support': '/dashboard/support',
            'home': '/',
          };
          const path = targetMap[result.target.toLowerCase()];
          if (path) {
            router.push(path);
          } else {
             toast({ title: "Navigation Failed", description: `Could not find page: ${result.target}`, variant: "destructive" });
          }
        } else if (result.action === 'input') {
          // Input is complex to handle globally, so we'll just show the result for now.
           toast({ title: "Input Received", description: `Target: ${result.target}, Data: ${result.data}` });
        }
      } catch (error) {
        console.error("AI flow error:", error);
        toast({ title: "AI Error", description: "Could not process your command.", variant: "destructive" });
      }
    };
  }, [recognition, language, router, toast]);

  const toggleListening = () => {
    if (!recognition) {
        toast({ title: "Not Supported", description: "Voice commands are not supported on this browser.", variant: "destructive" });
        return;
    };
    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
  };

  return (
    <div className="fixed bottom-4 right-20 flex items-center gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary" size="icon" className="h-14 w-14 rounded-full shadow-lg">
            <Languages className="h-6 w-6" />
            <span className="sr-only">Change Language</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {Object.entries(languageMap).map(([code, name]) => (
            <DropdownMenuItem key={code} onSelect={() => setLanguage(code as Language)}>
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
        <span className="sr-only">{isListening ? 'Stop Listening' : 'Start Voice Command'}</span>
      </Button>
    </div>
  );
}
