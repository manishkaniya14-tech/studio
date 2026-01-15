
"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Bot, Send, LoaderCircle, User, Mic, MicOff, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { answerFaq } from "@/ai/flows/answer-faqs-with-ai";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/language-context";
import { useToast } from "@/hooks/use-toast";
import { useVoice } from "@/context/voice-context";

type Message = {
  role: "user" | "ai";
  content: string;
};

export default function AiChatbot() {
  const { language, translations } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isChatbotListening, setIsChatbotListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const { isListening: isGlobalListening, stopListening: stopGlobalListening, speak } = useVoice();
  
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMsg = { role: "ai" as const, content: translations.aichatbotwelcome };
      setMessages([welcomeMsg]);
      // speak(translations.aichatbotwelcome); // Disabled to prevent rate-limiting
    }
  }, [isOpen, translations.aichatbotwelcome, messages.length]);


  useEffect(() => {
    // When the chatbot is open, ensure the global listener is off.
    if (isOpen && isGlobalListening) {
      stopGlobalListening();
    }
  }, [isOpen, isGlobalListening, stopGlobalListening]);

  const processAndSend = useCallback(async (text: string) => {
    if (text.trim() === "") return;

    const userMessage: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const faqResponse = await answerFaq(text);
      const aiText = faqResponse.answer;
      
      const aiMessage: Message = { role: "ai", content: aiText };
      setMessages((prev) => [...prev, aiMessage]);
      // speak(aiText); // Disabled to prevent rate-limiting

    } catch (error) {
      console.error("Error with AI Assistant:", error);
      const errorMessageContent = translations.aichatboterror;
      const errorMessage: Message = { role: "ai", content: errorMessageContent };
      setMessages((prev) => [...prev, errorMessage]);
      speak(errorMessageContent);
    } finally {
      setIsLoading(false);
    }
  }, [translations.aichatboterror, speak, answerFaq]);

  const handleSend = () => processAndSend(input);

  useEffect(() => {
    if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      recognitionRef.current = recognitionInstance;
    }
  }, []);

  useEffect(() => {
    const recognition = recognitionRef.current;
    if (!recognition) return;

    recognition.lang = language;
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      processAndSend(transcript);
    };

    recognition.onstart = () => {
      setIsChatbotListening(true);
      toast({ title: translations.listening, description: "Ask your question now..." });
    };

    recognition.onend = () => {
      setIsChatbotListening(false);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error);
      setIsChatbotListening(false);
      if (event.error !== 'no-speech' && event.error !== 'aborted') {
        toast({
            title: "Voice Error",
            description: `Error: ${event.error}.`,
            variant: "destructive",
        });
      }
    };

  }, [language, toast, translations, processAndSend]);


  const toggleListening = useCallback(() => {
    const recognition = recognitionRef.current;
    if (!recognition) {
        toast({ title: translations.notsupported, description: translations.voicenotsupported, variant: "destructive" });
        return;
    };
    if (isChatbotListening) {
      recognition.stop();
    } else {
      try {
        if (isGlobalListening) {
            stopGlobalListening();
            toast({title: "Voice Command Paused", description: "Global voice commands are paused while the chatbot is listening."})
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
  }, [isChatbotListening, toast, translations, isGlobalListening, stopGlobalListening]);
  
  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
          viewport.scrollTop = viewport.scrollHeight;
        }
      }
  }, [messages]);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          id="ai-chatbot-trigger"
          variant="default"
          size="icon"
          className="fixed bottom-4 right-4 h-14 w-14 rounded-full shadow-lg bg-accent hover:bg-accent/90"
        >
          <Bot className="h-7 w-7" />
          <span className="sr-only">Open Support Chat</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2 font-headline">
            <Bot className="text-primary" />
            {translations.aichatbotheader}
          </SheetTitle>
        </SheetHeader>
        <ScrollArea className="flex-1 my-4 pr-4" ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={cn(
                  "flex items-start gap-3",
                  message.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                {message.role === "ai" && (
                  <AvatarIcon>
                    <Bot className="h-5 w-5" />
                  </AvatarIcon>
                )}
                <div
                  className={cn(
                    "rounded-lg px-4 py-2 max-w-[80%] relative group",
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  )}
                >
                  <p className="text-sm">{message.content}</p>
                   {message.role === "ai" && (
                     <Button
                        size="icon"
                        variant="ghost"
                        className="h-6 w-6 absolute -bottom-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => speak(message.content)}
                      >
                       <Volume2 className="h-4 w-4 text-muted-foreground" />
                     </Button>
                   )}
                </div>
                {message.role === "user" && (
                  <AvatarIcon>
                    <User className="h-5 w-5" />
                  </AvatarIcon>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-3 justify-start">
                <AvatarIcon>
                  <Bot className="h-5 w-5" />
                </AvatarIcon>
                <div className="rounded-lg px-4 py-2 bg-muted">
                    <LoaderCircle className="animate-spin h-5 w-5 text-muted-foreground" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
        <div className="flex items-center gap-2 border-t pt-4">
          <Button onClick={toggleListening} disabled={isLoading} size="icon" variant={isChatbotListening ? "destructive" : "outline"}>
            {isChatbotListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          </Button>
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder={translations.aichatbotplaceholder}
            disabled={isLoading}
          />
          <Button onClick={handleSend} disabled={isLoading || input.trim() === ""} size="icon">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function AvatarIcon({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0">
      {children}
    </div>
  );
}
