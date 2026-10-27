// Shared helpers for all screens.
const App = {
  settings: { currency_symbol: '฿', timezone: 'Asia/Bangkok' },
  authToken: null,
  onUnauthorized: null,
};

async function api(path, { method = 'GET', body, raw = false } = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (App.authToken) headers.Authorization = `Bearer ${App.authToken}`;
  const res = await fetch(path, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined });
  if (raw) {
    if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || res.statusText);
    return res;
  }
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && App.onUnauthorized) App.onUnauthorized();
  if (!res.ok) throw Object.assign(new Error(data.error || 'Request failed'), { status: res.status });
  return data;
}

async function loadSettings() {
  App.settings = await api('/api/public/settings');
  document.title = document.title.replace('{name}', App.settings.restaurant_name);
  return App.settings;
}

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function money(n) {
  const v = Number(n) || 0;
  const s = v.toLocaleString('en-US', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 });
  return `${App.settings.currency_symbol || ''}${s}`;
}

function fmtTime(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: App.settings.timezone });
}
function fmtDateTime(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: App.settings.timezone });
}
function fmtDate(ymd) {
  return new Date(ymd + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}
function elapsed(iso) {
  const s = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  const m = Math.floor(s / 60);
  return { minutes: m, text: m >= 60 ? `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m` : `${m}:${String(s % 60).padStart(2, '0')}` };
}

function toast(msg, type = '') {
  let box = document.getElementById('toasts');
  if (!box) { box = document.createElement('div'); box.id = 'toasts'; document.body.appendChild(box); }
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => el.remove(), type === 'error' ? 5000 : 3000);
}

/** Opens a bottom sheet / modal. Returns { el, close }. */
function openSheet(html, { onClose } = {}) {
  const overlay = document.createElement('div');
  overlay.className = 'overlay';
  overlay.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
  const close = () => { overlay.remove(); onClose && onClose(); };
  overlay.addEventListener('click', (e) => { if (e.target === overlay || e.target.closest('[data-close]')) close(); });
  document.body.appendChild(overlay);
  return { el: overlay.querySelector('.sheet'), close };
}

function confirmSheet(title, message, { okText = 'OK', cancelText = 'Cancel', danger = false, input = null } = {}) {
  return new Promise((resolve) => {
    let done = false;
    const s = openSheet(`
      <div class="sheet-head"><h2>${esc(title)}</h2></div>
      ${message ? `<p>${message}</p>` : ''}
      ${input ? `<label class="field"><span>${esc(input)}</span><input type="text" id="cs-input" maxlength="200"></label>` : ''}
      <div class="row" style="margin-top:1rem">
        <button class="btn lg" style="flex:1" data-close>${esc(cancelText)}</button>
        <button class="btn ${danger ? 'danger' : 'primary'} lg" style="flex:1" id="cs-ok">${esc(okText)}</button>
      </div>`, { onClose: () => { if (!done) resolve(null); } });
    const inp = s.el.querySelector('#cs-input');
    if (inp) setTimeout(() => inp.focus(), 50);
    s.el.querySelector('#cs-ok').onclick = () => {
      if (inp && !inp.value.trim()) { inp.focus(); return; }
      done = true; s.close(); resolve(inp ? inp.value.trim() : true);
    };
  });
}

/** Simple beep sequence through Web Audio (no sound files needed). */
const Sound = {
  ctx: null,
  unlock() {
    try {
      this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (this.ctx.state === 'suspended') this.ctx.resume();
    } catch { /* audio not available */ }
    return this.ctx && this.ctx.state === 'running';
  },
  play(pattern = [880, 1175, 1568]) {
    if (!this.ctx) return;
    let t = this.ctx.currentTime;
    for (const f of pattern) {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.4, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      o.connect(g).connect(this.ctx.destination);
      o.start(t); o.stop(t + 0.3);
      t += 0.22;
    }
  },
};

function printHtml(html) {
  let area = document.getElementById('print-area');
  if (!area) { area = document.createElement('div'); area.id = 'print-area'; document.body.appendChild(area); }
  area.innerHTML = html;
  document.body.classList.add('printing');
  const imgs = [...area.querySelectorAll('img')].filter((i) => !i.complete);
  Promise.all(imgs.map((i) => new Promise((r) => { i.onload = i.onerror = r; }))).then(() => {
    window.print();
    setTimeout(() => document.body.classList.remove('printing'), 500);
  });
}

/** Reads an image file and downsizes it in the browser before upload. */
function resizeImage(file, maxSize = 900) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL(file.type === 'image/png' ? 'image/png' : 'image/jpeg', 0.85));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function debounce(fn, ms = 150) {
  let t;
  return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
}
