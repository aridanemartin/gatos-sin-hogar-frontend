# Fase 3 · Error/404 (A) y editor de gatos (A)

Estado: aprobado por el usuario (tablero `fase3.html`, opción A en las dos partes). Rama: `feat/redesign`.

## Error / 404 · «Centrada y amable»
- `ErrorScreen`: el gato desconcertado, el código pequeño («Error 404»), el mensaje como h1, una descripción opcional y, por defecto, «Ver gatos en adopción» (principal) y «Volver al inicio».
- Se usa para las rutas que no existen, para `/dashboard` y cuando falla la carga de un gato en el editor («No se pudo cargar este gato»).
- Se elimina `NotFoundPage`, que no se usaba.

## Editor de gatos · «Una columna por bloques»
- Una columna de 720 px como máximo con cuatro bloques `fieldset`/`legend`: Foto y datos básicos · Salud · Sobre el gato · Ubicación. Barra fija abajo con «Cancelar» (vuelve atrás) y «Guardar cambios».
- El título dice «Nuevo gato» al crear y «Editar a {nombre}» al editar. El enlace de vuelta va a Adopta, porque `/dashboard` no tiene página.
- Sexo en español; raza y clínica son selects con una opción vacía; la clínica sale de `/clinics` en vez de escribirse a mano.
- Arreglos: la foto de un gato nuevo se sube con el id que devuelve el servidor; solo se avisa de éxito si el servidor responde bien; los errores de validación marcan los campos y el aviso dice «Revisa los campos marcados en rojo»; la raza se rellena al editar; la fecha de nacimiento se rellena (la API manda ISO completo); el editor carga aunque la base de datos no tenga `has_leukemia`.
- Fuera de alcance (backend): el INSERT de `/cats` tiene 13 `?` para 15 columnas, así que crear un gato falla siempre; el UPDATE escribe `has_leukemia`, una columna que la base local no tiene, así que guardar falla en local.
