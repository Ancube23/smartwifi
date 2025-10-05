"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { devices as staticDevices, type Device } from "@/lib/data";
import { Laptop, Smartphone, Tv, Gamepad2, Speaker } from "lucide-react";

const getIcon = (type: Device['type']) => {
    switch (type) {
        case 'Laptop': return <Laptop className="w-4 h-4 text-muted-foreground" />;
        case 'Smartphone': return <Smartphone className="w-4 h-4 text-muted-foreground" />;
        case 'TV': return <Tv className="w-4 h-4 text-muted-foreground" />;
        case 'Game Console': return <Gamepad2 className="w-4 h-4 text-muted-foreground" />;
        case 'Smart Speaker': return <Speaker className="w-4 h-4 text-muted-foreground" />;
        default: return <Laptop className="w-4 h-4 text-muted-foreground" />;
    }
}

export function DeviceActivity() {
  const [devices, setDevices] = useState<Device[]>([]);

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      const updatedDevices = staticDevices
        .filter(d => d.status === 'Online')
        .map(device => ({
          ...device,
          download: parseFloat((device.download + (Math.random() - 0.5) * 5).toFixed(1)),
          upload: parseFloat((device.upload + (Math.random() - 0.5) * 2).toFixed(1)),
        }))
        .sort((a, b) => (b.download + b.upload) - (a.download + a.upload));
      
      setDevices(updatedDevices);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Device Activity</CardTitle>
        <CardDescription>Most active devices on the network.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Device</TableHead>
              <TableHead className="text-right">Usage</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {devices.slice(0, 5).map(device => (
              <TableRow key={device.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    {getIcon(device.type)}
                    <span className="font-medium">{device.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex flex-col items-end">
                    <span className="text-sm">{device.download.toFixed(1)} Mbps ↓</span>
                    <span className="text-xs text-muted-foreground">{device.upload.toFixed(1)} Mbps ↑</span>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
