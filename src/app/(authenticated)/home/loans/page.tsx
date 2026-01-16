
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { loanTypes, type LoanType } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, ArrowLeft } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/context/language-context";
import LoanApplicationModal from "@/components/features/loan-application-modal";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoansPage() {
  const router = useRouter();
  const { translations } = useLanguage();
  const [selectedLoanId, setSelectedLoanId] = useState<string | undefined>(undefined);
  const [isModalOpen, setIsModalOpen] = useState(false);


  const handleApplyClick = (loan: LoanType) => {
    setSelectedLoanId(loan.id);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedLoanId(undefined);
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
            <h2 className="text-2xl font-bold font-headline">{translations.loanportal}</h2>
            <p className="text-muted-foreground">{translations.loanportaldescription}</p>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {loanTypes.map((loan) => {
            const image = PlaceHolderImages.find(img => img.id === loan.imageId);
            const translatedTitle = translations[(loan.id + 'loan') as keyof typeof translations] || loan.title;
            const translatedDescription = translations[(loan.id + 'loandesc') as keyof typeof translations] || loan.description;
            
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
                    <CardTitle className="font-headline">{translatedTitle}</CardTitle>
                  </div>
                  <CardDescription className="pt-2">{translatedDescription}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" onClick={() => handleApplyClick(loan)}>
                    {translations.applynow} <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
      <LoanApplicationModal
        loanTypeId={selectedLoanId}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
}

    
