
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

    useEffect(() => {
        const storedEmail = localStorage.getItem('userEmail');
        if (storedEmail) {
            setUserName(storedEmail.split('@')[0] || "Citizen");
        }
    }, []);
    
    const getStatusVariant = (status: Activity['status']) => {
        switch (status) {
            case 'Completed': return 'default';
            case 'Pending': return 'secondary';
            case 'Rejected': return 'destructive';
            default: return 'outline';
        }
    }

    const quickActions = navLinks.filter(link => 
        ['/home/loans', '/home/payments', '/home/schemes', '/home/branches', '/home/profile/service-request'].includes(link.href)
    );

    return (
        <div className="container mx-auto p-0 space-y-8">
            <div>
                <h1 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
                    {translations.welcomecitizen.replace('Citizen', userName)}
                </h1>
                <p className="text-lg text-muted-foreground">{translations.howcanweassist}</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Quick Actions</CardTitle>
                    <CardDescription>Quickly access common services.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                        {quickActions.map((action) => (
                            <Link href={action.href} key={action.href} passHref>
                                <div className="flex flex-col items-center justify-center p-4 border rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors h-full text-center">
                                    <action.icon className="w-8 h-8 mb-2 text-primary" />
                                    <span className="text-sm font-medium">{translations[action.labelKey]}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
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
