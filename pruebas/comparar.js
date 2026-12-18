const Cola = require('../src/estructuras/Cola');

const n = 100000;
const turno = { mascota: 'Lola', tutor: 'Ana Pérez', horaLlegada: '8:00', motivo: 'Vacunación' };

const cola = new Cola();
console.time('Cola: encolar 100.000');
for (let i = 0; i < n; i++) {
  cola.encolar(turno);
}
console.timeEnd('Cola: encolar 100.000');

console.time('Cola: desencolar 100.000');
for (let i = 0; i < n; i++) {
  cola.desencolar();
}
console.timeEnd('Cola: desencolar 100.000');

const arreglo = [];
console.time('Arreglo: push 100.000');
for (let i = 0; i < n; i++) {
  arreglo.push(turno);
}
console.timeEnd('Arreglo: push 100.000');

console.time('Arreglo: shift 100.000');
for (let i = 0; i < n; i++) {
  arreglo.shift();
}
console.timeEnd('Arreglo: shift 100.000');
