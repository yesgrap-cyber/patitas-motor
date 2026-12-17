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
