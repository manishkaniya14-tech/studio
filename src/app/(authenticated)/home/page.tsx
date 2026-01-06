
"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight, FileText, Banknote, Landmark, Building, HelpCircle } from "lucide-react";
import { navLinks } from "@/lib/data";
import Link from "next/link";
import { useLanguage } from "@/context/language-context";
import { Table, TableBody, TableCell, TableHeader, TableHead, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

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
    const { translations } = useLanguage();
    const [userName, setUserName] = useState("Citizen");
    const handshakeImage = PlaceHolderImages.find((img) => img.id === "handshake-tech");

    useEffect(() => {
        const storedEmail = localStorage.getItem('userEmail');
        if (storedEmail) {
            setUserName(storedEmail.split('@')[0] || "Citizen");
        }
    }, []);
    
    const quickAccessLinks = navLinks.filter(link => 
        ['/home/schemes', '/home/loans', '/home/payments', '/home/branches', '/home/profile/service-request'].includes(link.href)
    );

    const getStatusVariant = (status: Activity['status']) => {
        switch (status) {
            case 'Completed': return 'default';
            case 'Pending': return 'secondary';
            case 'Rejected': return 'destructive';
            default: return 'outline';
        }
    }

    return (
        <div className="container mx-auto p-0">
            <div className="space-y-4 mb-8 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
                        {translations.welcomecitizen.replace('Citizen', userName)}
                    </h1>
                    <p className="text-lg text-muted-foreground">{translations.howcanweassist}</p>
                </div>
                {handshakeImage && (
                    <div className="hidden md:block">
                        <Image
                            src={handshakeImage.imageUrl}
                            alt={handshakeImage.description}
                            width={150}
                            height={150}
                            className="rounded-full"
                            data-ai-hint={handshakeImage.imageHint}
                        />
                    </div>
                )}
            </div>

            <Card className="mb-8">
                <CardHeader>
                    <CardTitle className="font-headline">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                    <TooltipProvider>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                            {quickAccessLinks.map((link) => (
                                <Tooltip key={link.href}>
                                    <TooltipTrigger asChild>
                                        <Link href={link.href} passHref>
                                            <div className="p-4 border rounded-lg hover:shadow-md hover:bg-card transition-all h-full flex flex-col items-center text-center">
                                                <div className="p-3 bg-primary/10 rounded-full mb-3">
                                                    <link.icon className="w-7 h-7 text-primary" />
                                                </div>
                                                <h3 className="font-semibold text-md mb-1">{translations[link.labelKey]}</h3>
                                            </div>
                                        </Link>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>
                                            {
                                                {
                                                    '/home/schemes': 'Explore government initiatives',
                                                    '/home/loans': 'Apply for various loans',
                                                    '/home/payments': 'Pay bills and transfer funds',
                                                    '/home/branches': 'Find our physical locations',
                                                    '/home/profile/service-request': 'Request assistance'
                                                }[link.href]
                                            }
                                        </p>
                                    </TooltipContent>
                                </Tooltip>
                            ))}
                        </div>
                    </TooltipProvider>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Recent Activity</CardTitle>
                    <CardDescription>Here's a summary of your recent interactions.</CardDescription>
                </CardHeader>
                <CardContent>
                   <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Description</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead className="text-right">Status</TableHead>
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
