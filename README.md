# Sub-Account Overview — Technical Exercise

A small slice of a Cockpit-style page that visualizes BTP sub-accounts.
Build a list view, fix a bug, and discuss how you'd take it to production.

---

## Stack

- **Server:** Node.js + Express (plain JS, no build step)
- **Client:** Angular (CLI, standalone components, RxJS)
- Mock data is in-memory; no DB.

## Run it

Two terminals:

```bash
# terminal 1
cd server
npm install
npm start
# → http://localhost:4000
```

```bash
# terminal 2
cd client
npm install
npm start
# → http://localhost:4200
```

The Angular dev server proxies `/api/*` to `http://localhost:4000` (see `client/proxy.conf.json`).

---

## API

| Method | Path | Notes |
|---|---|---|
| GET | `/api/subaccounts` | List. Supports `?state=OK\|CREATING\|CANCELED` and `?region=...` |

Each sub-account has: `id`, `displayName`, `region`, `state`, `parentGlobalAccount`, `createdAt`.

---

## Tasks

### Part 1 — Build

In `client/src/app/app.component.*`:

1. Render the sub-accounts as a table or list. Columns: **name, region, state, created**.
2. Add a **state filter** (dropdown: All / OK / CREATING / CANCELED). Wire it to the backend `?state=` query param.
3. Show clear **loading** and **error** states.

You may add libraries, split components, add styling — your call. Treat it like a small PR.


Good luck — and ask questions whenever something is unclear.
