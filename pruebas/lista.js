const ListaEnlazada = require('../src/estructuras/ListaEnlazada');

function verificar(caso, lista, cabeza, cola, tamanio) {
  const correcto =
    lista.cabeza.dato === cabeza &&
    lista.cola.dato === cola &&
    lista.obtenerTamanio() === tamanio &&
    lista.aArreglo().length === tamanio;

  console.log(correcto ? 'OK' : 'FALLA', caso, lista.aArreglo());
}

const final = new ListaEnlazada();

final.agregarAlFinal('Vacunación');
verificar('1. Al final, lista vacía', final, 'Vacunación', 'Vacunación', 1);
console.log('cabeza y cola son el mismo nodo:', final.cabeza === final.cola);

final.agregarAlFinal('Control');
verificar('2. Al final, un nodo', final, 'Vacunación', 'Control', 2);

final.agregarAlFinal('Limpieza');
verificar('3. Al final, varios nodos', final, 'Vacunación', 'Limpieza', 3);

const inicio = new ListaEnlazada();

inicio.agregarAlInicio('Control');
verificar('4. Al inicio, lista vacía', inicio, 'Control', 'Control', 1);

inicio.agregarAlInicio('Vacunación');
verificar('5. Al inicio, un nodo', inicio, 'Vacunación', 'Control', 2);

inicio.agregarAlInicio('Urgencia');
verificar('6. Al inicio, varios nodos', inicio, 'Urgencia', 'Control', 3);
