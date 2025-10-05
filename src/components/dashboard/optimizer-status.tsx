"use client";

import { useState } from "react";
import { optimizeNetworkTraffic } from "@/ai/flows/optimize-network-traffic";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Wand2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { devices, getNetworkStats } from "@/lib/data";

export function OptimizerStatus() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{
    congestionDetected: boolean;
    trafficSpikePredicted: boolean;
    suggestedOptimizations: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleOptimize = async () => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      const networkData = {
        stats: getNetworkStats(),
        devices: devices,
      };
      const response = await optimizeNetworkTraffic({ networkData: JSON.stringify(networkData) });
      setResult(response);
    } catch (e) {
      setError("Failed to run optimization analysis. Please try again.");
      console.error(e);
    }
    setIsLoading(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Wand2 className="w-6 h-6" />
          AI Network Optimizer
        </CardTitle>
        <CardDescription>
          Use AI to analyze your network for congestion, predict traffic spikes, and get optimization suggestions.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={handleOptimize} disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            "Run AI Analysis"
          )}
        </Button>

        {error && (
            <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

        {result && (
          <Alert>
            <AlertTitle>Analysis Complete</AlertTitle>
            <AlertDescription>
              <ul className="mt-2 space-y-2">
                <li><strong>Congestion Detected:</strong> {result.congestionDetected ? 'Yes' : 'No'}</li>
                <li><strong>Traffic Spike Predicted:</strong> {result.trafficSpikePredicted ? 'Yes' : 'No'}</li>
                <li className="pt-2">
                  <strong>Suggested Optimizations:</strong>
                  <p className="pl-2 mt-1 text-muted-foreground">{result.suggestedOptimizations}</p>
                </li>
              </ul>
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
