import DashboardPage from "../DashboardPage";

export default function DashboardPageExample() {
  return (
    <DashboardPage
      user={{
        name: "Alex Chen",
        email: "alex@example.com",
      }}
      onLogout={() => console.log("Logout triggered")}
    />
  );
}
