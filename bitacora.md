# Bitácora: Patitas

## MiniReto 1: El repositorio y el nodo

Cada atención es un nodo (una caja) con su `dato` y una flecha `siguiente`.

### Diagrama

```
cabeza
  |
  v
[Vacunación | *] --> [Control de peso | *] --> [Limpieza dental | *] --> null
      n1                      n2                        n3
```

### Perder un enlace

Hice `n1.siguiente = null`:

```
cabeza
  |
  v
[Vacunación | null]     [Control de peso | *] --> [Limpieza dental | *] --> null
```

**Qué pasa:** el recorrido solo imprime la vacunación y el costo total baja de $275.000 a $85.000.

**Por qué:** el `while` avanza siguiendo `siguiente`. Como el primer nodo ahora apunta a `null`, el ciclo termina ahí. Los otros dos nodos todavía existen porque las variables `n2` y `n3` los guardan, pero desde `cabeza` ya no se puede llegar a ellos. Sin esas variables, esas atenciones se perderían.

## MiniReto 2: El historial como lista enlazada

`V` = Vacunación, `C` = Control de peso, `L` = Limpieza dental, `U` = Urgencia.

### Agregar al final

```
1. Lista vacía
   antes:    cabeza = null, cola = null
   después:  cabeza, cola --> [V] --> null
   cambia:   cabeza y cola apuntan al nuevo

2. Un nodo
   antes:    cabeza, cola --> [V] --> null
   después:  cabeza --> [V] --> [C] <-- cola
   cambia:   cola.siguiente y cola

3. Varios nodos
   antes:    cabeza --> [V] --> [C] <-- cola
   después:  cabeza --> [V] --> [C] --> [L] <-- cola
   cambia:   cola.siguiente y cola
```

### Agregar al inicio

```
4. Lista vacía
   antes:    cabeza = null, cola = null
   después:  cabeza, cola --> [C] --> null
   cambia:   cabeza y cola apuntan al nuevo

5. Un nodo
   antes:    cabeza, cola --> [C] --> null
   después:  cabeza --> [V] --> [C] <-- cola
   cambia:   nuevo.siguiente y cabeza

6. Varios nodos
   antes:    cabeza --> [V] --> [C] <-- cola
   después:  cabeza --> [U] --> [V] --> [C] <-- cola
   cambia:   nuevo.siguiente y cabeza
```

En todos los casos `tamanio` aumenta en 1.

### Complejidad

| Método | Complejidad | Por qué |
|---|---|---|
| agregarAlFinal | O(1) | Usa `cola`, no recorre la lista |
| agregarAlInicio | O(1) | Usa `cabeza`, no recorre la lista |
| recorrer | O(n) | Visita cada nodo una vez |
| aArreglo | O(n) | Recorre la lista y guarda cada dato |
| estaVacia | O(1) | Solo revisa `cabeza` |
| obtenerTamanio | O(1) | Devuelve `tamanio` sin contar |

## MiniReto 3: Corregir el historial sin romper la cadena

### Dibujos de eliminación

```
1. Eliminar la cabeza (A)
   antes:    cabeza --> [A] --> [B] --> [C] <-- cola
   después:  cabeza --> [B] --> [C] <-- cola
   cambia:   cabeza = A.siguiente

2. Eliminar un nodo intermedio (B)
   antes:    cabeza --> [A] --> [B] --> [C] <-- cola
   después:  cabeza --> [A] --> [C] <-- cola
   cambia:   anterior.siguiente = B.siguiente  (A apunta a C)

3. Eliminar la cola (C)
   antes:    cabeza --> [A] --> [B] --> [C] <-- cola
   después:  cabeza --> [A] --> [B] --> null
                                 ^
                                cola
   cambia:   anterior.siguiente = null y cola = anterior
```

Casos especiales: si la lista tiene un solo nodo, `cabeza` y `cola` pasan a `null`. Si la lista está vacía o el dato no existe, no se cambia nada y devuelve `null`.

