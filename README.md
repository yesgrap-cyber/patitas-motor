# patitas-motor

Motor v0.1 de historiales clínicos de la veterinaria Patitas (Envigado). Guarda las atenciones de cada mascota y genera un reporte con sus costos. Las estructuras de datos están hechas desde cero en JavaScript, con Node.js.

## Cómo ejecutar

    node src/reporte.js
    node src/simulacion.js

## Pruebas

    node pruebas/nodos.js
    node pruebas/lista.js
    node pruebas/edicion.js
    node pruebas/cola.js
    node pruebas/comparar.js
    node pruebas/pila.js
    node pruebas/editor.js

## Estructuras

- `Nodo`: guarda una atención y la referencia al siguiente nodo.
- `ListaEnlazada`: historial de una mascota, con `cabeza`, `cola` y `tamanio`.
- `Cola`: sala de espera FIFO, con `frente` y `final`.
- `Pila`: LIFO con nodos, con `tope`.
- `Editor`: agrega y elimina atenciones con deshacer y rehacer, usando dos pilas.
- `Recepcion`: dos colas, urgencias y generales, con las urgencias primero.
- `RegistroClinico`: un `Map` con un historial por mascota.

Ver también `bitacora.md`.
