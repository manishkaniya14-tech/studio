"use client";

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Camera, LoaderCircle } from 'lucide-react';

export default function FaceScanner() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const facePlaceholder = PlaceHolderImages.find(img => img.id === 'face-scan-placeholder');

  useEffect(() => {
    async function getCamera() {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
          const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
          setStream(mediaStream);
          if (videoRef.current) {
            videoRef.current.srcObject = mediaStream;
          }
        } catch (err) {
          console.error("Error accessing camera: ", err);
          setError("Could not access camera. Please check permissions.");
        }
      } else {
        setError("Camera not supported by this browser.");
      }
    }
    getCamera();
    
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  const handleScan = () => {
    setIsScanning(true);
    setError(null);
    setTimeout(() => {
      // Simulate successful scan
      setIsScanning(false);
      router.push('/dashboard');
    }, 2000);
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-primary/20 flex items-center justify-center bg-muted">
        {error ? (
          <div className='text-center p-4 text-destructive-foreground bg-destructive rounded-lg'>
            <p>{error}</p>
            {facePlaceholder && <Image src={facePlaceholder.imageUrl} alt={facePlaceholder.description} width={256} height={256} className="mt-4 rounded-full opacity-50" data-ai-hint={facePlaceholder.imageHint} />}
          </div>
        ) : (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover scale-x-[-1]"
          />
        )}
      </div>
      <Button onClick={handleScan} disabled={isScanning || !!error} className="w-full bg-accent hover:bg-accent/90">
        {isScanning ? (
          <LoaderCircle className="animate-spin mr-2" />
        ) : (
          <Camera className="mr-2" />
        )}
        {isScanning ? 'Scanning...' : 'Scan My Face'}
      </Button>
    </div>
  );
}
