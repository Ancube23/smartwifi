"use client";

import { useState, useEffect } from "react";
import { devices as initialDevices, type Device } from "@/lib/data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MoreHorizontal, Laptop, Smartphone, Tv, Gamepad2, Speaker } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const getIcon = (type: Device['type']) => {
    switch (type) {
        case 'Laptop': return <Laptop className="w-5 h-5 text-muted-foreground" />;
        case 'Smartphone': return <Smartphone className="w-5 h-5 text-muted-foreground" />;
        case 'TV': return <Tv className="w-5 h-5 text-muted-foreground" />;
        case 'Game Console': return <Gamepad2 className="w-5 h-5 text-muted-foreground" />;
        case 'Smart Speaker': return <Speaker className="w-5 h-5 text-muted-foreground" />;
        default: return <Laptop className="w-5 h-5 text-muted-foreground" />;
    }
}

export function DeviceTable() {
  const [devices, setDevices] = useState<Device[]>(initialDevices);

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setDevices(prevDevices =>
        prevDevices.map(device => {
          if (device.status === 'Online') {
            const downloadChange = (Math.random() - 0.4) * 2;
            const uploadChange = (Math.random() - 0.4) * 0.5;
            return {
              ...device,
              download: Math.max(0, parseFloat((device.download + downloadChange).toFixed(1))),
              upload: Math.max(0, parseFloat((device.upload + uploadChange).toFixed(1))),
            };
          }
          return device;
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);
  
  const handlePriorityChange = (deviceId: string, priority: "High" | "Normal" | "Low") => {
    setDevices(devices.map(d => d.id === deviceId ? { ...d, priority } : d));
  };


  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Device</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Traffic (↓ / ↑)</TableHead>
            <TableHead>IP Address</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {devices.map((device) => (
            <TableRow key={device.id}>
              <TableCell>
                <div className="flex items-center gap-4">
                  {getIcon(device.type)}
                  <div>
                    <div className="font-medium">{device.name}</div>
                    <div className="text-sm text-muted-foreground">{device.macAddress}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant={device.status === 'Online' ? 'default' : 'secondary'} 
                    className={device.status === 'Online' ? 'bg-green-600/80 text-white' : ''}>
                  {device.status}
                </Badge>
              </TableCell>
              <TableCell>
                {device.status === 'Online' ? `${device.download} / ${device.upload} Mbps` : 'N/A'}
              </TableCell>
              <TableCell>{device.ipAddress}</TableCell>
              <TableCell>
                <Select
                  value={device.priority}
                  onValueChange={(value: "High" | "Normal" | "Low") => handlePriorityChange(device.id, value)}
                >
                  <SelectTrigger className="w-[110px]">
                    <SelectValue placeholder="Set priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Normal">Normal</SelectItem>
                    <SelectItem value="Low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </TableCell>
              <TableCell>
                 <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button aria-haspopup="true" size="icon" variant="ghost">
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Toggle menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem>View Details</DropdownMenuItem>
                    <DropdownMenuItem>Restart Device</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">Block Device</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
