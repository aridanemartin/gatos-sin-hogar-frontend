# Testimonios: tarjetas que se deslizan (opción A)

**Por qué:** el carrusel no tenía título, solo se cambiaba con los puntos y recortaba en cuadrado fotos apaisadas y verticales. Además no encajaba con el resto de la página.

**Elegida:** la opción A del tablero `testimonios.html`, con el orden de las tarjetas invertido (Nazia, Doramas, Yolanda).
- Descartada B (cita grande con selector de personas): solo se lee una cita cada vez.
- Descartada C (banda oscura con flechas): la foto queda pequeña y habría dos bandas oscuras muy juntas.

## Diseño
- Título de sección «Lo que dicen quienes ya ayudan» (borrador).
- Tarjetas blancas sobre `--color-surface-soft`: foto 4:3, la cita y el nombre con una raya `--color-accent`.
- **Escritorio (≥768px):** las tres tarjetas en una fila, sin flechas ni desplazamiento.
- **Móvil:**
  - las tarjetas se deslizan con el scroll nativo (`scroll-snap`) y la siguiente asoma por la derecha;
  - hay flechas de 48px que se desactivan en cada extremo;
  - cada toque avanza exactamente una tarjeta.
- Se quita la dependencia `swiper`.
- Sirve igual en la Home y en Voluntariado.
