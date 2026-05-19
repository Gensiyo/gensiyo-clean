#!/bin/bash

# 检查 getCompleteness 是否存在
if grep -q "export function getCompleteness" src/lib/decision/cockpitBus.ts; then
  echo "✅ getCompleteness exists"
else
  echo "❌ getCompleteness missing - adding it..."
  
  cat >> src/lib/decision/cockpitBus.ts << 'FUNC'

// =====================================
// Completeness Helper
// =====================================

export function getCompleteness(): { completed: number; total: number } {
  const state = readCockpit();
  const modules = Object.values(state.modules || {});
  const total = 4; // IRM-01, 02, 03, 04
  const completed = modules.filter(m => m.locked).length;
  
  return { completed, total };
}
FUNC
  
  echo "✅ Added getCompleteness"
fi
