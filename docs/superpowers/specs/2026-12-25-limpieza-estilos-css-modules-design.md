# Limpieza de estilos y migración a CSS Modules

Fecha: 2026-12-25
Estado: aprobado e implementado (rama refactor/css-modules)

## Intención

El front (React 18 + Vite 4) tiene los estilos rotos e incoherentes: dos sistemas de tokens que no se hablan, mezcla de `.css` y `.scss`, CSS global que se pisa entre componentes y páginas que sobrescriben estilos de componentes. Antes de un rework visual (fase posterior, fuera de este documento) queremos una base limpia: **misma identidad visual**, código coherente, sin duplicidad, y **CSS Modules en lugar de Sass**.

Éxito = la app se ve como hoy (o mejor allí donde hoy está rota por bugs de maquetación), cada componente tiene sus estilos encapsulados en un `.module.css`, todos los valores de diseño salen de un único archivo de tokens y el proyecto ya no depende de `sass`.

## Objetivos

- Un único origen de tokens de diseño (colores, tipografía, espaciado, radios) en CSS custom properties.
- Todos los estilos de componentes y páginas en `*.module.css`, importados como `styles` y aplicados con `styles.x`.
- Eliminar duplicidades: estilos de botón repetidos, mixin de inputs, tokens Sass sin usar, variables `garoe-ui` huérfanas.
- Componentes compartidos con API coherente (Button con variantes reales; SideImageText sin props fantasma ni alturas fijas).
- Corregir los bugs de maquetación que provienen del markup/estilos (HTML inválido en HomePage).
- Quitar `sass` de `package.json` al final.

## No-objetivos

- Rediseño visual: nueva paleta, tipografía, layout de páginas, contenido. Va en la fase de rework.
- Contenido provisional ("hola" en Home), enlaces a rutas inexistentes (`/dona`, `/sobre-nosotros`), Login, enlaces de redes sociales, navegación móvil (menú hamburguesa). Se dejan como están salvo que rompan la maquetación.
- Lógica de negocio, contextos, llamadas a API.
- Errores de TypeScript que no tienen que ver con estilos (`AuthContext.tsx`, tipos de `Adopt.tsx`, `React` sin usar en `main.tsx`).

## Anti-objetivos (sería un fracaso aunque "funcione")

- Que la web cambie de aspecto de forma notable sin que lo hayamos decidido.
- Introducir una nueva herramienta de estilos (Tailwind, styled-components, PostCSS plugins, etc.).
- Un único commit gigante imposible de revisar.
- Dejar clases globales genéricas (`.title`, `.button`, `.content`, `.description`) que sigan colisionando.

## Estado actual (resumen de la auditoría)

- `src/styles/globals.css`: variables CSS reales en uso (`--main-blue #29293b`, `--dark-gray #444360`, `--gray`, `--soft-gray`, `--card-background-gray`, fuentes DM Sans + Red Hat Display vía Google Fonts, escalas de font-size/padding/radius con varias redundantes: `--card-border-radius` = `--border-radius-l`, `--card-padding` = `--padding-l`-ish, `--padding-section-spacing-desktop` = `--padding-xl`…) más variables `--garoe-ui-*` de una librería ya eliminada.
- `src/styles/sass/`: `_colors.scss` (negro/gris/dorado, sin uso), `_fonts.scss` (Roboto, sin uso real), `_mixins.scss` (`formInputStyles`, usado por 4 inputs), `_reset.scss` (reset Meyer con `line-height: 1` global).
- 33 archivos de estilo: 9 `.css` (algunos con anidado estilo Sass) y 24 `.scss` con BEM a mano. Todos globales.
- Duplicados claros: estilo de botón repetido en `Button.css`, `CatEditPage.scss` (`.button-cancel/-save`), `AddLocationForm.scss`, `ErrorScreen.scss`; reglas `.sideImageText` redefinidas desde `VolunteerPage.css`; `GalleryItem.scss` resetea `body, h2` globalmente.
- `Button`: acepta `variant` y `buttonType` (duplicado), aplica clases `primary`/`tertiary` que no tienen estilos; `.override` lo pinta verde.
- `SideImageText`: páginas le pasan `imagePositionBreakpoint` (no existe → error TS) y alturas fijas desde fuera.
- `HomePage`: `<TwoColumnsLayout>` (con `<h2>`, `<p>`, `<button>`) dentro de un `<p>` → HTML inválido, el navegador reordena el DOM.
- `StaticCards` importa `ShopIcon` pero el archivo es `shopIcon.tsx` → error TS y fallo en sistemas case-sensitive (CI/Linux).
- `HomepageHeader` no se usa hoy, pero contiene el flujo de login con Google (`/auth/google`): se conserva.
- `npm run build` falla hoy por errores de `tsc` (algunos de estilos/props, otros no).

## Enfoques considerados

