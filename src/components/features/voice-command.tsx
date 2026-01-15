
"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/context/language-context";
import { navigateAndInput } from "@/ai/flows/voice-navigation-and-input";
import { textToSpeech } from "@/ai/flows/text-to-speech";
import { useVoice } from "@/context/voice-context";

let audio: HTMLAudioElement | null = null;
if (typeof window !== 'undefined') {
    audio = new Audio();
}

export default function VoiceCommand() {
  const { isListening, recognition, toggleListening } = useVoice();
  const { language, translations } = useLanguage();
  const router = useRouter();
  const { toast } = useToast();

  const speak = useCallback(async (text: string) => {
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
    if (!recognition) return;

    recognition.lang = language;
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      processVoiceCommand(transcript);
    };

  }, [language, recognition, processVoiceCommand]);

  // This component doesn't render anything visible, it just provides the voice command logic.
  return null; 
}
