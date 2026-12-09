import type { Metadata } from "next";
import { AuthScreen } from "@/components/examples/authentication/auth-screen";
import { ExampleWindow } from "@/components/examples/example-window";

export const metadata: Metadata = {
  title: "Authentication",
  description:
    "Sign in and account creation card with validation, pending submission spinner, and one-time verification code.",
};

export default function AuthenticationExamplePage() {
  return (
    <ExampleWindow label="Authentication example">
      <AuthScreen />
    </ExampleWindow>
  );
}
