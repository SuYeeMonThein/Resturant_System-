// Customer menu & ordering screen (opened from the table QR code).
const I18N = {
  en: {
    menu: 'Menu', myOrders: 'My orders', viewCart: 'View cart', all: 'All', add: 'Add',
    search: 'Search the menu…', welcome: 'Order right from your table',
    soldOut: 'Sold out', left: (n) => `Only ${n} left`, cart: 'Your order', emptyCart: 'Your cart is empty.',
    notePh: 'Add a note, e.g. no chili, less sugar', noteLabel: 'Special request', remove: 'Remove', total: 'Total', subtotal: 'Subtotal',
    service: 'Service charge', tax: 'Tax', confirmOrder: 'Confirm order', back: 'Back',
    addToCart: 'Add to cart', updateCart: 'Update cart', removeFromCart: 'Remove from cart',
    confirmTitle: 'Send this order to the kitchen?', confirmHint: 'Please check your order. Once sent, the kitchen starts preparing it.',
    sendOrder: 'Yes, send order', sending: 'Sending…', orderSent: 'Order sent!', orderSentHint: 'The kitchen has received your order. You can follow its status here.',
    seeStatus: 'See order status', orderMore: 'Order more',
    noOrders: 'You have not ordered anything yet.', browseMenu: 'Browse the menu', orderNo: 'Order', tableBill: 'Table bill',
    pending: 'Received', cooking: 'Preparing', finished: 'Served', cancelled: 'Cancelled',
    callWaiter: 'Call waiter', requestBill: 'Request bill', waiterCalled: 'A waiter is on the way.',
    billRequested: 'Bill requested. Staff will bring it shortly.', billPending: 'Bill requested',
    waiterPending: 'Waiter coming', thanks: 'Thank you! Your bill has been paid. We hope to see you again soon.',
    soldOutInCart: 'Some items in your cart are now sold out. Please remove them.',
    invalid: 'This QR code is no longer valid. Please scan the code on your table again.',
    noMenu: 'The menu for today is not ready yet. Please ask our staff.', table: 'Table', reason: 'Reason',
    noResults: 'No dishes match your search.', items: (n) => `${n} item${n === 1 ? '' : 's'}`,
    waiterSub: 'Get help at your table', billSub: 'Ready to pay', addMore: 'Add more items',
    quickNotes: ['No chili', 'Less spicy', 'Extra spicy', 'Less sugar', 'No ice', 'No coriander'],
  },
  local: {
    menu: 'เมนู', myOrders: 'รายการที่สั่ง', viewCart: 'ดูตะกร้า', all: 'ทั้งหมด', add: 'เพิ่ม',
    search: 'ค้นหาเมนู…', welcome: 'สั่งอาหารได้จากโต๊ะของคุณ',
    soldOut: 'หมดแล้ว', left: (n) => `เหลือ ${n} ที่`, cart: 'รายการของคุณ', emptyCart: 'ตะกร้าว่าง',
    notePh: 'หมายเหตุ เช่น ไม่เผ็ด หวานน้อย', noteLabel: 'คำขอพิเศษ', remove: 'ลบ', total: 'รวม', subtotal: 'ยอดรวมอาหาร',
    service: 'ค่าบริการ', tax: 'ภาษี', confirmOrder: 'ยืนยันการสั่ง', back: 'กลับ',
    addToCart: 'ใส่ตะกร้า', updateCart: 'อัปเดตตะกร้า', removeFromCart: 'ลบออกจากตะกร้า',
    confirmTitle: 'ส่งรายการนี้ไปที่ครัว?', confirmHint: 'กรุณาตรวจสอบรายการ เมื่อส่งแล้วครัวจะเริ่มทำอาหารทันที',
    sendOrder: 'ส่งรายการ', sending: 'กำลังส่ง…', orderSent: 'ส่งรายการแล้ว!', orderSentHint: 'ครัวได้รับรายการของคุณแล้ว ติดตามสถานะได้ที่นี่',
    seeStatus: 'ดูสถานะ', orderMore: 'สั่งเพิ่ม',
    noOrders: 'ยังไม่มีรายการที่สั่ง', browseMenu: 'ดูเมนู', orderNo: 'ออเดอร์', tableBill: 'บิลของโต๊ะ',
    pending: 'รับออเดอร์', cooking: 'กำลังทำ', finished: 'เสิร์ฟแล้ว', cancelled: 'ยกเลิก',
    callWaiter: 'เรียกพนักงาน', requestBill: 'เรียกเก็บเงิน', waiterCalled: 'พนักงานกำลังมา',
    billRequested: 'แจ้งเก็บเงินแล้ว พนักงานจะนำบิลมาให้', billPending: 'แจ้งเก็บเงินแล้ว',
    waiterPending: 'พนักงานกำลังมา', thanks: 'ขอบคุณที่ใช้บริการ ชำระเงินเรียบร้อยแล้ว แล้วพบกันใหม่',
    soldOutInCart: 'บางรายการในตะกร้าหมดแล้ว กรุณาลบออก',
    invalid: 'QR code นี้ใช้ไม่ได้แล้ว กรุณาสแกน QR บนโต๊ะอีกครั้ง',
    noMenu: 'เมนูวันนี้ยังไม่พร้อม กรุณาสอบถามพนักงาน', table: 'โต๊ะ', reason: 'เหตุผล',
    noResults: 'ไม่พบเมนูที่ค้นหา', items: (n) => `${n} รายการ`,
    waiterSub: 'ให้พนักงานมาที่โต๊ะ', billSub: 'พร้อมชำระเงิน', addMore: 'สั่งเพิ่ม',
    quickNotes: ['ไม่เผ็ด', 'เผ็ดน้อย', 'เผ็ดมาก', 'หวานน้อย', 'ไม่ใส่น้ำแข็ง', 'ไม่ใส่ผักชี'],
  },
};
const CATEGORY_LOCAL = { Rice: 'ข้าว', Noodles: 'เส้น', Drinks: 'เครื่องดื่ม', Desserts: 'ของหวาน', Appetizers: 'ของทานเล่น', Soup: 'ซุป', Salad: 'ยำ/สลัด' };
const CATEGORY_ORDER = ['Starters', 'Appetizers', 'Soups & Salads', 'Rice', 'Noodles', 'Soup', 'Salad', 'Drinks', 'Desserts'];

