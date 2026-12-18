const Editor = require('../src/dominio/Editor');

const nombres = (pila) => {
  const lista = [];
  let actual = pila.tope;
  while (actual !== null) {
    lista.push(actual.dato.nombre);
    actual = actual.siguiente;
  }
  return lista.join(', ') || '(vacía)';
};

const vacio = new Editor();
console.log('Deshacer sin acciones:', vacio.deshacer(), '| rehacer sin acciones:', vacio.rehacer());

const editor = new Editor();
const A = { motivo: 'A' };
const B = { motivo: 'B' };
const C = { motivo: 'C' };

const pasos = [
  ['agregar A', () => editor.agregar('Lola', A), ['A']],
  ['agregar B', () => editor.agregar('Lola', B), ['A', 'B']],
  ['eliminar A', () => editor.eliminar('Lola', (a) => a === A), ['B']],
  ['deshacer', () => editor.deshacer(), ['A', 'B']],
  ['deshacer', () => editor.deshacer(), ['A']],
  ['rehacer', () => editor.rehacer(), ['A', 'B']],
  ['agregar C', () => editor.agregar('Lola', C), ['A', 'B', 'C']],
  ['rehacer', () => editor.rehacer(), ['A', 'B', 'C']],
];

pasos.forEach(([nombre, accion, esperado], i) => {
  accion();
  const historial = editor.registro.historiales.get('Lola').aArreglo().map((a) => a.motivo);
  const bien = historial.join() === esperado.join();
  console.log(`${i + 1}. ${nombre}: ${bien ? 'OK' : 'FALLA'} historial [${historial}]`);
  console.log(`   deshacer: ${nombres(editor.paraDeshacer)} | rehacer: ${nombres(editor.paraRehacer)}`);
});
