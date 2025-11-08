import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, ChevronDown, ChevronUp, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Recommendation {
  id: string;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  steps?: string[];
}

interface AIRecommendationsProps {
  recommendations: Recommendation[];
  isLoading?: boolean;
}

export default function AIRecommendations({
  recommendations,
  isLoading = false,
}: AIRecommendationsProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const priorityColors = {
    high: "bg-destructive/10 text-destructive border-destructive/20",
    medium: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
    low: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <CardTitle>AI Security Recommendations</CardTitle>
        </div>
        <CardDescription>
          Intelligent insights powered by advanced analysis
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        ) : recommendations.length === 0 ? (
          <div className="rounded-lg bg-muted/50 p-6 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-green-500 mb-2" />
            <p className="text-sm font-medium">All Clear!</p>
            <p className="text-xs text-muted-foreground">
              No immediate security recommendations at this time
            </p>
          </div>
        ) : (
          recommendations.map((rec) => {
            const isExpanded = expandedId === rec.id;
            return (
              <div
                key={rec.id}
                className="rounded-lg border bg-card p-4 space-y-3"
                data-testid={`recommendation-${rec.id}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-sm">{rec.title}</h4>
                      <Badge
                        variant="outline"
                        className={cn("text-xs", priorityColors[rec.priority])}
                      >
                        {rec.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {rec.description}
                    </p>
                  </div>
                  {rec.steps && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        setExpandedId(isExpanded ? null : rec.id)
                      }
                      data-testid={`button-expand-${rec.id}`}
                    >
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </Button>
                  )}
                </div>

                {isExpanded && rec.steps && (
                  <div className="space-y-2 pt-2 border-t">
                    <p className="text-sm font-medium">Action Steps:</p>
                    <ol className="space-y-2">
                      {rec.steps.map((step, idx) => (
                        <li
                          key={idx}
                          className="flex gap-2 text-sm text-muted-foreground"
                        >
                          <span className="font-mono text-primary">
                            {idx + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
