# Pruebas

La prueba automática, `prueba_idiomas.py` (Playwright con un script simulado), está en `salvagzpr/widget-vocabulario/pruebas/`, porque usa palabras de la hoja.

Antes de publicar:
1. `node --check` en todos los `.js`.
2. Pasar la prueba: enlace, cuatro idiomas, tandas, añadir, corregir, borrar, sin conexión y recarga. Debe acabar con `ERRORES []`.
3. Mirar capturas a tamaño de móvil, de día y de noche.
4. Tras publicar, abrir la página real y comprobar que lee la hoja.