const tableNumber = Number(location.pathname.split('/').pop());
const tableToken = new URLSearchParams(location.search).get('t') || '';
const q = `t=${encodeURIComponent(tableToken)}`;
const CART_KEY = `cart:${tableNumber}:${tableToken}`;

const state = {
  lang: safeGet('lang') || 'en',
  menu: [],
  cart: JSON.parse(safeGet(CART_KEY) || '[]'),
  visit: null,
  view: 'menu',
  activeCat: null,
  search: '',
  hadVisit: false,
};

function safeGet(k) { try { return localStorage.getItem(k); } catch { return null; } }
function safeSet(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } }
const t = (key, ...args) => { const v = I18N[state.lang][key] ?? I18N.en[key]; return typeof v === 'function' ? v(...args) : v; };
const mealName = (m) => (state.lang === 'local' && m.name_local) || m.name;
const altName = (m) => (state.lang === 'local' ? (m.name_local ? m.name : '') : m.name_local) || '';
const mealDesc = (m) => (state.lang === 'local' && m.description_local) || m.description || '';
const catName = (c) => (state.lang === 'local' && CATEGORY_LOCAL[c]) || c;
const $ = (id) => document.getElementById(id);

function saveCart() { safeSet(CART_KEY, JSON.stringify(state.cart)); }
const cartLine = (mealId) => state.cart.find((l) => l.meal_id === mealId);
const mealById = (id) => state.menu.find((m) => m.id === id);

