# Rediseño fase 1 (tokens, componentes base, cabecera/pie, Home) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Aplicar la dirección B («Documental: la foto manda») a la base de estilos, los componentes comunes, la cabecera, el pie y la Home.

**Architecture:** Se amplía `src/styles/tokens.css` con los colores y la escala de B; los componentes siguen en CSS Modules con anidamiento nativo. La cabecera sabe si está en la Home (ruta `/`) para ir transparente sobre el hero. No hay framework de tests en el proyecto: cada tarea se verifica con `npx tsc --noEmit` (sin errores nuevos sobre los 4 conocidos), `npm run lint`, `npx vite build` y revisión renderizada en Chrome (chrome-devtools MCP, pestaña del usuario, nunca un navegador nuevo) a 1280 px y 375 px.

**Tech Stack:** React 18, Vite 4, TypeScript, react-router 6, Swiper 11, CSS Modules.

**Spec:** `docs/superpowers/specs/2026-12-26-rediseno-direccion-b-design.md`. Referencia visual: el prototipo B en `.superpowers/brainstorm/23649-1798320797/content/direcciones-home.html` (CSS de `[data-proto="b"]`, traducir `@container`→`@media` y `cqi`→`vw`).

## Global Constraints

- Sin dependencias nuevas; CSS Modules + tokens; nada de valores de color literales en módulos (solo tokens).
- Breakpoints literales 768px y 1200px.
- Fuentes: DM Sans (titulares), Red Hat Display (texto).
- Una sola acción `primary` (amarillo) visible por bloque.
- Objetivos táctiles ≥ 44 px; botones ≥ 48 px de alto; `:focus-visible` visible en todo lo interactivo.
- Texto sobre foto ≥ 4.5:1 medido en el peor punto.
- Textos nuevos marcados como borrador en el informe al usuario.
- Commits con `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

- Menú móvil: se cierra al navegar, con Escape y devuelve el foco al botón; sin él, la página no debe desbordar a 375 px (comprobar `scrollWidth === clientWidth`).
- Cabecera transparente solo en `/`: en `/adopta`, `/voluntariado` y 404 debe ser sólida y legible.
- Texto del hero legible con la imagen recortada en 375 px y en 1440 px (medir contraste con el degradado).
- `Button` con `to` debe renderizar `<a>` (router) y sin `to` un `<button>`; los usos existentes (`CatEditPage`, `ErrorScreen`, `AddLocationForm`) siguen funcionando y `type="submit"` sigue enviando el formulario.
- Las páginas Adopta y Voluntariado (aún sin rediseñar) no deben romperse con los nuevos tokens ni con el nuevo slider.

---

### Task 1: Tokens de la dirección B

**Files:**
- Modify: `src/styles/tokens.css`, `src/styles/base.css`

**Interfaces:**
- Produces (custom properties): `--color-ink: #29293b` (y `--color-primary` como alias de `--color-ink`), `--color-ink-deep: #1d1d2b`, `--color-accent: #f2b134`, `--color-surface-soft: #f4f4f7`, `--color-on-dark: #c9c8da`, `--color-on-photo: #ececf3`, `--color-danger: #a3361f`, `--radius-control: 6px`, `--font-size-display: clamp(2.5rem, 1.6rem + 4.4vw, 5rem)`, `--font-size-h2: clamp(2rem, 1.4rem + 2.4vw, 3.25rem)`, `--font-size-h3: clamp(1.4rem, 1.1rem + 1.4vw, 2.1rem)`, `--font-size-lead: 1.125rem`, `--gutter: 1rem` (2rem desde 768px vía `@media` en `:root`).
- Produces (clase global en base.css, la única): ninguna. En su lugar, `src/styles/layout.module.css` con `.wrap { width: min(100% - 2 * var(--gutter), var(--content-max-width)); margin-inline: auto; }` para que lo importen layout y secciones.

