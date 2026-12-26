# Rediseño de la web · dirección B «Documental: la foto manda»

Estado: propuesta, pendiente de aprobación · Rama: `feat/redesign`

## Intención

Rediseñar todos los componentes y secciones de la web pública (y después el panel interno) con un lenguaje visual propio, en lugar del gris/azul genérico actual. El usuario eligió la dirección B del tablero de prototipos (`.superpowers/brainstorm/…/direcciones-home.html`): foto grande, tipografía grande, casi sin adorno, un solo color de acción. El objetivo de la web es que quien entra adopte, se haga voluntario o done, y que eso se entienda en el primer pantallazo.

## Objetivos

- Una identidad reconocible construida sobre lo que hay: mismas fuentes (DM Sans titulares, Red Hat Display texto), mismo azul marino como tinta, fotos reales.
- Una acción principal clara por bloque (amarillo sol); el resto secundarias o enlaces.
- Web usable en móvil: menú plegable, sin desbordes, márgenes laterales.
- Componentes base reutilizables (botón, enlace, tarjeta de gato, campo, sección) que el resto de páginas consume.
- Accesibilidad WCAG 2.2 AA: contraste medido (también texto sobre foto), foco visible, objetivos táctiles ≥ 44 px, semántica de listas y encabezados.

## No-objetivos

- Contenido nuevo de páginas que no existen (`/dona`, `/sobre-nosotros`): los enlaces se mantienen; las páginas son otra tarea.
- Cambios de backend o de datos (el error de validación `has_leukemia` del editor sigue fuera).
- Nuevas dependencias o librerías de UI. Seguimos con CSS Modules + tokens.

## Anti-objetivos (sería un fracaso aunque funcione)

- Texto sobre foto ilegible en alguna posición del recorte.
- Varios botones amarillos compitiendo en la misma vista.
- Que parezca una plantilla: tarjetas para todo, iconos decorativos, animaciones gratuitas.

## Enfoques considerados

- **A · Cálido y cercano** (crema + terracota, foto en arco, «tres formas de ayudar»): la evolución más segura, pero poco distintiva.
- **B · Documental** (foto a sangre, franja numerada oscura, un testimonio grande, amarillo): **elegida**. Da el tono de «salvamos vidas» del titular y aprovecha las fotos que ya existen.
- **C · Bloques de color** (mosaico pastel): escala bien, pero se aleja más de la identidad y corre el riesgo de verse infantil.

## Decisiones de diseño

### Tokens (se amplía `src/styles/tokens.css`)

- `--color-ink: #29293b` (el actual `--color-primary`, se mantiene como alias), `--color-ink-deep: #1d1d2b` para bandas oscuras.
- `--color-accent: #f2b134` (amarillo sol, solo fondo de la acción principal; el texto encima es `--color-ink`).
- `--color-surface-soft: #f4f4f7` para bandas claras; `--color-on-dark: #c9c8da` para texto secundario sobre oscuro.
- `--color-danger: #a3361f` para errores.
- Radios: botones y campos 6 px; las fotos sin radio (estética documental).
- Escala tipográfica fluida con `clamp()` para titulares (h1 hasta 5 rem en escritorio).
- Breakpoints sin cambios: 768 px y 1200 px.

### Componentes base

- **Button**: variantes `primary` (amarillo, texto tinta), `secondary` (borde de color actual, sirve sobre claro y sobre foto) y `link` (subrayado). Mínimo 48 px de alto. Puede renderizarse como enlace de router (`to`) además de `<button>`, porque casi todas las acciones de la web pública navegan.
- **Campo de formulario**: fondo `--color-surface-soft`, borde inferior de 2 px en tinta, error en `--color-danger` con `aria-invalid` y mensaje asociado (`aria-describedby`).
- **Tarjeta de gato**: foto cuadrada sin radio, nombre en DM Sans, línea «Hembra · 6 años». Toda la tarjeta enlaza a la ficha cuando exista.

### Layout

- **Cabecera**: logo + «Gatos Sin Hogar Gran Canaria», enlaces Adopta / Voluntariado / Dona / Sobre nosotros. En la Home va transparente sobre la foto (logo invertido a blanco); en el resto de páginas, fondo blanco. En < 768 px, botón «Menú» que despliega los enlaces (`aria-expanded`, cierra con Escape y al navegar).
- **Pie**: © año actual, enlaces de navegación, Instagram y «Acceso voluntarios».
- **«Login»** sale de la cabecera. *Decisión mía:* «Acceso voluntarios» enlaza a una ruta nueva `/acceso` que muestra el login de Google que ya existe (`HomepageHeader`, hoy no está montado en ninguna parte), porque el botón «Login» actual no hace nada.

### Home (como en el prototipo B)

1. Hero a sangre con `mirandaPortada.webp`, degradado oscuro arriba y abajo, h1 «Salvamos las vidas de gatos sin hogar», subtítulo, «Hazte voluntario» (primary → `/voluntariado`) y «Haz una donación» (secondary → `/dona`).
2. Franja oscura numerada 01–03: «Llenamos las barrigas / Cuidamos las heridas / Les damos otra oportunidad» con una línea cada una.
3. «¿Quiénes somos?» editorial (título a la izquierda, texto a la derecha, foto del grupo a todo el ancho con pie de foto). Sustituye la columna «hola».
4. Testimonio grande, uno cada vez, con puntos de navegación (se mantiene Swiper, sin flechas, con paginación accesible).
5. Cierre «Con dos horas al mes ya cambias vidas.» + «Quiero ser voluntario».

Textos nuevos (subtítulo, líneas de la franja, pie de foto, cierre) son **borrador** hasta que el usuario los valide.

### Resto de páginas

Se rediseñan después, en este orden y cada una con su tablero de prototipos antes de implementar: Voluntariado → Adopta (galería y tarjetas de gato) → Error/404 → panel interno (formularios del editor de gatos).

## Fases

1. Tokens + componentes base + cabecera/pie + Home. Revisión del usuario en el navegador.
2. Voluntariado y Adopta (tablero → elección → implementación).
3. Error/404 y panel interno.

Cada fase termina con build, lint, revisión en escritorio y 375 px, y contraste medido.

## Lo que queda al implementador

Nombres de clases y estructura de módulos CSS, cómo se reparte el Button-enlace (`to` frente a `href`), los valores exactos de `clamp()`, y el ajuste del degradado del hero tras medir contraste en el peor punto de la foto.
