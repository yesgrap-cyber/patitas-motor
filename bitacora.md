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