### Complejidad

| Método | Complejidad | Por qué |
|---|---|---|
| buscar | O(n) | En el peor caso revisa todos los nodos |
| insertarDespuesDe | O(n) | Hay que encontrar el nodo; cambiar las flechas es O(1) |
| eliminar | O(n) | Hay que encontrar el nodo; cambiar las flechas es O(1) |

### ¿Por qué eliminar la cola requiere recorrer la lista?

Al eliminar la cola, la nueva cola es el nodo anterior. En una lista simplemente enlazada cada nodo solo apunta al siguiente, así que desde la cola no se puede retroceder. Para llegar al anterior hay que empezar en la cabeza y avanzar hasta el penúltimo nodo, que cuesta O(n).

## MiniReto 4: Patitas v0.1

`RegistroClinico` guarda un `Map` donde la clave es la mascota y el valor es su `ListaEnlazada`. Si la mascota no tiene historial, `registrarAtencion` lo crea y agrega la atención al final.

La última vacunación se busca con `buscar`, sin usar índices. Si no hay ninguna, el reporte dice "sin registro".

### Lista enlazada vs. arreglo

| Operación | ListaEnlazada | Arreglo | Por qué |
|---|---|---|---|
| Agregar al final | O(1) | O(1) | La lista usa `cola`; el arreglo usa `push` |
| Agregar al inicio | O(1) | O(n) | La lista cambia `cabeza`; el arreglo corre todos los elementos |
| Acceder a la atención número k | O(n) | O(1) | La lista debe avanzar k nodos; el arreglo va directo al índice |
| Buscar | O(n) | O(n) | Las dos revisan elemento por elemento |
| Eliminar la primera | O(1) | O(n) | La lista mueve `cabeza`; el arreglo corre todos los elementos |

Conviene la lista cuando hay muchas inserciones y eliminaciones al inicio. Conviene el arreglo cuando se accede mucho por posición.

## MiniReto 5: La sala de espera, una cola de turnos

### Dibujo

Se encolan Lola, Toby y Mía, y se desencola una vez.

```
Después de encolar a Lola, Toby y Mía
frente                         final
  |                              |
  v                              v
[Lola | *] --> [Toby | *] --> [Mía | *] --> null

Después de desencolar una vez (sale Lola)
          frente               final
            |                    |
            v                    v
          [Toby | *] --> [Mía | *] --> null
```

Al desencolar solo cambia `frente`. Al encolar solo cambian `final.siguiente` y `final`. Si la cola queda vacía, `frente` y `final` pasan a `null`.

### Medición con 100.000 turnos

Se ejecutó `node pruebas/comparar.js` tres veces.

| Operación | Cola con nodos | Arreglo |
|---|---|---|
| Encolar 100.000 turnos | 15 a 18 ms | 4 a 5 ms (`push`) |
| Desencolar 100.000 turnos | 2 ms | 600 ms (`shift`) |

### Complejidad

| Operación | Cola con nodos | Arreglo con push y shift |
|---|---|---|
| Encolar | O(1) | O(1) |
| Desencolar | O(1) | O(n) |
| Ver el frente | O(1) | O(1) |

### Explicación

En la cola, desencolar solo mueve la referencia `frente` al siguiente nodo, sin importar cuántos turnos haya. En el arreglo, `shift()` saca el primer elemento y corre todos los demás una posición, así que el trabajo crece con la cantidad de elementos. Por eso con 100.000 turnos el arreglo tardó unas 300 veces más.

Encolar con nodos fue más lento que `push` porque hay que crear un objeto `Nodo` por cada turno. Aun así las dos son O(1): el tiempo por turno no crece con el tamaño de la cola.

## MiniReto 6: Urgencias primero

Las horas se manejan en minutos desde la medianoche (8:00 son 480). Cada atención dura 20 minutos y hay un solo consultorio.

