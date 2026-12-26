# Página «Dona» (opción B)

**Por qué:** `/dona` no existía (el menú y el botón «Haz una donación» llevaban a un 404). La página tiene que explicar que se puede donar por Teaming, comprar pienso o ayudar con el tratamiento de un animal, según se pida en Instagram.

**Elegida:** la opción B del tablero `dona.html`.
- Descartada A (tres tarjetas iguales): explica poco de cada forma.
- Descartada C (lista numerada con lateral fijo): en móvil los botones quedan lejos de su explicación.

## Diseño
- **Banda oscura de Teaming:**
  - qué es Teaming y en qué se gasta lo recaudado, tomado de la página del grupo (comida, esterilizaciones, revisiones, desparasitaciones);
  - tres pasos para unirse;
  - recuadro con el logo oficial de Teaming en blanco, «1 € al mes», «Nuestro grupo en Teaming desde 2015» (dato de Teaming), el botón «Unirme en Teaming» y la dirección visible `teaming.net/gatossinhogargc`, para que se vea a dónde lleva.
- **«Ayuda puntual»:**
  - filas de pienso y tratamientos;
  - un único botón a Instagram;
  - una foto real de un voluntario en una colonia.
- **Para que parezca más fiable:**
  - el logo real de Teaming;
  - el año real en que se creó el grupo;
  - la dirección del enlace a la vista;
  - una foto real.
  - Sin cifras de socios ni de lo recaudado: cambian y quedarían desfasadas.
- `TEAMING_URL` e `INSTAGRAM_URL` van en `@consts/contact`. El Instagram es provisional hasta que se confirme la cuenta; el pie de página usa la misma constante.
- Todo el texto es un borrador.
