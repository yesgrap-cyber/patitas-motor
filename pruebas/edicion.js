const ListaEnlazada = require('../src/estructuras/ListaEnlazada');

function crearLista(datos) {
  const lista = new ListaEnlazada();
  for (const dato of datos) {
    lista.agregarAlFinal(dato);
  }
  return lista;
}

const es = (valor) => (dato) => dato === valor;

function verificar(caso, lista, esperado) {
  const vacia = esperado.length === 0;
  const correcto =
    JSON.stringify(lista.aArreglo()) === JSON.stringify(esperado) &&
    lista.tamanio === esperado.length &&
    (vacia
      ? lista.cabeza === null && lista.cola === null
      : lista.cabeza.dato === esperado[0] &&
        lista.cola.dato === esperado[esperado.length - 1] &&
        lista.cola.siguiente === null);

  console.log(correcto ? 'OK' : 'FALLA', caso, lista.aArreglo());
}

let lista = crearLista(['A', 'B', 'C']);
console.log('buscar B:', lista.buscar(es('B')), '| buscar Z:', lista.buscar(es('Z')));

lista.insertarDespuesDe(es('A'), 'X');
verificar('Insertar en medio', lista, ['A', 'X', 'B', 'C']);

lista = crearLista([]);
console.log('Eliminado:', lista.eliminar(es('A')));
verificar('1. Eliminar en lista vacía', lista, []);

lista = crearLista(['A']);
console.log('Eliminado:', lista.eliminar(es('A')));
verificar('2. Eliminar el único nodo', lista, []);

lista = crearLista(['A', 'B', 'C']);
console.log('Eliminado:', lista.eliminar(es('A')));
verificar('3. Eliminar la cabeza', lista, ['B', 'C']);

lista = crearLista(['A', 'B', 'C']);
console.log('Eliminado:', lista.eliminar(es('C')));
verificar('4. Eliminar la cola', lista, ['A', 'B']);

lista = crearLista(['A', 'B', 'C']);
console.log('Eliminado:', lista.eliminar(es('Z')));
verificar('5. Eliminar algo que no existe', lista, ['A', 'B', 'C']);

lista = crearLista(['A', 'B', 'C']);
lista.insertarDespuesDe(es('C'), 'D');
verificar('6. Insertar después de la cola', lista, ['A', 'B', 'C', 'D']);

lista = crearLista(['A', 'B', 'C']);
console.log('Eliminado:', lista.eliminar(es('B')));
verificar('7. Eliminar un nodo intermedio', lista, ['A', 'C']);
