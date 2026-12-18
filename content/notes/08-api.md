@@ note api
# 🛎️ What is an API?
- **API**: a way for two programs to talk. The app asks, the server answers. Like a waiter between you and the kitchen.
- **Request**: method + URL + headers + body (sometimes).
- **Response**: status code + headers + body.
- **JSON**: the usual data format: `{"name": "Asha", "age": 28}`.
- **Endpoint**: one address, for example `/api/orders/42`.
- **Query parameter**: `?page=2`. **Path parameter**: `/orders/42`.
fig: api-http 0
yaad: API = waiter. Request jaati hai, response aati hai.
# 📨 Methods and status codes
- **GET**: read. **POST**: create. **PUT**: replace all. **PATCH**: change a part. **DELETE**: remove.
- **Idempotent**: the same request twice gives the same result. GET, PUT and DELETE are; POST is not.
## Status codes
- **2xx success**: 200 OK, 201 Created, 204 No Content.
- **3xx redirect**: 301 moved for ever, 302 for now, 304 not modified.
- **4xx client error**: 400 bad request, 401 not logged in, 403 not allowed, 404 not found, 409 conflict, 422 data not valid, 429 too many requests.
- **5xx server error**: 500 internal error, 502 bad gateway, 503 not available, 504 gateway timeout.
fig: api-http 1
fig: api-http 2
> 4xx = your request is wrong. 5xx = the server has a problem.
yaad: 401 = pehchaan nahi, 403 = pehchaan hai par ijazat nahi.
# 🧪 What to test in an API
1. **Status code** is right.
2. **Body**: fields exist, right types, right values.
3. **Headers**: content type, cache, security headers.
4. **Time**: under the agreed limit.
5. **Negative cases**: missing field, wrong type, too long, empty, special characters.
6. **Rights**: no token, expired token, data of another user.
7. **Side effects**: is it really saved? Does a second request make a double?
fig: api-cases 0
yaad: Sirf 200 dekhna kaafi nahi. Body, values, rights aur time bhi dekho.
# 🔐 Login and tokens
- **Authentication**: who are you? **Authorization**: what may you do?
- **API key**: one fixed secret for a program.
- **Session**: the server remembers you, the browser keeps a cookie with an ID.
- **JWT**: a signed token: header.payload.signature. Everyone can read the payload, nobody can change it.
- **Access token**: short life. **Refresh token**: gets a new access token.
- **OAuth**: log in with another service, for example Google.
- **Bearer token**: sent as header `Authorization: Bearer <token>`.
fig: api-auth 0
fig: api-auth 1
yaad: JWT ka payload sab padh sakte hain, isliye usme password kabhi nahi.
# 🧰 Tools and styles
- **Postman**: send and save requests. **Collections**, **environments** (`{{baseUrl}}`), **tests** in JavaScript, **chaining**: save a value from one answer for the next request.
- **Newman**: runs Postman collections in CI.
- **Code**: Python `requests`, Java **REST Assured** (given / when / then).
- **REST**: addresses and HTTP methods, mostly JSON. **SOAP**: strict XML with a WSDL contract. **GraphQL**: one address, the client asks for the fields it needs.
- **Schema validation**: check names and types of all fields. **OpenAPI (Swagger)**: the document of a REST API.
- **Mock**: a pretend server. **Contract testing**: both sides agree on the format, and it is checked automatically.
fig: api-postman 0
fig: api-schema 0
yaad: REST = halka, SOAP = niyam wala XML, GraphQL = jitna chahiye utna maango.
