# Guía de estudio — Playwright (test de login)

**Para Modo. En simple, para defenderlo en una entrevista en vivo.**

## Las 4 ideas (en simple)

### 1. Un test de navegador es un robot que usa la web como un usuario
Playwright abre un navegador de verdad (Chromium), entra a una página, escribe en los campos, hace clic y revisa lo que aparece. No mira el código de la app: mira lo que ve el usuario. Eso es un test **E2E** (de punta a punta).

### 2. Todo test tiene 3 pasos: preparar, hacer, verificar
- **Preparar (Arrange):** ir a la página de login.
- **Hacer (Act):** llenar usuario y clave, hacer clic en Login.
- **Verificar (Assert):** la URL es `/secure`, aparece "You logged into a secure area!" y se ve el botón Logout.
- Si uno de los 3 checks falla, el test falla. Así se sabe exactamente qué se rompió.

### 3. `async/await` es esperar tu turno
El navegador tarda en cargar y en responder. En JavaScript eso se escribe con `await`: "espera a que esto termine antes de seguir". Sin `await`, el test intentaría verificar antes de que la página cargue y fallaría aunque todo esté bien. Por eso cada línea del test lleva `await`.

### 4. Un localizador es la dirección de un elemento
- `#username` = el campo con id `username`.
- `button[type="submit"]` = el botón de enviar.
- `#flash` = el mensaje verde de éxito.
- `a[href="/logout"]` = el enlace de Logout.
- Regla: usar el selector más simple que funcione y que no se rompa si cambia el diseño. Un id es mejor que una clase larga.

## Preguntas típicas de entrevista (con respuesta corta)

**¿Qué es Playwright?**
Una herramienta para probar webs con un navegador real: abre Chromium, Firefox o WebKit, hace clic, llena formularios y verifica lo que aparece, todo con código.

**¿Qué es un test E2E?**
Un test que usa la app como un usuario real, de punta a punta: entra, hace algo y verifica el resultado en la pantalla. No prueba una función suelta, prueba el flujo completo.

**¿Qué hace tu test de login, paso a paso?**
Entra a `/login`, llena usuario `tomsmith` y clave, hace clic en Login, y verifica 3 cosas: la URL es `/secure`, aparece el mensaje "You logged into a secure area!" y se ve el botón Logout.

**¿Por qué `await` en cada línea?**
Porque el navegador es asíncrono: cargar una página o hacer clic toma tiempo. `await` espera a que cada acción termine antes de seguir; sin eso, el test verificaría antes de tiempo y fallaría.

**¿Qué es un localizador y cuál usas?**
La forma de encontrar un elemento en la página. Uso los más simples: `#username` y `#password` por id, `button[type="submit"]` para el botón, `#flash` para el mensaje y `a[href="/logout"]` para el Logout.

**¿Qué harías si el test falla solo a veces?**
Primero miro si es tiempo de espera (la página lenta) o un dato que cambia. No lo marco como pasado a mano: lo investigo, y si es espera, uso `expect` con su espera automática en vez de un tiempo fijo.

## 3 ejercicios (sin mirar el test)

1. Corre el test: `npx playwright test`. Tiene que dar 1 test en verde, 3 verificaciones, 0 fallos.
2. Rompe el test a propósito: cambia la clave por una incorrecta, corre el test y lee el fallo (la URL no es `/secure` y no aparece el mensaje). Luego devuelve la clave correcta. Eso te enseña a leer fallos.
3. Añade una verificación nueva al test: después del login, verifica que el título de la página segura contiene "Secure Area" (`await expect(page.locator('h2')).toContainText('Secure Area');`). Si la añades y pasa, ya sabes extender un test, no solo correrlo.

## Cómo defenderlo en vivo (cuando llegue la entrevista)

1. Abre el archivo `tests/login.spec.js` y léelo línea por línea: entrar, llenar, clic, verificar. Son 3 verificaciones, nada escondido.
2. Corre el test en la terminal y muestra el verde: 1 passed.
3. Explica por qué es simple a propósito: "Un test, sin Page Object Model, porque primero se demuestra que el flujo funciona. El POM viene cuando haya 10 tests en verde."
4. Explica `await` en una frase: "Cada acción espera a que termine, porque el navegador no es instantáneo."
5. Di la verdad: "Es práctica con el sitio público de demo the-internet.herokuapp.com, mientras aprendo Playwright. Las credenciales son las de demo que publica el propio sitio. Lo que sí es real: el test, las verificaciones y que corre en verde."
6. Si preguntan por algo que no sabes: "Eso todavía no lo he hecho, pero sé dónde va en este repo y lo aprendo en la semana del proceso." Nunca inventes un skill.
