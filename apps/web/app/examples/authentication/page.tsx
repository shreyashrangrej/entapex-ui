import type { Metadata } from "next";
import { AuthenticationExample } from "@/components/examples/authentication";
import { ExampleWindow } from "@/components/examples/example-window";

export const metadata: Metadata = {
  title: "Authentication",
  description: "Sign in or create an account, then confirm a one-time code.",
};

export default function Page() {
  return (
    <ExampleWindow label="Authentication example">
      <AuthenticationExample />
    </ExampleWindow>
  );
}
