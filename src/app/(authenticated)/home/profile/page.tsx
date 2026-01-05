"use client";

import { useLanguage } from "@/context/language-context";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Edit } from "lucide-react";

export default function ProfilePage() {
  const { translations } = useLanguage();

  const user = {
    name: "Profile",
    email: "citizen@seva.gov",
    age: 65,
    avatar: "https://picsum.photos/seed/avatar/40/40",
  };

  return (
    <div className="max-w-2xl mx-auto">
        <Card>
            <CardHeader className="text-center">
                <Avatar className="h-24 w-24 mx-auto mb-4">
                    <AvatarImage src={user.avatar} alt="User Avatar" />
                    <AvatarFallback><User className="w-12 h-12"/></AvatarFallback>
                </Avatar>
                <CardTitle className="text-3xl font-headline">{user.name}</CardTitle>
                <CardDescription>{user.email}</CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-4">
               <div className="text-lg">
                    <p className="font-semibold">{translations.age}</p>
                    <p className="text-muted-foreground">{user.age}</p>
                </div>
            </CardContent>
            <CardFooter className="flex justify-center">
                <Button>
                    <Edit className="mr-2 h-4 w-4" /> Edit Profile
                </Button>
            </CardFooter>
        </Card>
    </div>
  );
}
