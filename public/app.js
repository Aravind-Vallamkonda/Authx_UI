export async function api(path, options = {}) {
  console.log('[api] Calling:', path, options);
  const res = await fetch(path, { credentials: 'include', ...options });
  console.log('[api] Response status:', res.status, res.statusText);
  const ct = res.headers.get('content-type') || '';
  const body = ct.includes('application/json') ? await res.json() : await res.text();
  console.log('[api] Response body:', body);
  if (!res.ok) {
    const msg = body?.error || (typeof body === 'string' ? body : JSON.stringify(body));
    console.error('[api] Error:', msg || (res.status + ' ' + res.statusText));
    throw new Error(msg || (res.status + ' ' + res.statusText));
  }
  return body;
}
export const $ = (id) => document.getElementById(id);
export const setText = (id, t) => { const el = $(id); if (el) el.textContent = t; };
export const goto = (p) => { window.location.href = p; };
export const setFlowId = (v) => sessionStorage.setItem('flowId', v);
export const getFlowId = () => sessionStorage.getItem('flowId') || '';
