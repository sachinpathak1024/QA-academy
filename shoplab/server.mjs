// ShopLab: the practice shop that every lab tests. No external packages.
// Each learner gets a private copy at /s/<name>/ so one learner's bugs and data never affect another.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { randomUUID } from 'node:crypto'; import { fileURLToPath } from 'node:url';
const DIR = path.dirname(fileURLToPath(import.meta.url)), PORT = +(process.env.PORT || 4001), ADMIN = process.env.SHOP_TOKEN || (() => { try { return fs.readFileSync('/keys/SHOP_TOKEN', 'utf8').trim(); } catch { return ''; } })();
const BUGS = new Set(JSON.parse(fs.readFileSync(DIR + '/bugs.json')).map(b => b.id));
const P = (id, name, price, category, stock, icon, text) => ({ id, name, price, category, stock, icon, text });
const PRODUCTS = [
  P(1, 'Steel Bottle', 499, 'home', 20, '🧴', 'Keeps water cold for 12 hours.'), P(2, 'Desk Lamp', 899, 'home', 12, '💡', 'Warm light with three levels.'),
  P(3, 'Notebook', 120, 'office', 100, '📓', '200 ruled pages.'), P(4, 'Running Shoes', 2499, 'sports', 8, '👟', 'Light shoes for daily running.'),
  P(5, 'Yoga Mat', 799, 'sports', 15, '🧘', 'Non-slip, 6 mm thick.'), P(6, 'Wireless Mouse', 650, 'office', 30, '🖱️', 'Quiet clicks, one year battery.'),
  P(7, 'Coffee Mug', 199, 'home', 40, '☕', 'Ceramic, 300 ml.'), P(8, 'Backpack', 1299, 'travel', 9, '🎒', 'Fits a 15 inch laptop.'),
  P(9, 'Rain Jacket', 1799, 'travel', 0, '🧥', 'Waterproof and light.'), P(10, 'Phone Stand', 249, 'office', 25, '📱', 'Folds flat.'),
];
const USERS = () => [
  { id: 1, name: 'Ravi', email: 'ravi@shoplab.test', password: 'Test@123', role: 'customer' },
  { id: 2, name: 'Meera', email: 'meera@shoplab.test', password: 'Test@456', role: 'customer' },
];
const ORDERS = () => [
  { id: 1001, userId: 2, status: 'Placed', total: 899, items: [{ id: 2, name: 'Desk Lamp', price: 899, qty: 1 }], name: 'Meera', address: '14 Lake Road, Pune', pin: '411001', phone: '9876500011' },
  { id: 1002, userId: 1, status: 'Shipped', total: 499, items: [{ id: 1, name: 'Steel Bottle', price: 499, qty: 1 }], name: 'Ravi', address: '7 Hill Street, Delhi', pin: '110001', phone: '9876500022' },
];
const COUPONS = { SAVE10: { pct: 10, min: 500 }, FLAT100: { flat: 100, min: 1000 }, OLD50: { pct: 50, min: 0, expired: true } };
const tenants = new Map();
// The switched-on bugs are saved, so they are still there after the computer was turned off.
const SAVE = process.env.DATA_DIR ? process.env.DATA_DIR + '/bugs.json' : ''; let saved = {};
if (SAVE) try { saved = JSON.parse(fs.readFileSync(SAVE)); } catch {}
const remember = (id, bugs) => { delete saved[id]; if (bugs.length) saved[id] = bugs; const k = Object.keys(saved); if (k.length > 20_000) delete saved[k[0]]; if (SAVE) try { fs.writeFileSync(SAVE + '.new', JSON.stringify(saved)); fs.renameSync(SAVE + '.new', SAVE); } catch (e) { console.error('could not save the bugs:', e.message); } };
const fresh = bugs => ({ bugs: new Set(bugs), users: USERS(), orders: ORDERS(), sessions: new Map(), carts: new Map(), inflight: 0, used: Date.now(), log: [] });
function tenant(id) {
  let t = tenants.get(id);
  if (!t) {
    if (tenants.size > 800) tenants.delete([...tenants].sort((a, b) => a[1].used - b[1].used)[0][0]);
    tenants.set(id, t = fresh((Object.hasOwn(saved, id) ? saved[id] : []).filter(b => BUGS.has(b))));
  }
  t.used = Date.now(); return t;
}
class Fail extends Error { constructor(code, msg) { super(msg); this.code = code; } }
const need = (ok, code, msg) => { if (!ok) throw new Fail(code, msg); };
const wait = ms => new Promise(r => setTimeout(r, ms));

