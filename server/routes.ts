import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup Replit Auth
  await setupAuth(app);

  // Auth routes
  app.get("/api/auth/user", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Scan routes
  app.post("/api/scan", isAuthenticated, async (req: any, res) => {
    try {
      const { email } = req.body;
      const userId = req.user.claims.sub;

      if (!email) {
        return res.status(400).json({ message: "Email is required" });
      }

      // Check for recent scan
      const existingScan = await storage.getLatestScan(userId, email);
      if (existingScan) {
        const hoursSinceLastScan = (Date.now() - existingScan.createdAt.getTime()) / (1000 * 60 * 60);
        if (hoursSinceLastScan < 1) {
          return res.json(existingScan);
        }
      }

      // Fetch breach data from HaveIBeenPwned
      const breaches = await fetchBreachData(email);
      
      // Calculate risk score
      const riskScore = calculateRiskScore(breaches);
      
      // Get AI recommendations
      const aiRecommendations = await generateAIRecommendations(breaches, riskScore);

      // Save scan results
      const scan = await storage.createScan({
        userId,
        email,
        breachCount: breaches.length,
        riskScore,
        breaches,
        aiRecommendations,
      });

      res.json(scan);
    } catch (error: any) {
      console.error("Error during scan:", error);
      res.status(500).json({ message: error.message || "Failed to complete scan" });
    }
  });

  app.get("/api/scans", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const scans = await storage.getUserScans(userId);
      res.json(scans);
    } catch (error) {
      console.error("Error fetching scans:", error);
      res.status(500).json({ message: "Failed to fetch scans" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

// HaveIBeenPwned API integration
async function fetchBreachData(email: string) {
  const response = await fetch(
    `https://haveibeenpwned.com/api/v3/breachedaccount/${encodeURIComponent(email)}`,
    {
      headers: {
        "User-Agent": "DarkTrack-OSINT-Dashboard",
      },
    }
  );

  if (response.status === 404) {
    return [];
  }

  if (!response.ok) {
    throw new Error(`HaveIBeenPwned API error: ${response.statusText}`);
  }

  return await response.json();
}

// Calculate risk score based on breach data
function calculateRiskScore(breaches: any[]): number {
  if (breaches.length === 0) return 0;
  
  // Base score on number of breaches (max 40 points)
  let score = Math.min(breaches.length * 10, 40);
  
  // Add points for recent breaches (max 30 points)
  const recentBreaches = breaches.filter(b => {
    const breachYear = new Date(b.BreachDate).getFullYear();
    const currentYear = new Date().getFullYear();
    return currentYear - breachYear <= 2;
  });
  score += Math.min(recentBreaches.length * 10, 30);
  
  // Add points for sensitive data exposure (max 30 points)
  const sensitiveDataTypes = ["Passwords", "Credit cards", "Social security numbers", "Bank account numbers"];
  const hasSensitiveData = breaches.some(b => 
    b.DataClasses?.some((dc: string) => 
      sensitiveDataTypes.some(sdt => dc.toLowerCase().includes(sdt.toLowerCase()))
    )
  );
  if (hasSensitiveData) score += 30;
  
  return Math.min(score, 100);
}

// Generate AI-powered recommendations (placeholder for now)
async function generateAIRecommendations(breaches: any[], riskScore: number) {
  const recommendations = [];

  if (breaches.length > 0) {
    const hasPasswords = breaches.some(b => 
      b.DataClasses?.some((dc: string) => dc.toLowerCase().includes("password"))
    );

    if (hasPasswords) {
      recommendations.push({
        title: "Enable Two-Factor Authentication",
        description: `Your email was found in ${breaches.length} breach${breaches.length > 1 ? 'es' : ''}. Risk level: ${riskScore > 70 ? 'High' : riskScore > 40 ? 'Medium' : 'Low'}. Immediate action required.`,
        priority: riskScore > 70 ? "high" : "medium" as const,
        steps: [
          "Go to your email provider's security settings",
          "Enable 2FA using an authenticator app (Google Authenticator, Authy)",
          "Save backup codes in a secure location",
          "Remove any unused app passwords",
        ],
      });
    }

    if (breaches.length >= 2) {
      recommendations.push({
        title: "Update Weak Passwords",
        description: "Pattern analysis detected potentially compromised passwords on multiple accounts.",
        priority: "medium" as const,
        steps: [
          "Use a password manager to generate strong passwords",
          "Update passwords for all affected services",
          "Ensure each password is unique (no reuse)",
        ],
      });
    }
  }

  return recommendations;
}
