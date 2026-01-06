
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { User, Shield } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-transparent">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-primary font-headline">Namma Seva</h1>
      </header>
      <main className="flex-1 flex items-center justify-center">
        <Card className="w-full max-w-md mx-4 shadow-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-primary font-headline tracking-tight">Namma Sahayak</CardTitle>
            <CardDescription className="text-lg text-muted-foreground pt-2">
                Accessible banking and government services for everyone.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row gap-4 p-6">
              <Link href="/login" passHref className="w-full">
                <Button size="lg" className="w-full">
                    <User className="mr-2"/>
                    Citizen Login
                </Button>
              </Link>
              <Link href="/admin/login" passHref className="w-full">
                <Button size="lg" variant="secondary" className="w-full">
                    <Shield className="mr-2"/>
                    Admin Login
                </Button>
              </Link>
          </CardContent>
        </Card>
      </main>
      <footer className="p-6 text-center text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} Namma Seva. All rights reserved.</p>
      </footer>
    </div>
  );
}
