
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import LoginForm from "@/components/features/login-form";
import Link from "next/link";
import { Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useLanguage } from "@/context/language-context";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function LoginPage() {
  const { translations } = useLanguage();
  const backgroundImage = PlaceHolderImages.find(img => img.id === 'landing-hero');

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center">
        {backgroundImage && (
            <Image
                src={backgroundImage.imageUrl}
                alt={backgroundImage.description}
                fill
                className="object-cover -z-10"
                data-ai-hint={backgroundImage.imageHint}
            />
        )}
        <div className="absolute inset-0 bg-black/50 -z-10" />
      <Card className="w-full max-w-md mx-4 shadow-2xl bg-background/90 backdrop-blur-sm">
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
    </div>
  );
}
