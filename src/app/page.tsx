
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Bot, Fingerprint, HandCoins, User, Shield } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "landing-hero");

  const features = [
    {
      icon: <Fingerprint className="w-8 h-8 text-primary" />,
      title: "Accessible Login",
      description: "Easy login with face recognition, designed for seniors.",
    },
    {
      icon: <HandCoins className="w-8 h-8 text-primary" />,
      title: "Financial Services",
      description: "Apply for loans and manage payments with simple steps.",
    },
    {
      icon: <Bot className="w-8 h-8 text-primary" />,
      title: "AI-Powered Support",
      description: "Get instant help with our multilingual voice assistant.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-primary font-headline">Namma Seva</h1>
      </header>
      <main className="flex-1">
        <section className="relative w-full py-20 md:py-32 lg:py-40 flex items-center justify-center text-center">
          {heroImage && (
             <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover object-center z-0"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-primary/70"></div>
          <div className="container px-4 md:px-6 z-10">
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-yellow-300 font-headline tracking-tight">
                Namma Sahayak
              </h1>
              <p className="mt-4 text-lg md:text-xl text-primary-foreground/90">
                Namma Sahayak makes banking and government services accessible for everyone, especially our senior citizens.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
                 <Link href="/login" passHref>
                    <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground w-full sm:w-auto">
                        <User className="mr-2"/>
                        Citizen Login
                    </Button>
                </Link>
                <Link href="/admin/login" passHref>
                    <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                        <Shield className="mr-2"/>
                        Admin Login
                    </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        
        <section className="py-16 md:py-24 bg-card">
          <div className="container px-4 md:px-6">
            <div className="grid gap-8 md:grid-cols-3">
              {features.map((feature, index) => (
                <Card key={index} className="text-center bg-background border-none shadow-lg">
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                      {feature.icon}
                    </div>
                    <CardTitle className="mt-4 font-headline">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="p-6 text-center text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} Namma Seva. All rights reserved.</p>
      </footer>
    </div>
  );
}
