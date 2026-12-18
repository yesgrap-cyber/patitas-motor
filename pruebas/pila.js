const Pila = require('../src/estructuras/Pila');

const pila = new Pila();
console.log('Desapilar en pila vacía:', pila.desapilar(), '| tope:', pila.verTope());

pila.apilar(10);
pila.apilar(20);
pila.apilar(30);
console.log('Tamaño:', pila.tamanio(), '| tope:', pila.verTope());

const salida = [pila.desapilar(), pila.desapilar(), pila.desapilar()];
console.log(salida.join() === '30,20,10' ? 'OK' : 'FALLA', 'sale el último primero:', salida.join(', '));
console.log('Pila vacía:', pila.estaVacia(), pila.tope, pila.tamanio());