### Cálculo manual

| Se libera a las | Ya llegaron y esperan | Se atiende | Empieza | Espera |
|---|---|---|---|---|
| 8:00 | Toby | Toby | 8:00 | 0 |
| 8:20 | Max, Luna (urgencia), Simón | Luna | 8:20 | 10 |
| 8:40 | Max, Simón, Kira (urgencia), Nala | Kira | 8:40 | 15 |
| 9:00 | Max, Simón, Nala, Rocky (urgencia) | Rocky | 9:00 | 0 |
| 9:20 | Max, Simón, Nala | Max | 9:20 | 75 |
| 9:40 | Simón, Nala | Simón | 9:40 | 80 |
| 10:00 | Nala | Nala | 10:00 | 80 |

Orden de atención: Toby, Luna, Kira, Rocky, Max, Simón, Nala.

- Espera promedio de urgencias: (10 + 15 + 0) / 3 = 8,33 minutos.
- Espera promedio de generales: (0 + 75 + 80 + 80) / 4 = 58,75 minutos.

Rocky llega a las 9:00, justo cuando el consultorio se libera. Por eso la simulación registra primero todas las llegadas con hora menor o igual a la actual y después llama al siguiente.

### Resultado del programa

`node src/simulacion.js` dio el mismo orden, las mismas horas de atención y las mismas esperas. Los promedios dieron 8,33 y 58,75 minutos. Coincidió con el cálculo manual a la primera, así que no hubo errores que documentar.

### Verificación de las reglas

- Nadie se atiende antes de su hora de llegada: la espera nunca es negativa.
- Ninguna consulta general se atiende con una urgencia esperando: Max, Simón y Nala esperaron hasta que no quedaron urgencias.
- Dentro de cada tipo se respeta el orden de llegada: urgencias Luna, Kira, Rocky; generales Toby, Max, Simón, Nala.

## MiniReto 7: Deshacer y rehacer, la pila

### Decisión: Pila con nodos

La `Pila` se construye con nodos y no con un arreglo. Reutiliza la clase `Nodo`, igual que `Cola` y `ListaEnlazada`, y apilar y desapilar solo cambian la referencia `tope`. Con un arreglo (`push` y `pop`) también serían O(1), pero con nodos no hay que pensar en el tamaño del arreglo.

| Operación | Complejidad | Por qué |
|---|---|---|
| apilar | O(1) | Crea un nodo y cambia `tope` |
| desapilar | O(1) | Mueve `tope` al siguiente |
| verTope | O(1) | Lee `tope` |
| estaVacia | O(1) | Compara `tope` con `null` |
| tamanio | O(1) | Devuelve `cantidad` |

### Cómo funciona el editor

Cada acción es un objeto con su `nombre`, `hacer` (aplicarla) y `revertir` (deshacerla). `ejecutar` la aplica, la apila en la pila de deshacer y vacía la pila de rehacer. `deshacer` desapila una acción, la revierte y la pasa a la pila de rehacer. `rehacer` hace el camino contrario. Si la pila está vacía, devuelven `false` y no hacen nada.

Para revertir una eliminación en el mismo lugar, `eliminar` guarda el nodo anterior: si no había anterior, se vuelve a agregar al inicio, y si lo había, se inserta después de él.

### Traza

El tope de cada pila es el primero de la lista.

| Paso | Historial | Pila de deshacer | Pila de rehacer |
|---|---|---|---|
| 1. agregar A | A | agregar A | (vacía) |
| 2. agregar B | A, B | agregar B, agregar A | (vacía) |
| 3. eliminar A | B | eliminar A, agregar B, agregar A | (vacía) |
| 4. deshacer | A, B | agregar B, agregar A | eliminar A |
| 5. deshacer | A | agregar A | agregar B, eliminar A |
| 6. rehacer | A, B | agregar B, agregar A | eliminar A |
| 7. agregar C | A, B, C | agregar C, agregar B, agregar A | (vacía) |
| 8. rehacer | A, B, C | agregar C, agregar B, agregar A | (vacía) |

