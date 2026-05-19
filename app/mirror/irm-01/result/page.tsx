"use client";
import { Suspense } from "react";
import IRM01ResultClient from "@/components/mirror/IRM01ResultClient";

export default function IRM01ResultPage() {
  return (
    <Suspense>
      <IRM01ResultClient />
    </Suspense>
  );
}
