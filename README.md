# patitas-motor

Motor v0.1 de historiales clínicos de la veterinaria Patitas (Envigado). Guarda las atenciones de cada mascota y genera un reporte con sus costos. Las estructuras de datos están hechas desde cero en JavaScript, con Node.js.

## Cómo ejecutar

    node src/reporte.js

## Pruebas

    node pruebas/nodos.js
    node pruebas/lista.js
    node pruebas/edicion.js

## Estructuras

- `Nodo`: guarda una atención y la referencia al siguiente nodo.
- `ListaEnlazada`: historial de una mascota, con `cabeza`, `cola` y `tamanio`.
- `RegistroClinico`: un `Map` con un historial por mascota.

Ver también `bitacora.md`.
