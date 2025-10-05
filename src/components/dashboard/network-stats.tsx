"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, ArrowDown, ArrowUp, Timer, Signal } from "lucide-react";
import { getNetworkStats, type Device } from "@/lib/data";

type NetworkStatsData = {
  onlineDevices: number;
  totalDevices: number;
  totalDownload: number;
  totalUpload: number;
  latency: number;
  status: string;
};

export function NetworkStats() {
  const [stats, setStats] = useState<NetworkStatsData | null>(null);

  useEffect(() => {
    const fetchStats = () => {
      // In a real app, this would be a fetch call to your backend
      const newStats = getNetworkStats();
      setStats(newStats);
    };

    fetchStats();
    const interval = setInterval(fetchStats, 3000); // Refresh every 3 seconds

    return () => clearInterval(interval);
  }, []);

  if (!stats) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
         {Array.from({ length: 5 }).map((_, i) => (
            <Card key={i} className="animate-pulse">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium h-5 w-24 bg-muted-foreground/20 rounded-md"></CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold h-8 w-16 bg-muted-foreground/20 rounded-md"></div>
                    <p className="text-xs text-muted-foreground h-4 w-full mt-2 bg-muted-foreground/20 rounded-md"></p>
                </CardContent>
            </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Devices</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.onlineDevices} / {stats.totalDevices}</div>
          <p className="text-xs text-muted-foreground">Online</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Download</CardTitle>
          <ArrowDown className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalDownload} Mbps</div>
          <p className="text-xs text-muted-foreground">Current total usage</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Upload</CardTitle>
          <ArrowUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalUpload} Mbps</div>
          <p className="text-xs text-muted-foreground">Current total usage</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Latency</CardTitle>
          <Timer className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.latency} ms</div>
          <p className="text-xs text-muted-foreground">Ping to google.com</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Network Status</CardTitle>
          <Signal className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${stats.status === 'Congested' ? 'text-destructive' : 'text-green-400'}`}>
            {stats.status}
          </div>
          <p className="text-xs text-muted-foreground">Overall health</p>
        </CardContent>
      </Card>
    </div>
  );
}