function setLine(mealId, qty, note) {
  const line = cartLine(mealId);
  const meal = mealById(mealId);
  if (meal && meal.remaining !== null) qty = Math.min(qty, meal.remaining);
  if (qty <= 0) state.cart = state.cart.filter((l) => l.meal_id !== mealId);
  else if (line) { line.qty = qty; if (note !== undefined) line.note = note; }
  else state.cart.push({ meal_id: mealId, qty, note: note || '' });
  saveCart();
  renderMenu();
  renderCartBar();
}

function cartTotals() {
  let qty = 0, subtotal = 0;
  for (const l of state.cart) {
    const m = mealById(l.meal_id);
    if (!m) continue;
    qty += l.qty;
    subtotal += l.qty * m.price;
  }
  return { qty, subtotal };
}

function chargeRows(subtotal) {
  const sp = App.settings.service_percent, tp = App.settings.tax_percent;
  const service = Math.round(subtotal * sp) / 100;
  const tax = Math.round((subtotal + service) * tp) / 100;
  return { service, tax, total: subtotal + service + tax, sp, tp };
}

function totalsHtml(subtotal, svc, tx, total, sp, tp) {
  if (!sp && !tp) return `<div class="sum-row total"><span>${t('total')}</span><span class="num">${money(total)}</span></div>`;
  return `
    <div class="sum-row"><span>${t('subtotal')}</span><span class="num">${money(subtotal)}</span></div>
    ${sp ? `<div class="sum-row"><span>${t('service')} (${sp}%)</span><span class="num">${money(svc)}</span></div>` : ''}
    ${tp ? `<div class="sum-row"><span>${t('tax')} (${tp}%)</span><span class="num">${money(tx)}</span></div>` : ''}
    <div class="sum-row total"><span>${t('total')}</span><span class="num">${money(total)}</span></div>`;
}

// ---------- rendering ----------
function applyStaticText() {
  document.documentElement.lang = state.lang === 'local' ? 'th' : 'en';
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $('lang-btn').innerHTML = `${icon('globe', 15)}<span>${state.lang === 'en' ? esc(App.settings.local_language_name || 'ไทย') : 'English'}</span>`;
  $('table-chip').innerHTML = `${icon('table', 13)}${t('table')} ${tableNumber}`;
  $('search').placeholder = t('search');
  $('btn-waiter').querySelector('.sb-sub').textContent = t('waiterSub');
  $('btn-bill').querySelector('.sb-sub').textContent = t('billSub');
}

function sortedCategories() {
  const cats = [...new Set(state.menu.map((m) => m.category))];
  return cats.sort((a, b) => {
    const ia = CATEGORY_ORDER.indexOf(a), ib = CATEGORY_ORDER.indexOf(b);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b);
  });
}

function matchesSearch(m) {
  if (!state.search) return true;
  const s = state.search.toLowerCase();
  return [m.name, m.name_local, m.description, m.description_local, m.category].some((x) => (x || '').toLowerCase().includes(s));
}

function mealItem(m) {
  const line = cartLine(m.id);
  const lowStock = !m.sold_out && m.remaining !== null && m.remaining <= 5;
  return `
    <article class="meal-item ${m.sold_out ? 'soldout' : ''}" data-open="${m.id}">
      <div class="mi-text">
        <div class="mi-name">${esc(mealName(m))}</div>
        ${altName(m) ? `<div class="mi-alt">${esc(altName(m))}</div>` : ''}
        ${mealDesc(m) ? `<div class="mi-desc">${esc(mealDesc(m))}</div>` : ''}
        <div class="mi-foot">
          <span class="mi-price num">${money(m.price)}</span>
          ${lowStock ? `<span class="mi-tag">${t('left', m.remaining)}</span>` : ''}
        </div>
      </div>
      <div class="mi-ph">
        <img src="${esc(m.photo || '/img/placeholder.svg')}" alt="" loading="lazy">
        ${m.sold_out ? `<span class="soldout-label">${t('soldOut')}</span>`
          : line ? `<button class="mi-qty" data-open="${m.id}" aria-label="${line.qty} in cart">${line.qty}</button>`
          : `<button class="mi-add" data-inc="${m.id}" aria-label="${t('add')} ${esc(mealName(m))}">${icon('plus', 18)}</button>`}
      </div>
    </article>`;
}

