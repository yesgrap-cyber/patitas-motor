const { catalogo, contarServicios, listarCatalogo, profundidad } = require('../src/dominio/catalogo');

const verificar = (nombre, obtenido, esperado) => {
  console.log(obtenido === esperado ? 'OK' : 'FALLA', nombre, obtenido);
};

listarCatalogo(catalogo);
verificar('servicios del catálogo', contarServicios(catalogo), 9);
verificar('profundidad del catálogo', profundidad(catalogo), 3);

const cirugias = catalogo.subcategorias[1];
verificar('servicios de Cirugías', contarServicios(cirugias), 3);

const especializada = catalogo.subcategorias[0].subcategorias[0];
especializada.subcategorias.push({
  nombre: 'Oftalmología',
  servicios: [{ nombre: 'Examen de ojos', precio: 95000 }],
  subcategorias: [],
});

listarCatalogo(catalogo);
verificar('servicios con Oftalmología', contarServicios(catalogo), 10);
verificar('profundidad con Oftalmología', profundidad(catalogo), 4);
