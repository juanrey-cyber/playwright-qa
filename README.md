# Playwright QA — Login Test

**EN | ES**

## What this proves / Qué demuestra

**EN:** I can write and run a real browser test with Playwright: open a page, fill a form, submit it, and verify the result — the same stack the target QA roles ask for (JavaScript, Playwright, HTML/CSS, DevTools). 1 test, 3 assertions, green.

**ES:** Puedo escribir y correr un test real de navegador con Playwright: abrir una página, llenar un formulario, enviarlo y verificar el resultado — el mismo stack que piden los avisos QA objetivo (JavaScript, Playwright, HTML/CSS, DevTools). 1 test, 3 verificaciones, en verde.

## What is inside / Contenido

| File | What it is |
|---|---|
| `tests/login.spec.js` | The only test: login with valid credentials, verify the success message |
| `playwright.config.js` | Chromium only, no local web server |
| `package.json` | Playwright as a dev dependency, `npm test` runs the test |
| `expected-output.md` | Real output of the run (verified 25-nov-2026) |
| `guia-de-estudio.md` | Study guide in Spanish: concepts, interview questions, exercises |

## Site under test / Sitio probado

**https://the-internet.herokuapp.com/login** — a free practice site built for learning testing ("The Internet" by Elemental Selenium). The credentials used (`tomsmith` / `SuperSecretPassword!`) are the demo credentials published on that site itself. **No real accounts, no real data, no passwords of any person.** / Las credenciales son las de demo que publica el propio sitio de práctica. Sin cuentas reales, sin datos reales, sin claves de nadie.

## How to run / Cómo correrlo

```bash
npm install
npx playwright install chromium
npx playwright test
```

Expected: **1 test, 3 assertions, 0 failures.** / Esperado: 1 test, 3 verificaciones, 0 fallos.

## What the test does / Qué hace el test

1. Opens `/login`.
2. Fills username `tomsmith` and password `SuperSecretPassword!`.
3. Clicks the login button.
4. Checks: the URL is `/secure`, the page shows "You logged into a secure area!", and the Logout button is visible.

No Page Object Model, no fixtures: one test, direct selectors — the simplest real test, on purpose. It grows to POM and more tests only after 10 tests are green. / Sin Page Object Model ni fixtures: un test, selectores directos — el test real más simple, a propósito.

## Skills covered / Skills que cubre

Playwright · JavaScript (async/await) · locators and assertions · form testing · Chromium · test config · running tests from the terminal.

## Series / Serie

QA portfolio (same author):
- [`sql-practice`](https://github.com/juanrey-cyber/sql-practice) — SQL: JOINs, GROUP BY, CTEs, window functions (SQLite, verified answers)
- [`api-testing-postman`](https://github.com/juanrey-cyber/api-testing-postman) — API testing: 14 requests, 27 assertions, CRUD + error cases
- `python-qa-scripts` — coming next / siguiente

## Honest note / Nota honesta

This is practice built while learning Playwright ("aprender mientras se aplica"): a real test written for a real public practice site, run green against a local replica serving the site's real HTML — this sandbox blocks browser internet access, so one live-site run on an unrestricted machine is still pending (see `expected-output.md`). It does not claim production QA experience. / Esto es práctica construida mientras aprendo Playwright: un test real para un sitio público de práctica, corrido en verde contra una réplica local con el HTML real del sitio — este entorno bloquea el internet del navegador, así que falta una corrida contra el sitio en vivo en una máquina sin esa restricción (ver `expected-output.md`). No afirma experiencia de QA en producción.
