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
import { loanTypes } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/language-context";

const formSchema = z.object({
  fullName: z.string().min(2, "Full name is required."),
  age: z.coerce.number().min(18, "You must be at least 18 years old.").max(100),
  loanAmount: z.coerce.number().min(1000, "Loan amount must be at least 1,000."),
  panNumber: z.string().regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, "Invalid PAN number format."),
  documents: z.any().optional(),
});

export default function LoanApplicationPage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const { translations } = useLanguage();
  const loanType = loanTypes.find(lt => lt.id === params.type);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      age: 60,
      loanAmount: 50000,
      panNumber: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Application Submitted!",
      description: `Your application for a ${loanType?.title} has been received.`,
    });
    router.push("/home/loans");
  }

  if (!loanType) {
    return <div>Loan type not found.</div>;
  }

  return (
    <Card>
      <CardHeader>
        <Button variant="ghost" size="sm" onClick={() => router.back()} className="w-fit mb-4">
            <ArrowLeft className="mr-2 h-4 w-4"/> {translations.backtoloans}
        </Button>
        <div className="flex items-center gap-4">
            <loanType.icon className="w-8 h-8 text-primary"/>
            <div>
                <CardTitle className="text-2xl font-headline">{translations.applyfor} {loanType.title}</CardTitle>
                <CardDescription>{translations.loanformdescription}</CardDescription>
            </div>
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
              <FormField
                control={form.control}
                name="documents"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>Upload Documents</FormLabel>
                    <FormControl>
                      <Input type="file" {...form.register('documents')} />
                    </FormControl>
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
  );
}
