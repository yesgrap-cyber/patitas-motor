const Nodo = require('../src/estructuras/Nodo');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');
const Cola = require('../src/estructuras/Cola');
const Pila = require('../src/estructuras/Pila');

const verificar = (nombre, bien) => {
  console.log(bien ? 'OK' : 'FALLA', nombre);
};

const nodo = new Nodo('A');
const otro = new Nodo('B');
nodo.siguiente = otro;
verificar('Nodo: enlaza con otro nodo', nodo.dato === 'A' && nodo.siguiente === otro);
verificar('Nodo: un nodo nuevo termina en null', otro.siguiente === null);

const lista = new ListaEnlazada();
lista.agregarAlFinal('B');
lista.agregarAlFinal('C');
lista.agregarAlInicio('A');
verificar('ListaEnlazada: agrega al inicio y al final', lista.aArreglo().join() === 'A,B,C' && lista.obtenerTamanio() === 3);

const vacia = new ListaEnlazada();
verificar('ListaEnlazada: eliminar en lista vacía devuelve null', vacia.eliminar(() => true) === null);

const unica = new ListaEnlazada();
unica.agregarAlFinal('A');
unica.eliminar((d) => d === 'A');
verificar('ListaEnlazada: eliminar el único nodo la deja vacía', unica.cabeza === null && unica.cola === null && unica.obtenerTamanio() === 0);

const cola = new Cola();
cola.encolar(1);
cola.encolar(2);
cola.encolar(3);
verificar('Cola: sale primero el que llegó primero', cola.desencolar() === 1 && cola.verFrente() === 2 && cola.tamanio() === 2);

const colaVacia = new Cola();
verificar('Cola: desencolar en cola vacía devuelve null', colaVacia.desencolar() === null && colaVacia.frente === null && colaVacia.final === null);

const pila = new Pila();
pila.apilar(1);
pila.apilar(2);
pila.apilar(3);
verificar('Pila: sale primero el último que entró', pila.desapilar() === 3 && pila.verTope() === 2 && pila.tamanio() === 2);

const pilaVacia = new Pila();
verificar('Pila: desapilar en pila vacía devuelve null', pilaVacia.desapilar() === null && pilaVacia.estaVacia());
