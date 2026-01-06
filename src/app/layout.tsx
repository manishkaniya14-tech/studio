import type {Metadata} from 'next';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';
import { LanguageProvider } from '@/context/language-context';
import { VoiceProvider } from '@/context/voice-context';
import { cn } from '@/lib/utils';
import { ThemeProvider } from '@/context/theme-provider';

export const metadata: Metadata = {
  title: 'Namma Seva',
  description: 'Digital assistant for banking and government services.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn("font-body antialiased", "unauthenticated-background")}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <VoiceProvider>
              {children}
              <Toaster />
            </VoiceProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
