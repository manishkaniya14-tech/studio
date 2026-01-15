
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { schemes } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/language-context";
import { useRouter } from "next/navigation";
import SchemeDetailsModal from "@/components/features/scheme-details-modal";

export default function SchemesPage() {
  const router = useRouter();
  const { translations } = useLanguage();
  const [selectedSchemeId, setSelectedSchemeId] = useState<string | undefined>(undefined);
  const [isModalOpen, setIsModalOpen] = useState(false);


  const handleLearnMore = (schemeId: string) => {
    setSelectedSchemeId(schemeId);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedSchemeId(undefined);
  };

  return (
    <>
      <div className="space-y-6">
        <Link href="/home" passHref>
          <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" /> {translations.backtohome}
          </Button>
        </Link>
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold font-headline">{translations.schemespage}</h2>
            <p className="text-muted-foreground">
              {translations.schemespagedescription}
            </p>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {schemes.map((scheme) => {
            const image = PlaceHolderImages.find((img) => img.id === scheme.imageId);
            return (
              <Card key={scheme.id} className="flex flex-col">
                {image && (
                  <div className="relative h-48 w-full">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-cover rounded-t-lg"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="font-headline">{scheme.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <CardDescription className="flex-1">{scheme.description}</CardDescription>
                  <Button className="w-full mt-4" onClick={() => handleLearnMore(scheme.id)}>
                    {translations.learnmore} <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
      <SchemeDetailsModal
        schemeId={selectedSchemeId}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
}
