# Adopta · opción A «Catálogo»

Estado: aprobado por el usuario (opción A del tablero `adopta.html`, con la recomendación: sin filtro por ahora). Rama: `feat/redesign`.

- **Intención:** que quien busca gato encuentre uno y pueda preguntar por él. Antes 7 de cada 10 tarjetas mostraban imagen rota, cada tarjeta enlazaba a `/gatos/:id` (que no existe) y no había forma de contactar.
- **Enfoques:** A (catálogo) elegida; B (gato destacado) descartada porque obligaba a decidir el destacado; C (fichas horizontales) descartada por poco visual.
- **Estructura:** h1 «Adopta un gato» con una frase; h2 con el recuento («59 gatos buscan casa»); rejilla de 2 columnas en móvil y 4 desde 768px, 12 gatos por página; ficha 4:5 con nombre, «Macho · 7 años», descripción, etiquetas (Esterilizado, Con chip) y «Preguntar por {nombre}»; paginación «← Anteriores · Página X de Y · Siguientes →», que vuelve al principio de la lista; banda oscura «Cómo adoptar» en 3 pasos con «Quiero adoptar».
- **Contacto:** `adoptionMailto(nombre?)` en `src/consts/contact.ts`, con el asunto «Quiero adoptar a {nombre}» y el cuerpo relleno. La dirección sigue siendo el placeholder `xxx@gmail.com`.
- **Fotos:** si la URL falla, la ficha muestra el icono de gato.
- **Fuera de alcance:** filtro por sexo (necesita un parámetro en `/cats` del backend); página de detalle; ocultar gatos fallecidos (`has_passed_away`), que hoy el backend devuelve.
- **Borrador:** la frase de entrada y los 3 pasos.
