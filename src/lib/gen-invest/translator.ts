// src/lib/gen-invest/translator.ts
import type { Lang } from "@/lib/lang";
import type { Allocation } from "@/lib/gen-invest/computeWeather";
import type { ClimateWeatherKind } from "@/lib/gen-invest/climateStorage";
import { GEN_INVEST_TRANSLATOR, type Scale } from "@/lib/i18n/gen-invest-translator";

export type InterpretInput = {
  lang: Lang;
  scale: Scale;
  mu: number; // 0..1
  sustain: number; // 0..1
  allocation: Allocation;
  weather: ClimateWeatherKind;
  presenceActive?: boolean;
};

export function interpretGenInvest(input: InterpretInput) {
  return GEN_INVEST_TRANSLATOR.interpret(input);
}

export type { Scale };

