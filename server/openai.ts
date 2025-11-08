import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

interface BreachData {
  Name: string;
  Domain: string;
  BreachDate: string;
  DataClasses: string[];
  PwnCount: number;
  Description: string;
}

interface AIRecommendation {
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  steps?: string[];
}

export async function generateSecurityRecommendations(
  breaches: BreachData[],
  riskScore: number
): Promise<AIRecommendation[]> {
  if (breaches.length === 0) {
    return [];
  }

  const breachSummary = breaches.map(b => ({
    service: b.Name,
    date: b.BreachDate,
    compromisedData: b.DataClasses,
  }));

  const prompt = `You are a cybersecurity expert. Analyze the following data breach information and provide actionable security recommendations.

Breaches found: ${breaches.length}
Risk Score: ${riskScore}/100
Breach Details: ${JSON.stringify(breachSummary, null, 2)}

Generate 2-4 prioritized security recommendations. Each recommendation should include:
1. A clear, actionable title
2. A brief description explaining the risk and why action is needed
3. Priority level (high, medium, or low)
4. Optional: Step-by-step instructions for implementing the recommendation

Respond with JSON in this exact format:
{
  "recommendations": [
    {
      "title": "string",
      "description": "string",
      "priority": "high" | "medium" | "low",
      "steps": ["step 1", "step 2", ...]
    }
  ]
}`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are a cybersecurity expert providing actionable security recommendations based on data breach analysis. Always respond with valid JSON.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 2048,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    return result.recommendations || [];
  } catch (error: any) {
    console.error("OpenAI API error:", error);
    // Fallback to basic recommendations if AI fails
    return generateFallbackRecommendations(breaches, riskScore);
  }
}

function generateFallbackRecommendations(
  breaches: BreachData[],
  riskScore: number
): AIRecommendation[] {
  const recommendations: AIRecommendation[] = [];

  const hasPasswords = breaches.some(b =>
    b.DataClasses?.some((dc: string) => dc.toLowerCase().includes("password"))
  );

  if (hasPasswords) {
    recommendations.push({
      title: "Enable Two-Factor Authentication",
      description: `Your email was found in ${breaches.length} breach${breaches.length > 1 ? 'es' : ''}. Risk level: ${riskScore > 70 ? 'High' : riskScore > 40 ? 'Medium' : 'Low'}. Immediate action required.`,
      priority: riskScore > 70 ? "high" : "medium",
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
      priority: "medium",
      steps: [
        "Use a password manager to generate strong passwords",
        "Update passwords for all affected services",
        "Ensure each password is unique (no reuse)",
      ],
    });
  }

  return recommendations;
}
