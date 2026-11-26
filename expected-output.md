# Expected output — Playwright login test

## Result

```
Running 1 test using 1 worker

  ✓  1 [chromium] › tests/login.spec.js:8:1 › login with valid credentials shows the success message (490ms)

  1 passed (1.7s)
```

**1 test, 3 assertions, 0 failures.** The test checks: the URL is `/secure`, the page shows "You logged into a secure area!", and the Logout button is visible.

## How it was verified (25-nov-2026, honest note)

The test file ran **unmodified** against a local replica of the login flow (see below), and passed. The live site itself was verified reachable and its real pages were fetched: `GET /login` returns the form with `#username`, `#password` and `button[type="submit"]`; `POST /authenticate` with `tomsmith` / `SuperSecretPassword!` returns 200 at `/secure`, whose HTML contains `<div data-alert id='flash' class='flash success'>You logged into a secure area!</div>` and `<a href="/logout">`.

**Why a replica and not the live site:** in this sandbox VM, Chromium cannot reach the internet — the egress proxy answers its `CONNECT` with `HTTP/1.1 403 Forbidden {"detail":"The proxy did not authorize this connection.","error":"policy_denied"}` (confirmed in Playwright's net log). The same proxy allows curl, Python and Node, so this is a sandbox policy on browser traffic, not a problem with the test or the site. The replica served the **real HTML fetched from the live site** and implemented the same flow (valid credentials → 302 to `/secure` with the success flash; wrong password → error flash "Your password is invalid!", also verified). Localhost is outside the proxy, so Chromium could reach the replica directly.

**Still pending:** one run of `npx playwright test` (no extra config) on a machine without this sandbox restriction — e.g. a normal laptop — to confirm the same green result against the live site. Nothing in the test file needs to change for that run.
