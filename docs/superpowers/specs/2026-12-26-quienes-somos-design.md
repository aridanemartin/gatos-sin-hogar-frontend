# Home «¿Quiénes somos?»: la foto nunca se recorta

**Por qué:** la foto de voluntarios (4:3, 1599×1200) se forzaba a 3:2 en móvil y a 2:1 en escritorio, así que según el ancho se cortaban cabezas.

**Elegida:** opción A del tablero `quienes-somos.html` (texto y foto en dos columnas) con el bloque amarillo desplazado de la opción C.
- Descartadas: B (la foto entera debajo hacía la sección muy alta) y la cifra de C («9 colonias» ya sale en la franja de arriba).

## Diseño
- **Escritorio (≥768px):** dos columnas 5fr/6fr centradas en vertical: título y texto a la izquierda, foto a la derecha.
- **Móvil:** título, texto y foto debajo.
- La foto va siempre a su proporción real (`height: auto` y dimensiones intrínsecas en `<img>`), sin `aspect-ratio` ni `object-fit`.
- Detrás de la foto, un bloque decorativo `--color-accent` desplazado `--space-m` hacia abajo y a la derecha (`::before`). El pie de foto se mantiene.
