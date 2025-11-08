import LoginPage from "../LoginPage";

export default function LoginPageExample() {
  return (
    <LoginPage onLogin={(provider) => console.log("Login with:", provider)} />
  );
}
