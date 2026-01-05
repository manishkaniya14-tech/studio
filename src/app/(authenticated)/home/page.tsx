"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { navLinks } from "@/lib/data";
import Link from "next/link";
import { useLanguage } from "@/context/language-context";

export default function HomePage() {
    const { translations } = useLanguage();
    const quickAccessLinks = navLinks.filter(link => link.href !== '/home' && link.href !== '/');

    return (
        <div className="container mx-auto">
        <div className="space-y-2 mb-8">
            <h1 className="text-3xl font-bold font-headline">{translations.welcomecitizen}</h1>
            <p className="text-muted-foreground">{translations.howcanweassist}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {quickAccessLinks.map((link) => (
            <Card key={link.href} className="hover:shadow-lg hover:-translate-y-1 transition-transform duration-300 group">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-medium font-headline">{translations[link.label.toLowerCase().replace(/ /g, '') as keyof typeof translations]}</CardTitle>
                <link.icon className="w-6 h-6 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                <Link href={link.href} passHref>
                    <Button variant="outline" className="w-full">
                    {translations[`goto${link.label.toLowerCase().replace(/ /g, '')}` as keyof typeof translations] || `Go to ${link.label}`} <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </Link>
                </CardContent>
            </Card>
            ))}
        </div>
        </div>
    );
}
