export function generateRealitySentence(input: RealityInput) {

  const muDelta = input.muAfter - input.muBefore
  const omegaDelta = input.omegaAfter - input.omegaBefore

  // ---------- Expansion ----------
  if (muDelta < -0.05 && omegaDelta > 0.05) {
    return {
      en:
        "Reality confirmed adaptive timing. Pressure decreased while future freedom expanded.",
      zh:
        "现实显示决策节奏是适应性的：压力下降，同时未来自由度扩大。",
    }
  }

  // ---------- Fog ----------
  if (muDelta < 0 && Math.abs(omegaDelta) < 0.03) {
    return {
      en:
        "Emotional pressure eased, but structural conditions remain uncertain.",
      zh:
        "情绪压力有所缓解，但结构性条件仍未改变。",
    }
  }

  // ---------- Resistance ----------
  if (muDelta > 0 && omegaDelta < 0) {
    return {
      en:
        "Reality introduced resistance. External constraints reduced available paths.",
      zh:
        "现实出现结构阻力，外部约束收缩了可选择路径。",
    }
  }

  // ---------- Lock-in ----------
  if (input.predLabel === "closing") {
    return {
      en:
        "Optionality is narrowing. Irreversible dynamics are beginning to dominate.",
      zh:
        "可选空间正在收窄，不可逆动力开始主导。",
    }
  }

  // ---------- Default ----------
  return {
    en:
      "Reality feedback remains neutral. Observation should continue before major commitment.",
    zh:
      "现实反馈仍属中性，建议继续观察后再做重大承诺。",
  }
}

