# Voluntariado · opción C «Relato»

Estado: aprobado por el usuario. Primero eligió la A; después la cambió por la C (tablero `voluntariado.html`) con una condición: **la foto de los voluntarios no se recorta nunca**. Rama: `feat/redesign`.

- **Intención:** que quien llega a Voluntariado se apunte. Antes la página no tenía h1, el CTA no llevaba a ninguna parte y las tarjetas se rompían en móvil.
- **Enfoques:** A (foto a sangre con el texto encima) se descartó porque la foto se recortaba; B (ficha práctica) era poco emocional; C elegida.
- **Estructura:** banda oscura con el titular actual en tres líneas como h1; la foto del grupo entera, a su proporción (1599×1200) y dentro del contenedor, sin `object-fit`; «¿Por qué ser voluntario?» con el texto actual y el CTA; «Qué hacemos» con las 3 actividades numeradas; testimonios en banda gris; barra fija con el CTA en móvil (< 768px).
- **Fotos de actividad:** no existen. Cada actividad acepta una `image` opcional; cuando la tiene, el bloque pasa a foto + texto alternando lados (≥ 768px). Mientras no la tenga, es solo texto.
- **CTA:** `mailto:` a `xxx@gmail.com` (placeholder, en `src/consts/contact.ts`) con asunto y cuerpo rellenos.
- **Componentes:** `Button` gana `href`. `ClosingCta` pasa a `components/` con `title` y `action`. Se eliminan `SideImageText`, `StaticCards` y `TwoColumnsLayout`.
- **Verificación:** build, lint y tsc sin errores nuevos; sin desborde a 375 y 1440 px; la foto se muestra con su proporción natural en los dos.
