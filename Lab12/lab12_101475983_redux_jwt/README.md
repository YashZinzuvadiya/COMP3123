# Lab Exercise 10 - React Redux and JWT

COMP3123 - Full Stack Development I
Yash Zinzuvadiya - 101475983

A small app that demonstrates Redux state management (Redux Toolkit) and
JSON Web Token authentication (React front end, Express back end).

## Run

```bash
npm install
npm start
```

Open http://localhost:5173. The API runs on port 4000.
The demo account is defined at the top of `server/server.js`.

## React Redux

Redux keeps shared application data in one place, so components do not have to
pass it down through props. Data moves in one direction:

UI -> dispatch(action) -> reducer -> new state in the store -> UI re-renders

| Concept | Meaning | Where in this app |
| --- | --- | --- |
| State | The data the app currently holds | `auth` and `counter` |
| Store | The single object that holds the state | `src/store.js` |
| Reducer | Works out the next state from the current state and an action | `counterSlice.js`, `authSlice.js` |
| Action | An object describing what happened, e.g. `{ type: 'counter/incrementBy', payload: 5 }` | created by `createSlice` |
| Dispatch | Sends an action to the store | `useDispatch` in the components |
| Subscribe | Runs a function whenever the store changes | `store.subscribe` in `src/store.js`; `useSelector` subscribes components |

Redux Toolkit lets reducers look like they change the state directly. It uses
Immer underneath, so the real state is still updated immutably.
`createAsyncThunk` handles the API calls and dispatches `pending`, `fulfilled`
and `rejected` actions.

## JSON Web Token (JWT)

A JWT is a signed string with three Base64URL parts: `header.payload.signature`.

- **Header** - the signing algorithm (here HS256)
- **Payload** - claims such as the user id (`sub`), role, issued time (`iat`) and expiry (`exp`)
- **Signature** - made from the header, payload and a secret that only the server knows

The payload is encoded, **not encrypted**. Anyone with the token can read it, so
it must not contain passwords or other secrets. The signature only proves that
the token was issued by the server and has not been changed.

### Flow in this app

1. `POST /api/login` checks the password against a bcrypt hash and returns a token that expires in 15 minutes.
2. Redux stores the token, and the store subscriber copies it to `sessionStorage`.
3. `GET /api/profile` is called with `Authorization: Bearer <token>`.
4. The `requireAuth` middleware verifies the token before the route runs.
5. "Tamper with token" changes the signature, and the server answers `401 invalid signature`.

### Limitations of this demo

The user list is in memory and there are no refresh tokens. A token in
`sessionStorage` can be read by any script on the page, so a production app
would normally use an `HttpOnly` cookie. The server creates a new secret on each
start (unless `JWT_SECRET` is set), so old tokens stop working after a restart.

## Screenshots

![Start](Screenshots/1-start.jpg)
![Logged in](Screenshots/2-logged-in-protected-route.jpg)
![Tampered token](Screenshots/3-tampered-token-rejected.jpg)

## References

- https://redux-toolkit.js.org/
- https://react-redux.js.org/
- https://jwt.io/introduction
