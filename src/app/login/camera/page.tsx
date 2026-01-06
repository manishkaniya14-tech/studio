
"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { Camera, AlertCircle, ArrowLeft, LoaderCircle } from "lucide-react";
import { useLanguage } from "@/context/language-context";

export default function CameraLoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { translations } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
      }
    };

    getCameraPermission();
  }, []);

  const handleLogin = () => {
    setIsLoading(true);
    // Simulate facial recognition API call
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: translations.loginsuccess,
        description: translations.loginsuccessdesc,
      });
      router.push('/home');
    }, 2000);
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-transparent">
       <div className="absolute top-4 left-4">
        <Link href="/login" passHref>
          <Button variant="ghost">
            <ArrowLeft className="mr-2 h-4 w-4" />
            {translations.backtoemaillogin}
          </Button>
        </Link>
      </div>
      <Card className="w-full max-w-md mx-4 shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-headline">{translations.facelogin}</CardTitle>
          <CardDescription>Position your face in the center of the frame.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg overflow-hidden border aspect-video bg-muted flex items-center justify-center">
            <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
          </div>

          {hasCameraPermission === false && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>{translations.cameraaccessrequired}</AlertTitle>
              <AlertDescription>
                {translations.cameraaccessrequired_desc}
              </AlertDescription>
            </Alert>
          )}

          <Button onClick={handleLogin} className="w-full" disabled={hasCameraPermission !== true || isLoading}>
            {isLoading && <LoaderCircle className="animate-spin mr-2" />}
            <Camera className="mr-2 h-4 w-4" />
            {isLoading ? translations.verifying : translations.facelogin}
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
