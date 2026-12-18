const RegistroClinico = require('./RegistroClinico');

const atenciones = [
  ['Lola (gata)', '02/02', 'Vacunación anual', 'Dra. Ríos', 85000],
  ['Lola (gata)', '15/03', 'Control de peso', 'Dr. Gómez', 40000],
  ['Lola (gata)', '20/05', 'Limpieza dental', 'Dra. Ríos', 150000],
  ['Toby (perro)', '10/01', 'Consulta por cojera', 'Dr. Gómez', 60000],
  ['Toby (perro)', '12/01', 'Radiografía de pata', 'Dr. Gómez', 120000],
  ['Toby (perro)', '05/04', 'Vacunación anual', 'Dra. Ríos', 85000],
  ['Mía (gata)', '18/02', 'Esterilización', 'Dra. Ríos', 280000],
  ['Mía (gata)', '25/02', 'Control posquirúrgico', 'Dra. Ríos', 0],
];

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
