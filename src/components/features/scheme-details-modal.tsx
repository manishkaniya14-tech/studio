
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { schemes, Scheme } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, LoaderCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/language-context";
import { useState } from "react";
import { summarizeGovernmentScheme } from "@/ai/flows/summarize-government-scheme";
import { useToast } from "@/hooks/use-toast";

interface SchemeDetailsModalProps {
  schemeId: string | undefined;
  isOpen: boolean;
  onClose: () => void;
}

export default function SchemeDetailsModal({
  schemeId,
  isOpen,
  onClose,
}: SchemeDetailsModalProps) {
  const { translations } = useLanguage();
  const { toast } = useToast();
  const scheme = schemes.find((s) => s.id === schemeId);
  const [isSummarizing, setIsSummarizing] = useState(false);

  if (!scheme) {
    return null;
  }

  const image = PlaceHolderImages.find((img) => img.id === scheme.imageId);

  const handleSummarize = async () => {
    if (!scheme) return;
    setIsSummarizing(true);
    try {
      const schemeDetails = `
        Title: ${scheme.title}
        Description: ${scheme.description}
        Eligibility: ${scheme.eligibility}
        Benefits: ${scheme.benefits}
        Application Process: ${scheme.applicationProcess}
      `;
      const result = await summarizeGovernmentScheme({ schemeDetails });
      toast({
        title: "AI Summary",
        description: result.summary,
      });
    } catch (error) {
      console.error("Error summarizing scheme:", error);
      toast({
        title: "Error",
        description: "Could not generate summary.",
        variant: "destructive",
      });
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          {image && (
            <div className="relative h-48 w-full mb-4 rounded-lg overflow-hidden">
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover"
                data-ai-hint={image.imageHint}
              />
            </div>
          )}
          <DialogTitle className="text-2xl font-headline">{scheme.title}</DialogTitle>
          <DialogDescription>{scheme.description}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4 max-h-[50vh] overflow-y-auto pr-4">
          <Separator />
          <div className="space-y-1">
            <h3 className="text-md font-semibold font-headline">{translations.eligibilitycriteria}</h3>
            <p className="text-sm text-foreground/90">{scheme.eligibility}</p>
          </div>
          <Separator />
          <div className="space-y-1">
            <h3 className="text-md font-semibold font-headline">{translations.benefits}</h3>
            <p className="text-sm text-foreground/90">{scheme.benefits}</p>
          </div>
          <Separator />
          <div className="space-y-1">
            <h3 className="text-md font-semibold font-headline">{translations.applicationprocess}</h3>
            <p className="text-sm text-foreground/90">{scheme.applicationProcess}</p>
          </div>
        </div>
        <DialogFooter className="sm:justify-between">
          <Button variant="outline" onClick={handleSummarize} disabled={isSummarizing}>
            {isSummarizing ? <LoaderCircle className="mr-2 animate-spin" /> : <Bot className="mr-2" />}
            {isSummarizing ? "Summarizing..." : "Summarize with AI"}
          </Button>
          <Link href={`/home/schemes/${scheme.id}/apply`} passHref>
            <Button size="lg" onClick={onClose}>
              {translations.applynow} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
