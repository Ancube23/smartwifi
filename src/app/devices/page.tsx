import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { DeviceTable } from "@/components/devices/device-table";

export default function DevicesPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Connected Devices</h1>
          <p className="text-muted-foreground">
            Manage all devices connected to your network.
          </p>
        </div>
        <DeviceTable />
      </div>
    </DashboardLayout>
  );
}
