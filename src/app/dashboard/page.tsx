import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { navLinks } from "@/lib/data";
import Link from "next/link";

export default function DashboardPage() {
  const quickAccessLinks = navLinks.filter(link => link.href !== '/dashboard');

  return (
    <div className="container mx-auto">
      <div className="space-y-2 mb-8">
        <h1 className="text-3xl font-bold font-headline">Welcome, Citizen!</h1>
        <p className="text-muted-foreground">How can AI Seva assist you today?</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {quickAccessLinks.map((link) => (
          <Card key={link.href} className="hover:shadow-lg hover:-translate-y-1 transition-transform duration-300 group">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-medium font-headline">{link.label}</CardTitle>
              <link.icon className="w-6 h-6 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <Link href={link.href} passHref>
                <Button variant="outline" className="w-full">
                  Go to {link.label} <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
