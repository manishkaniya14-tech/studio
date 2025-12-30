"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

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

const paymentFormSchema = z.object({
  payee: z.string().min(2, "Payee name is required."),
  amount: z.coerce.number().positive("Amount must be positive."),
  category: z.string({ required_error: "Please select a payment category." }),
  notes: z.string().optional(),
});

export default function PaymentsPage() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof paymentFormSchema>>({
    resolver: zodResolver(paymentFormSchema),
    defaultValues: {
      payee: "",
      amount: 100,
    },
  });

  function onSubmit(values: z.infer<typeof paymentFormSchema>) {
    console.log(values);
    toast({
      title: "Payment Successful!",
      description: `₹${values.amount} has been sent to ${values.payee}.`,
    });
    form.reset();
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">Digital Payments</CardTitle>
        <CardDescription>Securely pay bills or transfer money.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Payment Category</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="utility">Utility Bill</SelectItem>
                      <SelectItem value="transfer">Money Transfer</SelectItem>
                      <SelectItem value="fee">Service Fee</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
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
                  <FormLabel>Recipient Name or ID</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter recipient's name or UPI ID" {...field} />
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
                  <FormLabel>Amount (INR)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="Enter amount" {...field} />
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
                  <FormLabel>Notes (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Electricity bill for June" {...field} />
                  </FormControl>
                  <FormDescription>A brief note for your records.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="lg" className="bg-accent hover:bg-accent/90">
              Proceed to Pay
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