let spy = null;
function renderMenu() {
  const cats = sortedCategories();
  const visible = cats.map((c) => ({ c, meals: state.menu.filter((m) => m.category === c && matchesSearch(m)) })).filter((x) => x.meals.length);
  if (!state.activeCat || !cats.includes(state.activeCat)) state.activeCat = cats[0];

  const showTabs = state.view === 'menu' && !state.search && cats.length > 1;
  $('cat-tabs').innerHTML = showTabs ? cats.map((c) =>
    `<button class="${state.activeCat === c ? 'active' : ''}" data-cat="${esc(c)}">${esc(catName(c))}</button>`).join('') : '';
  $('sticky-inner').classList.toggle('no-tabs', !showTabs);

  const view = $('view-menu');
  if (!state.menu.length) { view.innerHTML = emptyState('utensils', t('noMenu')); return; }
  if (!visible.length) { view.innerHTML = emptyState('search', t('noResults')); return; }
  view.innerHTML = visible.map(({ c, meals }) => `
    <section class="cat-section" id="cat-${esc(c)}" data-section="${esc(c)}">
      <h2 class="cat-title">${esc(catName(c))} <small>${meals.length}</small></h2>
      <div class="meal-list">${meals.map(mealItem).join('')}</div>
    </section>`).join('');

  // Highlight the category tab for the section currently on screen.
  spy?.disconnect();
  spy = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      state.activeCat = e.target.dataset.section;
      document.querySelectorAll('#cat-tabs button').forEach((b) => {
        const on = b.dataset.cat === state.activeCat;
        b.classList.toggle('active', on);
        if (on) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
      });
    }
  }, { rootMargin: '-160px 0px -60% 0px' });
  view.querySelectorAll('.cat-section').forEach((s) => spy.observe(s));
}

function emptyState(ic, text, action = '') {
  return `<div class="empty"><div class="empty-ic">${icon(ic, 22)}</div><div>${text}</div>${action}</div>`;
}

function renderCartBar() {
  const { qty, subtotal } = cartTotals();
  $('cart-bar').classList.toggle('hidden', qty === 0 || state.view !== 'menu');
  $('cart-qty').textContent = qty;
  $('cart-total').textContent = money(subtotal);
}

function steps(status) {
  if (status === 'cancelled') return `<div class="cancel-note">${icon('ban', 16)}${t('cancelled')}</div>`;
  const list = [['pending', 'receipt'], ['cooking', 'flame'], ['finished', 'utensils']];
  const idx = list.findIndex(([s]) => s === status);
  return `<div class="steps">${list.map(([s, ic], i) => `
    <div class="st ${i < idx ? 'done' : i === idx ? `now ${s === 'finished' ? 'final' : ''}` : ''}">
      <span class="node">${icon(i < idx || (i === idx && s === 'finished') ? 'check' : ic, 14)}</span>${t(s)}
    </div>`).join('')}</div>`;
}

