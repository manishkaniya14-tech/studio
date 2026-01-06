
"use client";

import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/language-context";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { User, Save, X, Camera, ArrowLeft } from "lucide-react";

export default function ProfileEditPage() {
  const router = useRouter();
  const { translations } = useLanguage();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const profileSchema = z.object({
    name: z.string().min(2, "Name is required."),
    email: z.string().email("Invalid email address."),
    age: z.coerce.number().min(18, "You must be at least 18.").max(120),
    avatar: z.any().optional(),
  });
  
  type ProfileFormValues = z.infer<typeof profileSchema>;

  const [initialUser, setInitialUser] = useState({
    name: "Citizen",
    email: "",
    age: 65,
  });
  const [avatarPreview, setAvatarPreview] = useState("https://picsum.photos/seed/avatar/100/100");

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    values: initialUser,
  });
  
  useEffect(() => {
    const storedEmail = localStorage.getItem('userEmail');
    const storedAvatar = localStorage.getItem('userAvatar');
    const name = storedEmail ? storedEmail.split('@')[0] || "Citizen" : "Citizen";
    
    const user = {
      name,
      email: storedEmail || "",
      age: 65, // Or load from storage if you save it
    };

    setInitialUser(user);
    form.reset(user);
    if (storedAvatar) {
      setAvatarPreview(storedAvatar);
    }
  }, [form]);


  const onSubmit = (data: ProfileFormValues) => {
    console.log("Updated profile data:", data);
    if(data.email) {
        localStorage.setItem('userEmail', data.email);
    }
    // The avatarPreview state holds the data URL of the new image.
    localStorage.setItem('userAvatar', avatarPreview);

    toast({
      title: translations.profileupdated,
      description: translations.profileupdateddesc,
    });
    router.push('/home/profile');
  };
  
  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        const newAvatarUrl = reader.result as string;
        setAvatarPreview(newAvatarUrl);
        form.setValue('avatar', file); // Store file object for form data
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
        <Button variant="ghost" onClick={() => router.push('/home/profile')} className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" /> {translations.profile}
        </Button>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
                <Card>
                    <CardHeader className="text-center">
                        <div className="relative mx-auto w-fit">
                            <Avatar className="h-24 w-24 mb-4">
                                <AvatarImage src={avatarPreview} alt="User Avatar" />
                                <AvatarFallback><User className="w-12 h-12"/></AvatarFallback>
                            </Avatar>
                            <input 
                                type="file" 
                                accept="image/*"
                                className="hidden"
                                ref={fileInputRef}
                                onChange={handleAvatarChange}
                            />
                            <Button 
                                type="button"
                                size="icon"
                                variant="outline"
                                className="absolute bottom-4 right-0 rounded-full"
                                onClick={() => fileInputRef.current?.click()}
                                >
                                <Camera className="w-4 h-4"/>
                                <span className="sr-only">{translations.changeprofilepic}</span>
                            </Button>
                        </div>
                        <CardTitle className="text-3xl font-headline">{translations.editprofile}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                              <FormItem>
                                <FormLabel>{translations.fullname}</FormLabel>
                                <FormControl>
                                    <Input placeholder="Full Name" {...field} />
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
                                    <Input placeholder="Email Address" {...field} />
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
                                      <Input type="number" placeholder="Age" {...field} />
                                  </FormControl>
                                  <FormMessage/>
                                </FormItem>
                            )}
                            />
                    </CardContent>
                    <CardFooter className="flex justify-end gap-4">
                        <Button type="button" variant="ghost" onClick={() => router.push('/home/profile')}>
                            <X className="mr-2 h-4 w-4" /> {translations.cancel}
                        </Button>
                        <Button type="submit">
                            <Save className="mr-2 h-4 w-4" /> {translations.savechanges}
                        </Button>
                    </CardFooter>
                </Card>
            </form>
        </Form>
    </div>
  );
}
