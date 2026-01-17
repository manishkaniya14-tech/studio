
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/context/language-context";
import { addServiceRequest } from "@/lib/data";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function PaymentsPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { translations } = useLanguage();
  const [user, setUser] = useState({ name: "Citizen", age: 65 });

  useEffect(() => {
    const storedEmail = localStorage.getItem('userEmail');
    if (storedEmail) {
      setUser({ name: storedEmail.split('@')[0] || "Citizen", age: 65 });
    }
  }, []);

  const paymentFormSchema = z.object({
    payee: z.string().min(2, translations.payeeerror),
    amount: z.coerce.number().positive(translations.amounterror),
    category: z.string({ required_error: translations.categoryerror }),
    notes: z.string().optional(),
  });

  const form = useForm<z.infer<typeof paymentFormSchema>>({
    resolver: zodResolver(paymentFormSchema),
    defaultValues: {
      payee: "",
      amount: 100,
    },
  });

  function onSubmit(values: z.infer<typeof paymentFormSchema>) {
    addServiceRequest({
        citizenName: user.name,
        age: user.age,
        service: `Digital Payment: ₹${values.amount} to ${values.payee}`,
    });
    toast({
      title: translations.paymentsuccess,
      description: translations.paymentsuccess_desc.replace('{amount}', values.amount.toString()).replace('{payee}', values.payee),
    });
    form.reset();
    router.push('/home');
  }

  return (
    <>
        <Link href="/home" passHref>
            <Button variant="ghost" className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" /> {translations.backtohome}
            </Button>
        </Link>
        <Card className="max-w-2xl mx-auto">
        <CardHeader>
            <CardTitle className="text-2xl font-headline">{translations.digitalpaymentspage}</CardTitle>
            <CardDescription>{translations.digitalpaymentspagedescription}</CardDescription>
        </CardHeader>
        <CardContent>
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>{translations.paymentcategory}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder={translations.selectcategory} />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        <SelectItem value="utility">{translations.utilitybill}</SelectItem>
                        <SelectItem value="transfer">{translations.moneytransfer}</SelectItem>
                        <SelectItem value="fee">{translations.servicefee}</SelectItem>
                        <SelectItem value="other">{translations.other}</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="payee"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>{translations.recipient}</FormLabel>
                    <FormControl>
                        <Input placeholder={translations.recipientplaceholder} {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>{translations.amountinr}</FormLabel>
                    <FormControl>
                        <Input type="number" placeholder={translations.amountplaceholder} {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>{translations.notesoptional}</FormLabel>
                    <FormControl>
                        <Input placeholder={translations.notesplaceholder} {...field} />
                    </FormControl>
                    <FormDescription>{translations.notesdescription}</FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <Button type="submit" size="lg" className="bg-accent hover:bg-accent/90">
                {translations.proceedtopay}
                </Button>
            </form>
            </Form>
        </CardContent>
        </Card>
    </>
  );
}
