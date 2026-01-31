import type { ReactNode } from "react";

export const metadata = {
  title: "GENSIYO",
  description: "A framework of Systemic Self-Restraint.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
