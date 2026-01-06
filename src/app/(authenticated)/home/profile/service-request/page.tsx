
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

const serviceRequestSchema = z.object({
  name: z.string(),
  email: z.string(),
  mobileNumber: z.string().regex(/^\d{10}$/, "Please enter a valid 10-digit mobile number."),
  description: z.string().min(10, "Description must be at least 10 characters long."),
});

type ServiceRequestFormValues = z.infer<typeof serviceRequestSchema>;

export default function ServiceRequestPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUser] = useState({ name: "Citizen", email: ""});

  useEffect(() => {
    const storedEmail = localStorage.getItem('userEmail');
    if (storedEmail) {
      setUser({ name: storedEmail.split('@')[0] || "Citizen", email: storedEmail });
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
    form.reset(user);
  }, [user, form]);

  const onSubmit = (data: ServiceRequestFormValues) => {
    // In a real app, you would send this data to your server
    console.log("Service Request data:", data);
    toast({
      title: "Service Request Submitted",
      description: "Your request has been sent to the admin dashboard for review.",
    });
    router.push('/home');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Button variant="ghost" onClick={() => router.push('/home')} className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
      </Button>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl font-headline">Create a Service Request</CardTitle>
              <CardDescription>
                Please provide the details of the service you require. Your request will be sent to an administrator.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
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
                    <FormLabel>Mobile Number</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your 10-digit mobile number" {...field} />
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
                    <FormLabel>Description of Request</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Please describe the service you need in detail..."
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
                <Send className="mr-2 h-4 w-4" /> Submit Request
              </Button>
            </CardFooter>
          </Card>
        </form>
      </Form>
    </div>
  );
}
