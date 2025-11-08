import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Scan, Loader2 } from "lucide-react";

interface ScanFormProps {
  onScan?: (email: string) => void;
  isLoading?: boolean;
}

export default function ScanForm({ onScan, isLoading = false }: ScanFormProps) {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && onScan) {
      onScan(email);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Start Security Scan</CardTitle>
        <CardDescription>
          Enter your email to analyze your digital footprint across the web
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="your.email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
              data-testid="input-email"
              required
            />
          </div>
          <Button
            type="submit"
            className="w-full"
            disabled={!email || isLoading}
            data-testid="button-scan"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Scanning...
              </>
            ) : (
              <>
                <Scan className="mr-2 h-4 w-4" />
                Start Scan
              </>
            )}
          </Button>
        </form>
        <div className="mt-4 rounded-lg bg-muted/50 p-4">
          <p className="text-xs text-muted-foreground">
            <span className="font-semibold">Privacy Notice:</span> DarkTrack uses
            only public OSINT data sources and does not access private
            information. Your data is analyzed in real-time and not stored
            permanently.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
