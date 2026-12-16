"""A pretend phone that speaks the same language (WebDriver) as a real Appium server.

Your Appium script connects to http://localhost:4723 exactly as it would for a real device.
The app on the phone is a small copy of ShopLab. It is a simulation: a script that passes here
still has to be tried on a real phone. Run with --bug NAME to plant a bug.
"""
import json, re, sys, uuid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

BUGS = {a for i, a in enumerate(sys.argv) if i and sys.argv[i - 1] == "--bug"}
PORT = next((int(a) for i, a in enumerate(sys.argv) if i and sys.argv[i - 1] == "--port"), 4723)
PRODUCTS = [("Steel Bottle", 499), ("Desk Lamp", 899), ("Notebook", 120)]
W = "element-6066-11e4-a52e-4f735466cecf"

class Phone:
    def __init__(self, caps):
        self.ios = str(caps.get("platformName", "")).lower() == "ios"
        self.caps, self.ids = caps, {}
        self.boot()
    def boot(self):
        self.screen, self.fields, self.error, self.cart, self.landscape = "permission", {"email": "", "password": ""}, "", [], False
    def view(self):
        """Everything visible now: (key, kind, text, action)"""
        if self.screen == "permission":
            return [("permission_text", "text", "Allow ShopLab to send you notifications?", None),
                    ("allow_button", "button", "Allow", lambda: self.go("login")),
                    ("deny_button", "button", "Don't allow", lambda: self.go("crash" if "permission-crash" in BUGS else "login"))]
        if self.screen == "crash":
            return [("crash_text", "text", "ShopLab has stopped", None)]
        if self.screen == "login":
            v = [("email", "field", self.fields["email"], None), ("password", "field", self.fields["password"], None),
                 ("login_button", "button", "Log in", self.login)]
            return v + ([("error_message", "text", self.error, None)] if self.error else [])
        if self.screen == "home":
            v = [("welcome", "text", "Welcome to ShopLab", None), ("cart_badge", "text", str(len(self.cart)), None),
                 ("cart_tab", "button", "Cart", lambda: self.go("cart"))]
            for i, (n, p) in enumerate(PRODUCTS):
                v += [(f"product_{i}", "text", n, None), (f"add_{i}", "button", "Add to cart", lambda i=i: self.cart.append(i))]
            return v
        total = sum(PRODUCTS[i][1] for i in self.cart)
        if "cart-total" in BUGS and len(self.cart) > 1: total = PRODUCTS[self.cart[-1]][1]
        return [("cart_title", "text", "Your cart", None), ("cart_total", "text", f"₹{total}", None),
                ("back_button", "button", "Back", lambda: self.go("home"))]
    def go(self, s): self.screen = s
    def login(self):
        ok = self.fields["email"] == "ravi@shoplab.test" and self.fields["password"] == "Test@123"
        if ok or ("login-any" in BUGS and self.fields["email"]): self.error = ""; self.go("home")
        else: self.error = "Wrong email or password"
    def names(self, key, kind, text):
        cls = {"text": ("android.widget.TextView", "XCUIElementTypeStaticText"), "button": ("android.widget.Button", "XCUIElementTypeButton"),
               "field": ("android.widget.EditText", "XCUIElementTypeTextField")}[kind][self.ios]
        return cls, f"com.shoplab:id/{key}"
    def find(self, how, what):
        out = []
        for key, kind, text, _ in self.view():
            cls, rid = self.names(key, kind, text)
            if how == "accessibility id": hit = key == what
            elif how == "id": hit = what in ((key,) if self.ios else (rid, key))
            elif how == "class name": hit = cls == what
            elif how == "-android uiautomator":
                m = re.search(r'\.(text|textContains|resourceId|description)\("(.+?)"\)', what)
                hit = bool(m) and not self.ios and {"text": text == m[2], "textContains": m[2] in text, "resourceId": rid == m[2], "description": key == m[2]}[m[1]]
            elif how == "-ios predicate string":
                m = re.search(r"(name|label)\s*==\s*['\"](.+?)['\"]", what)
                hit = bool(m) and self.ios and m[2] in (key, text)
            elif how == "xpath":
                m = re.search(r"@(text|content-desc|resource-id|name|label)\s*=\s*['\"](.+?)['\"]", what)
                tag = re.match(r"//([\w.*]+)", what)
                hit = bool(m) and m[2] in {"text": (text,), "label": (text,), "content-desc": (key,), "name": (key,), "resource-id": (rid,)}[m[1]] and (not tag or tag[1] in ("*", cls))
            else: hit = False
            if hit: out.append(key)
        return out
    def ref(self, key):
        i = next((k for k, v in self.ids.items() if v == key), None) or uuid.uuid4().hex
        self.ids[i] = key
        return {W: i, "ELEMENT": i}