En el paso 7, la acción nueva vació la pila de rehacer, por eso el paso 8 no tiene ningún efecto. `node pruebas/editor.js` dio el mismo historial y las mismas pilas, y la traza a mano coincidió.

## MiniReto 8: Patitas v0.2, la recepción completa

### Corrección del error de la recepcionista

Cuando se atiende a Luna (8:20), la atención se registra por error en el historial de Kira. Se detecta el error y se corrige:

| Paso | Historial de Kira | Historial de Luna | Pila de deshacer | Pila de rehacer |
|---|---|---|---|---|
| Registra la atención de Luna en Kira | Intoxicación | (no existe) | agregar Intoxicación, agregar Control de vacunas | (vacía) |
| Deshacer | (vacío) | (no existe) | agregar Control de vacunas | agregar Intoxicación |
| Registra la atención de Luna en Luna | (vacío) | Intoxicación | agregar Intoxicación, agregar Control de vacunas | (vacía) |

Más tarde, a las 8:40, Kira recibe su propia atención (Herida en pata) en su historial, que quedó sin la atención de Luna.

### Resultado de la mañana

`node src/simulacion.js` corre la mañana completa sin errores. El orden, las horas y las esperas son los del cálculo manual del MiniReto 6, y los promedios siguen en 8,33 y 58,75 minutos. Las siete atenciones quedan registradas, cada una en el historial de su mascota. Al llamar al siguiente con la sala vacía, muestra un mensaje y no falla.

### Estructuras del motor

| Estructura | Principio | Uso en Patitas | Complejidad de sus operaciones principales |
|---|---|---|---|
| Nodo | (pieza básica) | Guarda un dato y la referencia al siguiente | Crearlo: O(1) |
| ListaEnlazada | Secuencial | Historial clínico de cada mascota | agregarAlFinal y agregarAlInicio O(1); buscar, insertarDespuesDe, eliminar y recorrer O(n) |
| Cola | FIFO | Sala de espera, una por tipo de turno | encolar y desencolar O(1) |
| Pila | LIFO | Acciones para deshacer y rehacer | apilar y desapilar O(1) |
| RegistroClinico | Índice por mascota | Un historial por cada mascota | registrarAtencion O(1) |
| Recepcion | FIFO con prioridad | Dos colas: urgencias primero, luego generales | registrarLlegada y llamarSiguiente O(1) |
| Editor | LIFO | Agregar y eliminar atenciones con dos pilas | agregar y rehacer una adición O(1); eliminar y deshacer una adición O(n) |

En `Editor`, eliminar y deshacer una adición cuestan O(n) porque deben buscar el nodo en la lista.

### Versiones

| MiniRetos | Versión | Qué hice |
|---|---|---|
| 1 a 4 | v0.1 | Nodo, lista enlazada, registro clínico y reporte |
| 5 a 8 | v0.2 | Cola, urgencias, pila con deshacer y rehacer, y simulación completa |

## MiniReto 9: El catálogo de servicios anidado

### Diseño de cada función

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| contarServicios | Una categoría sin subcategorías: el ciclo no entra y devuelve solo sus servicios | Cada subcategoría es una categoría más pequeña, con un nivel menos | Sus servicios más lo que cuenta cada subcategoría |
| listarCatalogo | Una categoría sin subcategorías: imprime su nombre y sus servicios y termina | Se llama con cada subcategoría y `nivel + 1` | No devuelve nada: imprime el nombre, los servicios y luego las subcategorías con más sangría |
| profundidad | Una categoría sin subcategorías: devuelve 1 | Se llama con cada subcategoría | 1 más la mayor profundidad entre sus subcategorías |

