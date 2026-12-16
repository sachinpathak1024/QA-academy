{"id":"api","title":"API testing","icon":"🔌","group":"base","about":"Test the service behind the screen, first by hand and then with code."}
@@ lesson api-http | HTTP, methods, codes and JSON | must | 25
An **API** lets programs talk to each other. The shop page asks the API for products, and the API answers with data in **JSON**.

A waiter takes your order to the kitchen and brings the food. The waiter is the API.

### A request
- **Method**: `GET` read, `POST` create, `PUT` replace, `PATCH` change a part, `DELETE` remove
- **Address**: `/api/products?search=lamp`
- **Headers**: extra information, for example `Authorization: Bearer <token>`
- **Body**: the data you send

### Status codes
| Code | Meaning |
|---|---|
| 200 / 201 / 204 | OK / created / OK without content |
| 400 | Your data is wrong |
| 401 | Who are you? Log in first. |
| 403 | I know you, but you are not allowed |
| 404 | Not found |
| 409 | Conflict, for example the email is already used |
| 429 | Too many requests |
| 500 / 503 | The server has a problem. Always worth a bug report. |

### What to check
1. Status code.
2. Data and types.
3. Error message.
4. Headers.
5. Time.
6. Is it really saved? Send a GET after the POST.

Open the **API client** page in this app. It works like Postman, with your own shop.
@@ lesson api-cases | Designing API tests | must | 25
For each endpoint ask these questions:

| Group | Example for POST /api/cart |
|---|---|
| Happy path | productId 1, quantity 2 → 201 |
| Required fields | no productId → an error and not 500 |
| Limits | quantity 0, 1, 10, 11 |
| Wrong type | quantity "two", quantity 1.5 |
| Not found | productId 9999 → 404 |
| Rights | `GET /api/orders` without a token → 401 |
| Other user | an order that belongs to Meera → 404 or 403 |
| Repeat | Send the same order twice |

**Idempotent** means that repeating a request gives the same result. GET, PUT and DELETE should be idempotent. POST usually is not, so a double click can create two orders.

**Authentication** asks who you are (401). **Authorization** asks what you may do (403).

A **contract** test checks that the answer has the agreed shape: field names and types. It protects other teams that use the API.
@@ lesson api-code | API tests in Python | must | 30
```python
import os, requests
SHOP = os.environ["SHOP_URL"]

def test_login_gives_a_token():
    r = requests.post(f"{SHOP}/api/login",
                      json={"email": "ravi@shoplab.test", "password": "Test@123"})
    assert r.status_code == 200
    assert r.json()["token"]
```

Run it with `pytest -q`.

- `requests.post(url, json={...})` sends JSON.
- `r.status_code`, `r.json()`, `r.elapsed` give you the answer.
- `assert` checks something. If it is false, the test fails.

### Log in once: a fixture
```python
import pytest

@pytest.fixture
def auth():
    r = requests.post(f"{SHOP}/api/login", json={"email": "ravi@shoplab.test", "password": "Test@123"})
    return {"Authorization": "Bearer " + r.json()["token"]}

def test_profile(auth):
    assert requests.get(f"{SHOP}/api/profile", headers=auth).json()["name"] == "Ravi"
```

In Java many teams use **REST Assured**: `given().body(..).when().post("/api/login").then().statusCode(200)`.
@@ quiz
? You are logged in, but you are not allowed to see a page. Which code fits?
- 401
+ 403
- 500
> 401 = not logged in. 403 = logged in, but not allowed.
? An API returns 500 when a field is empty. Is this a bug?
+ Yes, wrong input should give 400
- No, the user made a mistake
> 500 means that the server did not handle the case.
? Which method normally creates something new?
- GET
+ POST
- DELETE
> And the right answer is 201.
? POST returned 201. What should you check next?
- Nothing
+ Read it back with GET
- Restart the server
> The code can say "created" when nothing was saved.
@@ questions
Q[junior]: What do you check in an API response?
A: The **status code**, the **body** (values and types), the **error message** for wrong data, **headers**, the response **time**, and that the data is really **saved**.
Q[junior]: What is the difference between 401 and 403?
A: **401**: the server does not know **who** I am, so I must **log in**. **403**: it knows me, but I have no **permission**.
Q[junior]: What is the difference between PUT and PATCH?
A: **PUT** replaces the **whole** resource. **PATCH** changes only **some** fields.
Q[mid]: How do you test an API without documentation?
A: I watch the **network** tab of the browser, ask the developer for an **OpenAPI** file, try the endpoints in **Postman**, write down what I learn, and agree on it with the **team**.
Q[mid]: What does idempotent mean?
A: Repeating the same request gives the **same result**. **GET**, **PUT** and **DELETE** should be idempotent. **POST** is not, so I test **double** sending for orders and payments.
Q[mid]: How do you handle login in automated API tests?
A: A **fixture** or setup step gets a **token** once and gives it to the tests. User names and passwords come from **environment variables** or the CI secret store, never from the **code**.
Q[mid,scenario]: The API test passes, but the screen shows wrong data. What do you do?
A: I open the **network** tab and compare the API **answer** with the screen. If the answer is right, the bug is in the **front end** (or an old **cache**). If it is wrong for this user, my test uses different **data**. I add the request and answer to the **bug report**.
Q[senior]: What is contract testing?
A: The **consumer** and the **provider** of an API agree on the **shape** of requests and answers. Each side checks the contract in its own **pipeline**, for example with **Pact**. It finds breaking changes without a big **end-to-end** environment.
@@ notes
- GET read, POST create, PUT replace, PATCH part, DELETE remove.
- 200, 201, 400 wrong data, **401 who are you**, **403 not allowed**, 404, 409, 500 = bug.
- Check: code, body, types, message, time, **saved?**
- Cases: happy, missing, limits, wrong type, not found, no login, **other user**, repeat.
- Python: `requests` + `pytest`. Java: REST Assured. By hand: Postman.
- Tokens from a fixture. Passwords from environment variables.
