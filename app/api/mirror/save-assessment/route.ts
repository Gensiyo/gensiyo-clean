import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { module, riskLevel, answersJson, vectorJson, topDriversJson, signalsJson } = body;

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    console.log("[save-assessment] user:", user?.id ?? "NOT LOGGED IN");

    const id = `${module}_${Date.now()}_${Math.random().toString(36).slice(2,7)}`;

    const { error } = await supabase
      .from("mirror_assessments")
      .insert({
        id,
        user_id: user?.id ?? null,
        module,
        risk_level: riskLevel ?? "medium",
        answers_json: answersJson ?? {},
        vector_json: vectorJson ?? answersJson ?? {},
        top_drivers_json: topDriversJson ?? {},
        signals_json: signalsJson ?? {},
      });

    if (error) {
      console.error("[save-assessment]", error);
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error("[save-assessment]", error);
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}
