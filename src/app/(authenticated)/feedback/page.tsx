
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
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Send } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { addFeedback } from "@/lib/data";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function FeedbackPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { translations } = useLanguage();
  const [userEmail, setUserEmail] = useState("");

  const feedbackSchema = z.object({
    feedback: z.string().min(10, translations.feedbackminlength),
  });

  type FeedbackFormValues = z.infer<typeof feedbackSchema>;
  
  useEffect(() => {
    const storedEmail = localStorage.getItem('userEmail');
    if (storedEmail) {
      setUserEmail(storedEmail);
    }
  }, []);

  const form = useForm<FeedbackFormValues>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      feedback: "",
    },
  });

  const onSubmit = (data: FeedbackFormValues) => {
    const userName = userEmail.split('@')[0] || 'Citizen';
    addFeedback({ ...data, citizenName: userName, email: userEmail });
    toast({
      title: translations.feedbacksubmitted,
      description: translations.feedbacksubmitteddesc,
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
              <CardTitle className="text-3xl font-headline">{translations.submitfeedback}</CardTitle>
              <CardDescription>
                {translations.feedbackdescription}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FormField
                control={form.control}
                name="feedback"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.yourfeedback}</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={translations.yourfeedbackplaceholder}
                        className="min-h-[150px]"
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
                <Send className="mr-2 h-4 w-4" /> {translations.submitfeedback}
              </Button>
            </CardFooter>
          </Card>
        </form>
      </Form>
    </div>
  );
}
