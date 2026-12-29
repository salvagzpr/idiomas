# Idiomas

> Normas comunes de los proyectos personales: leer antes el CLAUDE.md de salvagzpr/ops (privado). Si hay conflicto, prevalecen las de este archivo.

Aplicación para consultar, añadir y repasar el vocabulario de Salvador en español, inglés, portugués de Brasil y francés, con conectores y gramática breve. Acompaña al widget «Idiomas».

- Publicado en: https://salvagzpr.github.io/idiomas/ (GitHub Pages, rama `main`)
- Datos: hoja «Vocabulario» y hoja privada «Idiomas - progreso», a través de un Apps Script con clave. El script y su documentación están en `salvagzpr/widget-vocabulario` (privado).
- Visibilidad: público, porque GitHub Pages lo exige. Solo código.

## Normas propias
- Repositorio público: nunca palabras personales, direcciones del script, identificadores de hojas, claves ni el enlace personal.
- La hoja y el script los comparten el widget y la aplicación «Francés»: no cambiar sus columnas, pestañas ni las respuestas públicas del script.
- El enlace personal solo se muestra si falta o falla; con él puesto, va plegado al final de «Progreso».
- Cada idioma es una calle con materiales propios. No volver a fichas redondeadas ni a un fondo de color fijo.
- Al publicar un cambio, subir `V` en `sw.js` y los `?v=` de `index.html`.
- Tras cada cambio medianamente significativo, actualizar los `.md` afectados y subirlos en el mismo turno, sin esperar a que se pida.
- Un tema por archivo, menos de 200 líneas y a ser posible menos de 80. Todo `.md` nuevo se añade a este índice.

## Índice
- `docs/pendientes.md`: punto de retorno. Leerlo primero.
- `docs/funcionamiento.md`: archivos, datos y sincronización.
- `docs/diseno.md`: la idea de las cuatro calles.
- `docs/gramatica.md`: conectores, reglas, falsos amigos, tiempos verbales, verbos, preposiciones, expresiones y dictado; cómo añadir más.
- `docs/revision-fuentes.md`: qué se ha contrastado, con qué fuente y qué falta.
- `docs/decisiones.md`: decisiones y descartes, con su motivo.
- `docs/aprendizajes.md`: errores resueltos, límites y trucos.
- `docs/pruebas.md`: cómo probar antes de publicar.
- `NOVEDADES.md`: cambios en lenguaje de uso.