function renderOrders() {
  const v = state.visit;
  const live = v ? v.orders.filter((o) => o.status !== 'cancelled') : [];
  const active = live.filter((o) => o.status !== 'finished').length;
  $('orders-count').textContent = active;
  $('orders-count').classList.toggle('hidden', !active);
  $('btn-bill').disabled = !v || !live.length;
  $('btn-waiter').classList.toggle('on', !!v?.waiter_called_at);
  $('btn-bill').classList.toggle('on', !!v?.bill_requested_at);
  $('btn-waiter').querySelector('.lbl').textContent = v?.waiter_called_at ? t('waiterPending') : t('callWaiter');
  $('btn-bill').querySelector('.lbl').textContent = v?.bill_requested_at ? t('billPending') : t('requestBill');

  if (!v || !v.orders.length) {
    $('bill-summary').innerHTML = '';
    $('orders-list').innerHTML = emptyState('receipt', t('noOrders'),
      `<button class="btn" style="margin-top:1rem" data-view="menu">${icon('book', 16)}${t('browseMenu')}</button>`);
    return;
  }
  const itemCount = live.reduce((s, o) => s + o.item_count, 0);
  $('bill-summary').innerHTML = `
    <div class="card">
      <div class="bill-summary">
        <div style="flex:1"><div class="eyebrow">${t('tableBill')} · ${t('table')} ${tableNumber}</div>
          <div class="big">${money(v.total)}</div>
          <div class="small muted">${t('items', itemCount)} · ${live.length} ${t('orderNo').toLowerCase()}${live.length === 1 ? '' : 's'}</div></div>
      </div>
      ${v.service_percent || v.tax_percent ? `<div class="divider"></div>${totalsHtml(v.subtotal, v.service_charge, v.tax, v.total, v.service_percent, v.tax_percent)}` : ''}
    </div>`;
  $('orders-list').innerHTML = [...v.orders].reverse().map((o, i) => `
    <div class="card order-card">
      <div class="row"><strong>${t('orderNo')} #${v.orders.length - i}</strong><span class="spacer"></span><span class="muted small row" style="gap:.3rem">${icon('clock', 13)}${fmtTime(o.created_at)}</span></div>
      ${steps(o.status)}
      <ul class="items">${o.items.map((it) => `
        <li style="${it.cancelled ? 'text-decoration:line-through;color:var(--ink-4)' : ''}">
          <span><span class="strong">${it.quantity}×</span> ${esc((state.lang === 'local' && it.name_local) || it.meal_name)}
            ${it.note ? `<br><span class="note">${icon('note', 12)}${esc(it.note)}</span>` : ''}
            ${it.cancelled && it.cancel_reason ? `<br><span class="xs muted">${t('reason')}: ${esc(it.cancel_reason)}</span>` : ''}</span>
          <span class="num">${money(it.quantity * it.unit_price_at_order_time)}</span>
        </li>`).join('')}
      </ul>
      ${o.status === 'cancelled' && o.cancel_reason ? `<div class="small muted" style="margin-top:.4rem">${t('reason')}: ${esc(o.cancel_reason)}</div>` : ''}
    </div>`).join('');
}

function setView(view) {
  state.view = view;
  document.querySelectorAll('.seg [data-view]').forEach((b) => b.classList.toggle('active', b.dataset.view === view));
  $('view-menu').classList.toggle('hidden', view !== 'menu');
  $('view-orders').classList.toggle('hidden', view !== 'orders');
  $('search-wrap').classList.toggle('hidden', view !== 'menu');
  renderMenu();
  renderCartBar();
  if (view === 'orders') renderOrders();
  window.scrollTo({ top: 0 });
}

