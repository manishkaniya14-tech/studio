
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, CalendarIcon, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { branches, addServiceRequest } from "@/lib/data";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { useLanguage } from "@/context/language-context";
import Link from "next/link";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";


const appointmentReasons = [
  "New Account Opening",
  "Loan Inquiry",
  "Deposit/Withdrawal Issue",
  "Update Personal Details",
  "Card Services (Debit/Credit)",
  "Other",
];

export default function AppointmentBookingPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { translations } = useLanguage();
  const [user, setUser] = useState({ name: "Citizen", email: "", age: 65});


  const appointmentSchema = z.object({
    name: z.string().min(2, translations.fullnameerror),
    email: z.string().email(translations.emailerror),
    mobileNumber: z.string().regex(/^\d{10}$/, translations.validmobilenumber),
    branch: z.string({ required_error: "Please select a branch." }),
    date: z.date({
      required_error: "A date for the appointment is required.",
    }),
    reason: z.string({ required_error: "Please select a reason for the appointment." }),
    otherReason: z.string().optional(),
  }).refine(data => {
    if (data.reason === 'Other') {
      return !!data.otherReason && data.otherReason.length >= 2;
    }
    return true;
  }, {
    message: "Please specify your reason",
    path: ["otherReason"],
  });

  type AppointmentFormValues = z.infer<typeof appointmentSchema>;


  useEffect(() => {
    const storedEmail = localStorage.getItem('userEmail');
    if (storedEmail) {
      setUser({ name: storedEmail.split('@')[0] || "Citizen", email: storedEmail, age: 65 });
    }
  }, []);

  const form = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      name: "",
      email: "",
      mobileNumber: "",
      branch: "",
      reason: "",
      otherReason: "",
    },
  });

  const watchedReason = form.watch("reason");

  useEffect(() => {
    if (user.name && user.email) {
      form.setValue('name', user.name);
      form.setValue('email', user.email);
    }
  }, [user, form.setValue]);


  const onSubmit = (data: AppointmentFormValues) => {
    const finalReason = data.reason === 'Other' ? data.otherReason : data.reason;
    addServiceRequest({
        citizenName: data.name,
        age: user.age, // Assuming a fixed age for now
        service: `Appointment: ${finalReason?.substring(0, 20)}...`,
    });
    console.log("Appointment Booking data:", { ...data, reason: finalReason });
    toast({
      title: translations.appointmentbooked,
      description: translations.appointmentbookeddesc,
    });
    router.push('/home');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Link href="/home" passHref>
        <Button variant="ghost" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" /> {translations.backtohome}
        </Button>
      </Link>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl font-headline">{translations.appointmentbooking}</CardTitle>
              <CardDescription>
                {translations.appointmentdescription}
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
                        <Input {...field} />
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
                        <Input {...field} />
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
                name="branch"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.branch}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={translations.selectbranch} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {branches.map(branch => (
                          <SelectItem key={branch.id} value={branch.name}>{branch.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>{translations.appointmentdate}</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full pl-3 text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>{translations.pickadate}</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) =>
                            date < new Date(new Date().setDate(new Date().getDate() - 1)) // Disable past dates
                          }
                          initialFocus
                          showToday
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="reason"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.reasonforappointment}</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={translations.reasonplaceholder} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {appointmentReasons.map(reason => (
                          <SelectItem key={reason} value={reason}>{reason}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {watchedReason === 'Other' && (
                <FormField
                  control={form.control}
                  name="otherReason"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Other Reason</FormLabel>
                      <FormControl>
                        <Input placeholder="Please specify your reason" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button type="submit">
                <Send className="mr-2 h-4 w-4" /> {translations.bookappointment}
              </Button>
            </CardFooter>
          </Card>
        </form>
      </Form>
    </div>
  );
}
