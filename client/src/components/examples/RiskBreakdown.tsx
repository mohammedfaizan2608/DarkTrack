import RiskBreakdown from "../RiskBreakdown";

export default function RiskBreakdownExample() {
  return (
    <div className="p-6">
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
    </div>
  );
}
