import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";
import { SiGithub, SiGoogle, SiApple } from "react-icons/si";

interface LoginPageProps {
  onLogin?: (provider: string) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const providers = [
    { name: "GitHub", icon: SiGithub, id: "github" },
    { name: "Google", icon: SiGoogle, id: "google" },
    { name: "Apple", icon: SiApple, id: "apple" },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-b from-background to-muted/20">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <div className="rounded-full bg-primary/10 p-4">
              <Shield className="h-12 w-12 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight">
            Dark<span className="text-primary">Track</span>
          </h1>
          <p className="text-muted-foreground">
            Ethical OSINT Dashboard
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Welcome Back</CardTitle>
            <CardDescription>
              Sign in to analyze your digital footprint and get AI-powered
              security recommendations
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {providers.map((provider) => (
              <Button
                key={provider.id}
                variant="outline"
                className="w-full h-12 justify-start gap-3"
                onClick={() => onLogin?.(provider.id)}
                data-testid={`button-login-${provider.id}`}
              >
                <provider.icon className="h-5 w-5" />
                Continue with {provider.name}
              </Button>
            ))}
          </CardContent>
        </Card>

        <div className="rounded-lg bg-muted/50 p-4">
          <p className="text-xs text-center text-muted-foreground">
            <span className="font-semibold">Privacy First:</span> DarkTrack uses
            only public OSINT data sources and does not access private
            information. Your analysis is secure and confidential.
          </p>
        </div>
      </div>
    </div>
  );
}
