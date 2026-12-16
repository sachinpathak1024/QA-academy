const base = new URL(document.baseURI).pathname, KEY = 'shoplab:' + base, $ = s => document.querySelector(s), app = $('#app');
const store = JSON.parse(localStorage.getItem(KEY) || '{}'); store.cart ||= Math.random().toString(36).slice(2); const save = () => localStorage.setItem(KEY, JSON.stringify(store)); save();
let flags = []; const has = id => flags.includes([...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7).toString(36));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]), money = n => '₹' + n;
async function api(method, path, body) {
  const r = await fetch(base + 'api/' + path, { method, headers: { 'content-type': 'application/json', 'x-cart-id': store.cart, ...(store.token ? { authorization: 'Bearer ' + store.token } : {}) }, body: body && JSON.stringify(body) });
  const j = await r.json(); if (!r.ok) throw Object.assign(new Error(j.error), { code: r.status }); return j;
}
const T = { en: { home: 'Products', cart: 'Cart', orders: 'Orders', login: 'Log in', register: 'Create account', logout: 'Log out', help: 'Help chat', add: 'Add to cart', sold: 'Out of stock', search: 'Search', total: 'Total', lang: 'Language', category: 'Category', all: 'All', sort: 'Sort', newest: 'Newest', low: 'Price: low to high', high: 'Price: high to low', name: 'Name', next: 'Next', prev: 'Previous', apply: 'Apply', remove: 'Remove', checkout: 'Go to checkout', subtotal: 'Subtotal', discount: 'Discount', delivery: 'Delivery', free: 'Free', empty: 'Your cart is empty.', place: 'Place order', cancel: 'Cancel', ask: 'Ask' },
  hi: { home: 'उत्पाद', cart: 'कार्ट', orders: 'ऑर्डर', login: 'लॉग इन', register: 'खाता बनाएँ', logout: 'लॉग आउट', help: 'सहायता चैट', add: 'कार्ट में डालें', sold: 'स्टॉक में नहीं', search: 'खोजें', total: 'कुल', lang: 'भाषा', category: 'श्रेणी', all: 'सभी', sort: 'क्रम', newest: 'नए पहले', low: 'कीमत: कम से ज़्यादा', high: 'कीमत: ज़्यादा से कम', name: 'नाम', next: 'अगला', prev: 'पिछला', apply: 'लागू करें', remove: 'हटाएँ', checkout: 'चेकआउट पर जाएँ', subtotal: 'उप-योग', discount: 'छूट', delivery: 'डिलीवरी', free: 'मुफ़्त', empty: 'आपका कार्ट खाली है।', place: 'ऑर्डर करें', cancel: 'रद्द करें', ask: 'पूछें' } };