- [ ] **Step 1:** Añadir los tokens y `layout.module.css`; en `base.css` añadir `--swiper-pagination-color: var(--color-ink)` y `--swiper-pagination-bullet-inactive-color: var(--color-text-muted)`.
- [ ] **Step 2:** Verificar: `npx vite build` OK y las capturas de `/adopta` y `/voluntariado` sin cambios visibles (solo se añaden tokens).
- [ ] **Step 3:** Commit `feat(styles): direction B tokens and layout wrapper`.

### Task 2: Button como botón o enlace

**Files:**
- Modify: `src/components/Button/Button.tsx`, `src/components/Button/Button.module.css`

**Interfaces:**
- Produces: `type ButtonVariant = "primary" | "secondary" | "link"`; props `{ text: string; variant?: ButtonVariant (default "secondary"); to?: string; onClick?; type?; disabled?; className? }`. Con `to` renderiza `<Link to={to}>` de react-router con las mismas clases; sin `to`, `<button type={type}>`.
- Estilos: base `min-height: 48px; padding: 12px 22px; border: 2px solid transparent; border-radius: var(--radius-control); font-size: 1rem; font-weight: 700; text-decoration: none;` `primary`: fondo `--color-accent`, texto `--color-ink`, hover oscurece (`filter: brightness(.95)`). `secondary`: `border-color: currentColor; color: inherit; background: transparent` (funciona sobre claro y sobre foto), hover fondo `rgb(255 255 255 / .12)` sobre foto se acepta igual en claro. `link`: sin padding horizontal, subrayado `text-underline-offset: .3em`. Focus: `outline: 2px solid currentColor; outline-offset: 3px`.

- [ ] **Step 1:** Implementar; `"tertiary"` desaparece (no tiene usos).
- [ ] **Step 2:** Verificar: `npx tsc --noEmit` sin errores nuevos; en `/dashboard/gatos/create` «Guardar Cambios» sigue siendo `type="submit"` (inspeccionar DOM); en 404 «Volver al inicio» funciona.
- [ ] **Step 3:** Commit `feat(button): link rendering and direction B variants`.

### Task 3: Cabecera con menú móvil y pie

**Files:**
- Create: `src/layouts/SiteHeader/SiteHeader.tsx`, `SiteHeader.module.css`, `src/layouts/SiteFooter/SiteFooter.tsx`, `SiteFooter.module.css`
- Modify: `src/layouts/MainLayout.tsx`, `src/layouts/MainLayout.module.css`

**Interfaces:**
- Produces: `SiteHeader({ overlay: boolean })`, `SiteFooter()`. `MainLayout` calcula `overlay = useLocation().pathname === "/"` y en ese caso el `<main>` no tiene `max-width` (el hero va a sangre); en el resto, `<main>` usa `.wrap`.
- Enlaces (en este orden, constante `NAV_LINKS` exportada desde `SiteHeader.tsx` y reutilizada por el pie): Adopta `/adopta`, Voluntariado `/voluntariado`, Dona `/dona`, Sobre nosotros `/sobre-nosotros`.
- Cabecera: logo `navLogo.png` (alt `""`) + texto «Gatos Sin Hogar<br>Gran Canaria» dentro de `<Link to="/">` con `aria-label` no necesario (el texto visible es el nombre). `NavLink` con `aria-current` automático; activo subrayado. Con `overlay`: `position: absolute`, texto blanco, logo `filter: invert(1)`. Sin `overlay`: fondo blanco, borde inferior `--color-border`.
- Móvil (< 768px): `<button aria-expanded aria-controls="site-menu">Menú</button>`; el panel `#site-menu` se muestra debajo de la barra (fondo `--color-ink-deep`, enlaces de 48 px). Se cierra con Escape (devuelve el foco al botón) y al cambiar `location.pathname`.
- Pie: fondo blanco con borde superior; «© {new Date().getFullYear()} Gatos Sin Hogar Gran Canaria», `NAV_LINKS`, Instagram (`https://www.instagram.com/` hasta tener la URL real, `target="_blank" rel="noopener"`) y «Acceso voluntarios» → `/acceso`. Se eliminan los iconos de icons8 (recurso externo).