// ---------- item detail sheet ----------
function openItem(mealId) {
  const m = mealById(mealId);
  if (!m || m.sold_out) return;
  const line = cartLine(m.id);
  let qty = line ? line.qty : 1;
  let note = line ? line.note : '';
  const s = openSheet('');
  s.el.classList.add('item-sheet');
  const draw = () => {
    const max = m.remaining ?? 50;
    const removing = line && qty === 0;
    const label = removing ? t('removeFromCart') : line ? t('updateCart') : t('addToCart');
    const chosen = note.split(',').map((x) => x.trim());
    s.el.innerHTML = `
      <img class="hero-img" src="${esc(m.photo || '/img/placeholder.svg')}" alt="">
      <button class="close-x" data-close aria-label="Close">${icon('x', 18)}</button>
      <div class="inner">
        <div class="iname">${esc(mealName(m))}</div>
        ${altName(m) ? `<div class="ialt">${esc(altName(m))}</div>` : ''}
        <div class="iprice num">${money(m.price)}</div>
        ${mealDesc(m) ? `<p class="idesc">${esc(mealDesc(m))}</p>` : ''}
        ${m.remaining !== null && m.remaining <= 5 ? `<p style="margin:.6rem 0 0"><span class="mi-tag">${t('left', m.remaining)}</span></p>` : ''}
        <div class="note-block">
          <label class="field"><span>${t('noteLabel')}</span>
            <input type="text" id="item-note" maxlength="200" placeholder="${esc(t('notePh'))}" value="${esc(note)}"></label>
          <div class="chips">${t('quickNotes').map((n) => `<button type="button" class="${chosen.includes(n) ? 'on' : ''}" data-chip="${esc(n)}">${esc(n)}</button>`).join('')}</div>
        </div>
        <div class="ifoot">
          <div class="stepper lg"><button data-q="-1" ${qty <= (line ? 0 : 1) ? 'disabled' : ''} aria-label="-">${icon('minus', 18)}</button><span class="q">${qty}</span><button data-q="1" ${qty >= max ? 'disabled' : ''} aria-label="+">${icon('plus', 18)}</button></div>
          <button class="btn ${removing ? 'danger' : 'primary'} lg" id="item-save"><span>${label}</span><span class="num">${qty ? money(qty * m.price) : ''}</span></button>
        </div>
      </div>`;
  };
  draw();
  s.el.addEventListener('input', (e) => { if (e.target.id === 'item-note') note = e.target.value; });
  s.el.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.q) { qty = Math.max(0, qty + Number(b.dataset.q)); draw(); }
    if (b.dataset.chip) {
      const parts = note.split(',').map((x) => x.trim()).filter(Boolean);
      const i = parts.indexOf(b.dataset.chip);
      if (i >= 0) parts.splice(i, 1); else parts.push(b.dataset.chip);
      note = parts.join(', ');
      draw();
    }
    if (b.id === 'item-save') { setLine(m.id, qty, note.trim()); s.close(); }
  });
}

// ---------- cart & checkout ----------
let cartSheet = null;
function openCart() {
  cartSheet = openSheet('<div id="cart-content"></div>', { onClose: () => { cartSheet = null; } });
  renderCartSheet();
}

// Live updates only redraw the sheet while it shows the cart (not the confirm / sent screens).
function refreshCartSheet() { if (cartSheet && cartSheet.mode === 'cart') renderCartSheet(); }

function renderCartSheet() {
  if (!cartSheet) return;
  cartSheet.mode = 'cart';
  const { subtotal, qty } = cartTotals();
  const c = chargeRows(subtotal);
  const blocked = state.cart.some((l) => { const m = mealById(l.meal_id); return !m || m.sold_out; });
  const lines = state.cart.map((l) => {
    const m = mealById(l.meal_id);
    if (!m) return '';
    return `
      <div class="cart-line">
        <img src="${esc(m.photo || '/img/placeholder.svg')}" alt="">
        <div style="flex:1;min-width:0">
          <div class="row" style="align-items:flex-start"><span class="strong" style="flex:1">${esc(mealName(m))}</span><span class="strong num">${money(m.price * l.qty)}</span></div>
          ${m.sold_out ? `<span class="badge cancelled" style="margin-top:.3rem">${t('soldOut')}</span>` : `<div class="xs muted">${money(m.price)} </div>`}
          <div class="row" style="margin-top:.5rem">
            <div class="stepper"><button data-cdec="${m.id}" aria-label="-">${icon('minus', 15)}</button><span class="q">${l.qty}</span><button data-cinc="${m.id}" aria-label="+" ${m.sold_out || (m.remaining !== null && l.qty >= m.remaining) ? 'disabled' : ''}>${icon('plus', 15)}</button></div>
            <span class="spacer"></span>
            <button class="btn danger-ghost sm" data-cremove="${m.id}">${icon('trash', 15)}${t('remove')}</button>
          </div>
          <input type="text" class="note-input" data-note="${m.id}" maxlength="200" placeholder="${esc(t('notePh'))}" value="${esc(l.note)}">
        </div>
      </div>`;
  }).join('');
  cartSheet.el.querySelector('#cart-content').innerHTML = `
    <div class="sheet-head"><h2>${t('cart')}</h2><span class="table-chip">${icon('table', 13)}${t('table')} ${tableNumber}</span><button class="btn ghost icon sm" data-close aria-label="Close">${icon('x', 18)}</button></div>
    ${state.cart.length ? lines : emptyState('bag', t('emptyCart'))}
    <div style="margin:1rem 0">${totalsHtml(subtotal, c.service, c.tax, c.total, c.sp, c.tp)}</div>
    ${blocked ? `<div class="alert warn" style="margin-bottom:.8rem">${icon('alert', 16)}${t('soldOutInCart')}</div>` : ''}
    <button class="btn primary lg block" id="go-confirm" ${!state.cart.length || blocked ? 'disabled' : ''}>${t('confirmOrder')}</button>`;
}

