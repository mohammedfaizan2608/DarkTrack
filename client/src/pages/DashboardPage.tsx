import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import MetricCard from "@/components/MetricCard";
import ScanForm from "@/components/ScanForm";
import RiskBreakdown from "@/components/RiskBreakdown";
import AIRecommendations from "@/components/AIRecommendations";
import BreachList from "@/components/BreachList";
import { AlertTriangle, Shield, Database, ShieldCheck } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Scan } from "@shared/schema";

interface DashboardPageProps {
  user?: {
    name: string;
    email: string;
    avatar?: string;
  };
  onLogout?: () => void;
}

export default function DashboardPage({ user, onLogout }: DashboardPageProps) {
  const { toast } = useToast();
  const [currentScan, setCurrentScan] = useState<Scan | null>(null);

  const scanMutation = useMutation({
    mutationFn: async (email: string): Promise<Scan> => {
      const response = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
        credentials: "include",
      });
      
      if (!response.ok) {
        const text = await response.text();
        throw new Error(`${response.status}: ${text}`);
      }
      
      return await response.json();
    },
    onSuccess: (data: Scan) => {
      setCurrentScan(data);
      queryClient.invalidateQueries({ queryKey: ["/api/scans"] });
      toast({
        title: "Scan Complete",
        description: `Found ${data.breachCount} breach${data.breachCount !== 1 ? 'es' : ''} for this email.`,
      });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Scan Failed",
        description: error.message || "Failed to complete scan. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleScan = (email: string) => {
    scanMutation.mutate(email);
  };

  const hasScanned = !!currentScan;
  const breaches = currentScan?.breaches || [];
  const aiRecommendations = (currentScan?.aiRecommendations || []).map((rec, idx) => ({
    ...rec,
    id: String(idx),
  }));
  const riskScore = currentScan?.riskScore || 0;
  const breachCount = currentScan?.breachCount || 0;

  // Calculate secured data percentage
  const totalData = 10; // Assume 10 data points for demo
  const securedData = Math.max(0, totalData - breachCount);
  const securedPercent = Math.round((securedData / totalData) * 100);

  // Categorize data for risk breakdown
  const dataInDanger = breaches
    .filter((b) => b.dataClasses?.some((dc: string) => dc.toLowerCase().includes("password")))
    .map((b) => ({ name: `${b.name} breach`, severity: "critical" as const }));

  const potentiallyAtRisk = breaches
    .filter((b) => !b.dataClasses?.some((dc: string) => dc.toLowerCase().includes("password")))
    .map((b) => ({ name: `${b.name} exposure`, severity: "warning" as const }));

  const securedDataItems = [
    { name: "2FA enabled accounts", severity: "secure" as const },
    { name: "Private social profiles", severity: "secure" as const },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} onLogout={onLogout} />

      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">
            Security Dashboard
          </h1>
          <p className="text-muted-foreground">
            Monitor your digital footprint and protect your online presence
          </p>
        </div>

        {hasScanned && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <MetricCard
              title="Breaches Found"
              value={breachCount}
              icon={AlertTriangle}
              variant={breachCount > 0 ? "danger" : "success"}
              description={breachCount > 0 ? "Immediate attention required" : "No breaches detected"}
            />
            <MetricCard
              title="Risk Score"
              value={riskScore}
              icon={Shield}
              variant={riskScore > 70 ? "danger" : riskScore > 40 ? "warning" : "success"}
            />
            <MetricCard
              title="Profiles Detected"
              value={breaches.length}
              icon={Database}
              variant="default"
            />
            <MetricCard
              title="Secured Data"
              value={`${securedPercent}%`}
              icon={ShieldCheck}
              variant="success"
            />
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-6">
            <ScanForm onScan={handleScan} isLoading={scanMutation.isPending} />
            {hasScanned && aiRecommendations.length > 0 && (
              <AIRecommendations recommendations={aiRecommendations} />
            )}
          </div>

          <div className="lg:col-span-3 space-y-6">
            {!hasScanned ? (
              <div className="rounded-lg border-2 border-dashed border-muted-foreground/25 p-12 text-center">
                <Shield className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">
                  Start Your First Scan
                </h3>
                <p className="text-sm text-muted-foreground max-w-md mx-auto">
                  Enter your email address to begin analyzing your digital
                  footprint across public databases and known breaches.
                </p>
              </div>
            ) : (
              <Tabs defaultValue="overview" className="space-y-4">
                <TabsList>
                  <TabsTrigger value="overview" data-testid="tab-overview">
                    Overview
                  </TabsTrigger>
                  <TabsTrigger value="breaches" data-testid="tab-breaches">
                    Breaches
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                  <RiskBreakdown
                    dataInDanger={dataInDanger}
                    potentiallyAtRisk={potentiallyAtRisk}
                    securedData={securedDataItems}
                  />
                </TabsContent>

                <TabsContent value="breaches">
                  <BreachList 
                    breaches={breaches.map((b: any, idx: number) => ({
                      id: String(idx),
                      name: b.Name,
                      domain: b.Domain,
                      breachDate: b.BreachDate,
                      dataClasses: b.DataClasses || [],
                      pwnCount: b.PwnCount || 0,
                      description: b.Description || "",
                    }))} 
                  />
                </TabsContent>
              </Tabs>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
