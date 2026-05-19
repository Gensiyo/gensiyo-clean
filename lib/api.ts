export async function api<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) },
    ...init,
  });
  if (!res.ok) throw new Error(`API ${res.status}: ${await res.text()}`);
  return res.json() as Promise<T>;
}

function makeMirrorAPI(variant: 'alpha'|'beta'|'pro'|'enterprise') {
  return {
    getAssessment: () =>
      api<{ ok: true; data: { id: string; questions: { id: string; text: string }[] } }>(
        `/api/v1/mirror/${variant}`
      ),
    submit: (answers: { id: string; value: number }[]) =>
      api<{ ok: true; result: { score: number; level: string; tips: string } }>(
        `/api/v1/mirror/${variant}`,
        { method: 'POST', body: JSON.stringify({ answers }) }
      ),
  };
}

export const MirrorAPI = {
  alpha: makeMirrorAPI('alpha'),
  beta: makeMirrorAPI('beta'),
  pro: makeMirrorAPI('pro'),
  enterprise: makeMirrorAPI('enterprise'),
};