function showConfirm() {
  const { subtotal, qty } = cartTotals();
  const c = chargeRows(subtotal);
  cartSheet.mode = 'confirm';
  cartSheet.el.querySelector('#cart-content').innerHTML = `
    <div class="sheet-head"><h2>${t('confirmTitle')}</h2></div>
    <p class="muted small" style="margin:-.4rem 0 1rem">${t('confirmHint')}</p>
    <div class="review-box">
      <div class="row" style="margin-bottom:.4rem"><span class="table-chip">${icon('table', 13)}${t('table')} ${tableNumber}</span><span class="spacer"></span><span class="muted small">${t('items', qty)}</span></div>
      ${state.cart.map((l) => { const m = mealById(l.meal_id); return m ? `
        <div class="sum-row"><span><span class="strong">${l.qty}×</span> ${esc(mealName(m))}${l.note ? `<br><span class="xs" style="color:var(--warn)">${esc(l.note)}</span>` : ''}</span><span class="num">${money(l.qty * m.price)}</span></div>` : ''; }).join('')}
      ${totalsHtml(subtotal, c.service, c.tax, c.total, c.sp, c.tp)}
    </div>
    <div class="sheet-foot">
      <button class="btn lg" id="confirm-back">${t('back')}</button>
      <button class="btn primary lg" style="flex:2" id="confirm-send">${icon('check', 18)}${t('sendOrder')}</button>
    </div>`;
}

async function sendOrder(btn) {
  btn.disabled = true;
  btn.textContent = t('sending');
  try {
    await api(`/api/customer/${tableNumber}/orders?${q}`, {
      method: 'POST',
      body: { items: state.cart.map((l) => ({ meal_id: l.meal_id, quantity: l.qty, note: l.note })) },
    });
    state.cart = [];
    saveCart();
    renderMenu(); renderCartBar();
    cartSheet.mode = 'sent';
    cartSheet.el.querySelector('#cart-content').innerHTML = `
      <div class="center">
        <div class="success-mark">${icon('check', 30)}</div>
        <h2 style="font-size:1.25rem">${t('orderSent')}</h2>
        <p class="muted" style="margin:.4rem 0 1.4rem">${t('orderSentHint')}</p>
        <button class="btn primary lg block" id="sent-status">${t('seeStatus')}</button>
        <button class="btn lg block" style="margin-top:.5rem" data-close>${t('orderMore')}</button>
      </div>`;
    loadVisit();
  } catch (e) {
    toast(e.message, 'error');
    await loadMenu();
    renderCartSheet();
  }
}

// ---------- data ----------
async function loadMenu() {
  state.menu = await api(`/api/customer/${tableNumber}/menu?${q}`);
  // Drop cart lines for meals that are no longer on today's menu at all.
  state.cart = state.cart.filter((l) => mealById(l.meal_id));
  saveCart();
  renderMenu(); renderCartBar(); refreshCartSheet();
}

async function loadVisit() {
  const data = await api(`/api/customer/${tableNumber}/visit?${q}`);
  state.visit = data.visit;
  if (state.visit && state.visit.orders.length) state.hadVisit = true;
  renderOrders();
}

function showError(msg) {
  $('app').classList.add('hidden');
  $('cart-bar').classList.add('hidden');
  $('search-wrap').classList.add('hidden');
  $('error-screen').classList.remove('hidden');
  $('error-msg').textContent = msg;
}

