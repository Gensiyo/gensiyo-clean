// app/api/replay/save/route.ts
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();

    // Verify auth
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { conclusion, messages, cockpitSnapshot, source, timestamp } = await req.json();

    // Build decision_title from first user message or conclusion
    const firstUserMsg = messages?.find((m: any) => m.role === "user")?.content || "";
    const decisionTitle = firstUserMsg.slice(0, 120) || conclusion?.slice(0, 120) || "Adjustment Engine Session";

    // Build track_b: structured record of the dialogue
    const trackB = {
      source: source || "adjustment_engine",
      conclusion: conclusion || "",
      cockpitSnapshot: cockpitSnapshot || null,
      dialogue: messages || [],
      timestamp: timestamp || new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from("replay_entries")
      .insert({
        user_id: user.id,
        decision_title: decisionTitle,
        status: "complete",
        track_b: trackB,
        delta: null,
        created_at: new Date().toISOString(),
      })
      .select("id")
      .single();

    if (error) {
      console.error("Replay save error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, id: data.id });
  } catch (err) {
    console.error("Replay save error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
