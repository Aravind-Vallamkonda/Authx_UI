export async function api(path, options = {}) {
  const at = sessionStorage.getItem('at');
  const headers = new Headers(options.headers || {});
  if (at && !path.startsWith('/api/auth/')) {
    headers.set('Authorization', 'Bearer ' + at);
  }
  const res = await fetch(path, { credentials: 'include', ...options, headers });
  const ct = res.headers.get('content-type') || '';
  const body = ct.includes('application/json') ? await res.json() : await res.text();
  if (!res.ok) throw new Error(body?.error || (typeof body === 'string' ? body : JSON.stringify(body)));
  return body;
}

export const $ = (id) => document.getElementById(id);
export const setText = (id, t) => { const el = $(id); if (el) el.textContent = t; };
export const goto = (p) => { window.location.href = p; };
export const setFlowId = (v) => sessionStorage.setItem('flowId', v);
export const getFlowId = () => sessionStorage.getItem('flowId') || '';


export function logout() {
  sessionStorage.removeItem('at');
  sessionStorage.removeItem('rt');
  sessionStorage.removeItem('flowId');
}

    