1. **Por capas, incremental (elegido).** Tokens → componentes compartidos → layout y páginas → quitar Sass. Cada paso es un commit con la app funcionando. Diffs revisables, fácil localizar regresiones, se puede parar a mitad sin dejar nada roto.
2. **Big-bang.** Migrar los 33 archivos en una pasada. Más rápido en teoría, pero diff enorme, regresiones difíciles de aislar.
3. **`.module.scss`.** Encapsula pero mantiene Sass; contradice el objetivo de abandonar Sass. Descartado.

El usuario eligió el enfoque 1.

## Diseño

### Convenciones

- Un archivo `Componente.module.css` junto a `Componente.tsx`, importado como `import styles from "./Componente.module.css"`.
- Nombres de clase en camelCase dentro del módulo (`styles.textContainer`), sin prefijos BEM: el módulo ya da el ámbito. Modificadores como clases separadas (`styles.primary`, `styles.imageRight`).
- Anidado nativo de CSS permitido (`&:hover`, `& .child`) — soportado por navegadores actuales; no se añade PostCSS. *(Decisión del asistente.)*
- Para combinar clases: template literal / `filter(Boolean).join(" ")`. Sin añadir `clsx`. *(Decisión del asistente.)*
- Los componentes que aceptan `className` lo concatenan a su clase raíz; las páginas sólo usan `className` para **posicionar/espaciar** el componente, nunca para reestilar su interior. Si una página necesita una variación, se añade una prop/variante al componente.
- Media queries con los breakpoints actuales (`768px`, `1200px`) escritos literalmente (CSS custom properties no funcionan en media queries). Se documentan en `tokens.css` como comentario.

### Capa 1 — Base global

