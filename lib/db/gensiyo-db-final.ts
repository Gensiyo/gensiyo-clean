// lib/db/gensiyo.ts
// GENSIYO data layer — Supabase + localStorage fallback
// Supabase project: gensiyo | https://sxevpqyspxydrehiyziz.supabase.co

import { createBrowserClient } from "@supabase/ssr";

// ── Supabase client ───────────────────────────────────────────────────────────

export const supabase = createBrowserClient(
  "https://sxevpqyspxydrehiyziz.supabase.co",
  "sb_publishable_BDcs6AtRaL9usynh_lsZ5g_kAxPGxOZ"
);

// ── Types ─────────────────────────────────────────────────────────────────────

export interface TrackBData {
  coupling: number;
  inertia: number;
  revers: number;
  bias: number;
  active_biases: string[];
  q19: number;
  profile_key: string;
}

export interface TrackAData {
  outcome_rating: number;     // 1–5
  decision_quality: number;   // 1–5
  attribution: "self" | "mixed" | "external";
  learning: string;
  confidence: number;         // 1–5
}

export interface DeltaData {
  delta_score: number;        // 0–100
  attribution_bias: number;
  coupling_perception: number;
  reversibility_optimism: number;
  q19_signal: "high" | "moderate" | "low";
  structural_risk: number;
}

export interface ReplayEntry {
  id: string;
  user_id: string;
  decision_title?: string;
  created_at: string;
  updated_at?: string;
  track_b: TrackBData;
  track_a?: TrackAData;
  delta?: DeltaData;
  status: "track_b_only" | "complete";
  irm_snapshot?: Record<string, unknown>;
}

export interface IRMProfile {
  id: string;
  user_id: string;
  module: "irm01" | "irm02" | "irm03" | "irm04" | "irm05";
  result_data: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

// ── Delta computation ─────────────────────────────────────────────────────────
// Pure function — shared between client components and server

export function computeDelta(
  trackA: TrackAData,
  trackB: TrackBData
): DeltaData {
  const structuralRisk =
    (trackB.bias / 30) * 0.4 +
    (trackB.coupling / 25) * 0.35 +
    (trackB.revers / 20) * 0.25;

  const selfClaim  = trackA.decision_quality / 5;
  const attrScore  = trackA.attribution === "self" ? 1.0
                   : trackA.attribution === "mixed" ? 0.5 : 0.0;
  const confGap    = Math.abs(trackA.confidence / 5 - (1 - structuralRisk));

  const raw = structuralRisk * selfClaim * 0.5
            + attrScore * 0.3
            + confGap * 0.2;

  const deltaScore = Math.round(Math.min(100, Math.max(0, raw * 100)));
  const q19Signal: DeltaData["q19_signal"] =
    trackB.q19 >= 4 ? "high" : trackB.q19 >= 3 ? "moderate" : "low";

  return {
    delta_score: deltaScore,
    attribution_bias: Math.round(attrScore * 100),
    coupling_perception: Math.round(
      Math.max(0, (1 - trackB.coupling / 25) * selfClaim * 100)
    ),
    reversibility_optimism: Math.round(
      (trackB.revers / 20) * selfClaim * 100
    ),
    q19_signal: q19Signal,
    structural_risk: Math.round(structuralRisk * 100),
  };
}

// ── Current user helper ───────────────────────────────────────────────────────

export async function getCurrentUserId(): Promise<string | null> {
  const { data: { user } } = await supabase.auth.getUser();
  return user?.id ?? null;
}

// ── Replay entries — Supabase ─────────────────────────────────────────────────

export async function saveTrackB(
  userId: string,
  trackB: TrackBData,
  irmSnapshot?: Record<string, unknown>
): Promise<ReplayEntry | null> {
  const { data, error } = await supabase
    .from("replay_entries")
    .insert({
      user_id: userId,
      track_b: trackB,
      status: "track_b_only",
      irm_snapshot: irmSnapshot ?? null,
    })
    .select()
    .single();

  if (error) {
    console.error("[GENSIYO] saveTrackB:", error.message);
    return null;
  }
  return data as ReplayEntry;
}

export async function completeTrackA(
  entryId: string,
  trackA: TrackAData,
  delta: DeltaData
): Promise<boolean> {
  const { error } = await supabase
    .from("replay_entries")
    .update({ track_a: trackA, delta, status: "complete" })
    .eq("id", entryId);

  if (error) console.error("[GENSIYO] completeTrackA:", error.message);
  return !error;
}

export async function getReplayEntries(
  userId: string
): Promise<ReplayEntry[]> {
  const { data, error } = await supabase
    .from("replay_entries")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[GENSIYO] getReplayEntries:", error.message);
    return [];
  }
  return (data ?? []) as ReplayEntry[];
}

export async function getReplayEntry(
  entryId: string
): Promise<ReplayEntry | null> {
  const { data, error } = await supabase
    .from("replay_entries")
    .select("*")
    .eq("id", entryId)
    .single();

  if (error) return null;
  return data as ReplayEntry;
}

