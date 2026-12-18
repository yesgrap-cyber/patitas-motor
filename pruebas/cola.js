const Cola = require('../src/estructuras/Cola');

const turnos = [
  { mascota: 'Lola', tutor: 'Ana Pérez', horaLlegada: '8:00', motivo: 'Vacunación' },
  { mascota: 'Toby', tutor: 'Carlos Ruiz', horaLlegada: '8:05', motivo: 'Cojera' },
  { mascota: 'Mía', tutor: 'Laura Gil', horaLlegada: '8:10', motivo: 'Control' },
  { mascota: 'Max', tutor: 'Pedro Soto', horaLlegada: '8:20', motivo: 'Vómito' },
  { mascota: 'Nala', tutor: 'Sara Mejía', horaLlegada: '8:40', motivo: 'Limpieza dental' },
];

const cola = new Cola();
console.log('Desencolar en cola vacía:', cola.desencolar());

for (const turno of turnos) {
  cola.encolar(turno);
}
console.log('Tamaño:', cola.tamanio(), '| frente:', cola.verFrente().mascota);
console.log('Tamaño después de ver el frente:', cola.tamanio());

const salida = [];
while (!cola.estaVacia()) {
  salida.push(cola.desencolar().mascota);
}

const esperado = turnos.map((t) => t.mascota);
console.log(salida.join() === esperado.join() ? 'OK' : 'FALLA', 'orden de salida:', salida.join(', '));
console.log('Cola vacía:', cola.frente, cola.final, cola.tamanio());
console.log('Desencolar otra vez:', cola.desencolar());
