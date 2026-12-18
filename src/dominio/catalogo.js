const catalogo = {
  nombre: 'Patitas',
  servicios: [],
  subcategorias: [
    {
      nombre: 'Consultas',
      servicios: [
        { nombre: 'Consulta general', precio: 60000 },
        { nombre: 'Consulta a domicilio', precio: 90000 },
      ],
      subcategorias: [
        {
          nombre: 'Especializada',
          servicios: [
            { nombre: 'Dermatología', precio: 110000 },
            { nombre: 'Cardiología', precio: 130000 },
          ],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: 'Cirugías',
      servicios: [],
      subcategorias: [
        {
          nombre: 'Esterilización',
          servicios: [
            { nombre: 'Gata', precio: 280000 },
            { nombre: 'Perra', precio: 350000 },
          ],
          subcategorias: [],
        },
        {
          nombre: 'Limpieza dental',
          servicios: [{ nombre: 'Con anestesia', precio: 150000 }],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: 'Vacunas',
      servicios: [
        { nombre: 'Rabia', precio: 45000 },
        { nombre: 'Triple felina', precio: 85000 },
      ],
      subcategorias: [],
    },
  ],
};

function contarServicios(categoria) {
  let total = categoria.servicios.length;
  for (const sub of categoria.subcategorias) {
    total += contarServicios(sub);
  }
  return total;
}

function listarCatalogo(categoria, nivel = 0) {
  console.log(' '.repeat(nivel * 2) + categoria.nombre);
  for (const servicio of categoria.servicios) {
    console.log(' '.repeat((nivel + 1) * 2) + `${servicio.nombre}: $${servicio.precio.toLocaleString('es-CO')}`);
  }
  for (const sub of categoria.subcategorias) {
    listarCatalogo(sub, nivel + 1);
  }
}

function profundidad(categoria) {
  let mayor = 0;
  for (const sub of categoria.subcategorias) {
    mayor = Math.max(mayor, profundidad(sub));
  }
  return 1 + mayor;
}

function buscarServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return servicio;
    }
  }
  for (const sub of categoria.subcategorias) {
    const encontrado = buscarServicio(sub, nombre);
    if (encontrado !== null) {
      return encontrado;
    }
  }
  return null;
}

function rutaDeServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return [categoria.nombre, servicio.nombre];
    }
  }
  for (const sub of categoria.subcategorias) {
    const ruta = rutaDeServicio(sub, nombre);
    if (ruta !== null) {
      return [categoria.nombre, ...ruta];
    }
  }
  return null;
}

function sumarServicios(categoria) {
  let total = 0;
  for (const servicio of categoria.servicios) {
    total += servicio.precio;
  }
  for (const sub of categoria.subcategorias) {
    total += sumarServicios(sub);
  }
  return total;
}

function precioPaquete(categoria) {
  return sumarServicios(categoria) * 0.9;
}

function serviciosEnRango(categoria, min, max) {
  const encontrados = [];
  for (const servicio of categoria.servicios) {
    if (servicio.precio >= min && servicio.precio <= max) {
      encontrados.push(servicio);
    }
  }
  for (const sub of categoria.subcategorias) {
    encontrados.push(...serviciosEnRango(sub, min, max));
  }
  return encontrados;
}

module.exports = {
  catalogo, contarServicios, listarCatalogo, profundidad,
  buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango,
};
