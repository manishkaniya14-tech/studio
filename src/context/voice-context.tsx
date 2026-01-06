
"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/context/language-context";
import { navigateAndInput } from "@/ai/flows/voice-navigation-and-input";

interface VoiceContextType {
  isListening: boolean;
  recognition: SpeechRecognition | null;
  toggleListening: () => void;
  stopListening: () => void;
}

const VoiceContext = createContext<VoiceContextType | undefined>(undefined);

let listeningShouldBeOn = false;

export function VoiceProvider({ children }: { children: ReactNode }) {
  const [isListening, setIsListening] = useState(false);
  const { language, translations } = useLanguage();
  const router = useRouter();
  const { toast } = useToast();
  
  const [recognition, setRecognition] = useState<SpeechRecognition | null>(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognitionInstance = new SpeechRecognition();
      recognitionInstance.continuous = true; 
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
      if (listeningShouldBeOn) {
        try {
            recognition.start();
        } catch(e) {
            console.error("Recognition restart failed", e)
            listeningShouldBeOn = false;
            setIsListening(false);
        }
      } else {
        setIsListening(false);
      }
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error);
      listeningShouldBeOn = false; 
      if (event.error !== 'no-speech' && event.error !== 'aborted') {
        toast({
            title: translations.voiceError,
            description: `${translations.voiceErrorDesc}: ${event.error}.`,
            variant: "destructive",
        });
      }
      setIsListening(false);
    };

    recognition.onresult = async (event) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) {
                finalTranscript += event.results[i][0].transcript;
            }
        }
        
        if (finalTranscript.trim() === '') return;
        
      const voiceCommand = finalTranscript.trim();
      toast({ title: translations.processing, description: `${translations.heard}: "${voiceCommand}"` });
      
      try {
        const result = await navigateAndInput({ voiceCommand, language });
        toast({ title: translations.actionconfirmed, description: result.confirmationPrompt });

        if (result.action === 'navigate') {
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
           toast({ title: translations.inputreceived, description: `${translations.target}: ${result.target}, ${translations.data}: ${result.data}` });
        }
      } catch (error) {
        console.error(translations.aiflowerror, error);
        toast({ title: translations.aiError, description: translations.couldnotprocess, variant: "destructive" });
      }
    };
  }, [recognition, language, router, toast, translations]);
  
  const stopListening = useCallback(() => {
    if (recognition && isListening) {
      listeningShouldBeOn = false;
      recognition.stop();
      setIsListening(false);
    }
  }, [recognition, isListening]);


  const toggleListening = useCallback(() => {
    if (!recognition) {
        toast({ title: translations.notsupported, description: translations.voicenotsupported, variant: "destructive" });
        return;
    };
    if (isListening) {
      listeningShouldBeOn = false;
      recognition.stop();
    } else {
      try {
        listeningShouldBeOn = true;
        recognition.start();
      } catch(e) {
          console.error("Could not start recognition", e);
          listeningShouldBeOn = false;
      }
    }
  }, [recognition, isListening, toast, translations]);


  const value = {
    isListening,
    recognition,
    toggleListening,
    stopListening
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
