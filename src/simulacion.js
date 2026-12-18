const Recepcion = require('./Recepcion');

const hm = (horas, minutos) => horas * 60 + minutos;
const hora = (minutos) => `${Math.floor(minutos / 60)}:${String(minutos % 60).padStart(2, '0')}`;

const llegadas = [
  { mascota: 'Toby', tipo: 'General', motivo: 'Control de vacunas', llegada: hm(8, 0) },
  { mascota: 'Max', tipo: 'General', motivo: 'Revisión de piel', llegada: hm(8, 5) },
  { mascota: 'Luna', tipo: 'Urgencia', motivo: 'Intoxicación', llegada: hm(8, 10) },
  { mascota: 'Simón', tipo: 'General', motivo: 'Corte de uñas', llegada: hm(8, 20) },
  { mascota: 'Kira', tipo: 'Urgencia', motivo: 'Herida en pata', llegada: hm(8, 25) },
  { mascota: 'Nala', tipo: 'General', motivo: 'Desparasitación', llegada: hm(8, 40) },
  { mascota: 'Rocky', tipo: 'Urgencia', motivo: 'Dificultad para respirar', llegada: hm(9, 0) },
];

const duracion = 20;
const recepcion = new Recepcion();

let tiempo = hm(8, 0);
let proxima = 0;
let atendidos = 0;
let sumaUrgencias = 0;
let cantidadUrgencias = 0;
let sumaGenerales = 0;
let cantidadGenerales = 0;

while (atendidos < llegadas.length) {
  while (proxima < llegadas.length && llegadas[proxima].llegada <= tiempo) {
    recepcion.registrarLlegada(llegadas[proxima]);
    proxima++;
  }

  const turno = recepcion.llamarSiguiente();
  if (turno === null) {
    tiempo = llegadas[proxima].llegada;
  } else {
    const espera = tiempo - turno.llegada;
    console.log(`${turno.mascota.padEnd(6)} ${turno.tipo.padEnd(9)} llegó ${hora(turno.llegada)} | atención ${hora(tiempo)} | espera ${espera} min`);

    if (turno.tipo === 'Urgencia') {
      sumaUrgencias += espera;
      cantidadUrgencias++;
    } else {
      sumaGenerales += espera;
      cantidadGenerales++;
    }
    tiempo += duracion;
    atendidos++;
  }
}

console.log('Espera promedio urgencias:', (sumaUrgencias / cantidadUrgencias).toFixed(2), 'min');
console.log('Espera promedio generales:', (sumaGenerales / cantidadGenerales).toFixed(2), 'min');
