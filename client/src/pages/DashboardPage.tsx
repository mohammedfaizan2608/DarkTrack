import { useState } from "react";
import Header from "@/components/Header";
import MetricCard from "@/components/MetricCard";
import ScanForm from "@/components/ScanForm";
import RiskBreakdown from "@/components/RiskBreakdown";
import AIRecommendations from "@/components/AIRecommendations";
import BreachList from "@/components/BreachList";
import { AlertTriangle, Shield, Database, ShieldCheck } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface DashboardPageProps {
  user?: {
    name: string;
    email: string;
    avatar?: string;
  };
  onLogout?: () => void;
}

export default function DashboardPage({ user, onLogout }: DashboardPageProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [hasScanned, setHasScanned] = useState(false);

  const handleScan = (email: string) => {
    console.log("Scanning email:", email);
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setHasScanned(true);
    }, 2000);
  };

  const mockBreaches = [
    {
      id: "1",
      name: "LinkedIn",
      domain: "linkedin.com",
      breachDate: "2021-06-22",
      dataClasses: ["Email addresses", "Phone numbers", "Usernames"],
      pwnCount: 700000000,
      description:
        "In June 2021, data allegedly belonging to 700M LinkedIn users was posted for sale on a dark web forum.",
    },
    {
      id: "2",
      name: "Adobe",
      domain: "adobe.com",
      breachDate: "2013-10-04",
      dataClasses: ["Email addresses", "Passwords", "Usernames"],
      pwnCount: 152445165,
      description:
        "In October 2013, 153 million Adobe accounts were breached with each containing an internal ID, username, email, encrypted password and a password hint in plain text.",
    },
  ];

  const mockRecommendations = [
    {
      id: "1",
      title: "Enable Two-Factor Authentication",
      description:
        "Your email was found in 2 breaches. Risk level: High. Immediate action required.",
      priority: "high" as const,
      steps: [
        "Go to your email provider's security settings",
        "Enable 2FA using an authenticator app (Google Authenticator, Authy)",
        "Save backup codes in a secure location",
        "Remove any unused app passwords",
      ],
    },
    {
      id: "2",
      title: "Update Weak Passwords",
      description:
        "Pattern analysis detected potentially weak passwords on 3 accounts.",
      priority: "medium" as const,
      steps: [
        "Use a password manager to generate strong passwords",
        "Update passwords for: LinkedIn, Adobe, old forum account",
        "Ensure each password is unique (no reuse)",
      ],
    },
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
              value={2}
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
        )}

        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-6">
            <ScanForm onScan={handleScan} isLoading={isScanning} />
            {hasScanned && <AIRecommendations recommendations={mockRecommendations} />}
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
                    dataInDanger={[
                      { name: "Email in LinkedIn breach", severity: "critical" },
                      { name: "Password in Adobe leak", severity: "critical" },
                      { name: "Phone number exposed", severity: "critical" },
                    ]}
                    potentiallyAtRisk={[
                      { name: "Old forum account", severity: "warning" },
                      { name: "Weak password detected", severity: "warning" },
                    ]}
                    securedData={[
                      { name: "2FA enabled on Gmail", severity: "secure" },
                      { name: "Strong GitHub password", severity: "secure" },
                      { name: "Private social profiles", severity: "secure" },
                    ]}
                  />
                </TabsContent>

                <TabsContent value="breaches">
                  <BreachList breaches={mockBreaches} />
                </TabsContent>
              </Tabs>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