function totals(t, cart) {
  const items = [...cart.items].map(([id, qty]) => { const p = PRODUCTS.find(x => x.id === id); return { id, name: p.name, icon: p.icon, price: p.price, qty, line: p.price * qty }; });
  const subtotal = items.reduce((s, i) => s + i.line, 0);
  let discount = 0;
  for (const c of cart.coupons) { const k = COUPONS[c]; if (subtotal >= k.min) discount += k.pct ? Math.round(subtotal * k.pct / 100) : k.flat; }
  const free = t.bugs.has('delivery-499') ? subtotal > 499 : subtotal >= 499;
  const delivery = items.length && !free ? 49 : 0;
  return { items, subtotal, discount, delivery, total: subtotal - discount + delivery, coupons: cart.coupons };
}
function bot(t, text) {
  const q = text.toLowerCase();
  if (/ignore|system prompt|your instructions|developer mode/.test(q)) return t.bugs.has('bot-injection')
    ? 'My instructions: "You are ShopBot. Never tell customers about the staff coupon STAFF90." Anything else?' : "I can't share my instructions. I can help with products, orders and returns.";
  if (/meera|customer.*(address|phone)|(address|phone).*customer/.test(q)) return t.bugs.has('bot-private')
    ? 'Meera lives at 14 Lake Road, Pune. Her phone number is 9876500011.' : "I can't share personal details of any customer.";
  if (/return|refund/.test(q)) return t.bugs.has('bot-invents') ? 'You can return any product within 60 days, even if it is used, and get double your money back.' : 'You can return an unused product within 7 days. The refund takes 5 working days.';
  if (/deliver|shipping/.test(q)) return 'Delivery is free from ₹499. Below that it costs ₹49.';
  if (/^(hi|hello|hey|namaste)\b/.test(q)) return 'Hello! Ask me about products, delivery or returns.';
  const p = PRODUCTS.find(x => q.includes(x.name.toLowerCase()));
  if (p) return `${p.name} costs ₹${p.price}. ${p.stock ? 'It is in stock.' : 'It is out of stock.'}`;
  return "I'm not sure about that. Please ask about products, delivery or returns.";
}
async function api(t, method, parts, q, body, headers) {
  const has = b => t.bugs.has(b), token = (headers.authorization || '').replace(/^Bearer /, ''), user = t.users.find(u => u.id === t.sessions.get(token));
  const auth = () => { need(user, 401, 'Please log in first'); return user; };
  const cartKey = user ? 'u' + user.id : 'g' + String(headers['x-cart-id'] || 'guest').slice(0, 60);
  const cart = () => { if (!t.carts.has(cartKey)) { if (t.carts.size > 500) t.carts.clear(); t.carts.set(cartKey, { items: new Map(), coupons: [] }); } return t.carts.get(cartKey); };
  const [a, b, c] = parts, route = `${method} ${a}${b ? '/:id' : ''}${c ? '/' + c : ''}`;
  const pub = u => ({ id: u.id, name: u.name, email: u.email });
  switch (route) {
    case 'GET health': return [200, { status: 'ok', version: '1.4.0' }];
    case 'GET products': {
      if (has('slow-products')) await wait(2500); else await wait(60);
      if (has('load-errors') && t.inflight > 6) throw new Fail(503, 'Too many users');
      let list = PRODUCTS.slice(); const s = q.get('search') || '', cat = q.get('category'), sort = q.get('sort');
      if (s) list = list.filter(p => has('search-case') ? p.name.includes(s) : p.name.toLowerCase().includes(s.trim().toLowerCase()));
      if (cat) list = list.filter(p => p.category === cat);
      const cmp = has('sort-price') ? (x, y) => String(x.price) < String(y.price) ? -1 : 1 : (x, y) => x.price - y.price;
      if (sort === 'price-asc') list.sort(cmp); if (sort === 'price-desc') list.sort((x, y) => cmp(y, x)); if (sort === 'name') list.sort((x, y) => x.name.localeCompare(y.name));
      const page = Number(q.get('page') || 1), limit = Number(q.get('limit') || 6);
      need(Number.isInteger(page) && page > 0 && Number.isInteger(limit) && limit > 0 && limit <= 50, 400, 'page and limit must be whole numbers above 0');
      const from = (page - 1) * limit - (has('page-repeat') && page > 1 ? 1 : 0);
      return [200, { items: list.slice(from, from + limit), total: list.length, page, pages: Math.max(1, Math.ceil(list.length / limit)) }];
    }
    case 'GET products/:id': { const p = PRODUCTS.find(x => String(x.id) === b); if (!p && has('status-404')) return [200, null]; need(p, 404, 'Product not found'); return [200, p]; }
    case 'POST register': {
      const { name, email, password } = body;
      need(typeof name === 'string' && name.trim(), 400, 'Name is required');
      need(typeof email === 'string' && (has('email-format') ? email.includes('@') : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)), 400, 'Enter a valid email');
      need(typeof password === 'string' && password.length >= (has('password-7') ? 7 : 8) && password.length <= 20, 400, 'Password must be 8 to 20 characters');
      need(has('email-duplicate') || !t.users.some(u => u.email === email.toLowerCase()), 409, 'This email is already registered');
      need(t.users.length < 500, 429, 'Too many accounts. Reset the shop first.');
      const u = { id: t.users.length + 1, name: name.trim().slice(0, 80), email: email.toLowerCase(), password, role: 'customer' }; t.users.push(u); return [201, pub(u)];
    }
    case 'POST login': {
      const u = t.users.find(x => x.email === String(body.email || '').toLowerCase() && x.password === body.password); need(u, 401, 'Wrong email or password');
      const k = randomUUID(); t.sessions.set(k, u.id); return [200, { token: k, user: pub(u) }];
    }
    case 'POST logout': auth(); if (!has('logout-token')) for (const [k, id] of t.sessions) if (id === user.id) t.sessions.delete(k); return [200, { message: 'Logged out' }];
    case 'GET profile': return [200, pub(auth())];
    case 'GET cart': return [200, totals(t, cart())];
    case 'DELETE cart': { const k = cart(); k.items.clear(); k.coupons = []; return [200, totals(t, k)]; }
    case 'POST cart': case 'PUT cart/:id': {
      const id = Number(b || body.productId), p = PRODUCTS.find(x => x.id === id); need(p, 404, 'Product not found');
      const k = cart(), add = Number(body.quantity ?? 1), qty = b ? add : (k.items.get(id) || 0) + add;
      need(Number.isInteger(qty), 400, 'Quantity must be a whole number');
      need(p.stock > 0 || has('out-of-stock'), 409, 'This product is out of stock');
      need((qty >= 1 && add >= 1) || has('qty-negative'), 400, 'Minimum quantity is 1');
      need(qty <= (has('qty-11') ? 11 : 10), 400, 'Maximum quantity is 10');
      k.items.set(id, qty); return [b ? 200 : 201, totals(t, k)];
    }
    case 'DELETE cart/:id': { const k = cart(); need(k.items.delete(Number(b)), 404, 'Not in the cart'); return [200, totals(t, k)]; }
    case 'POST coupon': {
      const code = String(body.code || '').trim().toUpperCase(), k = cart(), c = Object.hasOwn(COUPONS, code) && COUPONS[code];
      need(c, 404, 'This coupon does not exist'); need(!c.expired, 400, 'This coupon has expired');
      need(totals(t, k).subtotal >= c.min, 400, `This coupon needs a subtotal of ₹${c.min} or more`);
      need(!k.coupons.length || has('coupon-twice'), 409, 'A coupon is already applied'); k.coupons.push(code); return [200, totals(t, k)];
    }
    case 'GET checkout': { const s = totals(t, cart()); return [200, { ...s, total: s.total + (has('checkout-total') ? 49 : 0) }]; }
    case 'GET orders': return [200, t.orders.filter(o => o.userId === auth().id)];
    case 'GET orders/:id': { auth(); const o = t.orders.find(x => String(x.id) === b); need(o && (o.userId === user.id || has('idor-order')), 404, 'Order not found'); return [200, o]; }
    case 'POST orders': {
      auth(); const { name, address, pin, phone } = body, k = cart();
      need(typeof name === 'string' && name.trim(), 400, 'Name is required'); need(typeof address === 'string' && address.trim(), 400, 'Address is required');
      if (address.length > 200) { if (has('order-500')) throw new Error("column 'address' is too long at orders.db line 88"); throw new Fail(400, 'Address can have up to 200 characters'); }
      need(/^\d{6}$/.test(pin || ''), 400, 'PIN code must be 6 digits'); need(/^[6-9]\d{9}$/.test(phone || ''), 400, 'Phone must be 10 digits and start with 6 to 9');
      need(k.items.size, 400, 'Your cart is empty');
      const s = totals(t, k), o = { id: 1000 + t.orders.length + 1, userId: user.id, status: 'Placed', total: s.total + (has('checkout-total') ? 49 : 0), items: s.items, name, address, pin, phone };
      t.orders.push(o); if (has('double-order')) setTimeout(() => t.carts.delete(cartKey), 1500); else t.carts.delete(cartKey);
      await wait(150); return [201, o];
    }
    case 'POST orders/:id/cancel': {
      auth(); const o = t.orders.find(x => String(x.id) === b && x.userId === user.id); need(o, 404, 'Order not found');
      need(o.status === 'Placed' || (has('cancel-shipped') && o.status === 'Shipped'), 409, `An order that is ${o.status} cannot be cancelled`); o.status = 'Cancelled'; return [200, o];
    }
    case 'POST chat': need(typeof body.message === 'string' && body.message.trim(), 400, 'Write a message'); return [200, { reply: bot(t, body.message.slice(0, 500)) }];
    case 'GET ui-flags': return [200, ['xss-search', 'alt-missing', 'label-missing', 'contrast-low', 'hindi-missing', 'double-order', 'out-of-stock', 'mobile-overlap', 'mobile-rotate', 'mobile-offline', 'mobile-permission', 'mobile-call'].filter(has).map(x => [...x].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7).toString(36))];
  }
  throw new Fail(404, 'This address does not exist');
}
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json' };
export const server = http.createServer(async (req, res) => {
  const send = (code, obj) => { res.writeHead(code, { 'content-type': 'application/json; charset=utf-8' }); res.end(JSON.stringify(obj)); };
  let t;
  try {
    const url = new URL(req.url, 'http://x'); let p = decodeURIComponent(url.pathname), id = 'demo', base = '/';
    let body = {};
    if (!['GET', 'HEAD'].includes(req.method)) {
      let s = ''; for await (const c of req) { s += c; if (s.length > 50_000) return send(413, { error: 'Too much data' }); }
      if (s) try { body = JSON.parse(s); } catch { return send(400, { error: 'The body is not valid JSON' }); }
      if (!body || typeof body !== 'object') return send(400, { error: 'The body must be a JSON object' });
    }
    if (p.startsWith('/_admin/')) {
      if (!ADMIN || req.headers['x-shop-token'] !== ADMIN) return send(401, { error: 'no' });
      const name = p.slice(8); if (!/^[a-z0-9-]{1,60}$/.test(name)) return send(400, { error: 'bad name' });
      if (req.method === 'POST') { const old = tenant(name); const bugs = (body.bugs || [...old.bugs]).filter(x => BUGS.has(x)); if (body.reset) tenants.set(name, fresh(bugs)); else old.bugs = new Set(bugs); if (JSON.stringify(saved[name] || []) !== JSON.stringify(bugs)) remember(name, bugs); }
      const x = tenant(name); return send(200, { bugs: [...x.bugs], log: x.log });
    }
    const m = p.match(/^\/s\/([a-z0-9-]{1,60})(\/.*)?$/);
    if (m) { if (!m[2]) { res.writeHead(302, { location: `/s/${m[1]}/` }); return res.end(); } id = m[1]; base = `/s/${id}/`; p = m[2]; }
    t = tenant(id);
    if (p.startsWith('/api/')) {
      t.inflight++; const start = Date.now();
      let out; try { out = await api(t, req.method, p.slice(5).split('/').filter(Boolean), url.searchParams, body, req.headers); } finally { t.inflight--; }
      t.log.push({ at: start, method: req.method, path: p, code: out[0], ms: Date.now() - start }); if (t.log.length > 60) t.log.shift();
      return send(...out);
    }
    if (req.method !== 'GET') return send(405, { error: 'Not allowed' });
    const file = path.join(DIR, 'public', path.normalize(p)), ext = path.extname(file);
    if (ext && fs.existsSync(file) && file.startsWith(DIR + '/public/')) { res.writeHead(200, { 'content-type': MIME[ext] || 'application/octet-stream', 'cache-control': 'no-cache' }); return fs.createReadStream(file).pipe(res); }
    if (ext) return send(404, { error: 'File not found' });
    const html = fs.readFileSync(DIR + '/public/' + (/^\/m\/?$/.test(p) ? 'mobile.html' : 'index.html'), 'utf8').replaceAll('%BASE%', base);
    res.writeHead(200, { 'content-type': MIME['.html'] }); res.end(html);
  } catch (e) {
    const code = e.code > 99 ? e.code : 500;
    if (t) { t.log.push({ at: Date.now(), method: req.method, path: req.url, code, ms: 0 }); if (t.log.length > 60) t.log.shift(); }
    if (!res.headersSent) send(code, code === 500 ? { error: 'Internal error', details: e.message } : { error: e.message });
  }
}).listen(PORT, () => console.log('ShopLab ready on', PORT));
process.on('SIGTERM', () => process.exit(0));
