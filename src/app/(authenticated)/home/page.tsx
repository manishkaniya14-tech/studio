
"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText, Banknote, Landmark, Building, HelpCircle, User, Mic, MicOff } from "lucide-react";
import { navLinks, adminRequests, type ServiceRequest } from "@/lib/data";
import Link from "next/link";
import { useLanguage } from "@/context/language-context";
import { Table, TableBody, TableCell, TableHeader, TableHead, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useVoice } from "@/context/voice-context";
import { cn } from "@/lib/utils";


export default function HomePage() {
    const { translations, language } = useLanguage();
    const [userName, setUserName] = useState("Citizen");
    const [recentActivities, setRecentActivities] = useState<ServiceRequest[]>([]);
    const { isListening, toggleListening, recognition } = useVoice();


    useEffect(() => {
        const storedEmail = localStorage.getItem('userEmail');
        if (storedEmail) {
            const name = storedEmail.split('@')[0] || "Citizen";
            setUserName(name);
            
            const userActivities = adminRequests
                .filter(req => req.citizenName === name)
                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                .slice(0, 3);
            setRecentActivities(userActivities);
        } else {
            // Default view if no user is logged in or name not found
             const genericActivities = adminRequests
                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                .slice(0, 3);
            setRecentActivities(genericActivities);
        }
    }, []);

    const getStatusVariant = (status: ServiceRequest['status']) => {
        switch (status) {
            case 'Approved': return 'default';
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
            <div className="flex justify-between items-start md:items-center gap-4">
                <div className="flex-1">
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
                <h2 className="text-2xl font-bold font-headline text-foreground">{translations.quickactions}</h2>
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
                    <CardTitle className="font-headline text-foreground">{translations.recentactivity}</CardTitle>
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
                             {recentActivities.length > 0 ? (
                                recentActivities.map((activity) => (
                                    <TableRow key={activity.id}>
                                        <TableCell className="font-medium">{activity.service}</TableCell>
                                        <TableCell>{new Date(activity.date).toLocaleDateString()}</TableCell>
                                        <TableCell className="text-right">
                                            <Badge variant={getStatusVariant(activity.status)}>{activity.status}</Badge>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={3} className="text-center text-muted-foreground">
                                        No recent activity to display.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

        </div>
    );
}
