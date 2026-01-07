
"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText, Banknote, Landmark, Building, HelpCircle, User, Mic, MicOff } from "lucide-react";
import { navLinks } from "@/lib/data";
import Link from "next/link";
import { useLanguage } from "@/context/language-context";
import { Table, TableBody, TableCell, TableHeader, TableHead, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useVoice } from "@/context/voice-context";
import { cn } from "@/lib/utils";

type Activity = {
  id: string;
  description: string;
  date: string;
  status: 'Completed' | 'Pending' | 'Rejected';
};

const recentActivities: Activity[] = [
    { id: '1', description: 'Personal Loan Application', date: '2 days ago', status: 'Pending' },
    { id: '2', description: 'Service Request: New Passbook', date: '5 days ago', status: 'Completed' },
    { id: '3', description: 'Scheme Application: PMVVY', date: '1 week ago', status: 'Completed' },
];

export default function HomePage() {
    const { translations, language } = useLanguage();
    const [userName, setUserName] = useState("Citizen");
    const { isListening, toggleListening, recognition } = useVoice();


    useEffect(() => {
        const storedEmail = localStorage.getItem('userEmail');
        if (storedEmail) {
            setUserName(storedEmail.split('@')[0] || "Citizen");
        }
    }, []);

    useEffect(() => {
        if ('speechSynthesis' in window) {
            const message = new SpeechSynthesisUtterance(translations.welcomevoice);
            const langMap: Record<string, string> = {
                en: 'en-US',
                hi: 'hi-IN',
                kn: 'kn-IN',
                tulu: 'en-IN', // Tulu is not widely supported, fallback to Indian English
            };
            message.lang = langMap[language] || 'en-US';
            
            // A slight delay can help ensure the voice is ready
            setTimeout(() => {
                window.speechSynthesis.speak(message);
            }, 100);
        }
    }, [language, translations.welcomevoice]);
    
    const getStatusVariant = (status: Activity['status']) => {
        switch (status) {
            case 'Completed': return 'default';
            case 'Pending': return 'secondary';
            case 'Rejected': return 'destructive';
            default: return 'outline';
        }
    }

    const quickActions = navLinks.filter(link => 
        ['/home/loans', '/home/payments', '/home/schemes', '/home/branches', '/home/appointment-booking', '/home/ai-assistance'].includes(link.href)
    );

    return (
        <div className="container mx-auto p-0 space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
                        {translations.welcomecitizen.replace('Citizen', userName)}
                    </h1>
                    <p className="text-lg text-muted-foreground">{translations.howcanweassist}</p>
                </div>
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button
                                onClick={toggleListening}
                                size="icon"
                                variant={isListening ? "destructive" : "default"}
                                className={cn(
                                "h-16 w-16 rounded-full transition-colors duration-300 shadow-lg",
                                !recognition && "cursor-not-allowed opacity-50"
                                )}
                                disabled={!recognition}
                                aria-label={isListening ? "Stop listening" : "Start voice command"}
                            >
                                {isListening ? <MicOff className="h-8 w-8" /> : <Mic className="h-8 w-8" />}
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>{isListening ? translations.listening : translations.clickmic}</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            </div>

            <div className="space-y-4">
                <h2 className="text-2xl font-bold font-headline">{translations.quickactions}</h2>
                <p className="text-muted-foreground">{translations.quickactionsdesc}</p>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {quickActions.map((action) => (
                        <Link href={action.href} key={action.href} passHref>
                            <div className="flex flex-col items-center justify-center p-4 border rounded-lg bg-card hover:bg-accent hover:text-accent-foreground transition-colors h-full text-center">
                                <action.icon className="w-8 h-8 mb-2 text-primary" />
                                <span className="text-sm font-medium">{translations[action.labelKey]}</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

             <Card>
                <CardHeader>
                    <CardTitle className="font-headline">{translations.recentactivity}</CardTitle>
                    <CardDescription>{translations.recentactivitydesc}</CardDescription>
                </CardHeader>
                <CardContent>
                   <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>{translations.activitydescription}</TableHead>
                                <TableHead>{translations.activitydate}</TableHead>
                                <TableHead className="text-right">{translations.activitystatus}</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {recentActivities.map((activity) => (
                                <TableRow key={activity.id}>
                                    <TableCell className="font-medium">{activity.description}</TableCell>

                                    <TableCell>{activity.date}</TableCell>
                                    <TableCell className="text-right">
                                        <Badge variant={getStatusVariant(activity.status)}>{activity.status}</Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

        </div>
    );
}