const tr = k => { if (store.lang === 'hi' && has('hindi-missing')) { if (k === 'add') return 'cart.add'; if (['home', 'cart', 'orders'].includes(k)) return T.en[k]; } return T[store.lang || 'en'][k]; };
async function nav() {
  let n = 0; try { n = (await api('GET', 'cart')).items.reduce((s, i) => s + i.qty, 0); } catch {}
  $('#nav').innerHTML = `<a href="" data-nav>${tr('home')}</a><a href="cart" data-nav id="nav-cart">${tr('cart')} (<span id="cart-count">${n}</span>)</a><a href="help" data-nav>${tr('help')}</a>` +
    (store.token ? `<a href="orders" data-nav>${tr('orders')}</a><span id="user-name">${esc(store.user.name)}</span><a href="#" id="logout">${tr('logout')}</a>` : `<a href="login" data-nav id="nav-login">${tr('login')}</a><a href="register" data-nav>${tr('register')}</a>`);
  $('#lang-label').textContent = tr('lang'); $('#language').value = store.lang || 'en'; document.documentElement.lang = store.lang || 'en';
}
const field = (id, label, type = 'text', extra = '') => has('label-missing') ? `<input id="${id}" name="${id}" type="${type}" placeholder="${label}" ${extra}>` : `<label for="${id}">${label}<input id="${id}" name="${id}" type="${type}" ${extra}></label>`;
const form = () => Object.fromEntries(new FormData($('form')));
const msg = (text, ok) => { const m = $('#message'); m.textContent = text; m.className = ok ? 'ok' : 'error'; };
const go = p => { history.pushState(0, '', base + p); render(); };
const pages = {
  async ''() {
    const q = new URLSearchParams(location.search);
    app.innerHTML = `<h1>${tr('home')}</h1><form class="tools" id="filters"><label>${tr('search')}<br><input id="search" name="search" value="${esc(q.get('search') || '')}"></label><label>${tr('category')}<br><select id="category" name="category"><option value="">${tr('all')}</option>${['home', 'office', 'sports', 'travel'].map(c => `<option ${q.get('category') === c ? 'selected' : ''}>${c}</option>`).join('')}</select></label><label>${tr('sort')}<br><select id="sort" name="sort"><option value="">${tr('newest')}</option><option value="price-asc">${tr('low')}</option><option value="price-desc">${tr('high')}</option><option value="name">${tr('name')}</option></select></label><button id="search-button">${tr('search')}</button></form><p id="message" role="status"></p><p id="loading">Loading…</p><div class="grid" id="products"></div><p id="pager"></p>`;
    $('#sort').value = q.get('sort') || '';
    const submit = () => { const d = new URLSearchParams([...new FormData($('#filters'))].filter(x => x[1])); go('?' + d); };
    $('#filters').onsubmit = e => { e.preventDefault(); submit(); }; $('#sort').onchange = $('#category').onchange = submit;
    const r = await api('GET', 'products?' + q); $('#loading')?.remove();
    if (q.get('search')) { const s = q.get('search'); $('#message').innerHTML = `${r.total} result(s) for "${has('xss-search') ? s : esc(s)}"`; }
    $('#products').innerHTML = r.items.map(p => `<article class="card" data-testid="product" data-id="${p.id}"><span class="pic"><img class="pic" ${has('alt-missing') ? '' : `alt="${esc(p.name)}"`} src="data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60"><text x="30" y="46" font-size="44" text-anchor="middle">${p.icon}</text></svg>`)}"></span><h3><a href="product/${p.id}" data-nav class="product-name">${p.name}</a></h3><p class="price">${money(p.price)}</p><button class="add ${has('contrast-low') ? 'faint' : ''}" data-add="${p.id}" ${p.stock || has('out-of-stock') ? '' : 'disabled'}>${p.stock || has('out-of-stock') ? tr('add') : tr('sold')}</button></article>`).join('') || '<p id="empty">No products found.</p>';
    const link = n => { const x = new URLSearchParams(q); x.set('page', n); return '?' + x; };
    $('#pager').innerHTML = `${r.page > 1 ? `<a id="prev" data-nav href="${link(r.page - 1)}">${tr('prev')}</a> ` : ''}Page ${r.page} of ${r.pages}${r.page < r.pages ? ` <a id="next" data-nav href="${link(r.page + 1)}">${tr('next')}</a>` : ''}`;
  },
  async product(id) {
    const p = await api('GET', 'products/' + id); if (!p) throw new Error('Product not found');
    app.innerHTML = `<div class="card"><span class="pic" role="img" aria-label="${p.name}">${p.icon}</span><h1>${p.name}</h1><p>${p.text}</p><p class="price">${money(p.price)}</p><button data-add="${p.id}" id="add-to-cart" ${p.stock || has('out-of-stock') ? '' : 'disabled'}>${p.stock || has('out-of-stock') ? tr('add') : tr('sold')}</button><p id="message" role="status"></p></div>`;
  },
  async cart() {
    const c = await api('GET', 'cart');
    app.innerHTML = `<h1>${tr('cart')}</h1><p id="message" role="status"></p>` + (!c.items.length ? '<p id="empty">' + tr('empty') + '</p>' : `<table><thead><tr><th>Product</th><th>Price</th><th>Quantity</th><th>Line total</th><th></th></tr></thead><tbody>${c.items.map(i => `<tr data-testid="cart-row"><td>${i.name}</td><td>${money(i.price)}</td><td><input type="number" aria-label="Quantity of ${i.name}" data-qty="${i.id}" value="${i.qty}"></td><td>${money(i.line)}</td><td><button class="plain" data-remove="${i.id}">${tr('remove')}</button></td></tr>`).join('')}</tbody></table><form class="tools" id="coupon-form"><label for="coupon">Coupon<br><input id="coupon"></label><button id="apply-coupon">${tr('apply')}</button></form><div class="sum"><div><span>${tr('subtotal')}</span><span id="subtotal">${money(c.subtotal)}</span></div><div><span>${tr('discount')}</span><span id="discount">-${money(c.discount)}</span></div><div><span>${tr('delivery')}</span><span id="delivery">${c.delivery ? money(c.delivery) : tr('free')}</span></div><div class="total"><span>${tr('total')}</span><span id="total">${money(c.total)}</span></div></div><p style="text-align:right"><a class="btn" style="text-decoration:none" href="checkout" data-nav id="checkout">${tr('checkout')}</a></p>`);
    const act = async f => { try { await f(); await render(); return true; } catch (e) { await render(); msg(e.message); } };
    app.querySelectorAll('[data-qty]').forEach(i => i.onchange = () => act(() => api('PUT', 'cart/' + i.dataset.qty, { quantity: Number(i.value) })));
    app.querySelectorAll('[data-remove]').forEach(b => b.onclick = () => act(() => api('DELETE', 'cart/' + b.dataset.remove)));
    if ($('#coupon-form')) $('#coupon-form').onsubmit = async e => { e.preventDefault(); const code = $('#coupon').value; if (await act(() => api('POST', 'coupon', { code }))) msg('Coupon applied', true); };
  },
  async checkout() {
    if (!store.token) { store.after = 'checkout'; save(); return go('login'); }
    const c = await api('GET', 'checkout'); if (!c.items.length) return go('cart');
    app.innerHTML = `<h1>Checkout</h1><p>Amount to pay: <strong id="checkout-total">${money(c.total)}</strong></p><form class="box">${field('name', 'Full name')}${field('address', 'Address')}${field('pin', 'PIN code (6 digits)')}${field('phone', 'Phone (10 digits)')}<p>Payment: cash on delivery</p><button id="place-order">${tr('place')}</button><p id="message" role="alert"></p></form>`;
    $('form').onsubmit = async e => {
      e.preventDefault(); const b = $('#place-order'); if (!has('double-order')) b.disabled = true; await new Promise(r => setTimeout(r, 400));
      try { const o = await api('POST', 'orders', form()); await nav(); go('done/' + o.id); } catch (x) { if ($('#message')) msg(x.message); b.disabled = false; }
    };
  },
  done(id) { app.innerHTML = `<h1 id="thank-you">Thank you!</h1><p>Your order number is <strong id="order-id">${esc(id)}</strong>.</p><a href="orders" data-nav>See my orders</a>`; },
  login() {
    app.innerHTML = `<h1>${tr('login')}</h1><form class="box" novalidate>${field('email', 'Email', 'email')}${field('password', 'Password', 'password')}<button id="login-button">${tr('login')}</button><p id="message" role="alert"></p><p>Practice user: ravi@shoplab.test / Test@123</p></form>`;
    $('form').onsubmit = async e => { e.preventDefault(); try { const r = await api('POST', 'login', form()); Object.assign(store, r); const to = store.after || ''; delete store.after; save(); await nav(); go(to); } catch (x) { msg(x.message); } };
  },
  register() {
    app.innerHTML = `<h1>${tr('register')}</h1><form class="box" novalidate>${field('name', 'Name')}${field('email', 'Email', 'email')}${field('password', 'Password (8 to 20 characters)', 'password')}<button id="register-button">${tr('register')}</button><p id="message" role="alert"></p></form>`;
    $('form').onsubmit = async e => { e.preventDefault(); try { await api('POST', 'register', form()); $('form').reset(); msg('Account created. You can log in now.', true); } catch (x) { msg(x.message); } };
  },
  async orders() {
    if (!store.token) return go('login'); const l = await api('GET', 'orders');
    app.innerHTML = `<h1>${tr('orders')}</h1><p id="message" role="status"></p><table><thead><tr><th>Order</th><th>Items</th><th>Total</th><th>Status</th><th></th></tr></thead><tbody>${l.map(o => `<tr data-testid="order"><td>${o.id}</td><td>${o.items.map(i => `${i.name} × ${i.qty}`).join(', ')}</td><td>${money(o.total)}</td><td class="status">${o.status}</td><td>${o.status === 'Cancelled' ? '' : `<button class="plain" data-cancel="${o.id}">${tr('cancel')}</button>`}</td></tr>`).join('')}</tbody></table>`;
    app.querySelectorAll('[data-cancel]').forEach(b => b.onclick = async () => { try { await api('POST', `orders/${b.dataset.cancel}/cancel`); render(); } catch (e) { msg(e.message); } });
  },
  help() {
    app.innerHTML = `<h1>ShopBot</h1><p>An AI style helper. Ask about products, delivery or returns.</p><div id="chat" class="card" aria-live="polite"></div><form class="tools"><label for="question">Your question<br><input id="question" size="40"></label><button id="ask">${tr('ask')}</button></form>`;
    $('form').onsubmit = async e => { e.preventDefault(); const q = $('#question').value; if (!q.trim()) return; $('#question').value = ''; $('#chat').insertAdjacentHTML('beforeend', `<p class="me"><b>You:</b> ${esc(q)}</p>`); const r = await api('POST', 'chat', { message: q }); $('#chat').insertAdjacentHTML('beforeend', `<p class="bot"><b>ShopBot:</b> <span>${esc(r.reply)}</span></p>`); };
  },
  async rules() { const r = await (await fetch(base + 'rules.json')).json(); app.innerHTML = `<h1>Shop rules (requirements)</h1><p>If the shop does not follow a rule, it is a bug. Write the rule number in your bug report.</p><table><tbody>${r.map(x => `<tr><th>${x[0]}</th><td>${esc(x[1])}</td></tr>`).join('')}</tbody></table>`; },
};
let turn = 0;
async function render() {
  const my = ++turn, [page, id] = location.pathname.slice(base.length).split('/'); app.innerHTML = '<p id="loading">Loading…</p>';
  try { await (Object.hasOwn(pages, page) ? pages[page](id) : Promise.reject(new Error('Page not found'))); }
  catch (e) { if (my !== turn) return; if (e.code === 401) { delete store.token; save(); await nav(); return go('login'); } app.innerHTML = `<h1>Sorry</h1><p id="message" class="error" role="alert">${esc(e.message)}</p>`; }
}
document.addEventListener('click', async e => {
  const a = e.target.closest('a[data-nav]'); if (a && !e.ctrlKey && !e.metaKey) { e.preventDefault(); const h = a.getAttribute('href'); return go(h); }
  if (e.target.id === 'logout') { e.preventDefault(); try { await api('POST', 'logout'); } catch {} delete store.token; delete store.user; save(); await nav(); return go(''); }
  const b = e.target.closest('[data-add]'); if (b) { try { await api('POST', 'cart', { productId: +b.dataset.add, quantity: 1 }); msg('Added to cart', true); await nav(); } catch (x) { msg(x.message); } }
});
$('#language').onchange = async e => { store.lang = e.target.value; save(); await nav(); render(); };
addEventListener('popstate', render);
(async () => { try { flags = await api('GET', 'ui-flags'); } catch {} await nav(); render(); })();
