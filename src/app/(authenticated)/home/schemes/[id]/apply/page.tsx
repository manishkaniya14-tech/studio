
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

const formSchema = z.object({
  fullName: z.string().min(2, "Full name is required."),
  age: z.coerce.number().min(18, "You must be at least 18 years old.").max(120),
  aadharNumber: z.string().regex(/^\d{12}$/, "Invalid Aadhar number format."),
  aadharCard: z.any().optional(),
  residenceProof: z.any().optional(),
});

export default function SchemeApplicationPage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const { translations } = useLanguage();
  const scheme = schemes.find(s => s.id === params.id);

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
      title: "Application Submitted!",
      description: `Your application for ${scheme?.title} has been received.`,
    });
    router.push("/home/schemes");
  }

  if (!scheme) {
    return <div>Scheme not found.</div>;
  }

  return (
    <Card>
      <CardHeader>
        <Button variant="ghost" size="sm" onClick={() => router.back()} className="w-fit mb-4">
            <ArrowLeft className="mr-2 h-4 w-4"/> Back to Scheme Details
        </Button>
        <div>
            <CardTitle className="text-2xl font-headline">Apply for {scheme.title}</CardTitle>
            <CardDescription>Please fill in your details to apply for this scheme.</CardDescription>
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
                    <FormLabel>Aadhar Number</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your 12-digit Aadhar number" {...field} />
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
                    <FormLabel>Upload Aadhar Card</FormLabel>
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
                    <FormLabel>Upload Proof of Residence</FormLabel>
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
