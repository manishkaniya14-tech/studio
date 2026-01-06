
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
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
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/language-context";
import { addServiceRequest } from "@/lib/data";

export default function ServiceRequestPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { translations } = useLanguage();
  const [user, setUser] = useState({ name: "Citizen", email: "", age: 65 });

  const serviceRequestSchema = z.object({
    name: z.string(),
    email: z.string(),
    mobileNumber: z.string().regex(/^\d{10}$/, translations.validmobilenumber),
    description: z.string().min(10, translations.servicedescrequestmin),
  });

  type ServiceRequestFormValues = z.infer<typeof serviceRequestSchema>;

  useEffect(() => {
    const storedEmail = localStorage.getItem('userEmail');
    if (storedEmail) {
      setUser({ name: storedEmail.split('@')[0] || "Citizen", email: storedEmail, age: 65 });
    }
  }, []);

  const form = useForm<ServiceRequestFormValues>({
    resolver: zodResolver(serviceRequestSchema),
    values: {
      name: user.name,
      email: user.email,
      mobileNumber: "",
      description: "",
    },
  });

  useEffect(() => {
    form.reset({
      name: user.name,
      email: user.email,
      mobileNumber: "",
      description: ""
    });
  }, [user, form]);

  const onSubmit = (data: ServiceRequestFormValues) => {
    addServiceRequest({
        citizenName: data.name,
        age: user.age,
        service: data.description,
    });
    toast({
      title: translations.servicerequestsubmitted,
      description: translations.servicerequestsubmitteddesc,
    });
    router.push('/home');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Button variant="ghost" onClick={() => router.push('/home')} className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" /> {translations.backtohome}
      </Button>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl font-headline">{translations.createservicerequest}</CardTitle>
              <CardDescription>
                {translations.servicedescription}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{translations.fullname}</FormLabel>
                      <FormControl>
                        <Input {...field} disabled />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input {...field} disabled />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="mobileNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.mobilenumber}</FormLabel>
                    <FormControl>
                      <Input placeholder={translations.mobilenumberplaceholder} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.servicedescrequest}</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={translations.servicedescrequestplaceholder}
                        className="min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button type="submit">
                <Send className="mr-2 h-4 w-4" /> {translations.submitrequest}
              </Button>
            </CardFooter>
          </Card>
        </form>
      </Form>
    </div>
  );
}