El caso base es implícito: no hay un `if`. Cuando una categoría no tiene subcategorías, el `for...of` no entra y no se hace ninguna llamada recursiva.

La sangría usa `' '.repeat(nivel * 2)`, con dos espacios por nivel.

### Resultados

| Prueba | Resultado |
|---|---|
| contarServicios del catálogo original | 9 |
| profundidad del catálogo original | 3 |
| contarServicios de Cirugías | 3 |
| contarServicios con Oftalmología dentro de Especializada | 10 |
| profundidad con Oftalmología | 4 |

Al agregar Oftalmología, las tres funciones se actualizaron sin cambiar el código, porque la subcategoría nueva tiene la misma forma que las demás.

### Traza de la pila de llamadas: contarServicios(Cirugías)

Cirugías no tiene servicios propios y tiene dos subcategorías: Esterilización (2 servicios) y Limpieza dental (1 servicio). El tope de la pila es el último de la lista.

| Paso | Pila de llamadas | Qué pasa |
|---|---|---|
| 1 | contarServicios(Cirugías) | `total = 0`, empieza el ciclo |
| 2 | contarServicios(Cirugías), contarServicios(Esterilización) | `total = 2`, no tiene subcategorías |
| 3 | contarServicios(Cirugías) | Esterilización devuelve 2, `total = 0 + 2 = 2` |
| 4 | contarServicios(Cirugías), contarServicios(Limpieza dental) | `total = 1`, no tiene subcategorías |
| 5 | contarServicios(Cirugías) | Limpieza dental devuelve 1, `total = 2 + 1 = 3` |
| 6 | (vacía) | Cirugías devuelve 3 |

Las llamadas se apilan al bajar y los resultados se combinan al volver, igual que en la pila del Día 2.

## MiniReto 10: Buscar en profundidad, rutas y paquetes

### Diseño de cada función

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| buscarServicio | Encuentra el nombre en los servicios de la categoría y lo devuelve. Si no hay subcategorías y no está, devuelve `null` | Se busca en cada subcategoría | Si una subcategoría lo encuentra, se devuelve de inmediato y no se sigue buscando (retorno temprano) |
| rutaDeServicio | Encuentra el nombre en la categoría: devuelve `[categoria, servicio]`. Si no existe, `null` | Se busca en cada subcategoría | Al volver, se pone el nombre de la categoría delante de la ruta que llegó |
| sumarServicios (auxiliar de precioPaquete) | Una categoría sin subcategorías: suma solo sus servicios | Se llama con cada subcategoría | Sus servicios más la suma de cada subcategoría |
| precioPaquete | No es recursiva: llama a `sumarServicios` | | Aplica el descuento del 10 % una sola vez, al final |
| serviciosEnRango | Una categoría sin subcategorías: devuelve sus servicios dentro del rango | Se llama con cada subcategoría | Une los servicios propios con los que devuelve cada subcategoría |

La ruta se arma al volver de la recursión. Con Gata: Esterilización devuelve `["Esterilización", "Gata"]`, Cirugías le agrega su nombre y Patitas el suyo, y queda `["Patitas", "Cirugías", "Esterilización", "Gata"]`.

El descuento está separado en `precioPaquete` para que la función recursiva solo sume.

### Pruebas

| Función | Primer nivel (Rabia) | Más profundo (Gata) | Inexistente (Peluquería) |
|---|---|---|---|
| buscarServicio | Rabia, 45.000 | Gata, 280.000 | null |
| rutaDeServicio | Patitas, Vacunas, Rabia | Patitas, Cirugías, Esterilización, Gata | null |

| Otras pruebas | Resultado |
|---|---|
| precioPaquete de Cirugías | 702.000 (780.000 menos el 10 %) |
| precioPaquete de Vacunas | 117.000 |
| precioPaquete de una categoría vacía | 0 |
| serviciosEnRango de 80.000 a 150.000 | Consulta a domicilio, Dermatología, Cardiología, Con anestesia y Triple felina |
| serviciosEnRango sin servicios en el rango | Arreglo vacío |

