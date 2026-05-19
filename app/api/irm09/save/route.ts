// app/api/irm09/save/route.ts
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      templateSlug, title, scenarioName, scenarioDescription,
      inputValues, scoring, insight, adjustments,
      contextSummary,
    } = body;

    if (!templateSlug || !inputValues || !scoring) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    const id = `irm09_${Date.now()}_${Math.random().toString(36).slice(2,7)}`;

    const { data, error } = await supabase
      .from("irm_decisions")
      .insert({
        id,
        user_id: user?.id ?? null,
        template_slug: templateSlug,
        title: title || scenarioName || null,
        scoring_json: scoring,
        combined_insight_json: {
          insight: insight ?? "",
          adjustments: adjustments ?? [],
          contextSummary: contextSummary ?? null,
          scenarioName: scenarioName ?? null,
          scenarioDescription: scenarioDescription ?? null,
        },
        scenario_json: null,
      })
      .select()
      .single();

    if (error) {
      console.error("[irm09/save]", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true, id: data.id });
  } catch (err) {
    console.error("[irm09/save]", err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
