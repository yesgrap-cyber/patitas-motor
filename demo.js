const { catalogo, listarCatalogo, buscarServicio, rutaDeServicio, precioPaquete } = require('./src/dominio/catalogo');

const pesos = (valor) => '$' + valor.toLocaleString('es-CO');

console.log('1. Catálogo de servicios');
listarCatalogo(catalogo);

console.log('\n2. Simulación de la mañana con urgencias');
const { editor } = require('./src/simulacion');

console.log('\n3. Corrección con deshacer y rehacer');
const motivos = () => editor.registro.historiales.get('Max').aArreglo().map((a) => a.motivo).join(', ');

editor.agregar('Max', { motivo: 'Registro por error', hora: '10:30' });
console.log('Se registra por error:', motivos());
editor.deshacer();
console.log('Después de deshacer:', motivos());
editor.rehacer();
console.log('Después de rehacer:', motivos());
editor.deshacer();
console.log('Se deshace otra vez:', motivos());

console.log('\n4. Historiales finales');
for (const [mascota, historial] of editor.registro.historiales) {
  console.log(`${mascota}: ${historial.aArreglo().map((a) => `${a.motivo} (${a.hora})`).join(', ')}`);
}

console.log('\n5. Búsqueda de un servicio con su ruta y precio de paquete');
const servicio = buscarServicio(catalogo, 'Gata');
const cirugias = catalogo.subcategorias[1];
console.log(`Servicio: ${servicio.nombre}, ${pesos(servicio.precio)}`);
console.log(`Ruta: ${rutaDeServicio(catalogo, 'Gata').join(' › ')}`);
console.log(`Paquete de ${cirugias.nombre} con 10 % de descuento: ${pesos(precioPaquete(cirugias))}`);