async function callStaff(kind) {
  const path = kind === 'waiter' ? 'call-waiter' : 'request-bill';
  try {
    await api(`/api/customer/${tableNumber}/${path}?${q}`, { method: 'POST', body: {} });
    toast(kind === 'waiter' ? t('waiterCalled') : t('billRequested'), 'ok');
    loadVisit();
  } catch (e) { toast(e.message, 'error'); }
}

// ---------- events ----------
document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) {
    const card = e.target.closest('[data-open]');
    if (card) openItem(+card.dataset.open);
    return;
  }
  if (b.dataset.view) return setView(b.dataset.view);
  if (b.dataset.cat) {
    state.activeCat = b.dataset.cat;
    document.getElementById(`cat-${b.dataset.cat}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  if (b.dataset.inc) { const id = +b.dataset.inc; setLine(id, (cartLine(id)?.qty || 0) + 1); return; }
  if (b.dataset.cinc) { const id = +b.dataset.cinc; setLine(id, (cartLine(id)?.qty || 0) + 1); renderCartSheet(); return; }
  if (b.dataset.cdec) { const id = +b.dataset.cdec; setLine(id, (cartLine(id)?.qty || 0) - 1); renderCartSheet(); return; }
  if (b.dataset.cremove) { setLine(+b.dataset.cremove, 0); renderCartSheet(); return; }
  if (b.id === 'cart-btn') return openCart();
  if (b.id === 'go-confirm') return showConfirm();
  if (b.id === 'confirm-back') return renderCartSheet();
  if (b.id === 'confirm-send') return sendOrder(b);
  if (b.id === 'sent-status') { cartSheet.close(); setView('orders'); return; }
  if (b.id === 'btn-waiter') return callStaff('waiter');
  if (b.id === 'btn-bill') return callStaff('bill');
  if (b.id === 'lang-btn') {
    state.lang = state.lang === 'en' ? 'local' : 'en';
    safeSet('lang', state.lang);
    applyStaticText(); renderMenu(); renderOrders(); refreshCartSheet();
  }
});
document.addEventListener('input', (e) => {
  if (e.target.dataset.note) {
    const line = cartLine(+e.target.dataset.note);
    if (line) { line.note = e.target.value; saveCart(); }
  }
  if (e.target.id === 'search') { state.search = e.target.value.trim(); renderMenu(); }
});

// ---------- start ----------
(async function init() {
  try {
    await loadSettings();
  } catch { /* use defaults */ }
  $('rname').textContent = App.settings.restaurant_name;
  $('hours').textContent = App.settings.opening_hours || '';
  if (App.settings.logo) $('logo').innerHTML = `<img src="${esc(App.settings.logo)}" alt="">`;
  applyStaticText();

  if (!tableNumber || !tableToken) return showError(t('invalid'));
  try {
    await Promise.all([loadMenu(), loadVisit()]);
  } catch (e) {
    return showError(e.status === 403 ? t('invalid') : e.message);
  }
  $('app').classList.remove('hidden');
  renderCartBar();

  const socket = io({ auth: { role: 'customer', table: tableNumber, tableToken } });
  socket.on('menu:changed', debounce(() => loadMenu().catch(() => {}), 200));
  socket.on('visit:changed', debounce(() => loadVisit().catch(() => {}), 150));
  socket.on('visit:closed', () => {
    const had = state.hadVisit;
    state.hadVisit = false;
    state.visit = null;
    renderOrders();
    if (had) {
      openSheet(`<div class="center"><div class="success-mark">${icon('heart', 28)}</div><h2 style="font-size:1.1rem">${t('thanks')}</h2>
        <button class="btn primary lg block" data-close style="margin-top:1.2rem">OK</button></div>`);
      setView('menu');
    }
  });
  socket.on('settings:changed', () => loadSettings().then(() => { applyStaticText(); renderMenu(); renderOrders(); }));
  socket.on('day:changed', () => loadMenu().catch(() => {}));
  socket.on('token:revoked', () => showError(t('invalid')));
  // Re-sync after the phone wakes up or the connection drops.
  socket.on('connect', () => { loadMenu().catch(() => {}); loadVisit().catch(() => {}); });
})();
