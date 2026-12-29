# Gramática y uso

- `gramatica.js`: conectores por función y reglas con ejercicios.
- `tiempos.js`: 59 tiempos verbales y una tabla de 16 equivalencias entre las cuatro lenguas. El tercer campo dibuja la línea del tiempo: `20` es un punto, `10-55` un tramo y 55 es ahora.
- `material.js`: falsos amigos (en español, palabras que se confunden), verbos, preposiciones y expresiones. 337 fichas, de 19 a 24 por idioma y apartado.

## Origen
Los textos los ha escrito Claude y no los ha revisado un hablante nativo. Lo contrastado y lo corregido, con sus fuentes, está en `revision-fuentes.md`.

## Añadir fichas a `material.js`
Una línea por ficha, con campos separados por `|`; el orden está en el comentario de cada bloque. Lo que va entre llaves es lo que se pregunta.

- Las formas falsas no pueden ser válidas en esa frase con otro sentido.
- Traducciones o equivalencias distintas dentro de cada idioma: salen como opciones rivales.
- No cambiar la primera columna de una ficha ya usada: es la clave de su progreso.

## Reglas de las preguntas
- Falsos amigos: del significado y de cómo se dice la palabra española; la trampa siempre está entre las opciones.
- Tiempos: se elige la forma que falta; en español, el nombre del tiempo.
- Verbos: se eligen y, desde el nivel 2 con escritura activada, se escriben. Una letra errónea cuenta como fallo, porque «drank» y «drunk» solo se diferencian en eso.
- Dictado: palabras de la hoja o sus ejemplos de 3 a 12 palabras, con la voz del dispositivo. Lleva progreso aparte (`d:`) y no mide lo mismo que el significado. Las tildes no restan, pero se avisan; hasta un 25 % de palabras falladas es «casi».

Prefijos de las claves: `g:` conector, `r:` regla, `f:` falso amigo, `t:` tiempo, `v:` verbo, `p:` preposición, `x:` expresión, `d:` dictado.
