// ─────────────────────────────────────────────────────────────────────────────
// FILE 2: lib/db/gensiyo.ts
// Supabase data layer — Replay dual-track + IRM profiles
// Replaces localStorage with persistent storage
// ─────────────────────────────────────────────────────────────────────────────

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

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
  track_b: TrackBData;
  track_a?: TrackAData;
  delta?: DeltaData;
  status: "track_b_only" | "complete";
  irm_profile_snapshot?: Record<string, unknown>;
}

export interface IRMProfile {
  id: string;
  user_id: string;
  module: "irm01" | "irm02" | "irm03" | "irm04" | "irm05";
  result_data: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

// ── SQL Schema (run once in Supabase SQL editor) ──────────────────────────────
/*
-- Enable RLS
-- Run in Supabase SQL editor:

create table if not exists replay_entries (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid references auth.users(id) on delete cascade,
  decision_title text,
  track_b      jsonb not null,
  track_a      jsonb,
  delta        jsonb,
  status       text not null default 'track_b_only'
               check (status in ('track_b_only', 'complete')),
  created_at   timestamptz default now(),
  updated_at   timestamptz default now()
);

create table if not exists irm_profiles (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid references auth.users(id) on delete cascade,
  module       text not null
               check (module in ('irm01','irm02','irm03','irm04','irm05')),
  result_data  jsonb not null,
  created_at   timestamptz default now(),
  updated_at   timestamptz default now(),
  unique(user_id, module)
);

-- Row Level Security
alter table replay_entries enable row level security;
alter table irm_profiles enable row level security;

create policy "Users own their replay entries"
  on replay_entries for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users own their IRM profiles"
  on irm_profiles for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Updated_at trigger
create or replace function update_updated_at()
returns trigger as $$
begin new.updated_at = now(); return new; end;
$$ language plpgsql;

create trigger replay_entries_updated_at
  before update on replay_entries
  for each row execute function update_updated_at();

create trigger irm_profiles_updated_at
  before update on irm_profiles
  for each row execute function update_updated_at();
*/

// ── Replay entries ────────────────────────────────────────────────────────────

export async function saveTrackB(
  userId: string,
  trackB: TrackBData,
  irmProfileSnapshot?: Record<string, unknown>
): Promise<ReplayEntry | null> {
  const { data, error } = await supabase
    .from("replay_entries")
    .insert({
      user_id: userId,
      track_b: trackB,
      status: "track_b_only",
      irm_profile_snapshot: irmProfileSnapshot ?? null,
    })
    .select()
    .single();

  if (error) {
    console.error("saveTrackB error:", error);
    return null;
  }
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

export async function completeTrackA(
  entryId: string,
  trackA: TrackAData,
  delta: DeltaData
): Promise<boolean> {
  const { error } = await supabase
    .from("replay_entries")
    .update({
      track_a: trackA,
      delta,
      status: "complete",
    })
    .eq("id", entryId);

  if (error) { console.error("completeTrackA error:", error); }
  return !error;
}

export async function getReplayEntries(userId: string): Promise<ReplayEntry[]> {
  const { data, error } = await supabase
    .from("replay_entries")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) { console.error("getReplayEntries error:", error); return []; }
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

  if (error) { console.error("getReplayEntry error:", error); return null; }
  return data as ReplayEntry;
}

export async function deleteReplayEntry(entryId: string): Promise<boolean> {
  const { error } = await supabase
    .from("replay_entries")
    .delete()
    .eq("id", entryId);
  return !error;
}

// ── IRM Profiles ──────────────────────────────────────────────────────────────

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

  if (error) { console.error("saveIRMProfile error:", error); }
  return !error;
}

export async function getIRMProfiles(
  userId: string
): Promise<IRMProfile[]> {
  const { data, error } = await supabase
    .from("irm_profiles")
    .select("*")
    .eq("user_id", userId);

  if (error) { console.error("getIRMProfiles error:", error); return []; }
  return (data ?? []) as IRMProfile[];
}

export async function getIRMProfile(
  userId: string,
  module: IRMProfile["module"]
): Promise<IRMProfile | null> {
  const { data, error } = await supabase
    .from("irm_profiles")
    .select("*")
    .eq("user_id", userId)
    .eq("module", module)
    .single();

  if (error) { return null; }
  return data as IRMProfile;
}

// ── Delta computation (pure function, shared between client and server) ────────

export function computeDelta(
  trackA: TrackAData,
  trackB: TrackBData
): DeltaData {
  const structuralRisk =
    (trackB.bias / 30) * 0.4 +
    (trackB.coupling / 25) * 0.35 +
    (trackB.revers / 20) * 0.25;

  const selfClaim = trackA.decision_quality / 5;
  const attrScore =
    trackA.attribution === "self" ? 1.0 :
    trackA.attribution === "mixed" ? 0.5 : 0.0;
  const confidenceGap = Math.abs(
    trackA.confidence / 5 - (1 - structuralRisk)
  );

  const raw =
    structuralRisk * selfClaim * 0.5 +
    attrScore * 0.3 +
    confidenceGap * 0.2;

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

// ── LocalStorage fallback (for users not yet authenticated) ──────────────────

const LS_KEY = "gensiyo_replay_local";

export function localSaveTrackB(trackB: TrackBData): string {
  const id = `local_${Date.now()}`;
  const entries = localGetEntries();
  entries.unshift({
    id, user_id: "local",
    track_b: trackB,
    status: "track_b_only",
    created_at: new Date().toISOString(),
  } as ReplayEntry);
  localStorage.setItem(LS_KEY, JSON.stringify(entries));
  return id;
}

export function localGetEntries(): ReplayEntry[] {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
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
  } catch { return false; }
}

export function localDeleteEntry(entryId: string): void {
  const entries = localGetEntries().filter(e => e.id !== entryId);
  localStorage.setItem(LS_KEY, JSON.stringify(entries));
}

export function localUpdateTitle(entryId: string, title: string): void {
  const entries = localGetEntries().map(e =>
    e.id === entryId ? { ...e, decision_title: title } : e
  );
  localStorage.setItem(LS_KEY, JSON.stringify(entries));
}


