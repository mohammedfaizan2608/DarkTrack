import Header from "../Header";

export default function HeaderExample() {
  return (
    <Header
      user={{
        name: "Alex Chen",
        email: "alex@example.com",
      }}
      onLogout={() => console.log("Logout triggered")}
    />
  );
}
