const RegistroClinico = require('./dominio/RegistroClinico');
const atenciones = require('./dominio/atenciones');

const registro = new RegistroClinico();
for (const [mascota, fecha, motivo, veterinario, costo] of atenciones) {
  registro.registrarAtencion(mascota, { fecha, motivo, veterinario, costo });
}

const pesos = (valor) => '$' + valor.toLocaleString('es-CO');

for (const [mascota, historial] of registro.historiales) {
  let total = 0;
  console.log(mascota);
  historial.recorrer((a) => {
    console.log(`  ${a.fecha} | ${a.motivo} | ${a.veterinario} | ${pesos(a.costo)}`);
    total += a.costo;
  });

  const vacuna = historial.buscar((a) => a.motivo.includes('Vacunación'));
  console.log(`  Atenciones: ${historial.obtenerTamanio()}`);
  console.log(`  Costo total: ${pesos(total)}`);
  console.log(`  Última vacunación: ${vacuna ? vacuna.fecha : 'sin registro'}`);
}