Para comprobar el retorno temprano, usé una categoría de prueba con una propiedad que lanza un error si alguien la lee. `buscarServicio` encontró el servicio antes de llegar a ella y no hubo error.

### El error más común: descuento en cada llamada recursiva

Si `precioPaquete` aplicara el 10 % dentro de la función recursiva, cada categoría descontaría su propio total y el de sus subcategorías ya descontado:

| Paso | Cálculo | Resultado |
|---|---|---|
| Esterilización | (280.000 + 350.000) × 0,9 = 630.000 × 0,9 | 567.000 |
| Limpieza dental | 150.000 × 0,9 | 135.000 |
| Cirugías | (567.000 + 135.000) × 0,9 = 702.000 × 0,9 | 631.800 |

El resultado incorrecto es 631.800 en vez de 702.000. Es incorrecto porque cada servicio se descuenta dos veces: una en su subcategoría y otra en Cirugías. Con dos descuentos del 10 % queda en el 81 % del precio, o sea un descuento real del 19 % y no del 10 %. Entre más niveles tenga la categoría, más veces se repite. La corrección es sumar todo con una función recursiva y aplicar el descuento una sola vez al final.

## MiniReto 11: El historial, de forma recursiva

### Una lista es un nodo seguido de otra lista más pequeña

Cada método recursivo llama a una función auxiliar que recibe un nodo. El caso base es el nodo `null`.

| Método | Caso base (nodo `null`) | Reducción | Combinación |
|---|---|---|---|
| tamanioRecursivo | 0 | Se pasa `nodo.siguiente` | 1 más el tamaño del resto |
| costoTotalRecursivo | 0 | Se pasa `nodo.siguiente` | El costo del nodo más el costo del resto |
| buscarRecursivo | `null` | Se pasa `nodo.siguiente` | Si el nodo cumple la condición, devuelve su dato; si no, lo que devuelva el resto |
| imprimirAlReves | No hace nada | Se pasa `nodo.siguiente` | Primero llama al resto y después imprime el nodo |

### Por qué la pila de llamadas imprime al revés

`imprimirAlReves` llama primero al resto de la lista y solo después imprime su propio nodo. Así, cada nodo queda esperando en la pila de llamadas hasta que terminan los que vienen después. La última llamada es la del nodo más reciente: termina primero e imprime primero. Después regresa la anterior, y así hasta la cabeza. La pila es LIFO, así que invierte el orden sin usar un arreglo ni una `Pila` propia.

### Comparación con las versiones iterativas

Con los historiales de Lola, Toby y Mía, las versiones recursivas dieron el mismo tamaño, el mismo costo total (275.000, 265.000 y 280.000) y la misma búsqueda que `recorrer` y `buscar`. Con una lista vacía dan 0, 0 y `null`.

### Desbordamiento de pila

Se crearon listas con 1.000, 5.000 y 100.000 atenciones y se ejecutó `tamanioRecursivo()`:

| Atenciones | Resultado |
|---|---|
| 1.000 | 1000 |
| 5.000 | 5000 |
| 100.000 | `RangeError: Maximum call stack size exceeded` |

En este equipo el límite está cerca de 10.000 nodos, y puede cambiar en otro computador.

**Causa:** cada llamada recursiva queda pendiente en la pila de llamadas hasta que termina la siguiente, así que con n nodos hay n llamadas guardadas al mismo tiempo. La pila tiene un tamaño máximo, y con 100.000 nodos se supera. Por eso la recursión sobre una lista cuesta O(n) de memoria, mientras que el ciclo usa O(1).

### Tabla comparativa

