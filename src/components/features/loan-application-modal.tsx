
"use client";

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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/context/language-context";
import { loanTypes, LoanType, addServiceRequest } from "@/lib/data";
import { useEffect } from "react";

interface LoanApplicationModalProps {
  loanTypeId: string | undefined;
  isOpen: boolean;
  onClose: () => void;
}

export default function LoanApplicationModal({ loanTypeId, isOpen, onClose }: LoanApplicationModalProps) {
  const { toast } = useToast();
  const { translations } = useLanguage();
  const loanType = loanTypes.find(lt => lt.id === loanTypeId);

  const formSchema = z.object({
    fullName: z.string().min(2, translations.fullnameerror),
    age: z.coerce.number().min(18, translations.ageerror_min_18).max(120, translations.ageerror_max_120),
    loanAmount: z.coerce.number().min(1000, translations.loanamounterror),
    panNumber: z.string().regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, translations.panerror),
    panCard: z.any().optional(),
    aadharCard: z.any().optional(),
    incomeProof: z.any().optional(),
    landArea: z.string().optional(),
    cropType: z.string().optional(),
    institutionName: z.string().optional(),
    courseName: z.string().optional(),
    businessName: z.string().optional(),
    yearsInBusiness: z.string().optional(),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      age: 60,
      loanAmount: 50000,
      panNumber: "",
      landArea: "",
      cropType: "",
      institutionName: "",
      courseName: "",
      businessName: "",
      yearsInBusiness: "",
    },
  });

  useEffect(() => {
    const storedEmail = localStorage.getItem('userEmail');
    if (storedEmail) {
      const name = storedEmail.split('@')[0] || "Citizen";
      form.setValue('fullName', name);
    }
  }, [isOpen, form.setValue]);


  function onSubmit(values: z.infer<typeof formSchema>) {
    if (!loanType) return;
    
    addServiceRequest({
        citizenName: values.fullName,
        age: values.age,
        service: `Loan Application: ${loanType.title}`,
    });

    console.log(values);
    toast({
      title: translations.applicationsubmitted,
      description: translations.applicationsubmitteddesc.replace('{schemeTitle}', loanType.title),
    });
    form.reset();
    onClose();
  }

  if (!loanType) {
    return null;
  }
  
  const isAgricultureLoan = loanType?.id === 'agriculture';
  const isEducationLoan = loanType?.id === 'education';
  const isBusinessLoan = loanType?.id === 'business';
  const translatedTitle = translations[loanType.id as keyof typeof translations] || loanType.title;
  const LoanIcon = loanType.icon;


  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <div className="flex items-center gap-4">
              <LoanIcon className="w-8 h-8 text-primary"/>
              <div>
                  <DialogTitle className="text-2xl font-headline">{translations.applyfor} {translatedTitle}</DialogTitle>
                  <DialogDescription>{translations.loanformdescription}</DialogDescription>
              </div>
          </div>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 pt-4">
            <div className="grid md:grid-cols-2 gap-6">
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
                name="loanAmount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.loanamount}</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder={translations.loanamountexample} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="panNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.pannumber}</FormLabel>
                    <FormControl>
                      <Input placeholder={translations.enterpan} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {isAgricultureLoan && (
                <>
                   <FormField
                    control={form.control}
                    name="landArea"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{translations.landarea}</FormLabel>
                        <FormControl>
                          <Input placeholder={translations.enterlandarea} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="cropType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{translations.croptype}</FormLabel>
                        <FormControl>
                          <Input placeholder={translations.entercroptype} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </>
              )}
               {isEducationLoan && (
                <>
                  <FormField
                    control={form.control}
                    name="institutionName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{translations.institutionname}</FormLabel>
                        <FormControl>
                          <Input placeholder={translations.enterinstitutionname} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="courseName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{translations.coursename}</FormLabel>
                        <FormControl>
                          <Input placeholder={translations.entercoursename} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </>
              )}
              {isBusinessLoan && (
                <>
                  <FormField
                    control={form.control}
                    name="businessName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{translations.businessname}</FormLabel>
                        <FormControl>
                          <Input placeholder={translations.enterbusinessname} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="yearsInBusiness"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{translations.yearsinbusiness}</FormLabel>
                        <FormControl>
                          <Input placeholder={translations.enteryearsinbusiness} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </>
              )}
            </div>
            <div className="space-y-6">
                 <FormField
                control={form.control}
                name="panCard"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.pancard}</FormLabel>
                    <FormControl>
                      <Input type="file" {...form.register('panCard')} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
                 <FormField
                control={form.control}
                name="aadharCard"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.uploadaadhar}</FormLabel>
                    <FormControl>
                      <Input type="file" {...form.register('aadharCard')} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
                 <FormField
                control={form.control}
                name="incomeProof"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.incomeproof}</FormLabel>
                    <FormControl>
                      <Input type="file" {...form.register('incomeProof')} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <DialogFooter>
                <DialogClose asChild>
                    <Button type="button" variant="secondary">{translations.cancel}</Button>
                </DialogClose>
                <Button type="submit">{translations.submitapplication}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
