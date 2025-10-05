import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { NetworkStats } from "@/components/dashboard/network-stats";
import { TrafficChart } from "@/components/dashboard/traffic-chart";
import { DeviceActivity } from "@/components/dashboard/device-activity";
import { OptimizerStatus } from "@/components/dashboard/optimizer-status";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Dashboard</h1>
          <p className="text-muted-foreground">
            Here&apos;s a real-time overview of your network.
          </p>
        </div>
        
        <NetworkStats />

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <TrafficChart />
          </div>
          <div className="lg:col-span-1">
            <DeviceActivity />
          </div>
        </div>

        <OptimizerStatus />

      </div>
    </DashboardLayout>
  );
}
