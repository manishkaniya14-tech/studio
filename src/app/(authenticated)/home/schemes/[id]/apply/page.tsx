
"use client";

import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { schemes, addServiceRequest } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, ScanLine } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import Link from "next/link";
import { useEffect, useState } from "react";
import DocumentScanner from "@/components/features/document-scanner";

export default function SchemeApplicationPage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const { translations } = useLanguage();
  const scheme = schemes.find(s => s.id === params.id);
  const [userName, setUserName] = useState("Citizen");
  
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [scannerTarget, setScannerTarget] = useState<{field: any, title: string} | null>(null);

  useEffect(() => {
    const storedEmail = localStorage.getItem('userEmail');
    if (storedEmail) {
      setUserName(storedEmail.split('@')[0] || "Citizen");
    }
  }, []);

  const formSchema = z.object({
    fullName: z.string().min(2, translations.fullnameerror),
    age: z.coerce.number().min(18, translations.ageerror_min_18).max(120, translations.ageerror_max_120),
    aadharNumber: z.string().regex(/^\d{12}$/, translations.validaadhar),
    aadharCard: z.any().refine(file => file?.length > 0, "Aadhar Card is required."),
    residenceProof: z.any().refine(file => file?.length > 0, "Proof of Residence is required."),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      age: 60,
      aadharNumber: "",
    },
  });

   useEffect(() => {
    if (userName && userName !== "Citizen") {
      form.setValue('fullName', userName);
    }
  }, [userName, form.setValue]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (!scheme) return;
    addServiceRequest({
      citizenName: values.fullName,
      age: values.age,
      service: `Scheme Application: ${scheme.title}`,
    });

    toast({
      title: translations.applicationsubmitted,
      description: translations.applicationsubmitteddesc.replace('{schemeTitle}', scheme.title),
    });
    router.push("/home");
  }
  
  const openScanner = (field: any, title: string) => {
    setScannerTarget({ field, title });
    setIsScannerOpen(true);
  };

  const handleCapture = (file: File) => {
    if (scannerTarget) {
      const dataTransfer = new DataTransfer();
      dataTransfer.items.add(file);
      const fileList = dataTransfer.files;
      form.setValue(scannerTarget.field, fileList, { shouldValidate: true });
    }
    setIsScannerOpen(false);
    setScannerTarget(null);
  };


  if (!scheme) {
    return <div>Scheme not found.</div>;
  }

  return (
    <>
    <Card>
      <CardHeader>
        <Link href={`/home/schemes`} passHref>
            <Button variant="ghost" size="sm" className="w-fit mb-4">
                <ArrowLeft className="mr-2 h-4 w-4"/> {translations.backtoschemes}
            </Button>
        </Link>
        <div>
            <CardTitle className="text-2xl font-headline">{translations.applyforscheme} {scheme.title}</CardTitle>
            <CardDescription>{translations.applyforschemedesc}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.fullname}</FormLabel>
                    <FormControl>
                      <Input placeholder={translations.enterfullname} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="age"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.age}</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder={translations.enterage} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="aadharNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.aadharnumber}</FormLabel>
                    <FormControl>
                      <Input placeholder={translations.aadharnumberplaceholder} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
             <div className="grid md:grid-cols-2 gap-8">
                <FormField
                  control={form.control}
                  name="aadharCard"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{translations.uploadaadhar}</FormLabel>
                      <div className="flex gap-2">
                        <FormControl>
                          <Input type="file" accept="image/*,application/pdf" {...form.register('aadharCard')} />
                        </FormControl>
                        <Button type="button" variant="outline" onClick={() => openScanner('aadharCard', 'Aadhar Card')}>
                          <ScanLine className="mr-2 h-4 w-4" /> Scan
                        </Button>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
               <FormField
                  control={form.control}
                  name="residenceProof"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{translations.uploadresidence}</FormLabel>
                      <div className="flex gap-2">
                        <FormControl>
                          <Input type="file" accept="image/*,application/pdf" {...form.register('residenceProof')} />
                        </FormControl>
                        <Button type="button" variant="outline" onClick={() => openScanner('residenceProof', 'Proof of Residence')}>
                          <ScanLine className="mr-2 h-4 w-4" /> Scan
                        </Button>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
            </div>
            <Button type="submit" size="lg">{translations.submitapplication}</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
     {isScannerOpen && scannerTarget && (
        <DocumentScanner
          isOpen={isScannerOpen}
          onClose={() => setIsScannerOpen(false)}
          onCapture={handleCapture}
          title={scannerTarget.title}
        />
      )}
    </>
  );
}
