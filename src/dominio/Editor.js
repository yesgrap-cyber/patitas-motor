const Pila = require('../estructuras/Pila');
const RegistroClinico = require('./RegistroClinico');

class Editor {
  constructor() {
    this.registro = new RegistroClinico();
    this.paraDeshacer = new Pila();
    this.paraRehacer = new Pila();
  }

  ejecutar(accion) {
    accion.hacer();
    this.paraDeshacer.apilar(accion);
    this.paraRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    this.ejecutar({
      nombre: `agregar ${atencion.motivo}`,
      hacer: () => this.registro.registrarAtencion(mascota, atencion),
      revertir: () => this.registro.historiales.get(mascota).eliminar((a) => a === atencion),
    });
  }

  eliminar(mascota, condicion) {
    const historial = this.registro.historiales.get(mascota);
    if (!historial) {
      return null;
    }
    const eliminada = historial.buscar(condicion);
    if (eliminada === null) {
      return null;
    }
    const datos = historial.aArreglo();
    const anterior = datos[datos.indexOf(eliminada) - 1];

    this.ejecutar({
      nombre: `eliminar ${eliminada.motivo}`,
      hacer: () => historial.eliminar((a) => a === eliminada),
      revertir: () => {
        if (anterior === undefined) {
          historial.agregarAlInicio(eliminada);
        } else {
          historial.insertarDespuesDe((a) => a === anterior, eliminada);
        }
      },
    });
    return eliminada;
  }

  deshacer() {
    const accion = this.paraDeshacer.desapilar();
    if (accion === null) {
      return false;
    }
    accion.revertir();
    this.paraRehacer.apilar(accion);
    return true;
  }

  rehacer() {
    const accion = this.paraRehacer.desapilar();
    if (accion === null) {
      return false;
    }
    accion.hacer();
    this.paraDeshacer.apilar(accion);
    return true;
  }
}

module.exports = Editor;
