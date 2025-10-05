
"use client";

import { useState, useRef, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { Camera, Loader2, Wand2, CheckCircle, XCircle } from "lucide-react";
import { optimizeRoomNetwork, OptimizeRoomNetworkOutput } from "@/ai/flows/optimize-room-network";

export default function ScanPage() {
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [roomName, setRoomName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<OptimizeRoomNetworkOutput | null>(null);

  useEffect(() => {
    const getCameraPermission = async () => {
      if (hasCameraPermission !== null) return;
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error("Error accessing camera:", error);
        setHasCameraPermission(false);
        toast({
          variant: "destructive",
          title: "Camera Access Denied",
          description: "Please enable camera permissions in your browser settings to use this feature.",
        });
      }
    };
    getCameraPermission();
  }, [hasCameraPermission, toast]);

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext("2d");
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/jpeg");
        setCapturedImage(dataUrl);
      }
    }
  };

  const handleRetake = () => {
    setCapturedImage(null);
    setAnalysisResult(null);
    setRoomName("");
  };

  const handleAnalyze = async () => {
    if (!capturedImage || !roomName) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please enter a room name before analyzing.",
      });
      return;
    }

    setIsLoading(true);
    setAnalysisResult(null);

    try {
      const result = await optimizeRoomNetwork({ photoDataUri: capturedImage, roomName });
      setAnalysisResult(result);
    } catch (error) {
      console.error("Analysis failed:", error);
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "The AI analysis could not be completed. Please try again.",
      });
    }

    setIsLoading(false);
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Room Scan</h1>
          <p className="text-muted-foreground">
            Scan rooms to get AI-powered network optimization suggestions.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Camera className="w-6 h-6" />
              {capturedImage ? "Analyze Room" : "Live Camera Feed"}
            </CardTitle>
            <CardDescription>
              {capturedImage 
                ? "Review the captured image and provide a name for the room to start the analysis."
                : "Point your camera at the room you wish to analyze and capture an image."
              }
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative aspect-video w-full max-w-2xl mx-auto rounded-md border bg-muted overflow-hidden">
              <video
                ref={videoRef}
                className={`w-full h-full object-cover ${capturedImage ? 'hidden' : 'block'}`}
                autoPlay
                playsInline
                muted
              />
              {capturedImage && (
                <img src={capturedImage} alt="Captured room" className="w-full h-full object-cover" />
              )}
              <canvas ref={canvasRef} className="hidden"></canvas>
              {hasCameraPermission === false && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                  <XCircle className="w-12 h-12 text-destructive mb-4" />
                  <h3 className="font-semibold text-lg">Camera Access Required</h3>
                  <p className="text-muted-foreground">Please allow camera access in your browser to use this feature.</p>
                </div>
              )}
               {hasCameraPermission === null && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                  <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
                  <h3 className="font-semibold text-lg">Accessing Camera...</h3>
                </div>
              )}
            </div>
            
            {!capturedImage ? (
                <Button onClick={handleCapture} disabled={hasCameraPermission !== true}>
                    <Camera className="mr-2" />
                    Capture Image
                </Button>
            ) : (
                <div className="flex flex-col sm:flex-row gap-4">
                    <Button onClick={handleRetake} variant="outline">Retake Photo</Button>
                    <div className="flex-1 flex flex-col sm:flex-row gap-4">
                        <div className="flex-1 space-y-2">
                            <Label htmlFor="roomName">Room Name</Label>
                            <Input 
                                id="roomName"
                                placeholder="e.g., Living Room, Office"
                                value={roomName}
                                onChange={(e) => setRoomName(e.target.value)}
                                disabled={isLoading}
                            />
                        </div>
                        <Button onClick={handleAnalyze} disabled={isLoading || !roomName} className="self-end">
                            {isLoading ? (
                                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</>
                            ) : (
                                <><Wand2 className="mr-2" /> Analyze Room</>
                            )}
                        </Button>
                    </div>
                </div>
            )}
          </CardContent>
        </Card>

        {analysisResult && (
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">AI Analysis Results for "{roomName}"</CardTitle>
              <CardDescription>The following optimizations are recommended for this room.</CardDescription>
            </CardHeader>
            <CardContent>
              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertTitle>Analysis Complete</AlertTitle>
                <AlertDescription>
                  <div className="mt-4 space-y-4">
                     <div>
                        <h4 className="font-semibold">Identified Devices:</h4>
                        <p className="text-muted-foreground">{analysisResult.identifiedDevices.join(', ') || 'None'}</p>
                     </div>
                     <div>
                        <h4 className="font-semibold">Suggested Optimizations:</h4>
                        <p className="text-muted-foreground">{analysisResult.suggestedOptimizations}</p>
                     </div>
                  </div>
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}