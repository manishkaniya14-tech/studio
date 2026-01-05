"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useLanguage } from "@/context/language-context";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { User, Edit, Save, X } from "lucide-react";

const profileSchema = z.object({
  name: z.string().min(2, "Name is required."),
  email: z.string().email("Invalid email address."),
  age: z.coerce.number().min(18, "You must be at least 18.").max(120),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function ProfilePage() {
  const { translations } = useLanguage();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);

  // This would typically come from a user context or API
  const [user, setUser] = useState({
    name: "Citizen",
    email: "citizen@seva.gov",
    age: 65,
    avatar: "https://picsum.photos/seed/avatar/100/100",
  });

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: user,
  });

  const onSubmit = (data: ProfileFormValues) => {
    setUser(prevUser => ({ ...prevUser, ...data }));
    setIsEditing(false);
    toast({
      title: "Profile Updated",
      description: "Your profile information has been saved.",
    });
  };

  return (
    <div className="max-w-2xl mx-auto">
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
                <Card>
                    <CardHeader className="text-center">
                        <Avatar className="h-24 w-24 mx-auto mb-4">
                            <AvatarImage src={user.avatar} alt="User Avatar" />
                            <AvatarFallback><User className="w-12 h-12"/></AvatarFallback>
                        </Avatar>
                        {isEditing ? (
                             <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormControl>
                                        <Input placeholder="Full Name" {...field} className="text-3xl font-headline text-center p-2 h-auto" />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                        ) : (
                            <CardTitle className="text-3xl font-headline">{user.name}</CardTitle>
                        )}
                        {isEditing ? (
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormControl>
                                        <Input placeholder="Email Address" {...field} className="text-center" />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                        ) : (
                           <CardDescription>{user.email}</CardDescription>
                        )}
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-lg text-center">
                          <p className="font-semibold">{translations.age}</p>
                           {isEditing ? (
                                <FormField
                                    control={form.control}
                                    name="age"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormControl>
                                            <Input type="number" placeholder="Age" {...field} className="max-w-xs mx-auto text-center" />
                                        </FormControl>
                                        <FormMessage className="text-center"/>
                                        </FormItem>
                                    )}
                                    />
                            ) : (
                                <p className="text-muted-foreground">{user.age}</p>
                            )}
                        </div>
                    </CardContent>
                    <CardFooter className="flex justify-center gap-4">
                        {isEditing ? (
                            <>
                                <Button type="submit">
                                    <Save className="mr-2 h-4 w-4" /> Save
                                </Button>
                                <Button variant="ghost" onClick={() => { setIsEditing(false); form.reset(user); }}>
                                    <X className="mr-2 h-4 w-4" /> Cancel
                                </Button>
                            </>
                        ) : (
                            <Button onClick={() => { setIsEditing(true); form.reset(user); }}>
                                <Edit className="mr-2 h-4 w-4" /> Edit Profile
                            </Button>
                        )}
                    </CardFooter>
                </Card>
            </form>
        </Form>
    </div>
  );
}
