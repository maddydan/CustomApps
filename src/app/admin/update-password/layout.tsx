import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Set admin password",
  description: "Finish setting up the therapist administrator account.",
};

export default function UpdatePasswordLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
