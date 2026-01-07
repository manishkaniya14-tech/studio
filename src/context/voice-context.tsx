
"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useCallback, useRef } from 'react';
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/context/language-context";
import { navigateAndInput } from "@/ai/flows/voice-navigation-and-input";
import { textToSpeech } from "@/ai/flows/text-to-speech";
import { speechToText } from '@/ai/flows/speech-to-text';
import { convertWebmToDataURI } from '@/lib/audio-utils';


interface VoiceContextType {
  isListening: boolean;
  recognition: unknown; // In this version, we don't expose the recognition object directly
  toggleListening: () => void;
  stopListening: () => void;
}

const VoiceContext = createContext<VoiceContextType | undefined>(undefined);

let audio: HTMLAudioElement | null = null;
let mediaRecorder: MediaRecorder | null = null;
let audioChunks: Blob[] = [];


export function VoiceProvider({ children }: { children: ReactNode }) {
  const [isListening, setIsListening] = useState(false);
  const { language, translations } = useLanguage();
  const router = useRouter();
  const { toast } = useToast();
  
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && !audio) {
        audio = new Audio();
    }
  }, []);

  const speak = useCallback(async (text: string) => {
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
            const path = `/home/${result.target}`;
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


  const stopListening = useCallback(() => {
    if (mediaRecorder && mediaRecorder.state === "recording") {
      mediaRecorder.stop();
    }
    if(streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
    }
    setIsListening(false);
  }, []);

  const startListening = useCallback(async () => {
    try {
      if (streamRef.current) {
        stopListening();
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      mediaRecorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });
      audioChunks = [];

      mediaRecorder.ondataavailable = event => {
        audioChunks.push(event.data);
      };

      mediaRecorder.onstart = () => {
        setIsListening(true);
        toast({ title: translations.listening, description: translations.speakcommand });
      };

      mediaRecorder.onstop = async () => {
        setIsListening(false);
        const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
        
        if (audioBlob.size === 0) return;

        const audioDataUri = await convertWebmToDataURI(audioBlob);

        try {
            const transcript = await speechToText({ audio: audioDataUri });
            if (transcript) {
                await processVoiceCommand(transcript);
            }
        } catch (error) {
            console.error("Speech-to-text flow error:", error);
            toast({ title: "Error", description: "Could not transcribe audio.", variant: "destructive" });
        }
      };

      mediaRecorder.start();

      // Stop listening after a timeout of inactivity
      setTimeout(() => {
        if (mediaRecorder?.state === "recording") {
            mediaRecorder.stop();
        }
      }, 5000); // Stop after 5 seconds

    } catch (error) {
      console.error("Error starting listener:", error);
      toast({ title: "Error", description: "Could not start microphone. Please check permissions.", variant: "destructive" });
      setIsListening(false);
    }
  }, [stopListening, toast, translations, processVoiceCommand]);

  const toggleListening = useCallback(() => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  }, [isListening, startListening, stopListening]);


  const value = {
    isListening,
    recognition: null, // We no longer expose the recognition object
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