| Operación | Iterativa: tiempo | Iterativa: memoria | Recursiva: tiempo | Recursiva: memoria |
|---|---|---|---|---|
| Tamaño | O(n) al recorrer, O(1) con el contador `tamanio` | O(1) | O(n) | O(n) |
| Costo total | O(n) | O(1) | O(n) | O(n) |
| Buscar | O(n) | O(1) | O(n) | O(n) en el peor caso |
| Imprimir al revés | O(n) | O(n), necesita un arreglo o una `Pila` | O(n) | O(n), la pila de llamadas |

### Versión oficial de cada operación

| Operación | Versión oficial | Justificación |
|---|---|---|
| Tamaño | Contador `tamanio` (`obtenerTamanio`) | Es O(1): no recorre nada. La recursiva es solo un ejercicio |
| Costo total | Iterativa, con `recorrer` | Misma velocidad, usa O(1) de memoria y no se desborda con historiales largos |
| Buscar | Iterativa, `buscar` | Igual que el costo total: no corre el riesgo de `RangeError` |
| Imprimir al revés | Recursiva | La alternativa necesita un arreglo o una `Pila` extra, y un historial clínico tiene pocas atenciones, muy por debajo del límite. Si llegara a tener miles, habría que cambiarla por una versión con `Pila` |

## MiniReto 12: Patitas v1.0, lanzamiento

### Resumen de los 12 MiniRetos

| MiniReto | Qué construí |
|---|---|
| 1. La consulta cero | La clase `Nodo` y el recorrido de una cadena de atenciones |
| 2. El historial clínico como lista | `ListaEnlazada` con inserción al inicio y al final en O(1) |
| 3. Corregir el historial | Buscar, insertar después de un nodo y eliminar, con los casos borde |
| 4. Patitas v0.1 | `RegistroClinico` y el reporte de historiales |
| 5. La sala de espera | `Cola` con nodos y su comparación con un arreglo |
| 6. Urgencias primero | `Recepcion` con dos colas y la simulación de la mañana |
| 7. Deshacer y rehacer | `Pila` y `Editor` con dos pilas |
| 8. Patitas v0.2 | La simulación completa, con corrección de un error y la tabla de estructuras |
| 9. El catálogo anidado | Contar, listar y medir la profundidad del catálogo con recursión |
| 10. Rutas y paquetes | Búsqueda con ruta, precio de paquete y servicios en un rango |
| 11. El historial recursivo | Operaciones recursivas sobre la lista y el desbordamiento de pila |
| 12. Patitas v1.0 | Carpetas, `demo.js`, `pruebas/todo.js` y el README de producto |

### Qué estructura elegí para cada problema

| Problema | Estructura | Por qué |
|---|---|---|
| Historial de cada mascota | ListaEnlazada | Crece sin tamaño fijo y agregar al final es O(1) gracias a la cola |
| Encontrar el historial de una mascota por su nombre | Map en `RegistroClinico` | Se llega directo por el nombre, sin recorrer |
| Sala de espera | Cola | Se atiende en orden de llegada, y encolar y desencolar son O(1) |
| Urgencias antes que consultas generales | Dos colas | Cada tipo respeta su orden de llegada y no hace falta ordenar |
| Deshacer y rehacer | Dos pilas | Se revierte primero la última acción, que es el comportamiento de una pila |
| Catálogo con categorías dentro de categorías | Recursión sobre objetos anidados | Cada subcategoría tiene la misma forma que el catálogo |
| Ruta y paquete de un servicio | Recursión con retorno temprano y una función auxiliar | La ruta se arma al volver, y el descuento se aplica una sola vez |
| Imprimir el historial al revés | Recursión | La pila de llamadas invierte el orden. Es la única operación recursiva oficial, porque un historial tiene pocas atenciones |

### Organización final

`src/estructuras/` tiene `Nodo`, `ListaEnlazada`, `Cola` y `Pila`. `src/dominio/` tiene `RegistroClinico`, `Recepcion`, `Editor`, el catálogo y los datos de las atenciones. En la raíz están `demo.js` y `pruebas/todo.js`.
