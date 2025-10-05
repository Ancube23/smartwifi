import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { AnomalyLog } from "@/components/security/anomaly-log";

export default function SecurityPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Security Center</h1>
          <p className="text-muted-foreground">
            Monitor and respond to network security threats.
          </p>
        </div>
        <AnomalyLog />
      </div>
    </DashboardLayout>
  );
}
