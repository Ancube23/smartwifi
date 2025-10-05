"use client"

import { useState, useEffect } from "react"
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { getTrafficData, type TrafficDataPoint } from "@/lib/data"

export function TrafficChart() {
  const [data, setData] = useState<TrafficDataPoint[]>([]);

  useEffect(() => {
    const fetchData = () => {
      setData(getTrafficData(30));
    };

    fetchData();
    const interval = setInterval(fetchData, 2000); // Refresh every 2 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Live Network Traffic</CardTitle>
        <CardDescription>Upload and download speed over the last minute.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="time" 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value} Mbps`}
              />
              <Tooltip 
                contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    borderColor: "hsl(var(--border))",
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="download" 
                stroke="hsl(var(--primary))" 
                strokeWidth={2}
                dot={false}
                name="Download"
              />
              <Line 
                type="monotone" 
                dataKey="upload" 
                stroke="hsl(var(--chart-2))" 
                strokeWidth={2}
                dot={false}
                name="Upload"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
