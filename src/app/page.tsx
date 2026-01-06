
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
    <div className="flex flex-col min-h-screen bg-transparent">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-primary font-headline">Namma Seva</h1>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
            <div className="flex flex-col justify-center space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary font-headline tracking-tight">
                Namma Sahayak
              </h1>
              <p className="max-w-[600px] text-lg md:text-xl text-muted-foreground">
                Namma Sahayak makes banking and government services accessible for everyone, especially our senior citizens.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                 <Link href="/login" passHref>
                    <Button size="lg" className="w-full sm:w-auto">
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
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                width={550}
                height={550}
                className="mx-auto aspect-square overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
                data-ai-hint={heroImage.imageHint}
                priority
              />
            )}
          </div>
        </section>
        
        <section className="py-16 md:py-24 bg-secondary/50">
          <div className="container px-4 md:px-6">
             <div className="text-center mb-12">
                <h2 className="text-3xl font-bold font-headline">Our Features</h2>
                <p className="text-muted-foreground">Empowering you with accessible technology.</p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {features.map((feature, index) => (
                <Card key={index} className="text-center bg-card border shadow-lg">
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
