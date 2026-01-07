
"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useCallback, useRef } from 'react';
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/context/language-context";
import { navigateAndInput } from "@/ai/flows/voice-navigation-and-input";
import { textToSpeech } from "@/ai/flows/text-to-speech";

interface VoiceContextType {
  isListening: boolean;
  recognition: SpeechRecognition | null;
  toggleListening: () => void;
  stopListening: () => void;
}

const VoiceContext = createContext<VoiceContextType | undefined>(undefined);

let listeningShouldBeOn = false;
let audio: HTMLAudioElement | null = null;

export function VoiceProvider({ children }: { children: ReactNode }) {
  const [isListening, setIsListening] = useState(false);
  const { language, translations } = useLanguage();
  const router = useRouter();
  const { toast } = useToast();
  
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && !recognitionRef.current) {
        audio = new Audio();
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            const recognitionInstance = new SpeechRecognition();
            recognitionInstance.continuous = true; 
            recognitionInstance.interimResults = false;
            recognitionRef.current = recognitionInstance;
        } else {
            console.warn("Speech Recognition not supported by this browser.");
        }
    }
  }, []);

  const speak = useCallback(async (text: string) => {
    try {
      const { audio: audioDataUri } = await textToSpeech(text);
      if (audio && audioDataUri) {
        audio.src = audioDataUri;
        audio.play().catch(e => console.error("Audio playback failed:", e));
      }
    } catch (error) {
      console.error("TTS flow error:", error);
    }
  }, []);

  useEffect(() => {
    const recognition = recognitionRef.current;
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
        
        const voiceCommand = finalTranscript.trim();
        if (voiceCommand === '') return;
        
        toast({ title: translations.processing, description: `${translations.heard}: "${voiceCommand}"` });
      
        try {
            const result = await navigateAndInput({ voiceCommand, language });
            
            // Speak the confirmation prompt first
            await speak(result.confirmationPrompt);

            if (result.action === 'navigate') {
                const path = `/home/${result.target}`;
                router.push(path);
            } else if (result.action === 'unknown') {
                // The AI couldn't understand, the confirmation prompt will ask for clarification.
            } else if (result.action === 'input') {
                // This can be expanded later
                toast({ title: translations.inputreceived, description: `${translations.target}: ${result.target}, ${translations.data}: ${result.data}` });
            }
        } catch (error) {
            console.error(translations.aiflowerror, error);
            const errorMessage = translations.couldnotprocess;
            await speak(errorMessage);
            toast({ title: translations.aiError, description: errorMessage, variant: "destructive" });
        }
    };
  }, [language, router, toast, translations, speak]);
  
  const stopListening = useCallback(() => {
    const recognition = recognitionRef.current;
    if (recognition) {
      listeningShouldBeOn = false;
      recognition.stop();
    }
  }, []);


  const toggleListening = useCallback(() => {
    const recognition = recognitionRef.current;
    if (!recognition) {
        toast({ title: translations.notsupported, description: translations.voicenotsupported, variant: "destructive" });
        return;
    };

    if (isListening) {
      stopListening();
    } else {
      try {
        listeningShouldBeOn = true;
        recognition.start();
      } catch(e) {
          console.error("Could not start recognition", e);
          listeningShouldBeOn = false;
      }
    }
  }, [isListening, toast, translations, stopListening]);


  const value = {
    isListening,
    recognition: recognitionRef.current,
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
