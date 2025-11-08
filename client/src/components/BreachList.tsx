import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Database, Calendar, Users } from "lucide-react";
import { cn } from "@/lib/utils";

interface Breach {
  id: string;
  name: string;
  domain: string;
  breachDate: string;
  dataClasses: string[];
  pwnCount: number;
  description: string;
}

interface BreachListProps {
  breaches: Breach[];
}

export default function BreachList({ breaches }: BreachListProps) {
  if (breaches.length === 0) {
    return (
      <Card>
        <CardContent className="py-12">
          <div className="text-center">
            <Database className="mx-auto h-12 w-12 text-muted-foreground mb-2" />
            <p className="text-sm font-medium">No breaches found</p>
            <p className="text-xs text-muted-foreground">
              Your email wasn't found in any known data breaches
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Breach Details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {breaches.map((breach) => (
          <div
            key={breach.id}
            className="rounded-lg border bg-card p-4 space-y-3"
            data-testid={`breach-${breach.id}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <h4 className="font-semibold">{breach.name}</h4>
                <p className="text-sm text-muted-foreground font-mono">
                  {breach.domain}
                </p>
              </div>
              <Badge variant="destructive" data-testid={`badge-breach-${breach.id}`}>
                Compromised
              </Badge>
            </div>

            <p className="text-sm text-muted-foreground line-clamp-2">
              {breach.description}
            </p>

            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>{new Date(breach.breachDate).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>{breach.pwnCount.toLocaleString()} accounts</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {breach.dataClasses.map((dataClass) => (
                <Badge
                  key={dataClass}
                  variant="outline"
                  className="text-xs"
                  data-testid={`data-class-${dataClass}`}
                >
                  {dataClass}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
