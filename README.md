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

### Part 2 — Debug

The state filter "doesn't work" — selecting `CREATING` still returns everything.
Find the bug and fix it. It may be on either side of the wire.

### Part 3 — Discussion (no code)

Be ready to talk about:

1. The list grows to 50,000 sub-accounts. What changes in client and server?
2. A customer reports the page is blank in production. Walk us through how you'd investigate.
3. How would you structure the code review for this change?

---

## Ground rules

- **No AI assistants** for this exercise (no Copilot, Cursor, Claude, ChatGPT, or MCP-driven agents). Editor autocomplete and language-server features are fine.
- Documentation, MDN, the Angular docs, and Stack Overflow are all fair game.
- Think out loud — we're more interested in how you reason than in finishing every checkbox.

## What we're looking for

- Working code over polished code; clear is better than clever.
- Reasonable types on the API contract.
- Both sides considered when debugging — not only the frontend.
- Production mindset: loading, errors, observability.

Good luck — and ask questions whenever something is unclear.
