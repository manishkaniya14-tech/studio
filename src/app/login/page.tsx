import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import FaceScanner from "@/components/features/face-scanner";
import LoginForm from "@/components/features/login-form";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  return (
    <main className="flex items-center justify-center min-h-screen bg-gradient-to-br from-background to-secondary">
       <div className="absolute top-4 left-4">
        <Link href="/" passHref>
          <Button variant="ghost">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>
      </div>
      <Card className="w-full max-w-md mx-4 shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-headline">Welcome Back</CardTitle>
          <CardDescription>Choose your preferred way to log in.</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="face" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="face">Face Login</TabsTrigger>
              <TabsTrigger value="email">Email Login</TabsTrigger>
            </TabsList>
            <TabsContent value="face" className="mt-6">
              <FaceScanner />
            </TabsContent>
            <TabsContent value="email" className="mt-6">
              <LoginForm />
            </TabsContent>
          </Tabs>
          <div className="mt-4 text-center text-sm">
            Admin?{" "}
            <Link href="/admin/login" className="underline text-primary">
              Login here
            </Link>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
