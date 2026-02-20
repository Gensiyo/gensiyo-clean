import type { FieldDef, MVPCategory } from "./mvpTypes";

export function groupFields(fields: FieldDef[]) {
  const groups: Record<MVPCategory, FieldDef[]> = {
    state: [],
    input: [],
    shock: [],
    signals: []
  };
  for (const f of fields) groups[f.category].push(f);
  return groups;
}
