// app/api/mirror/save/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { module, riskLevel, answers, vector, topDrivers, signals } = body;

    const id = `mir_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    const assessment = await prisma.mirrorAssessment.create({
      data: {
        id,
        userId: null,
        module: module ?? "irm-01",
        riskLevel: riskLevel ?? null,
        answersJson: answers ?? {},
        vectorJson: vector ?? {},
        topDriversJson: topDrivers ?? [],
        signalsJson: signals ?? [],
      },
    });

    return NextResponse.json({ id: assessment.id });
  } catch (e: any) {
    console.error("[mirror/save]", e);
    return NextResponse.json({ error: String(e.message) }, { status: 500 });
  }
}
