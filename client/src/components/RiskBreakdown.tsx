import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { AlertTriangle, AlertCircle, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface RiskItem {
  name: string;
  severity: "critical" | "warning" | "secure";
}

interface RiskBreakdownProps {
  dataInDanger: RiskItem[];
  potentiallyAtRisk: RiskItem[];
  securedData: RiskItem[];
}

export default function RiskBreakdown({
  dataInDanger,
  potentiallyAtRisk,
  securedData,
}: RiskBreakdownProps) {
  const total = dataInDanger.length + potentiallyAtRisk.length + securedData.length;
  const dangerPercent = (dataInDanger.length / total) * 100;
  const warningPercent = (potentiallyAtRisk.length / total) * 100;
  const securePercent = (securedData.length / total) * 100;

  const categories = [
    {
      title: "Data in Danger",
      items: dataInDanger,
      icon: AlertTriangle,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
      percent: dangerPercent,
      testId: "danger",
    },
    {
      title: "Potentially at Risk",
      items: potentiallyAtRisk,
      icon: AlertCircle,
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/10",
      percent: warningPercent,
      testId: "warning",
    },
    {
      title: "Secured Data",
      items: securedData,
      icon: ShieldCheck,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
      percent: securePercent,
      testId: "secure",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Security Overview</h3>
        <div className="flex h-4 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="bg-destructive transition-all"
            style={{ width: `${dangerPercent}%` }}
          />
          <div
            className="bg-yellow-500 transition-all"
            style={{ width: `${warningPercent}%` }}
          />
          <div
            className="bg-green-500 transition-all"
            style={{ width: `${securePercent}%` }}
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {categories.map((category) => (
          <Card key={category.title} data-testid={`card-${category.testId}`}>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <div className={cn("rounded-lg p-2", category.bgColor)}>
                  <category.icon className={cn("h-5 w-5", category.color)} />
                </div>
                <CardTitle className="text-base">{category.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <div className="text-3xl font-bold tabular-nums">
                  {category.items.length}
                </div>
                <p className="text-sm text-muted-foreground">
                  {category.percent.toFixed(0)}% of total
                </p>
              </div>
              {category.items.length > 0 && (
                <div className="space-y-2">
                  {category.items.slice(0, 3).map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-md bg-muted/50 px-3 py-2 text-sm"
                      data-testid={`item-${category.testId}-${idx}`}
                    >
                      {item.name}
                    </div>
                  ))}
                  {category.items.length > 3 && (
                    <p className="text-xs text-muted-foreground">
                      +{category.items.length - 3} more
                    </p>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