- [ ] **Step 1:** Implementar cabecera y pie; `MainLayout` los usa.
- [ ] **Step 2:** Verificar a 375 px: `document.documentElement.scrollWidth === 375`; menú abre/cierra con clic y Escape; el foco vuelve al botón; al pulsar «Adopta» el menú se cierra.
- [ ] **Step 3:** Verificar que en `/adopta` la cabecera es sólida y en `/` transparente.
- [ ] **Step 4:** Commit `feat(layout): site header with mobile menu and footer`.

### Task 4: Ruta `/acceso` con el login de Google

**Files:**
- Create: `src/pages/AccessPage/AccessPage.tsx`, `AccessPage.module.css`
- Modify: `src/App.tsx`
- Delete: `src/components/HomepageHeader/` (su lógica pasa a `AccessPage`)

**Interfaces:**
- `AccessPage` muestra h1 «Acceso voluntarios», una línea «Entra con la cuenta de Google con la que te registraste.» (borrador) y `GoogleLogin` con el mismo `clientId` y el mismo `handleLogin` (POST `${VITE_BACKEND_BASE_URL}/auth/google`, `credentials: "include"`). Se tipa `googleResponse: CredentialResponse` de `@react-oauth/google` (esto elimina uno de los 4 errores de TS conocidos). Los `alert()` se sustituyen por el `useToast` existente (`src/hooks/UseToast.tsx`); si el login va bien, `navigate("/dashboard/gatos/create")`.

- [ ] **Step 1:** Implementar y registrar `<Route path="acceso" element={<AccessPage />} />`.
- [ ] **Step 2:** Verificar: `/acceso` renderiza el botón de Google; `tsc` baja a 3 errores.
- [ ] **Step 3:** Commit `feat(auth): volunteer access page with Google login`.

### Task 5: Home dirección B

**Files:**
- Create: `src/pages/HomePage/sections/Hero.tsx`, `MissionStrip.tsx`, `AboutUs.tsx`, `ClosingCta.tsx` (cada uno con su `.module.css`)
- Modify: `src/pages/HomePage/HomePage.tsx`, `HomePage.module.css`, `src/components/TestimonialsSlider/TestimonialsSlider.tsx`, `TestimonialsSlider.module.css`, `testimonialData.ts`

**Interfaces:**
- `Hero`: `<section>` a sangre, `min-height: 640px` (600px en móvil), imagen `mirandaPortada.webp` como `<img>` absoluta `object-fit: cover; object-position: 50% 30%`, alt «Gato blanco y negro mirando hacia arriba en un jardín», `fetchpriority="high"`. Degradado `linear-gradient(180deg, rgb(20 20 32 / .55) 0%, rgb(20 20 32 / .1) 30%, rgb(20 20 32 / .82) 100%)`. h1 «Salvamos las vidas de gatos sin hogar» (`--font-size-display`, `max-width: 14ch`). Subtítulo (borrador) «Alimentamos colonias, curamos heridas y les damos una segunda oportunidad.» Botones: primary «Hazte voluntario» `to="/voluntariado"`, secondary «Haz una donación» `to="/dona"`. Padding superior suficiente para no quedar bajo la cabecera (160px escritorio, 120px móvil).
- `MissionStrip`: fondo `--color-ink-deep`, `<ol>` de 3 ítems; número decorativo `aria-hidden` en `--color-accent`. Textos (borrador): «Llenamos las barrigas» / «Puntos de alimentación diarios en 9 colonias.»; «Cuidamos las heridas» / «Desparasitación, medicación y curas menores.»; «Les damos otra oportunidad» / «Esterilización, adopción y seguimiento.»
- `AboutUs`: h2 «¿Quiénes somos?» + los dos párrafos actuales + Button `link` «Conoce al equipo» `to="/sobre-nosotros"`; `<figure>` con `volunteers.webp` (alt «Grupo de voluntarios con un gato en brazos», `loading="lazy"`), figcaption (borrador) «Parte del equipo de voluntarios.» Grid 5fr/7fr desde 768px, figura a todo el ancho.
- `TestimonialsSlider`: mismo prop `slides: Testimonial[]`. Swiper con `Pagination` (`clickable: true`), sin `Navigation`, `a11y` del módulo `A11y` de Swiper. Cada slide: foto 320px cuadrada (alt = `""` decorativa porque el nombre va en el texto), `<blockquote>` en `--font-size-h3`, `<cite>` «{personName}». Fondo de la sección `--color-surface-soft`. Se elimina el icono de comillas PNG y el enlace «Leer más sobre los voluntarios» (apuntaba a `/adopta`, destino incorrecto); `link` sale de `Testimonial`.
- `ClosingCta`: h2 (borrador) «Con dos horas al mes ya cambias vidas.» + Button primary «Quiero ser voluntario» `to="/voluntariado"`.
- `HomePage` = Hero, MissionStrip, AboutUs (dentro de `.wrap`), TestimonialsSlider, ClosingCta (dentro de `.wrap`). Se borran los usos de `SideImageText` y `TwoColumnsLayout` en la Home (los componentes se quedan; Voluntariado aún los usa).

