import { AppSidebar } from "@/components/layout/app-sidebar";
import { Header } from "@/components/layout/header";
import AiChatbot from "@/components/features/ai-chatbot";
import VoiceCommand from "@/components/features/voice-command";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { MessageSquareQuote } from "lucide-react";
import Link from "next/link";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col w-full">
          <Header />
          <main className="flex-1 p-4 sm:p-6 bg-secondary/50">
            {children}
          </main>
        </div>
        <AiChatbot />
        <VoiceCommand />
         <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Link href="/home/feedback" passHref>
                        <Button
                        variant="default"
                        size="icon"
                        className="fixed bottom-4 right-36 h-14 w-14 rounded-full shadow-lg bg-secondary text-secondary-foreground hover:bg-secondary/90"
                        >
                        <MessageSquareQuote className="h-7 w-7" />
                        <span className="sr-only">Submit Feedback</span>
                        </Button>
                    </Link>
                </TooltipTrigger>
                <TooltipContent>
                    <p>Submit Feedback</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
      </div>
    </SidebarProvider>
  );
}
