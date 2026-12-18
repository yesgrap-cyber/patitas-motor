# patitas-motor

Motor v1.0 de la veterinaria Patitas (Envigado). Guarda el historial clínico de cada mascota, organiza la sala de espera con urgencias primero, permite deshacer y rehacer registros y recorre el catálogo de servicios. Las estructuras de datos están hechas desde cero en JavaScript, con Node.js y sin librerías.

## Cómo ejecutar

Se necesita Node.js. No hay que instalar nada.

    git clone https://github.com/yesgrap-cyber/patitas-motor.git
    cd patitas-motor
    node demo.js

`demo.js` muestra todo el motor en cinco secciones: el catálogo, la simulación de la mañana, la corrección con deshacer y rehacer, los historiales finales y la búsqueda de un servicio con su ruta y su precio de paquete.

Otros comandos:

    node src/reporte.js
    node src/simulacion.js

## Pruebas

    node pruebas/todo.js

Muestra OK o FALLA para un caso normal y un caso borde de cada estructura. Cada MiniReto tiene además su propia prueba en `pruebas/`:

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

## Estructuras y su uso en Patitas

En `src/estructuras/`:

- `Nodo`: guarda un dato y la referencia al siguiente nodo. Es la pieza de las demás estructuras.
- `ListaEnlazada`: historial clínico de cada mascota, con `cabeza`, `cola` y `tamanio`.
- `Cola`: sala de espera. Sale primero el que llegó primero (FIFO).
- `Pila`: acciones del editor. Sale primero la última que entró (LIFO).

En `src/dominio/`:

- `RegistroClinico`: un `Map` con un historial por mascota.
- `Recepcion`: dos colas, urgencias y generales. Las urgencias se atienden primero.
- `Editor`: agrega y elimina atenciones y permite deshacer y rehacer con dos pilas.
- `catalogo`: el catálogo de servicios anidado y sus funciones recursivas.

## Complejidad

n es la cantidad de elementos de la estructura.

| Estructura | Operaciones y complejidad |
|---|---|
| Nodo | Crearlo: O(1) |
| ListaEnlazada | agregarAlFinal, agregarAlInicio y obtenerTamanio: O(1). buscar, insertarDespuesDe, eliminar y recorrer: O(n) |
| Cola | encolar, desencolar y verFrente: O(1) |
| Pila | apilar, desapilar y verTope: O(1) |
| RegistroClinico | registrarAtencion: O(1) |
| Recepcion | registrarLlegada y llamarSiguiente: O(1) |
| Editor | agregar y rehacer una adición: O(1). eliminar y deshacer una adición: O(n) |
| catalogo (recursivo) | contarServicios, listarCatalogo, profundidad, buscarServicio, rutaDeServicio, precioPaquete y serviciosEnRango: O(n), con n igual a las categorías más los servicios |

Ver también `bitacora.md`.
