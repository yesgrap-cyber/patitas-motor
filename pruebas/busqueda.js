const {
  catalogo, buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango,
} = require('../src/dominio/catalogo');

const verificar = (nombre, obtenido, esperado) => {
  const bien = JSON.stringify(obtenido) === JSON.stringify(esperado);
  console.log(bien ? 'OK' : 'FALLA', nombre, JSON.stringify(obtenido));
};

const cirugias = catalogo.subcategorias[1];
const vacunas = catalogo.subcategorias[2];
const vacia = { nombre: 'Vacía', servicios: [], subcategorias: [] };

verificar('buscar Rabia', buscarServicio(catalogo, 'Rabia'), { nombre: 'Rabia', precio: 45000 });
verificar('buscar Gata', buscarServicio(catalogo, 'Gata'), { nombre: 'Gata', precio: 280000 });
verificar('buscar Peluquería', buscarServicio(catalogo, 'Peluquería'), null);
verificar('buscar en categoría vacía', buscarServicio(vacia, 'Gata'), null);

verificar('ruta Rabia', rutaDeServicio(catalogo, 'Rabia'), ['Patitas', 'Vacunas', 'Rabia']);
verificar('ruta Gata', rutaDeServicio(catalogo, 'Gata'), ['Patitas', 'Cirugías', 'Esterilización', 'Gata']);
verificar('ruta Peluquería', rutaDeServicio(catalogo, 'Peluquería'), null);

verificar('paquete Cirugías', precioPaquete(cirugias), 702000);
verificar('paquete Vacunas', precioPaquete(vacunas), 117000);
verificar('paquete categoría vacía', precioPaquete(vacia), 0);

const nombres = serviciosEnRango(catalogo, 80000, 150000).map((s) => s.nombre);
verificar('rango 80.000 a 150.000', nombres, [
  'Consulta a domicilio', 'Dermatología', 'Cardiología', 'Con anestesia', 'Triple felina',
]);
verificar('rango sin servicios', serviciosEnRango(catalogo, 1, 10), []);
