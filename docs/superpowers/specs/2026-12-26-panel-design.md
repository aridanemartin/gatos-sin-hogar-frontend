# Panel interno: opción A «Lista de gatos»

**Por qué:** `/dashboard` era un 404. Para editar un gato había que saberse la URL y no había forma de salir.

**Elegida:** A, la lista de gatos (tablero `dashboard.html`). Las otras opciones eran B (resumen con cifras: una pantalla más y necesita la lista igualmente) y C (menú lateral y fichas: con 60 gatos obliga a bajar mucho y la barra de pestañas choca con la barra de guardar del editor).

## Diseño

- **Cabecera del panel** (`DashboardHeader`), oscura (`--color-ink-deep`), en toda ruta `/dashboard*` en lugar de la cabecera pública:
  - «Panel», enlace «Gatos», «Ver la web» y el botón «Salir» (`POST /auth/logout`, limpia la sesión y vuelve a `/`).
  - Decisión propia: Voluntarios, Tareas y Vacunas no salen en el menú hasta que tengan pantalla real; hoy son páginas vacías.
- **Portada `/dashboard`:**
  - h1 «Gatos» y el botón «+ Nuevo gato».
  - Buscador por nombre.
  - Filtros con su número: En adopción, Fallecidos, Sin foto y Todos. Son botones con `aria-pressed`.
  - Lista de filas con foto o icono, nombre, «Sexo · edad», avisos en rojo (Sin foto · Sin ubicación · Sin descripción), ubicación, estado y «Editar».
  - En escritorio la lista va en columnas con cabecera; en móvil, filas compactas.
- **Datos:** endpoint nuevo `GET /cats/admin`, con sesión. Devuelve todos los gatos, fallecidos incluidos, con el nombre de la ubicación unido y la foto firmada. El filtrado y la búsqueda se hacen en el cliente (son unos 60 gatos).
- Sin paginación por ahora; si pasa de unos 300 gatos, se pagina en el servidor.
- El editor enlaza «← Gatos» a `/dashboard`. Tras iniciar sesión se va a `/dashboard`.
- `GENDER_LABEL` y `ageLabel` se mueven a `src/utils/catLabels.ts` para compartirlos con Adopta.