S = {}
class Err(Exception): pass
class H(BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def reply(self, value, code=200):
        b = json.dumps({"value": value}).encode()
        self.send_response(code); self.send_header("content-type", "application/json"); self.send_header("content-length", str(len(b))); self.end_headers(); self.wfile.write(b)
    def go(self, method):
        n = int(self.headers.get("content-length") or 0)
        body = json.loads(self.rfile.read(n) or "{}") if n else {}
        try: self.reply(self.route(method, self.path.removeprefix("/wd/hub").strip("/").split("/"), body))
        except Err as e: self.reply({"error": e.args[0], "message": e.args[1], "stacktrace": ""}, 404 if e.args[0] != "invalid argument" else 400)
    def do_GET(self): self.go("GET")
    def do_POST(self): self.go("POST")
    def do_DELETE(self): self.go("DELETE")
    def route(self, method, p, b):
        if p == ["status"]: return {"ready": True, "message": "ShopLab phone simulator"}
        if p == ["session"]:
            c = b.get("capabilities", {}); caps = {**c.get("alwaysMatch", {}), **((c.get("firstMatch") or [{}])[0])}
            caps = {k.removeprefix("appium:"): v for k, v in caps.items()}
            want = {"android": "UiAutomator2", "ios": "XCUITest"}.get(str(caps.get("platformName", "")).lower())
            if not want: raise Err("invalid argument", "platformName must be Android or iOS")
            if str(caps.get("automationName", "")).lower() != want.lower(): raise Err("invalid argument", f"For this platform automationName must be {want}")
            sid = uuid.uuid4().hex; S[sid] = Phone(caps)
            return {"sessionId": sid, "capabilities": caps}
        ph = S.get(p[1]) if len(p) > 1 else None
        if not ph: raise Err("invalid session id", "The session has ended. Start a new driver first.")
        rest = p[2:]
        if not rest: S.pop(p[1]); return None
        if rest[0] == "timeouts": return None
        if rest[0] == "orientation":
            if method == "POST": ph.landscape = b.get("orientation") == "LANDSCAPE"
            return "LANDSCAPE" if ph.landscape else "PORTRAIT"
        if rest[0] == "source":
            return "<hierarchy>" + "".join(f'<{ph.names(k, t, x)[0]} name="{k}" content-desc="{k}" text="{x}"/>' for k, t, x, _ in ph.view()) + "</hierarchy>"
        if rest[0] == "back": ph.go("home" if ph.screen == "cart" else ph.screen); return None
        if rest[0] == "execute": return None
        if rest[0] in ("element", "elements") and len(rest) == 1:
            keys = ph.find(b.get("using"), b.get("value"))
            if rest[0] == "elements": return [ph.ref(k) for k in keys]
            if not keys: raise Err("no such element", f"Nothing on the '{ph.screen}' screen matches {b.get('using')} = {b.get('value')}")
            return ph.ref(keys[0])
        if rest[0] == "element":
            key = ph.ids.get(rest[1]); row = next((v for v in ph.view() if v[0] == key), None)
            if not row: raise Err("stale element reference", "This element is no longer on the screen. Find it again.")
            what = rest[2]
            if what == "click":
                if row[3]: row[3]()
                return None
            if what == "value":
                ph.fields[key] = ph.fields.get(key, "") + (b.get("text") or "".join(b.get("value", []))); return None
            if what == "clear": ph.fields[key] = ""; return None
            if what == "text": return row[2]
            if what in ("displayed", "enabled"): return True
            if what == "name": return ph.names(*row[:3])[0]
            if what == "attribute": return {"text": row[2], "label": row[2], "value": row[2], "name": row[0], "content-desc": row[0]}.get(rest[3])
            if what == "rect": return {"x": 0, "y": 0, "width": 300, "height": 48}
        raise Err("unknown command", "The simulator does not support " + "/".join(rest))

if __name__ == "__main__":
    try:
        server = ThreadingHTTPServer(("127.0.0.1", PORT), H)
    except OSError:
        sys.exit(f"Port {PORT} is busy. Another phone-sim is already running. Use that one, or stop it with: pkill -f phone_sim.py")
    print(f"Simulated phone ready on http://localhost:{PORT}", flush=True)
    server.serve_forever()
