const Nodo = require('../src/estructuras/Nodo');

const n1 = new Nodo({ fecha: '02/02', motivo: 'Vacunación', veterinario: 'Dra. Ríos', costo: 85000 });
const n2 = new Nodo({ fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 });
const n3 = new Nodo({ fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 });


n1.siguiente = n2;
n2.siguiente = n3;
const cabeza = n1;

function imprimirHistorial(inicio) {
  let actual = inicio;
  while (actual !== null) {
    const a = actual.dato;
    console.log(`${a.fecha} | ${a.motivo} | ${a.veterinario} | $${a.costo.toLocaleString('es-CO')}`);
    actual = actual.siguiente;
  }
}

function costoTotal(inicio) {
  let total = 0;
  let actual = inicio;
  while (actual !== null) {
    total += actual.dato.costo;
    actual = actual.siguiente;
  }
  return total;
}

console.log('Historial de Lola');
imprimirHistorial(cabeza);
console.log(`Costo total: $${costoTotal(cabeza).toLocaleString('es-CO')}`);


n1.siguiente = null;
console.log('\nDespués de perder el enlace');
imprimirHistorial(cabeza);
console.log(`Costo total: $${costoTotal(cabeza).toLocaleString('es-CO')}`);
