
import { AppSidebar } from "@/components/layout/app-sidebar";
import { Header } from "@/components/layout/header";
import { SidebarProvider } from "@/components/ui/sidebar";
import AiChatbot from "@/components/features/ai-chatbot";
import VoiceCommand from "@/components/features/voice-command";
import { Button } from "@/components/ui/button";
import { MessageSquarePlus } from "lucide-react";
import Link from "next/link";
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";

export default function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className={cn("flex min-h-screen w-full", "authenticated-background")}>
        <AppSidebar />
        <div className="flex flex-col w-full">
          <Header />
          <main className="flex-1 p-4 sm:p-6 bg-transparent">
            {children}
          </main>
        </div>
        <AiChatbot />
        <VoiceCommand />
        <Toaster />
      </div>
    </SidebarProvider>
  );
}
