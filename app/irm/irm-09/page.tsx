// app/irm/irm-09/page.tsx
import { Metadata } from "next";
import IRM09Client from "@/components/irm/IRM09Client";

export const metadata: Metadata = {
  title: "IRM-09 — Problem Decomposition | GENSIYO",
  description: "Transform problems into capability requirements",
};

export default function IRM09Page() {
  return <IRM09Client />;
}