- [ ] **Step 1:** Implementar las secciones y el nuevo slider.
- [ ] **Step 2:** Verificar contraste del h1 y subtítulo sobre la foto con chrome-devtools (muestrear píxeles bajo el texto a 375 y 1440 px; objetivo ≥ 4.5:1 con `--color-on-photo`); si no llega, oscurecer el degradado inferior.
- [ ] **Step 3:** Verificar a 375 px sin desborde; paginación del slider operable con teclado (los bullets son botones con nombre accesible).
- [ ] **Step 4:** Verificar que `/adopta` y `/voluntariado` siguen renderizando el slider sin romperse.
- [ ] **Step 5:** `npx tsc --noEmit` (≤ 3 errores, ninguno nuevo), `npm run lint`, `npx vite build`.
- [ ] **Step 6:** Commit `feat(home): direction B home page`.

### Task 6: Campos de formulario y tarjeta de gato

**Files:**
- Modify: `src/components/Inputs/field.module.css`, `src/components/Inputs/*/` (añadir `aria-invalid` y `aria-describedby` al error), `src/components/GalleryItem/GalleryItem.tsx`, `GalleryItem.module.css`

**Interfaces:**
- `.control`: `min-height: 48px; background: var(--color-surface-soft); border: 0; border-bottom: 2px solid var(--color-ink); border-radius: 0;` focus `outline: 2px solid var(--color-ink); outline-offset: 2px`. `.error`: color `--color-danger`, id `${name}-error`; el control lleva `aria-invalid={!!error}` y `aria-describedby` cuando hay error.
- `GalleryItem`: foto cuadrada sin radio, nombre en DM Sans 18px, segunda línea con sexo y edad («Hembra · 6 años», calculada de `birth_date`; `MALE`→«Macho», `FEMALE`→«Hembra»). Firma de props sin cambios salvo añadir `gender?: string; birthDate?: string`.

- [ ] **Step 1:** Implementar.
- [ ] **Step 2:** Verificar en `/dashboard/gatos/create` (sesión de prueba: cookie `accessToken` con el JWT de `/private/tmp/claude-501/s/482718250149/scratchpad/jwt.txt`) que un campo con error muestra el mensaje y `aria-invalid="true"`; en `/adopta` las tarjetas muestran «Macho · N años».
- [ ] **Step 3:** Commit `feat(components): direction B form fields and cat card`.

### Task 7: Revisión final de la fase

- [ ] **Step 1:** Recorrer `/`, `/adopta`, `/voluntariado`, `/acceso`, 404 y `/dashboard/gatos/create` a 1280 y 375 px; anotar lo que queda para la fase 2.
- [ ] **Step 2:** Pasar el checklist de `frontend-best-practices` (build) y el auto-chequeo de anti-patrones.
- [ ] **Step 3:** Push de `feat/redesign`.
