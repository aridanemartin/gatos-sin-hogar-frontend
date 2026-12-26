# Voluntariado · opción A «Foto y compromiso»

Estado: aprobado por el usuario (opción A del tablero `voluntariado.html`) · Rama: `feat/redesign` · Cambio pequeño, diseño corto.

- **Intención:** que quien llega a Voluntariado se apunte. Hoy la página no tiene h1, el CTA no lleva a ninguna parte y las tarjetas se rompen en móvil.
- **Enfoques:** A (foto a sangre + franja «2 horas al mes» + lista numerada + pasos + cierre oscuro) elegida; B (ficha práctica con tarjetas) y C (relato con una foto por actividad) descartadas: B poco emocional, C sin fotos.
- **CTA:** enlace `mailto:` a `xxx@gmail.com` (placeholder del usuario, en `src/consts/contact.ts`), asunto «Quiero ser voluntario/a» y cuerpo con nombre, zona y qué le gustaría hacer.
- **Añadidos propuestos y aceptados:** barra fija con el CTA en móvil (< 768px); el paso 1 de «Cómo empezar» dice «Escríbenos»; h1 «Llenamos las barrigas, cuidamos las heridas y les damos una segunda oportunidad.» con antetítulo «Voluntariado».
- **Componentes:** `Button` gana `href` (enlace externo/mailto). `ClosingCta` pasa a `components/` con `title`, `tone: "light" | "dark"` y `action`. Se eliminan `SideImageText`, `StaticCards` y `TwoColumnsLayout` (sin usos).
- **Layout:** `MainLayout` deja a sangre `/` y `/voluntariado`; solo `/` lleva cabecera superpuesta.
- **Textos borrador:** franja, los 3 pasos y el cierre.
- **Verificación:** build, lint, tsc sin errores nuevos; 375 y 1280 px sin desborde; contraste del texto sobre la foto ≥ 4.5:1; la barra fija no tapa el pie.
