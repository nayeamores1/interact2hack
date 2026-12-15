/** Contenido de muestra. Nada de esto es información oficial del evento. */
import type { Contenidos, NombreColeccion } from './tipos.ts';

export const contenidoDeMuestra: { [C in NombreColeccion]: Contenidos[C][] } = {
  // E9: ubicadas con el plano oficial del campus y OpenStreetMap. Falta que logística confirme cuáles se usan.
  sedes: [
    { id: 'miguel-de-santiago', numero: 1, nombre: 'Miguel de Santiago', descripcion: 'Primer edificio a la derecha de la entrada principal, sobre Diego de Robles. Edificio de vidrio de varios pisos.', validada: false, lat: -0.197226, lng: -78.436553 },
    { id: 'calderon', numero: 2, nombre: 'Teatro Calderón de la Barca', descripcion: 'Junto al Hall Principal, al lado de la biblioteca.', validada: false, lat: -0.195994, lng: -78.436075 },
    { id: 'da-vinci', numero: 3, nombre: 'Da Vinci', descripcion: 'Primer edificio a la izquierda de la puerta de Av. Pampite.', validada: false, lat: -0.19596, lng: -78.435207 },
    { id: 'casa-blanca', numero: 4, nombre: 'Teatro Casa Blanca', descripcion: 'Cerca de Casa Tomate.', validada: false, lat: -0.196776, lng: -78.435112 },
    { id: 'salon-azul', numero: 5, nombre: 'Salón Azul', descripcion: 'Dentro del Edificio Darwin, frente a la Plaza Maxwell.', validada: false, lat: -0.19641, lng: -78.435337 },
  ],
  agenda: [
    { id: 'a1', titulo: 'Bienvenida', fecha: '2027-02-19', inicio: '09:00', fin: '10:00', sede: 'calderon', descripcion: 'Actividad de muestra.', muestra: true },
    { id: 'a2', titulo: 'Presentación de retos', fecha: '2027-02-19', inicio: '10:00', fin: '11:00', sede: 'calderon', muestra: true },
    { id: 'a7', titulo: 'Taller de interacción', fecha: '2027-02-19', inicio: '10:30', fin: '11:30', sede: 'casa-blanca', descripcion: 'Muestra que se cruza con la presentación.', muestra: true },
    { id: 'a3', titulo: 'Mentorías', fecha: '2027-02-19', inicio: '15:00', sede: 'salon-azul', descripcion: 'Muestra sin hora de fin.', muestra: true },
    { id: 'a4', titulo: 'Taller de prototipado', fecha: '2027-02-20', inicio: '10:30', fin: '12:00', sede: 'miguel-de-santiago', muestra: true },
    { id: 'a5', titulo: 'Noche de creación', fecha: '2027-02-20', inicio: '21:00', fin: '23:30', sede: 'da-vinci', muestra: true },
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
  // Fichas FICTICIAS (E8): nombres inventados, correos @demo.test y sitios example.com.
  // Las imágenes de las fichas son ilustraciones generadas por DiceBear (no fotos de personas reales).
  aliados: [
    { id: 'f1', tipo: 'auspiciante', nombre: 'Nébula Labs', organizacion: 'Tecnología educativa', descripcion: 'Estudio ficticio que crea herramientas para aprender programando. Aporta premios para el reto de programación y mentoría técnica durante el evento.', sitioUrl: 'https://example.com/nebula-labs', contactoAutorizado: true, contacto: 'alianzas@nebula.demo.test', logoUrl: 'https://api.dicebear.com/9.x/shapes/png?seed=N%C3%A9bula%20Labs&size=256&backgroundColor=1a1426', muestra: true },
    { id: 'f2', tipo: 'mentor', nombre: 'Valeria Quishpe', especialidad: 'Diseño de interacción', organizacion: 'Estudio Kinti (ficticio)', descripcion: 'Diseña apps para museos y espacios públicos. Te ayuda a probar tu idea con usuarios en 15 minutos y a decidir qué pantalla hacer primero.', contactoAutorizado: false, fotoUrl: 'https://api.dicebear.com/9.x/notionists/png?seed=Valeria%20Quishpe&size=256&backgroundColor=5cf000', muestra: true },
    { id: 'f3', tipo: 'juez', nombre: 'Andrés Villacrés', especialidad: 'Videojuegos', organizacion: 'Pixel Andino (ficticio)', descripcion: 'Productor de juegos independientes. Evalúa la jugabilidad, la claridad de las reglas y qué tan rápido se entiende el juego.', contactoAutorizado: false, fotoUrl: 'https://api.dicebear.com/9.x/notionists/png?seed=Andr%C3%A9s%20Villacr%C3%A9s&size=256&backgroundColor=a46cfb', muestra: true },
    { id: 'f4', tipo: 'mentor', nombre: 'Camila Paredes', especialidad: 'Desarrollo móvil', organizacion: 'Ruta Dev (ficticio)', descripcion: 'Programa apps con React Native y Firebase. Te ayuda a conectar datos, resolver errores y dejar una demo que funcione.', contactoAutorizado: true, contacto: 'camila@demo.test', fotoUrl: 'https://api.dicebear.com/9.x/notionists/png?seed=Camila%20Paredes&size=256&backgroundColor=5cf000', muestra: true },
    { id: 'f5', tipo: 'mentor', nombre: 'Mateo Andrade', especialidad: 'Prototipado y hardware', organizacion: 'Taller Maker (ficticio)', descripcion: 'Arma prototipos con sensores y placas. Te orienta si tu idea necesita algo físico que se pueda tocar.', contactoAutorizado: false, fotoUrl: 'https://api.dicebear.com/9.x/notionists/png?seed=Mateo%20Andrade&size=256&backgroundColor=5cf000', muestra: true },
    { id: 'f6', tipo: 'mentor', nombre: 'Sofía Benítez', especialidad: 'Narrativa y presentación', organizacion: 'Colectivo Relato (ficticio)', descripcion: 'Entrena equipos para contar su proyecto en tres minutos. Te ayuda con la historia, la demo y las preguntas del jurado.', contactoAutorizado: true, contacto: 'sofia@demo.test', fotoUrl: 'https://api.dicebear.com/9.x/notionists/png?seed=Sof%C3%ADa%20Ben%C3%ADtez&size=256&backgroundColor=5cf000', muestra: true },
    { id: 'f7', tipo: 'mentor', nombre: 'Diego Salazar', especialidad: 'Arte para videojuegos', organizacion: 'Pixel Andino (ficticio)', descripcion: 'Ilustrador y animador de personajes. Te ayuda a definir un estilo visual que puedas terminar a tiempo.', contactoAutorizado: false, fotoUrl: 'https://api.dicebear.com/9.x/notionists/png?seed=Diego%20Salazar&size=256&backgroundColor=5cf000', muestra: true },
    { id: 'f8', tipo: 'juez', nombre: 'Lucía Montalvo', especialidad: 'Innovación social', organizacion: 'Fundación Semilla (ficticia)', descripcion: 'Evalúa el impacto de cada proyecto: a quién ayuda, qué problema resuelve y si puede seguir después del hackatón.', contactoAutorizado: false, fotoUrl: 'https://api.dicebear.com/9.x/notionists/png?seed=Luc%C3%ADa%20Montalvo&size=256&backgroundColor=a46cfb', muestra: true },
    { id: 'f9', tipo: 'juez', nombre: 'Ricardo Espinosa', especialidad: 'Ingeniería de software', organizacion: 'Cóndor Systems (ficticio)', descripcion: 'Evalúa la calidad técnica: que la demo funcione, que el código se entienda y que la solución sea viable.', contactoAutorizado: false, fotoUrl: 'https://api.dicebear.com/9.x/notionists/png?seed=Ricardo%20Espinosa&size=256&backgroundColor=a46cfb', muestra: true },
    { id: 'f10', tipo: 'auspiciante', nombre: 'Café Volcán', organizacion: 'Cafetería', descripcion: 'Cafetería ficticia que mantiene la estación de café y snacks abierta toda la noche de creación.', sitioUrl: 'https://example.com/cafe-volcan', contactoAutorizado: false, logoUrl: 'https://api.dicebear.com/9.x/shapes/png?seed=Caf%C3%A9%20Volc%C3%A1n&size=256&backgroundColor=1a1426', muestra: true },
    { id: 'f11', tipo: 'auspiciante', nombre: 'Andes Cloud', organizacion: 'Servicios en la nube', descripcion: 'Proveedor ficticio de servidores. Entrega créditos de nube a cada equipo para publicar su proyecto.', sitioUrl: 'https://example.com/andes-cloud', contactoAutorizado: true, contacto: 'eventos@andescloud.demo.test', logoUrl: 'https://api.dicebear.com/9.x/shapes/png?seed=Andes%20Cloud&size=256&backgroundColor=1a1426', muestra: true },
    { id: 'f12', tipo: 'auspiciante', nombre: 'Imprenta Mitad', organizacion: 'Diseño e impresión', descripcion: 'Imprenta ficticia que imprime los carteles de los equipos y el material de la ceremonia de cierre.', sitioUrl: 'https://example.com/imprenta-mitad', contactoAutorizado: false, logoUrl: 'https://api.dicebear.com/9.x/shapes/png?seed=Imprenta%20Mitad&size=256&backgroundColor=1a1426', muestra: true },
    { id: 'f13', tipo: 'auspiciante', nombre: 'Radio Cumbre', organizacion: 'Medios', descripcion: 'Radio ficticia que transmitirá la presentación de los retos y entrevistará a los equipos finalistas.', sitioUrl: 'https://example.com/radio-cumbre', contactoAutorizado: false, logoUrl: 'https://api.dicebear.com/9.x/shapes/png?seed=Radio%20Cumbre&size=256&backgroundColor=1a1426', muestra: true },
  ],
};
