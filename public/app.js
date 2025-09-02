// store only access token (refresh stays in HttpOnly cookie)
export const getAT = () => localStorage.getItem('at');
export const setAT = (v) => v ? localStorage.setItem('at', v) : localStorage.removeItem('at');

// Core API wrapper with auto-refresh
export async function api(path, options = {}) {
  const headers = new Headers(options.headers || {});
  const at = getAT();
  if (at && !path.startsWith('/api/auth/')) headers.set('Authorization', 'Bearer ' + at);

  if (at && path.startsWith('/api/auth/logout')) headers.set('Authorization', 'Bearer ' + at);

  let res = await fetch(path, { ...options, headers, credentials: 'include' });
  if (res.status === 401 && !path.startsWith('/api/auth/')) {
    // try refresh
    const r = await fetch('/api/auth/refresh', {
      method: 'POST',
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
      credentials: 'include'
    });
    if (r.ok) {
      const { accessToken } = await r.json();
      setAT(accessToken);
      headers.set('Authorization', 'Bearer ' + accessToken);
      res = await fetch(path, { ...options, headers, credentials: 'include' });
    }
  }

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



    