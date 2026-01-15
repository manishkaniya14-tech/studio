
"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { LoaderCircle, Camera, X, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";

interface DocumentScannerProps {
  isOpen: boolean;
  onClose: () => void;
  onCapture: (file: File) => void;
  title: string;
}

function dataURLtoFile(dataurl: string, filename: string): File {
    const arr = dataurl.split(',');
    const mimeMatch = arr[0].match(/:(.*?);/);
    if (!mimeMatch) {
        throw new Error('Invalid data URL');
    }
    const mime = mimeMatch[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while(n--){
        u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, {type:mime});
}


export default function DocumentScanner({ isOpen, onClose, onCapture, title }: DocumentScannerProps) {
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const streamRef = useRef<MediaStream | null>(null);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    }
  }, []);

  useEffect(() => {
    const getCameraPermission = async () => {
      if (isOpen) {
        try {
          const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
          streamRef.current = mediaStream;
          if (videoRef.current) {
            videoRef.current.srcObject = mediaStream;
          }
          setHasCameraPermission(true);
        } catch (error) => {
          console.error('Error accessing camera:', error);
          setHasCameraPermission(false);
        }
      } else {
        stopCamera();
      }
    };
    
    getCameraPermission();
    
    return () => {
      stopCamera();
    };
  }, [isOpen, stopCamera]);


  const handleCapture = () => {
    if (!videoRef.current || !canvasRef.current) return;
    setIsCapturing(true);
    
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d');
    context?.drawImage(video, 0, 0, canvas.width, canvas.height);

    const dataUrl = canvas.toDataURL('image/jpeg');
    const file = dataURLtoFile(dataUrl, `${title.replace(/\s/g, '_')}.jpg`);
    
    onCapture(file);
    toast({
      title: "Document Captured",
      description: `${title} has been captured successfully.`,
    });

    setIsCapturing(false);
    onClose();
  };
  
  const handleClose = () => {
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Scan {title}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="rounded-lg overflow-hidden border aspect-video bg-muted flex items-center justify-center">
            {hasCameraPermission === null && (
                <div className="text-muted-foreground flex flex-col items-center">
                    <LoaderCircle className="w-12 h-12 mb-2 animate-spin"/>
                    <p>Waiting for camera...</p>
                </div>
            )}
             {hasCameraPermission === true && (
                <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
            )}
             {hasCameraPermission === false && (
                <div className="text-muted-foreground flex flex-col items-center p-4 text-center">
                    <Camera className="w-12 h-12 mb-2"/>
                    <p>Camera not available or permission denied.</p>
                </div>
            )}
          </div>

          {hasCameraPermission === false && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Camera Access Required</AlertTitle>
              <AlertDescription>
                Please allow camera access in your browser settings to use this feature.
              </AlertDescription>
            </Alert>
          )}

          <canvas ref={canvasRef} className="hidden" />
        </div>
        <DialogFooter className="sm:justify-between gap-2">
            <Button type="button" variant="secondary" onClick={handleClose}>
                <X className="mr-2 h-4 w-4" /> Cancel
            </Button>
            <Button onClick={handleCapture} disabled={hasCameraPermission !== true || isCapturing}>
                {isCapturing ? <LoaderCircle className="animate-spin mr-2" /> : <Camera className="mr-2 h-4 w-4" />}
                {isCapturing ? "Capturing..." : "Capture Document"}
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
