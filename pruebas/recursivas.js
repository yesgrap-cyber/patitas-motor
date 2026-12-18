const atenciones = require('../src/dominio/atenciones');
const RegistroClinico = require('../src/dominio/RegistroClinico');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');

const registro = new RegistroClinico();
for (const [mascota, fecha, motivo, veterinario, costo] of atenciones) {
  registro.registrarAtencion(mascota, { fecha, motivo, veterinario, costo });
}

const esVacuna = (a) => a.motivo.includes('Vacunación');

for (const [mascota, historial] of registro.historiales) {
  let tamanio = 0;
  let costo = 0;
  historial.recorrer((a) => {
    tamanio++;
    costo += a.costo;
  });

  const igual =
    historial.tamanioRecursivo() === tamanio &&
    historial.costoTotalRecursivo() === costo &&
    historial.buscarRecursivo(esVacuna) === historial.buscar(esVacuna);

  console.log(igual ? 'OK' : 'FALLA', mascota, '| atenciones', tamanio, '| costo', costo);
  historial.imprimirAlReves();
}

const vacia = new ListaEnlazada();
const vaciaOk = vacia.tamanioRecursivo() === 0 && vacia.costoTotalRecursivo() === 0 && vacia.buscarRecursivo(esVacuna) === null;
console.log(vaciaOk ? 'OK' : 'FALLA', 'lista vacía');

for (const n of [1000, 5000, 100000]) {
  const grande = new ListaEnlazada();
  for (let i = 0; i < n; i++) {
    grande.agregarAlFinal({ fecha: '01/01', motivo: 'Control', veterinario: 'Dra. Ríos', costo: 1000 });
  }
  try {
    console.log(n, 'atenciones, tamanioRecursivo:', grande.tamanioRecursivo());
  } catch (error) {
    console.log(n, 'atenciones,', error.name + ':', error.message);
  }
}
