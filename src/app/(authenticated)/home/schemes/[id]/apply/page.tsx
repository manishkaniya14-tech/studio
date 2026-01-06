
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
import { schemes } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import Link from "next/link";

export default function SchemeApplicationPage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const { translations } = useLanguage();
  const scheme = schemes.find(s => s.id === params.id);

  const formSchema = z.object({
    fullName: z.string().min(2, translations.fullnameerror),
    age: z.coerce.number().min(18, translations.ageerror_min_18).max(120, translations.ageerror_max_120),
    aadharNumber: z.string().regex(/^\d{12}$/, translations.validaadhar),
    aadharCard: z.any().optional(),
    residenceProof: z.any().optional(),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      age: 60,
      aadharNumber: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: translations.applicationsubmitted,
      description: translations.applicationsubmitteddesc.replace('{schemeTitle}', scheme?.title || ''),
    });
    router.push("/home/schemes");
  }

  if (!scheme) {
    return <div>Scheme not found.</div>;
  }

  return (
    <Card>
      <CardHeader>
        <Link href={`/home/schemes/${params.id}`} passHref>
            <Button variant="ghost" size="sm" className="w-fit mb-4">
                <ArrowLeft className="mr-2 h-4 w-4"/> {translations.backtoschemedetails}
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
                    <FormControl>
                       <Input type="file" {...form.register('aadharCard')} />
                    </FormControl>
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
                    <FormControl>
                       <Input type="file" {...form.register('residenceProof')} />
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
