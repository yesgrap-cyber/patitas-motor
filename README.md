# patitas-motor

Motor v0.2 de la veterinaria Patitas (Envigado). Guarda el historial clínico de cada mascota, organiza la sala de espera con urgencias primero y permite deshacer y rehacer registros. Las estructuras de datos están hechas desde cero en JavaScript, con Node.js.

## Cómo ejecutar

    node src/reporte.js
    node src/simulacion.js

## Qué hace

- Reporte de historiales con el costo total de cada mascota y su última vacunación.
- Simulación de la mañana del sábado: atiende las urgencias primero, calcula las esperas, registra cada atención y corrige un error con deshacer.
- Si se llama al siguiente con la sala vacía, muestra un mensaje y no falla.

## Pruebas

    node pruebas/nodos.js
    node pruebas/lista.js
    node pruebas/edicion.js
    node pruebas/cola.js
    node pruebas/comparar.js
    node pruebas/pila.js
    node pruebas/editor.js
    node pruebas/catalogo.js
    node pruebas/busqueda.js
    node pruebas/recursivas.js

## Estructuras

- `Nodo`: guarda una atención y la referencia al siguiente nodo.
- `ListaEnlazada`: historial de una mascota, con `cabeza`, `cola` y `tamanio`.
- `Cola`: sala de espera FIFO, con `frente` y `final`.
- `Pila`: LIFO con nodos, con `tope`.
- `Recepcion`: dos colas, urgencias y generales, con las urgencias primero.
- `Editor`: agrega y elimina atenciones con deshacer y rehacer, usando dos pilas.
- `RegistroClinico`: un `Map` con un historial por mascota.

Ver también `bitacora.md`.
