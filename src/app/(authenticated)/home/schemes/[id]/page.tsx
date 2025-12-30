"use client";

import { schemes } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import { useLanguage } from "@/context/language-context";

export default function SchemeDetailPage({ params }: { params: { id: string } }) {
  const { translations } = useLanguage();
  const scheme = schemes.find((s) => s.id === params.id);

  if (!scheme) {
    notFound();
  }

  const image = PlaceHolderImages.find((img) => img.id === scheme.imageId);

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          {image && (
            <div className="relative h-64 w-full mb-6">
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover rounded-lg"
                data-ai-hint={image.imageHint}
              />
            </div>
          )}
          <CardTitle className="text-3xl font-headline">{scheme.title}</CardTitle>
          <p className="text-muted-foreground pt-2">{scheme.description}</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <Separator />
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline">{translations.eligibilitycriteria}</h3>
            <p className="text-foreground/90">{scheme.eligibility}</p>
          </div>
          <Separator />
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline">{translations.benefits}</h3>
            <p className="text-foreground/90">{scheme.benefits}</p>
          </div>
          <Separator />
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline">{translations.applicationprocess}</h3>
            <p className="text-foreground/90">{scheme.applicationProcess}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
