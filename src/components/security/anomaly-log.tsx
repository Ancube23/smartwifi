"use client";

import { useState } from "react";
import { detectNetworkAnomalies } from "@/ai/flows/detect-network-anomalies";
import { anomalies as initialAnomalies, type Anomaly } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Loader2, ShieldAlert } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function AnomalyLog() {
  const [anomalies, setAnomalies] = useState<Anomaly[]>(initialAnomalies);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleScan = async () => {
    setIsLoading(true);
    try {
      // In a real app, you'd collect real data. Here, we send placeholder strings.
      const response = await detectNetworkAnomalies({
        networkTrafficData: "Simulated network traffic data...",
        userActivityLogs: "Simulated user activity logs...",
        securityAlerts: "Simulated existing security alerts...",
      });

      if (response.anomalies && response.anomalies.length > 0) {
        const newAnomalies: Anomaly[] = response.anomalies.map((desc, index) => ({
          id: `new-${Date.now()}-${index}`,
          description: desc,
          severity: (response.severityLevels[index] as "High" | "Medium" | "Low") || 'Low',
          timestamp: new Date().toLocaleString(),
          recommendation: response.recommendations[index] || "No specific recommendation.",
        }));

        setAnomalies(prev => [...newAnomalies, ...prev]);

        toast({
          title: "New Security Threat Detected!",
          description: newAnomalies[0].description,
          variant: "destructive",
        });
      } else {
         toast({
          title: "Scan Complete",
          description: "No new anomalies were detected.",
        });
      }
    } catch (error) {
      console.error(error);
      toast({
        title: "Scan Failed",
        description: "Could not complete the security scan.",
        variant: "destructive",
      });
    }
    setIsLoading(false);
  };

  const getSeverityBadge = (severity: Anomaly['severity']) => {
    switch (severity) {
      case 'High':
        return <Badge variant="destructive">High</Badge>;
      case 'Medium':
        return <Badge variant="secondary" className="bg-yellow-500 text-white">Medium</Badge>;
      case 'Low':
        return <Badge variant="secondary">Low</Badge>;
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline">Anomaly Log</CardTitle>
          <CardDescription>
            History of detected intrusions and suspicious activities.
          </CardDescription>
        </div>
        <Button onClick={handleScan} disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Scanning...
            </>
          ) : (
             <>
              <ShieldAlert className="mr-2 h-4 w-4" />
              Scan Network
            </>
          )}
        </Button>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Recommendation</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {anomalies.map((anomaly) => (
                <TableRow key={anomaly.id}>
                  <TableCell className="text-muted-foreground">{anomaly.timestamp}</TableCell>
                  <TableCell className="font-medium">{anomaly.description}</TableCell>
                  <TableCell>{getSeverityBadge(anomaly.severity)}</TableCell>
                  <TableCell className="text-muted-foreground">{anomaly.recommendation}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
