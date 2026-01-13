
"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useCallback, useRef } from 'react';
import { useRouter, usePathname } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/context/language-context";
import { navigateAndInput } from "@/ai/flows/voice-navigation-and-input";
import { textToSpeech } from "@/ai/flows/text-to-speech";

interface VoiceContextType {
  isListening: boolean;
  recognition: SpeechRecognition | null;
  toggleListening: () => void;
  stopListening: () => void;
  speak: (text: string, isPageTitle?: boolean) => void;
  speakPageTitle: (text: string) => void;
  hasWelcomed: boolean;
  setHasWelcomed: (value: boolean) => void;
}

const VoiceContext = createContext<VoiceContextType | undefined>(undefined);

let audio: HTMLAudioElement | null = null;
let lastSpokenPath: string | null = null;
let spokenTextsThisSession: Set<string> = new Set();


export function VoiceProvider({ children }: { children: ReactNode }) {
  const [isListening, setIsListening] = useState(false);
  const [hasWelcomed, setHasWelcomed] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const { language, translations } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();
  
  useEffect(() => {
    if (typeof window !== 'undefined' && !audio) {
        audio = new Audio();
    }

    if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      recognitionRef.current = recognitionInstance;
    } else {
        console.warn("Speech recognition not supported in this browser.");
    }
  }, []);

  const speak = useCallback(async (text: string, isPageTitle = false) => {
    if (audio && !audio.paused && isPageTitle) {
      // Don't interrupt ongoing speech for a page title
      return;
    }
    if (audio && !audio.paused) {
      audio.pause();
    }

    try {
      const { audio: audioDataUri } = await textToSpeech(text);
      if (audio && audioDataUri) {
        audio.src = audioDataUri;
        await audio.play();
      }
    } catch (error) {
      console.error("TTS flow error:", error);
    }
  }, []);
  
  const speakPageTitle = useCallback((text: string) => {
    if (pathname !== lastSpokenPath) {
        lastSpokenPath = pathname;
        spokenTextsThisSession.clear();
    }

    if (text && !spokenTextsThisSession.has(text)) {
      speak(text, true);
      spokenTextsThisSession.add(text);
    }
  }, [pathname, speak]);

  const processVoiceCommand = useCallback(async (voiceCommand: string) => {
    if (voiceCommand.trim() === '') return;

    toast({ title: translations.processing, description: `${translations.heard}: "${voiceCommand}"` });
  
    try {
        const result = await navigateAndInput({ voiceCommand, language });
        
        await speak(result.confirmationPrompt);

        if (result.action === 'navigate') {
            const path = result.target === 'home' ? '/home' : `/home/${result.target}`;
            router.push(path);
        } else if (result.action === 'unknown') {
            // The AI couldn't understand, the confirmation prompt will ask for clarification.
        } else if (result.action === 'input') {
            toast({ title: translations.inputreceived, description: `${translations.target}: ${result.target}, ${translations.data}: ${result.data}` });
        }
    } catch (error) {
        console.error(translations.aiflowerror, error);
        const errorMessage = translations.couldnotprocess;
        await speak(errorMessage);
        toast({ title: translations.aiError, description: errorMessage, variant: "destructive" });
    }
  }, [language, router, speak, toast, translations]);

  useEffect(() => {
    const recognition = recognitionRef.current;
    if (!recognition) return;

    recognition.lang = language;
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      processVoiceCommand(transcript);
    };

    recognition.onstart = () => {
      setIsListening(true);
      toast({ title: translations.listening, description: translations.speakcommand });
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
      if (event.error !== 'no-speech' && event.error !== 'aborted') {
        toast({
            title: translations.voiceError,
            description: `${translations.voiceErrorDesc}: ${event.error}.`,
            variant: "destructive",
        });
      }
    };
  }, [language, toast, translations, processVoiceCommand]);

  const stopListening = useCallback(() => {
    const recognition = recognitionRef.current;
    if (recognition) {
        recognition.stop();
    }
    setIsListening(false);
  }, []);

  const toggleListening = useCallback(() => {
    const recognition = recognitionRef.current;
    if (!recognition) {
        toast({ title: translations.notsupported, description: translations.voicenotsupported, variant: "destructive" });
        return;
    };
    if (isListening) {
      recognition.stop();
    } else {
       try {
        if (audio && !audio.paused) {
            audio.pause();
        }
        recognition.start();
      } catch (error) {
        console.error("Could not start recognition:", error);
         if (error instanceof DOMException && error.name === 'NotAllowedError') {
          toast({
            title: "Microphone Access Denied",
            description: "Please allow microphone access in your browser settings.",
            variant: "destructive"
          });
        }
      }
    }
  }, [isListening, toast, translations]);


  const value = {
    isListening,
    recognition: recognitionRef.current,
    toggleListening,
    stopListening,
    speak,
    speakPageTitle,
    hasWelcomed,
    setHasWelcomed,
  };

  return (
    <VoiceContext.Provider value={value}>
      {children}
    </VoiceContext.Provider>
  );
}

export function useVoice() {
  const context = useContext(VoiceContext);
  if (context === undefined) {
    throw new Error('useVoice must be used within a VoiceProvider');
  }
  return context;
}
