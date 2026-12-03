/** Contenido de muestra. Nada de esto es información oficial del evento. */
import type { Contenidos, NombreColeccion } from './tipos.ts';

export const contenidoDeMuestra: { [C in NombreColeccion]: Contenidos[C][] } = {
  sedes: [
    { id: 'casa-blanca', numero: 1, nombre: 'Casa Blanca', descripcion: 'Sede mencionada por el cliente. Ubicación exacta por confirmar.', validada: false },
    { id: 'salon-azul', numero: 2, nombre: 'Salón Azul', descripcion: 'Sede mencionada por el cliente. Ubicación exacta por confirmar.', validada: false },
    { id: 'calderon', numero: 3, nombre: 'Calderón de la Barca', descripcion: 'Sede mencionada por el cliente. Ubicación exacta por confirmar.', validada: false },
  ],
  agenda: [
    { id: 'a1', titulo: 'Bienvenida', fecha: '2027-02-19', inicio: '09:00', fin: '10:00', sede: 'calderon', descripcion: 'Actividad de muestra.', muestra: true },
    { id: 'a2', titulo: 'Presentación de retos', fecha: '2027-02-19', inicio: '10:00', fin: '11:00', sede: 'calderon', muestra: true },
    { id: 'a7', titulo: 'Taller de interacción', fecha: '2027-02-19', inicio: '10:30', fin: '11:30', sede: 'casa-blanca', descripcion: 'Muestra que se cruza con la presentación.', muestra: true },
    { id: 'a3', titulo: 'Mentorías', fecha: '2027-02-19', inicio: '15:00', sede: 'salon-azul', descripcion: 'Muestra sin hora de fin.', muestra: true },
    { id: 'a4', titulo: 'Taller de prototipado', fecha: '2027-02-20', inicio: '10:30', fin: '12:00', sede: 'casa-blanca', muestra: true },
    { id: 'a5', titulo: 'Noche de creación', fecha: '2027-02-20', inicio: '21:00', fin: '23:30', sede: 'salon-azul', muestra: true },
    { id: 'a6', titulo: 'Cierre', fecha: '2027-02-21', inicio: '16:00', fin: '18:00', sede: 'calderon', muestra: true },
  ],
  retos: [
    { id: 'r1', categoria: 'diseno', titulo: 'Diseñar para el campus', resumen: 'Reto de muestra sobre experiencias para quien llega por primera vez.', detalle: 'La información general la publicará el responsable del reto.', publicado: true, muestra: true },
    { id: 'r2', categoria: 'programacion', titulo: 'Código con propósito', resumen: 'Reto de muestra sobre herramientas que resuelven un problema real.', publicado: true, muestra: true },
    { id: 'r3', categoria: 'videojuegos', titulo: 'Jugar para aprender', resumen: 'Reto de muestra sobre juegos que enseñan algo.', novedades: 'Ejemplo de novedad del día.', publicado: true, muestra: true },
  ],
  anuncios: [
    { id: 'n1', titulo: 'Los retos están por empezar', texto: 'Anuncio de muestra: acércate a Calderón de la Barca.', publicadoEn: new Date(2027, 1, 19, 9, 45).getTime(), urgente: true },
    { id: 'n2', titulo: 'Te damos la bienvenida', texto: 'Anuncio de muestra. Revisa la agenda y el mapa.', publicadoEn: new Date(2027, 1, 19, 8, 30).getTime(), urgente: false },
  ],
  aliados: [
    { id: 'f1', tipo: 'auspiciante', nombre: 'Auspiciante de muestra', descripcion: 'La lista oficial está por confirmar.', contactoAutorizado: false, muestra: true },
    { id: 'f2', tipo: 'mentor', nombre: 'Mentoría de muestra', especialidad: 'Diseño de interacción', descripcion: 'Ficha ficticia para probar la sección.', contactoAutorizado: false, muestra: true },
    { id: 'f3', tipo: 'juez', nombre: 'Jurado de muestra', especialidad: 'Videojuegos', descripcion: 'Ficha ficticia para probar la sección.', contactoAutorizado: false, muestra: true },
  ],
};
