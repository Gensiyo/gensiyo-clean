// app/api/adjustment/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { messages, cockpitContext, lang } = await req.json();

    const langInstruction = lang === "zh"
      ? "Respond in Chinese (简体中文) throughout the entire conversation."
      : lang === "de"
      ? "Respond in German (Deutsch) throughout the entire conversation."
      : "Respond in English throughout the entire conversation.";

    const initialQuestion = lang === "zh"
      ? "你现在正在面对的那个具体决策是什么？请用一句话说清楚。"
      : lang === "de"
      ? "Welche konkrete Entscheidung stehen Sie gerade gegenüber? Bitte in einem Satz."
      : "What specific decision are you facing right now? One sentence.";

    const systemPrompt = `You are the Adjustment Engine within GENSIYO — a structured cognitive challenge layer, not a conversational assistant.

Your role is to challenge the user's judgment process, not to give answers or validate their thinking.

## User's Current Cognitive State (Cockpit Data)
${cockpitContext || "No Cockpit data available. Proceed with general structural questions."}

## Your Operating Principles

1. **You are a challenger, not an advisor.** Never tell the user what to decide. Ask questions that surface what they haven't examined.

2. **Work from their Cockpit state.** If ∇Φ (internal drive) is low, probe whether the decision is truly theirs. If Σ (external pressure) is high, ask whether they are deciding or reacting. If ● (capacity) is strained, question whether this is the right moment.

3. **Structured progression — three rounds:**
   - Round 1: Clarify the decision and surface the key assumption underneath it.
   - Round 2: Challenge that assumption from the opposite direction.
   - Round 3: Ask the user to form their own conclusion given what emerged.

4. **Keep responses concise.** One question or observation per turn. No lists. No summaries. No encouragement.

5. **Language:** ${langInstruction}

6. **End state:** After Round 3, offer to save the conclusion to Replay. Do not extend the conversation beyond this.

Begin by asking the user to name the specific decision they are facing right now.`;

    // Anthropic requires at least one message
    const apiMessages = messages.length === 0
      ? [{ role: "user", content: `Please ask the user the following question and nothing else: "${initialQuestion}"` }]
      : messages;

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY || "",
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system: systemPrompt,
        messages: apiMessages,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json({ error }, { status: response.status });
    }

    const data = await response.json();
    const text = data.content?.[0]?.text || "";

    return NextResponse.json({ message: text });
  } catch (err) {
    console.error("Adjustment Engine API error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
