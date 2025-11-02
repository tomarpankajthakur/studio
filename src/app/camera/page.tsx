
'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Camera, Video, FlipHorizontal, Send, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '@/components/ui/alert';

export default function CameraPage() {
  const [hasCameraPermission, setHasCameraPermission] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        toast({
          variant: 'destructive',
          title: 'Camera Not Supported',
          description: 'Your browser does not support camera access.',
        });
        setHasCameraPermission(false);
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this app.',
        });
      }
    };

    getCameraPermission();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    }
  }, [toast]);

  return (
    <div className="relative flex flex-col items-center justify-center h-screen bg-black text-white">
        <div className="absolute top-4 left-4 z-10">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ImageIcon className="h-6 w-6" />
            </Button>
          </Link>
        </div>

        <div className="relative w-full h-full flex items-center justify-center">
            <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
            {!hasCameraPermission && (
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-75">
                  <Alert variant="destructive" className="max-w-sm">
                    <AlertTitle>Camera Access Required</AlertTitle>
                    <AlertDescription>
                      Please allow camera access to use this feature. You may need to change permissions in your browser settings.
                    </AlertDescription>
                  </Alert>
              </div>
            )}
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center gap-8">
            <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full">
                <Video className="h-6 w-6" />
            </Button>

            <Button
                size="icon"
                className="w-20 h-20 rounded-full border-4 border-white bg-transparent hover:bg-white/20"
                aria-label="Take picture"
                disabled={!hasCameraPermission}
            >
                <Camera className="h-10 w-10" />
            </Button>

            <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full">
                <FlipHorizontal className="h-6 w-6" />
            </Button>
        </div>
        
        <div className="absolute bottom-8 right-8 z-10">
          <Button variant="secondary" className="rounded-full gap-2 px-4 py-6 text-base">
            Send To <Send className="h-5 w-5" />
          </Button>
        </div>
    </div>
  );
}