export async function updateDecisionTitle(
  entryId: string,
  title: string
): Promise<boolean> {
  const { error } = await supabase
    .from("replay_entries")
    .update({ decision_title: title })
    .eq("id", entryId);
  return !error;
}

export async function deleteReplayEntry(entryId: string): Promise<boolean> {
  const { error } = await supabase
    .from("replay_entries")
    .delete()
    .eq("id", entryId);
  return !error;
}

// ── IRM Profiles — Supabase ───────────────────────────────────────────────────

export async function saveIRMProfile(
  userId: string,
  module: IRMProfile["module"],
  resultData: Record<string, unknown>
): Promise<boolean> {
  const { error } = await supabase
    .from("irm_profiles")
    .upsert(
      { user_id: userId, module, result_data: resultData },
      { onConflict: "user_id,module" }
    );

  if (error) console.error("[GENSIYO] saveIRMProfile:", error.message);
  return !error;
}

export async function getIRMProfiles(userId: string): Promise<IRMProfile[]> {
  const { data, error } = await supabase
    .from("irm_profiles")
    .select("*")
    .eq("user_id", userId);

  if (error) return [];
  return (data ?? []) as IRMProfile[];
}

// ── localStorage fallback (unauthenticated users) ─────────────────────────────

const LS_KEY = "gensiyo_replay_v2";

export function localSaveTrackB(trackB: TrackBData): string {
  const id = `local_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const entries = localGetEntries();
  const newEntry: ReplayEntry = {
    id,
    user_id: "local",
    track_b: trackB,
    status: "track_b_only",
    created_at: new Date().toISOString(),
  };
  entries.unshift(newEntry);
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(entries));
  } catch (e) {
    console.error("[GENSIYO] localStorage quota exceeded");
  }
  return id;
}

export function localGetEntries(): ReplayEntry[] {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? (JSON.parse(raw) as ReplayEntry[]) : [];
  } catch {
    return [];
  }
}

export function localGetEntry(entryId: string): ReplayEntry | null {
  return localGetEntries().find(e => e.id === entryId) ?? null;
}

export function localCompleteTrackA(
  entryId: string,
  trackA: TrackAData,
  trackB: TrackBData
): boolean {
  try {
    const entries = localGetEntries();
    const idx = entries.findIndex(e => e.id === entryId);
    if (idx === -1) return false;
    entries[idx] = {
      ...entries[idx],
      track_a: trackA,
      delta: computeDelta(trackA, trackB),
      status: "complete",
    };
    localStorage.setItem(LS_KEY, JSON.stringify(entries));
    return true;
  } catch {
    return false;
  }
}

export function localUpdateTitle(entryId: string, title: string): void {
  const entries = localGetEntries().map(e =>
    e.id === entryId ? { ...e, decision_title: title } : e
  );
  localStorage.setItem(LS_KEY, JSON.stringify(entries));
}

export function localDeleteEntry(entryId: string): void {
  const entries = localGetEntries().filter(e => e.id !== entryId);
  localStorage.setItem(LS_KEY, JSON.stringify(entries));
}

// ── Unified interface (tries Supabase, falls back to localStorage) ─────────────

export async function saveTrackBUnified(trackB: TrackBData): Promise<string> {
  const userId = await getCurrentUserId();
  if (userId) {
    const entry = await saveTrackB(userId, trackB);
    if (entry) return entry.id;
  }
  // Fallback
  return localSaveTrackB(trackB);
}

export async function getEntriesUnified(): Promise<ReplayEntry[]> {
  const userId = await getCurrentUserId();
  if (userId) {
    const entries = await getReplayEntries(userId);
    if (entries.length > 0 || userId) return entries; // trust Supabase even if empty
  }
  return localGetEntries();
}

export async function getEntryUnified(id: string): Promise<ReplayEntry | null> {
  const userId = await getCurrentUserId();
  if (userId) {
    return getReplayEntry(id);
  }
  return localGetEntry(id);
}

export async function completeTrackAUnified(
  entryId: string,
  trackA: TrackAData
): Promise<boolean> {
  const userId = await getCurrentUserId();

  // Get Track B data for delta calculation
  const entry = await getEntryUnified(entryId);
  if (!entry) return false;

  const delta = computeDelta(trackA, entry.track_b);

  if (userId && !entryId.startsWith("local_")) {
    return completeTrackA(entryId, trackA, delta);
  }
  return localCompleteTrackA(entryId, trackA, entry.track_b);
}

export async function deletEntryUnified(entryId: string): Promise<void> {
  const userId = await getCurrentUserId();
  if (userId && !entryId.startsWith("local_")) {
    await deleteReplayEntry(entryId);
  } else {
    localDeleteEntry(entryId);
  }
}

export async function updateTitleUnified(
  entryId: string,
  title: string
): Promise<void> {
  const userId = await getCurrentUserId();
  if (userId && !entryId.startsWith("local_")) {
    await updateDecisionTitle(entryId, title);
  } else {
    localUpdateTitle(entryId, title);
  }
}


