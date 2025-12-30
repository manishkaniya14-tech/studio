"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { loanTypes } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/language-context";

export default function LoansPage() {
  const { translations } = useLanguage();
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold font-headline">{translations.loanportal}</h2>
        <p className="text-muted-foreground">{translations.loanportaldescription}</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {loanTypes.map((loan) => {
          const image = PlaceHolderImages.find(img => img.id === loan.imageId);
          return (
            <Card key={loan.id} className="overflow-hidden">
              {image && (
                <div className="relative h-48 w-full">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover"
                    data-ai-hint={image.imageHint}
                  />
                </div>
              )}
              <CardHeader>
                <div className="flex items-center gap-4">
                  <loan.icon className="w-8 h-8 text-primary" />
                  <CardTitle className="font-headline">{loan.title}</CardTitle>
                </div>
                <CardDescription className="pt-2">{loan.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href={`/home/loans/${loan.id}`} passHref>
                  <Button className="w-full">
                    {translations.applynow} <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
