"use client";

import { useLanguage } from "@/context/language-context";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User } from "lucide-react";

export default function ProfilePage() {
  const { translations } = useLanguage();

  const user = {
    name: "Citizen",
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
                <CardDescription>{translations.profiledescription}</CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-4">
               <div className="text-lg">
                    <p className="font-semibold">{translations.age}</p>
                    <p className="text-muted-foreground">{user.age}</p>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
