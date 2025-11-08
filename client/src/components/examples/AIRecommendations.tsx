import AIRecommendations from "../AIRecommendations";

export default function AIRecommendationsExample() {
  const recommendations = [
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
    {
      id: "3",
      title: "Review Privacy Settings",
      description:
        "Some social media profiles may be exposing more data than necessary.",
      priority: "low" as const,
    },
  ];

  return (
    <div className="max-w-2xl p-6">
      <AIRecommendations recommendations={recommendations} />
    </div>
  );
}
