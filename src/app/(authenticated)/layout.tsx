import { AppSidebar } from "@/components/layout/app-sidebar";
import { Header } from "@/components/layout/header";
import AiChatbot from "@/components/features/ai-chatbot";
import VoiceCommand from "@/components/features/voice-command";
import { SidebarProvider } from "@/components/ui/sidebar";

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
      </div>
    </SidebarProvider>
  );
}
