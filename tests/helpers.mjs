// Shared by the tests: a small API client that behaves like one learner.
export const BASE = process.env.BASE_URL || 'http://localhost:4000';
export class Learner {
  constructor(name) { this.name = name; }
  async call(method, path, body) {
    const r = await fetch(BASE + path, { method, headers: { 'content-type': 'application/json', ...(this.cookie ? { cookie: this.cookie } : {}) }, body: body === undefined ? undefined : JSON.stringify(body) });
    const c = r.headers.get('set-cookie'); if (c) this.cookie = c.split(';')[0];
    const j = await r.json().catch(() => null); return { status: r.status, body: j };
  }
  get(p) { return this.call('GET', p); } post(p, b = {}) { return this.call('POST', p, b); }
  static async create(prefix = 'test') { const l = new Learner(prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 5)); const r = await l.post('/api/register', { username: l.name, name: 'Test Learner', password: 'practice-123' }); if (r.status !== 200) throw new Error('register: ' + JSON.stringify(r.body)); return l; }
}
