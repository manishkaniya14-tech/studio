"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Briefcase, HelpCircle, Landmark, Mic } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/language-context";
import { useVoice } from "@/context/voice-context";

export default function HomePage() {
  const { translations, language } = useLanguage();
  const { toggleListening } = useVoice();

  const services = [
    {
      href: "/home/schemes",
      title: "services",
      description: "servicesdescription",
      icon: Briefcase,
    },
    {
      href: "/home/payments",
      title: "payments",
      description: "paymentsdescription",
      icon: Landmark,
    },
    {
      href: "/home/loans",
      title: "applyforloans",
      description: "helpsupportdescription",
      icon: HelpCircle,
    },
  ];

  return (
    <div className="container mx-auto flex flex-col items-center text-center">
      <div className="space-y-4 my-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">
          {translations.welcome}
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          {translations.welcomedescription}
        </p>
      </div>

      <div className="my-8 flex flex-col items-center gap-2">
        <Button size="icon" className="h-20 w-20 rounded-full bg-accent hover:bg-accent/90" onClick={toggleListening}>
            <Mic className="h-10 w-10"/>
        </Button>
        <p className="text-sm text-muted-foreground">{translations.clickmic}</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 w-full mt-12">
        {services.map((service) => (
          <Card key={service.href} className="text-left hover:shadow-lg hover:-translate-y-1 transition-transform duration-300 group">
            <CardHeader>
              <div className="flex items-center gap-4">
                <service.icon className="w-8 h-8 text-primary" />
                <CardTitle className="text-xl font-medium font-headline">{translations[service.title as keyof typeof translations]}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>
                {translations[service.description as keyof typeof translations]}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
