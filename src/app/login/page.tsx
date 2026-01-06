
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import LoginForm from "@/components/features/login-form";
import Link from "next/link";
import { ArrowLeft, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useLanguage } from "@/context/language-context";

export default function LoginPage() {
  const { translations } = useLanguage();
  return (
    <main className="flex items-center justify-center min-h-screen bg-transparent">
      <Card className="w-full max-w-md mx-4 shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-headline">{translations.welcomeback}</CardTitle>
          <CardDescription>{translations.welcomeback_desc}</CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
            <div className="relative w-full flex items-center">
                <Separator className="flex-1"/>
                <span className="px-2 text-xs text-muted-foreground">{translations.or}</span>
                <Separator className="flex-1"/>
            </div>
            <Link href="/login/camera" passHref className="w-full">
                <Button variant="outline" className="w-full">
                    <Camera className="mr-2 h-4 w-4"/>
                    {translations.facelogin}
                </Button>
            </Link>
        </CardFooter>
      </Card>
    </main>
  );
}
