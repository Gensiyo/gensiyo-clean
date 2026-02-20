import type { TemporalWeatherKind } from "@/lib/gen-invest/computeWeather";
import type { Lang } from "@/lib/lang";

type Copy = {
  label: string;
  personal: string;
  civilizational: string;
};

export const TEMPORAL_WEATHER_DICT: Record<Lang, Record<TemporalWeatherKind, Copy>> = {
  zh: {
    clear: {
      label: "晴 / Clear",
      personal: "注意力场稳定：可以推进，但仍保留可修正。",
      civilizational: "稳定文明外观往往更安静：它在管理动量，而非展示力量。",
    },
    overcast: {
      label: "阴 / Overcast",
      personal: "外部义务偏重：先确认边界，再谈效率。",
      civilizational: "当义务压过修正能力，系统会用“忙碌”掩盖失稳。",
    },
    storm: {
      label: "风暴 / Storm",
      personal: "Kernel 偏低：暂停是文明技术。先恢复，再决策。",
      civilizational: "崩溃常始于：认知引力超过修正能力。",
    },
    drought: {
      label: "干旱 / Drought",
      personal: "恢复长期不足：你在消耗未来的可选性。",
      civilizational: "没有余量的系统会越来越激进，因为它无法停。",
    },
    fog: {
      label: "雾 / Fog",
      personal: "推进过快：结构识别下降。先减速，再看清。",
      civilizational: "速度崇拜会把“不可见的风险”变成制度性事故。",
    },
  },
  de: {
    clear: {
      label: "Klar / Clear",
      personal: "Stabil: du kannst voran, aber bleib korrigierbar.",
      civilizational: "Stabile Systeme wirken leiser: Sie regulieren Momentum statt Macht zu zeigen.",
    },
    overcast: {
      label: "Bedeckt / Overcast",
      personal: "Pflichten dominieren: erst Grenzen klären, dann Effizienz.",
      civilizational: "Wenn Pflichten Korrektur verdrängen, tarnt sich Instabilität als „Produktivität“.",
    },
    storm: {
      label: "Sturm / Storm",
      personal: "Kernel niedrig: Pause ist Zivilisationstechnik. Erst stabilisieren.",
      civilizational: "Kollaps beginnt oft, wenn kognitive Gravitation die Korrekturkapazität übersteigt.",
    },
    drought: {
      label: "Dürre / Drought",
      personal: "Zu wenig Erholung: du verbrauchst zukünftige Optionalität.",
      civilizational: "Systeme ohne Reserve werden hektischer, weil sie nicht stoppen können.",
    },
    fog: {
      label: "Nebel / Fog",
      personal: "Zu viel Tempo: Strukturwahrnehmung sinkt. Erst bremsen, dann sehen.",
      civilizational: "Geschwindigkeitskult macht unsichtbare Risiken zu institutionellen Unfällen.",
    },
  },
  en: {
    clear: {
      label: "Clear",
      personal: "Stable field: you can move, while staying corrigible.",
      civilizational: "Stable systems look quieter: they regulate momentum instead of signaling force.",
    },
    overcast: {
      label: "Overcast",
      personal: "Obligations dominate: set boundaries before optimizing.",
      civilizational: "When obligations exceed correction capacity, instability disguises itself as ‘productivity’.",
    },
    storm: {
      label: "Storm",
      personal: "Low kernel: pause is a civilizational technology. Restore first.",
      civilizational: "Collapse often begins when cognitive gravity exceeds correction capacity.",
    },
    drought: {
      label: "Drought",
      personal: "Chronic under-recovery: you are spending future optionality.",
      civilizational: "Systems without margin become aggressive because they can’t stop.",
    },
    fog: {
      label: "Fog",
      personal: "Excess tempo: structure recognition drops. Slow down to see.",
      civilizational: "Speed worship turns invisible risks into institutional accidents.",
    },
  },
};

