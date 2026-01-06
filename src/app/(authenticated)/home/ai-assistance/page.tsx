
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/language-context";

// This is a simple trick to trigger the Sheet from another component
// since we can't directly control its state from here.
const openChatbot = () => {
  const trigger = document.querySelector('button[aria-label="Open Support Chat"]') as HTMLButtonElement | null;
  trigger?.click();
}

export default function AiAssistancePage() {
  const router = useRouter();
  const { translations } = useLanguage();

  return (
    <div className="max-w-2xl mx-auto">
      <Button variant="ghost" onClick={() => router.push('/home')} className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
      </Button>
      <Card className="text-center">
        <CardHeader>
            <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
              <Bot className="w-12 h-12 text-primary" />
            </div>
            <CardTitle className="text-3xl font-headline">AI Assistance</CardTitle>
            <CardDescription>
                Click the button below to open the AI assistant and get help with your questions.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <Button size="lg" onClick={openChatbot}>
                <Bot className="mr-2" /> Open AI Assistant
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
