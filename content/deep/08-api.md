{"module":"api"}
@@ deep api-http
### One click, one conversation
You press "Add to cart". In the browser tools (F12, tab **Network**) you see this:

```
POST /api/cart HTTP/1.1
Host: shop.test
Content-Type: application/json
X-Cart-Id: 8f31

{"productId": 3, "quantity": 1}
```
and the answer:
```
HTTP/1.1 201 Created
Content-Type: application/json

{"items":[{"id":3,"name":"Notebook","qty":1,"line":120}],"subtotal":120,"delivery":49,"total":169}
```
A request has a **method**, an **address**, **headers** and often a **body**. An answer has a **status**, **headers** and a **body**. That is all. Each API in the world that uses HTTP looks like this.

### Remember the codes by their first digit
- **2xx**: it worked
- **3xx**: go somewhere else (301 moved, 304 not changed, use your copy)
- **4xx**: **you** made a mistake
- **5xx**: **the server** made a mistake

So the same wrong input must never give a 500. If you send the quantity "two" and get a 500, the server did not check its input. That is a bug, even if "nobody would do this".

### 401 or 403, 400 or 422, 404 or 403?
Teams choose differently. 400 and 422 both mean wrong data. For the order of another customer some teams answer 403 ("not allowed") and others 404 ("not found", so you don't even learn that it exists). Both are right, if the team does it the same way everywhere. Your job is to check the **agreement**.

### JSON in one minute
Text in double quotes, numbers without quotes, `true`, `false`, `null`, lists in `[ ]`, objects in `{ }`. A comma too many at the end makes it invalid. `"499"` is text, and `499` is a number: a frequent bug between two teams.

### Path, query and body
`/api/products/3` is a **path** parameter: exactly this one. `/api/products?sort=name&page=2` are **query** parameters: filter and order. The **body** has the data that you send. Never put a password in the address, because addresses are saved in logs.
@@ yaad api-http
- API = **waiter**: tumhara order kitchen tak, khana wapas.
- **2xx** = ho gaya, **4xx** = **tumhari** galti, **5xx** = **server** ki galti.
- 401 = **kaun ho tum?** (login karo). 403 = pehchan liya, par **allowed nahi**.
- GET padhna, POST banana, PUT poora badalna, PATCH thoda badalna, DELETE hatana.
- Galat input par **500 aaye to woh bug hai**, 400 aana chahiye.
- `"499"` text hai, `499` number hai.
@@ deep api-cases
### A complete test design for one endpoint
`POST /api/register` with name, email, password.

| # | Input | Expected |
|---|---|---|
| 1 | All right | 201, the answer has an id and **no password** |
| 2 | No email | 400, message about the email |
| 3 | Email `ravi@` | 400 |
| 4 | Email that is already used | 409 |
| 5 | The same email with capital letters | 409 |
| 6 | Password with 7 characters | 400 |
| 7 | Password with 8 characters | 201 |
| 8 | Password with 20 characters | 201 |
| 9 | Password with 21 characters | 400 |
| 10 | Name with only spaces | 400 |
| 11 | Extra field `"role": "admin"` | 201, but the user is **not** an admin |
| 12 | Body is not JSON | 400, not 500 |
| 13 | `GET` instead of `POST` | 404 or 405 |
| 14 | Name `<b>x</b>` | Saved as text, shown as text |
| 15 | Twice at the same moment | Exactly one account |

Number 1 checks something that is *not* there. Number 11 is called **mass assignment**: the server takes fields that it should ignore. Number 15 finds missing rules in the database.

### The pattern behind it
For each field: right, missing, empty, wrong type, limits, strange letters. For the whole request: rights, repeat, wrong method, broken body. With this pattern you can write 15 good cases for any endpoint in ten minutes.

### Idempotent, with an example
You pay, the network is lost, and the app sends the request again. If POST is not protected, the customer pays twice. Good APIs use an **idempotency key**: a unique number in the header. The server sees the same number and returns the first answer again. Ask the developers if the payment has one. Then test it: send the same request twice with the same key, and expect one payment.

### Pagination and lists
Check page 1, the last page, a page after the last one, page 0, limit 0 and limit 1000. Is the total right? Is there an element on two pages? Does the order stay the same when two elements have the same price?
@@ yaad api-cases
- Har field ke liye: **sahi, missing, khali, galat type, limit, ajeeb characters**.
- Poori request ke liye: **rights, do baar bhejna, galat method, tooti body**.
- Response mein **password** to nahi aa raha? Extra `"role":"admin"` bhejo to admin to nahi ban gaye?
- **Idempotent** = do baar bhejo, result ek hi. GET, PUT, DELETE haan. POST nahi.
- Payment retry ke liye **idempotency key**.
@@ deep api-code
### From one test to a small framework
**1. One place for the calls.** Like Page Objects, but for an API:
```python
class ShopApi:
    def __init__(self, base, token=None):
        self.base = base
        self.s = requests.Session()
        if token:
            self.s.headers["Authorization"] = f"Bearer {token}"

    def get(self, path, **kw):
        return self.s.get(self.base + path, timeout=10, **kw)

    def add_to_cart(self, product_id, quantity):
        return self.s.post(f"{self.base}/api/cart",
                           json={"productId": product_id, "quantity": quantity}, timeout=10)
```
`requests` waits **for ever** if you give no timeout. In CI this means a job that hangs for six hours. Always write a timeout.

**2. Fixtures that clean up:**
```python
@pytest.fixture
def api(token):
    shop = ShopApi(SHOP, token)
    yield shop
    shop.s.delete(f"{SHOP}/api/cart", timeout=10)
```

**3. Checks that tell the reason:**
```python
r = api.add_to_cart(1, 11)
assert r.status_code == 400, f"got {r.status_code}: {r.text[:200]}"
```
Without the text you see only `assert 201 == 400`, and you must run it again to understand it.

### What to assert, and what not
Check the things that the rule is about. Don't compare the complete answer with a saved file: a new harmless field makes 50 tests red. Check types and important values: `assert isinstance(body["total"], int)`.

### Independent tests
Each test makes its own cart (`X-Cart-Id` with a random number) or its own user. Then they can run in any order and at the same time.

### The same in Java
```java
given().contentType(JSON).body(Map.of("productId", 1, "quantity", 11))
  .when().post("/api/cart")
  .then().statusCode(400).body("error", containsString("10"));
```
@@ yaad api-code
- `requests.post(url, json={...})` → `r.status_code`, `r.json()` → `assert`.
- **timeout hamesha likho**, warna CI ghanton atka rahega.
- Login token ke liye **fixture**. Har test mein dobara login code mat likho.
- `assert r.status_code == 400, r.text` → fail hone par **wajah** turant dikhegi.
- Poora response match mat karo, sirf **rule wali cheez** check karo.

@@ lesson api-auth | Tokens, sessions, JWT and OAuth | should | 30
How does the server know who you are in the next request? HTTP has no memory, so you must show something each time.

### The common ways
| Way | How it looks | Where you meet it |
|---|---|---|
| **Session cookie** | `Cookie: sid=a8f...` | Normal websites |
| **Bearer token** | `Authorization: Bearer eyJ...` | APIs and phone apps |
| **API key** | `X-API-Key: 91c...` | Server to server |
| **Basic** | `Authorization: Basic cmF2aTpwdw==` | Old or internal systems |

Basic is only Base64. Everybody can read it, and it is not encryption. It is safe only over HTTPS.

### JWT: a token that you can read
A JSON Web Token has three parts with dots between them: `header.payload.signature`. The payload contains for example `{"sub": 1, "role": "customer", "exp": 1781250000}`. Everyone can **read** it, but nobody can **change** it, because then the signature is wrong.

Tests for a JWT:
1. Change one letter → 401.
2. Change the role to admin → 401.
3. Use it after the time in `exp` → 401.
4. Use it after logout. With a pure JWT it often still works until `exp`. Ask if this is acceptable.
5. Is there something secret in the payload? It should not be there.

### OAuth 2 in simple words
"Log in with Google." The shop never sees your Google password. Google asks you, "May the shop read your name and email?" You agree, and Google gives the shop a token with exactly these rights (**scopes**). Like a hotel key card: it opens your room, for two days, and not the office.

- **Access token**: short life, for example one hour
- **Refresh token**: long life, gets a new access token
- **Client credentials**: one server talks to another, with no person involved. This is typical for API tests.

### The eight checks for each protected endpoint
No token. Wrong token. Expired token. Token after logout. Token of another user on my data. Normal user on an admin endpoint. Token with fewer rights. Right token.

Seven of them must be refused. Put them in one parametrized test and use it for all endpoints.
@@ yaad api-auth
- HTTP ko kuch **yaad nahi** rehta, isliye har request mein **token** dikhana padta hai.
- **JWT** = header.payload.signature. Sab **padh** sakte hain, **badal** koi nahi sakta. Isliye secret mat rakho andar.
- **OAuth** = "Google se login". Hotel key card: sirf tumhara room, sirf 2 din.
- Access token = chhoti umar. Refresh token = naya access token lane ke liye.
- Test: no token, wrong, expired, logout ke baad, doosre ka data, admin page.

@@ lesson api-postman | Postman: collections, variables and tests | must | 35
**Postman** is the tool that most job descriptions name. (Bruno, Insomnia and Hoppscotch are similar.) The API client in this app uses the same ideas.

### Order your requests
- A **collection** is a folder with requests, for example "ShopLab".
- An **environment** is a set of variables: `baseUrl` is different for QA and staging.
- Write `{{baseUrl}}/api/products` instead of the full address. Then one click changes the environment.

### Tests in Postman are JavaScript
In the tab *Scripts → Post-response*:
```js
pm.test("status is 200", () => {
  pm.response.to.have.status(200);
});
pm.test("6 products on page 1", () => {
  const body = pm.response.json();
  pm.expect(body.items).to.have.lengthOf(6);
  pm.expect(body.items[0]).to.have.property("price");
});
pm.test("fast enough", () => {
  pm.expect(pm.response.responseTime).to.be.below(1000);
});
```

### Use a value from one request in the next
After the login request:
```js
pm.environment.set("token", pm.response.json().token);
```
Then write `Bearer {{token}}` in the Authorization tab of the collection. All requests inherit it. This is the question "How do you chain requests?" in an interview.

### Before the request
In *Pre-request* you prepare data, for example a new email for each run:
```js
pm.environment.set("email", `asha${Date.now()}@mail.test`);
```

### Run many requests
The **Collection Runner** sends all requests in order, also with a CSV file: one run for each row. For the pipeline there is **Newman**:
```
newman run shop.json -e qa.json --reporters cli,junit
```
It returns an exit code, so CI turns red when a test fails.

### When to leave Postman
It is great for exploring and for small suites. With 200 requests it gets difficult: no good review in Git, much copied code. Then write the tests in Python or Java. Say exactly this in an interview.

### Be careful
Collections are shared quickly. Keep passwords in variables of the type *secret*, in their current value only, and never in an exported file.
@@ yaad api-postman
- **Collection** = requests ka folder. **Environment** = variables ka set (QA, staging). `{{baseUrl}}` likho, full URL nahi.
- Test: `pm.test("naam", () => { pm.response.to.have.status(200) })`.
- **Chaining**: login response se `pm.environment.set("token", ...)`, agli request mein `{{token}}`.
- CI mein chalane ke liye **Newman**.
- Chhote suite ke liye Postman, bade ke liye **code** (Python / REST Assured).

@@ lesson api-schema | Schemas, mocks, REST, SOAP and GraphQL | should | 30
### A contract that a computer can check
**OpenAPI** (earlier called Swagger) describes an API in one file: addresses, fields, types, codes. The web page that it creates lets you try each endpoint. Read it before you test, and compare: is the description true? A wrong description is a bug, because other teams build on it.

**JSON Schema** describes the shape of one answer:
```python
from jsonschema import validate

PRODUCT = {
  "type": "object",
  "required": ["id", "name", "price"],
  "properties": {
    "id":    {"type": "integer"},
    "name":  {"type": "string"},
    "price": {"type": "number", "minimum": 0},
  },
}
validate(instance=r.json(), schema=PRODUCT)   # raises an error if the shape is wrong
```
One schema check replaces ten single asserts. But it checks only the **shape**. The price 1 instead of 499 has the right shape. So you still need value checks.

### Consumer-driven contracts
The phone app needs `price` as a number. The API team renames it to `amount`. All API tests are green, and the app breaks. With a contract tool such as **Pact**, the app team writes down what it needs, and the pipeline of the API team checks it at each change.

### Mocks: when the other side is not ready
A mock server answers like the real one, with fixed data. Tools: WireMock, Mockoon, Postman mock servers, or `cy.intercept` in the browser. Use mocks for errors that are hard to create: 503, a delay of 20 seconds, an empty list. The danger: the real API changes, and your mock doesn't. So always keep some tests against the real one.

### Three styles of APIs
| | REST | SOAP | GraphQL |
|---|---|---|---|
| Format | Mostly JSON | XML | JSON |
| Address | One per thing | One per service | One for everything |
| Error | Status code | `<Fault>` in the XML | Often **200 with "errors"** in the body |
| You meet it | Everywhere | Banks, insurance, old systems | Modern apps |

For GraphQL remember the error line: a test that checks only the status code never finds an error. Look at `body.errors`. Also try very deep queries, and ask for fields that you should not see.

### Webhooks
A webhook is an API call in the other direction: the payment company calls *your* server when the money arrived. Test: does it come twice? Too late? With a wrong signature?
@@ yaad api-schema
- **OpenAPI/Swagger** = API ka likhit agreement. Description galat ho to woh bhi bug hai.
- **JSON Schema** sirf **shape** check karta hai (type, required). Value galat ho sakti hai, alag se check karo.
- **Mock** = nakli server, 503 ya slow response test karne ke liye. Par kuch test asli API par bhi rakho.
- **GraphQL** error mein bhi **200** deta hai. `errors` field dekho!
- **Webhook** = ulta API call: woh tumhe bulate hain. Do baar aaye to kya hoga?

@@ quiz
? What must happen when you send the quantity "two" to the cart API?
- 500, because the code can't calculate
+ 400 with a clear message
- 200, and the quantity is 2
> Wrong input is a 4xx. A 500 means that the server did not check it.
? Who can read the payload of a JWT?
- Only the server
- Nobody
+ Everyone who has the token
> It is only encoded. The signature protects it from changes, not from reading.
? How do you use the token of the login request in the next Postman request?
+ Save it with pm.environment.set and write {{token}}
- Copy it by hand each time
- It is not possible
> This is called chaining.
? A GraphQL answer has the status 200. Is everything fine?
- Yes, always
+ Not necessarily, the body can contain "errors"
- Only if the body is empty
> Always check the field "errors".
@@ questions
Q[junior]: How do you chain requests in Postman?
A: After the login I save the **token** with `pm.environment.set("token", ...)`. The next request uses **{{token}}** as a **variable** in the Authorization header.
Q[mid]: What is a JWT, and how do you test it?
A: A token with three parts: **header**, **payload** and **signature**. Everybody can **read** it, but nobody can **change** it. I test an **expired** token, a **changed** one, one after **logout**, and that nothing **secret** is inside.
Q[mid]: What is the difference between REST, SOAP and GraphQL?
A: **REST** has one address for each thing, uses HTTP methods and mostly **JSON**. **SOAP** uses **XML** with strict rules. **GraphQL** has **one** address, the client chooses the fields, and errors often come with the status **200**.
Q[mid]: What is mocking, and what is the risk?
A: A **fake** service answers instead of the real one. I use it for **errors**, slow answers and parts that are **not ready**. The risk: the real service **changes** and the mock does not, so I keep some tests against the **real** one.
Q[mid,scenario]: How do you test an API that creates a payment?
A: Right data, **limits** of the amount, wrong **currency**, missing **rights**, and the same request **twice** with an **idempotency** key. Then a **timeout** in the middle, the **webhook**, and that the **database** has exactly one payment.
@@ why api-1
Name five levels and say why you don't stop at the first. "Status 200 alone means little. I have seen 200 with an error in the body." Then the body: required fields, types, values that follow the rule. Then headers such as `Content-Type`. Then time. Then the effect: a GET after the POST, or a look in the database.

And the negative view: nothing that should not be there, such as password hashes or internal IDs.
Yaad: Status → Body → Headers → Time → Sach mein save hua? + password leak to nahi.
@@ why api-2
Picture a company building. 401: you have no badge, and the guard asks "Who are you?" You can solve it by logging in. 403: you have a badge, but the door of the server room stays closed. Logging in again doesn't help.

(The official name of 401 is "Unauthorized", which is confusing, because it is about *authentication*.)

Test both: the admin page without a login must give 401, and with a normal user 403.
Yaad: 401 = badge nahi hai. 403 = badge hai, par yeh darwaza tumhare liye nahi.
@@ why api-3
Example user: `{"name":"Ravi","phone":"98111"}`. With PUT you send `{"name":"Ravi K"}`, and the phone is gone, because you replace everything. With PATCH you send the same, and only the name changes.

A good test: send PATCH with one field, and check that **all other fields stayed the same**. This check finds real bugs, and many people forget it.
Yaad: PUT = poora form dobara bharo. PATCH = sirf ek field theek karo.
@@ why api-4
Be a detective. Open the app, press F12, tab Network, filter "Fetch/XHR", and click through all functions. You see each address, body and answer. Right click → "Copy as cURL" → import into Postman. In one hour you have a collection.

Then ask for the OpenAPI file, because many frameworks can create it automatically. And write down your findings. Your notes become the documentation that everyone was missing.
Yaad: F12 → Network → Copy as cURL → Postman. Documentation khud bana do, sab khush.
@@ why api-5
Use an example from life: pressing the button of a lift. Press it once or five times, the lift comes once. That is idempotent. Ordering a pizza five times brings five pizzas.

Why does it matter? Networks fail, and apps send requests again. If the payment is not protected, the customer pays twice. Test: the same request twice, quickly. Look at the number of orders. DELETE twice: the second can return 404, but the state is the same: it is gone.
Yaad: Lift ka button = idempotent. Pizza order = nahi. Payment mein idempotency key.
@@ why api-6
Show code thinking: a pytest fixture with `scope="session"` logs in once and gives the token to all tests. One extra test checks the login itself. The password comes from an environment variable, because code is read by many people and stays in Git for ever.

For rights you need several tokens: customer, second customer, admin. Make a fixture for each one.
Yaad: Session fixture = ek baar login, sab test ko token. Password env variable se, code mein nahi.
@@ why api-7
Make the search area smaller. Open the Network tab at this moment. Does the API send the right price? If yes, the problem is in the front end: wrong field, wrong rounding, old cache. If no, why is the API test green? It uses another user, another product, or it only checks the status code.

Both results help: the bug goes to the right person, and your test becomes better.
Yaad: Network tab kholo. API sahi = frontend bug. API galat = mera test kamzor hai.
@@ why api-8
Explain the problem first: "The API team renamed a field. All their tests were green. Our app was broken in production." The contract would have stopped it: the consumer writes down the fields that it needs, and the provider's pipeline checks this at each change. Pact is the best-known tool.

Contract tests do *not* check business rules. They are cheap and fast, and they replace many slow tests with all systems together.
Yaad: Consumer likhta hai mujhe kya chahiye, provider ki pipeline check karti hai. Tool = Pact.
@@ why api-9
Say the three steps with the place: in the login request under *Scripts → Post-response* save the token; in the collection's Authorization tab choose "Bearer Token" with `{{token}}`; all other requests use "Inherit auth from parent".

The same trick works for other values: create an order, save its ID, read it, cancel it. With the Collection Runner this becomes a small end-to-end test of the API.
Yaad: Response se nikalo → environment mein rakho → {{variable}} se use karo.
@@ why api-10
Open jwt.io in your mind: three colored parts. Header: which method signs. Payload: who, which role, until when (`exp`). Signature: proof.

Mention the weak point: a pure JWT can't be called back. After logout it is valid until it expires, unless the server keeps a blocklist. So ask for a short life, for example 15 minutes. This shows real understanding.
Yaad: Padh sab sakte hain, badal koi nahi. Logout ke baad bhi expiry tak chal sakta hai, isliye chhoti expiry.
@@ why api-11
Don't only list features, but say what changes for testing. REST: status codes and methods are part of the test. SOAP: there is a WSDL file that describes everything, and tools such as SoapUI read it. GraphQL: look at `errors`, test deep queries, and test the rights for each *field*, because the client can ask for anything.
Yaad: REST = JSON + status code. SOAP = XML + WSDL. GraphQL = client fields chunta hai, error 200 mein bhi.
@@ why api-12
Good use: the payment provider has no way to create "timeout" on demand, so a mock does it. Another team will be ready in three weeks, and you can already write tests today.

Bad use: everything is mocked, 500 tests are green, and the real systems don't work together. The rule: many tests with mocks for logic and errors, and a few with the real system for the connection.
Yaad: Mock = errors aur slow cases ke liye best. Par kuch test asli service par zaroor.
@@ why api-13
The worst case is "money taken, no order" or "money taken twice". So begin with repeating and interrupting, and not with the happy path. Then amounts: 0, negative, 0.01, the maximum, more than two decimals. Then rights: can I pay for or see the order of somebody else?

For the webhook: it comes twice, it comes late, or it has a wrong signature. After each case the database must show exactly one payment with the right status.
Yaad: Do baar bhejo, beech mein todo, webhook do baar bhejo. Har baar database mein **ek** hi payment.