- `src/styles/tokens.css`: único archivo de `:root` con los valores que ya existen, deduplicados:
  - Colores: `--color-primary` (#29293b), `--color-text` (#444360), `--color-text-muted` (#7b7a92), `--color-border` (#d9d9d9), `--color-surface` (#eaeaea), `--color-white`. Se mantienen alias con los nombres antiguos sólo durante la migración y se eliminan en la capa 4. *(Nombres nuevos: decisión del asistente; valores idénticos.)*
  - Tipografía: `--font-heading` (DM Sans), `--font-body` (Red Hat Display), escala `--font-size-xs…xxl` actual.
  - Espaciado: una sola escala `--space-xs…xl` (0.5, 0.75, 1, 2, 3 rem) que sustituye `--padding-*`, `--section-spacing-*`, `--desktop-default-*`, `--between-input-sections`.
  - Radios: `--radius-s…xl` (0.5, 1, 1.5, 2 rem).
- `src/styles/base.css`: reset moderno y corto (box-sizing, márgenes a 0, `img { display:block; max-width:100% }`, `font: inherit` en controles), `body` con `font-family: var(--font-body)`, `line-height` legible (≈1.5), `color: var(--color-text)`; encabezados con `--font-heading`. Sustituye a `_reset.scss` y a la parte no-token de `globals.css`. Incluye los overrides de terceros (`.swiper-button-*`).
- Carga de fuentes: `<link>` en `index.html` (preconnect + Google Fonts) en vez de `@import` en CSS. Se elimina el `@import` de Roboto. También se corrige `<html lang="es">` y el `<title>` ("Gatos Sin Hogar Gran Canaria").
- `App.tsx` importa `tokens.css` y `base.css`; se eliminan `global.scss`, `globals.css` y `styles/sass/` salvo `_mixins.scss` hasta la capa 2.

Cambio visual aprobado por el usuario: `line-height` global de 1 a ≈1.5. Diferencia esperada en todas las capturas.

### Capa 2 — Componentes compartidos

- **Button**: una sola prop `variant: "primary" | "secondary" | "tertiary"` (se elimina el enum `ButtonType` y la prop `buttonType`; se actualizan los usos). **Variante por defecto: `secondary`** y todos los usos actuales de páginas públicas (Login, "hazte voluntario", "Ayuda con una donación", "Leer más", CTA de Voluntariado) quedan en `secondary`, para que su aspecto no cambie (decisión del usuario). Activar `primary`/`tertiary` en la web pública se deja al rework. Estilos reales por variante derivados de lo que ya existe en el proyecto:
  - `primary`: fondo `--color-text` (#444360), texto blanco (el "save" de CatEditPage / AddLocationForm).
  - `secondary`: borde `--color-text`, fondo transparente (el `.button` actual).
  - `tertiary`: estilo texto/enlace sin borde.
  - Prop opcional `type` (`button` | `submit`) para poder sustituir los `<button>` sueltos del dashboard. Estados `:hover`, `:focus-visible`, `:disabled`.
  - Se elimina `.override`; el CTA verde de VolunteerPage pasa a `secondary` como el resto (aprobado por el usuario: el verde no pertenece a la paleta).
- **Title**: módulo propio; se arregla el `className` que hoy imprime `"undefined"`.
- **SideImageText**: módulo; se elimina `imagePositionBreakpoint` de los usos; la imagen deja de depender de alturas fijas de la página (relación de aspecto/`object-fit` dentro del componente, apilado en `<768px`). Las reglas que hoy redefinen `.sideImageText`/`.title`/`.description` desde páginas se mueven a las páginas como estilos del contenido que ellas pasan como `children`.
- **TwoColumnsLayout**, **StaticCards**, **TestimonialsSlider**, **ImageGallery**, **GalleryItem**, **ErrorScreen**, **Modal**, **MapModal**, **LocationsList**, **AddLocationForm**: cada uno a su `.module.css`, usando tokens y `Button` donde hoy repiten estilos de botón. `GalleryItem` deja de resetear `body, h2`. Se borran las reglas vacías de `TestimonialsSlider.css`.
- **Inputs** (Text, TextArea, Select, Date, Image): el mixin `formInputStyles` se sustituye por un módulo compartido `src/components/Inputs/field.module.css` (label, control, estados) que cada input importa y combina con su módulo propio si lo necesita. Se elimina `--roboto-font` (no existe). Se añade `:focus-visible` visible (hoy se quita el outline).
- `StaticCards`: se corrige el import `ShopIcon` → renombrar el archivo a `ShopIcon.tsx` (consistente con el resto de iconos).
- `HomepageHeader`: se migra a módulo como el resto; no se borra (contiene el login con Google y se retomará en el rework).

### Capa 3 — Layout y páginas

Orden: `MainLayout` → `HomePage` → `VolunteerPage` → `Adopt` → `ErrorScreen/NotFound` → `CatEditPage` y secciones → resto del dashboard.

- Cada página a `.module.css`, sólo con estilos de su propia composición (grids, espaciado entre secciones, tipografía de su contenido).
- `HomePage`: se elimina el `<p>` que envuelve `TwoColumnsLayout`. El contenido "hola" se deja (no-objetivo).
- `CatEditPage`: botones cancelar/guardar pasan a `<Button variant="secondary">` / `<Button variant="primary" type="submit">`. Los selectores que alcanzan clases de inputs hijos (`.selectInput`, `.dateInput` en GeneralInformationSection; `input` en AboutCatSection) se sustituyen por un `className` de posicionamiento pasado a los inputs.
- `MainLayout`: sólo migración, sin navegación móvil.

### Capa 4 — Cierre

- Borrar los alias de tokens antiguos y comprobar con `grep` que no queda ningún `var(--nombre-antiguo)`.
- Sin `.scss` en `src/` → quitar `sass` de `package.json`, `@sass` de `vite.config.ts`.
- `grep` de clases globales genéricas restantes en `.tsx` (`className="...")` sin `styles.`) → cero salvo las intencionadas (terceros: swiper, leaflet, toastify).

## Preparación (decidido con el usuario)

- Los cambios sin commitear en `HomepageHeader.tsx`, `AuthContext.tsx` y `Adopt.tsx` (`localhost:7000` → `VITE_BACKEND_BASE_URL`) van en un commit propio al inicio de la rama, antes de cualquier cambio de estilos.
- Trabajo en una rama nueva desde `main`.
- Backend para verificación: la BD remota (Ionos) del `.env` del backend no es accesible. Se usa un MySQL local en Docker (`gsh-mysql-local`, puerto 3307, sembrado con `init.sql` del backend: 59 gatos) y una segunda instancia del backend en el puerto 7002 apuntando a él mediante variables de entorno (sin tocar el `.env` ni el proceso del usuario en 7001). El CORS del backend sólo admite `http://localhost:5173`, que está ocupado por el dev server del usuario: el front de verificación se sirve con un config de Vite temporal fuera del repo (scratchpad) con proxy al 7002. Para el dashboard se genera una cookie JWT local con el `JWT_SECRET` del backend, sin commitear nada.

## Verificación

- Por commit: `npx tsc --noEmit` no añade errores nuevos (los errores de estilos/props listados arriba desaparecen; los no relacionados con estilos pueden seguir), `vite build` compila y `npm run lint` no empeora.
- Comprobación visual con navegador (Playwright/Chrome) de cada página tocada a 1280 px y 375 px, comparada con capturas tomadas **antes** de empezar (baseline en el scratchpad). Las diferencias deben ser sólo las correcciones previstas.

## Decisiones tomadas por el asistente (revisables)

*(Aprobadas por el usuario: `line-height` ≈1.5 y eliminar el verde del CTA.)*


- Nombres nuevos de tokens (`--color-*`, `--space-*`, `--radius-*`) con los mismos valores.
- Anidado nativo de CSS, sin PostCSS ni `clsx`.
- Variantes de Button derivadas de los estilos ya existentes.
- Fuentes cargadas desde `index.html`; `lang="es"` y `<title>` corregidos.

## A criterio del implementador

- Orden exacto de componentes dentro de la capa 2.
- Ajustes finos de valores para que el resultado coincida visualmente con el baseline.
- Agrupación de commits mientras cada uno deje la app funcionando.
