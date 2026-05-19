// app/api/sandbox/save/route.ts
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { challengeSlug, challengeId, difficulty, answers, scores } = body;

    const supabase = await createClient();
    
    // Get current user
    let userId: string | null = null;
    let gensiyoId: string | null = null;
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user?.id) {
        userId = user.id;
        const { data: profile } = await supabase
          .from("user_profiles")
          .select("gensiyo_id")
          .eq("id", user.id)
          .single();
        gensiyoId = profile?.gensiyo_id ?? null;
      }
    } catch { userId = null; }

    const id = `sb_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    const { error } = await supabase.from("sandbox_results").insert({
      id,
      user_id: userId,
      gensiyo_id: gensiyoId,
      challenge_slug: challengeSlug,
      challenge_id: challengeId ?? challengeSlug,
      difficulty: difficulty ?? "explorer",
      answers_json: answers ?? {},
      scores_json: scores ?? {},
      result_json: {
        feedback: body.feedback ?? "",
        executionFeedback: body.executionFeedback ?? "",
      },
    });

    if (error) throw error;

    return NextResponse.json({ id });
  } catch (e: any) {
    console.error("[sandbox/save]", e);
    return NextResponse.json({ error: String(e.message) }, { status: 500 });
  }
}
