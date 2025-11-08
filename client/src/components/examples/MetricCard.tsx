import MetricCard from "../MetricCard";
import { AlertTriangle, Shield, Database, ShieldCheck } from "lucide-react";

export default function MetricCardExample() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 p-6">
      <MetricCard
        title="Breaches Found"
        value={3}
        icon={AlertTriangle}
        variant="danger"
        description="Across 2 services"
      />
      <MetricCard
        title="Risk Score"
        value={67}
        icon={Shield}
        variant="warning"
        trend={{ value: 12, isPositive: false }}
      />
      <MetricCard
        title="Profiles Detected"
        value={8}
        icon={Database}
        variant="default"
      />
      <MetricCard
        title="Secured Data"
        value="33%"
        icon={ShieldCheck}
        variant="success"
        trend={{ value: 8, isPositive: true }}
      />
    </div>
  );
}
