
"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/context/language-context";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Edit, HelpCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const { translations } = useLanguage();
  const router = useRouter();

  const [user, setUser] = useState({
    name: "Citizen",
    email: "",
    age: 65,
    avatar: "https://picsum.photos/seed/avatar/100/100",
  });

  useEffect(() => {
    const storedEmail = localStorage.getItem('userEmail');
    const storedAvatar = localStorage.getItem('userAvatar');
    if (storedEmail) {
      setUser(prevUser => ({ 
        ...prevUser, 
        email: storedEmail, 
        name: storedEmail.split('@')[0] || "Citizen",
        avatar: storedAvatar || prevUser.avatar 
      }));
    } else if(storedAvatar) {
        setUser(prevUser => ({ ...prevUser, avatar: storedAvatar }));
    }
  }, []);


  return (
    <div className="max-w-2xl mx-auto">
       <Button variant="ghost" onClick={() => router.push('/home')} className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" /> {translations.backtohome}
        </Button>
      <Card>
        <CardHeader className="text-center">
          <Avatar className="h-24 w-24 mx-auto mb-4">
            <AvatarImage src={user.avatar} alt="User Avatar" />
            <AvatarFallback><User className="w-12 h-12"/></AvatarFallback>
          </Avatar>
          <CardTitle className="text-3xl font-headline">{user.name}</CardTitle>
          <CardDescription>{user.email}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-lg text-center">
              <p className="font-semibold">{translations.age}</p>
              <p className="text-muted-foreground">{user.age}</p>
          </div>
           <Separator className="my-6"/>
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-center font-headline">Actions</h3>
                <div className="flex justify-center gap-4">
                     <Link href="/home/profile/edit" passHref>
                        <Button variant="outline">
                            <Edit className="mr-2 h-4 w-4" /> {translations.editprofile}
                        </Button>
                    </Link>
                     <Link href="/home/profile/service-request" passHref>
                        <Button>
                            <HelpCircle className="mr-2 h-4 w-4" /> {translations.createservicerequest}
                        </Button>
                    </Link>
                </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
