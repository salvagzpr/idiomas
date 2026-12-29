# Funcionamiento

| Archivo | Qué hace |
| --- | --- |
| `index.html` | Estructura y carga |
| `app.js` | Pantallas: calle, practicar, gramática, buscar, corregir y progreso |
| `datos.js` | Copia local, cola de pendientes, enlace personal y sincronización |
| `quiz.js` | Motor de preguntas y repaso espaciado |
| `gramatica.js` | Conectores y reglas |
| `tiempos.js` | Tiempos verbales, su línea y las equivalencias |
| `material.js` | Falsos amigos, verbos, preposiciones y expresiones |
| `calle.js` | Fondos y placas en SVG, con luz según la hora |
| `sw.js` | Uso sin conexión |

## Datos
- Lee toda la hoja de una vez y guarda una copia en el dispositivo. Lo nuevo entra en una cola que se sube al tener conexión.
- El progreso se guarda fuera de la hoja de palabras. Si dos dispositivos difieren, se conserva el registro con más respuestas.
- Añadir una palabra guarda también definición, ejemplo, traducción, etimología y acepciones cuando el diccionario las da. Lo que falte lo completa el script cada hora.

## Enlace personal
- Llega en `#enlace=`, se guarda en el dispositivo y se borra de la barra de direcciones. Contiene la dirección del script y la clave.
- Otro dispositivo se conecta con el QR de «Progreso».

## Entrada desde el widget
- `?ir=buscar&l=en` abre el buscador en ese idioma. La dirección no lleva ningún dato personal.

## Repaso
- Acertar sube de nivel y aleja la siguiente vez; fallar la devuelve al principio y la repite al final de la tanda. Dominada: cuatro aciertos en días distintos.
