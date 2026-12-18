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
