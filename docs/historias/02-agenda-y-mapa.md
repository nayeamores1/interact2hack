# EP2 · Agenda y mapa

Lo primero que pidió el cliente: saber qué pasa, cuándo y dónde.
Spec: [02 · Agenda y mapa](../specs/02-agenda-y-mapa.md).

### HU-07 · Ver la agenda por día
- **Como** cuenta general, **quiero** ver las actividades de cada día ordenadas por hora, **para** planear mi visita.
- **Decisión:** D2, D5, S2. **Nivel:** 1.
- **Estado:** hecha, con datos de Firestore. [Captura](../capturas/05-agenda.jpg).

### HU-08 · Saber qué está pasando ahora
- **Como** cuenta general, **quiero** ver «● Ahora», «Después» o «Finalizada» en cada actividad, **para** decidir a dónde ir.
- **Decisión:** S2. **Nivel:** 1.
- **Estado:** hecha. [Captura con la vista previa del 19 de febrero](../capturas/05b-agenda-ahora.jpg).

### HU-09 · Ir de una actividad al mapa
- **Como** cuenta general, **quiero** tocar «Ver en el mapa» en una actividad, **para** encontrar su sede.
- **Decisión:** S2, D8. **Nivel:** 1.
- **Estado:** hecha.

### HU-10 · Identificar las sedes
- **Como** cuenta general, **quiero** un esquema con las sedes numeradas y su descripción, **para** orientarme en el campus sin compartir mi ubicación.
- **Decisión:** D8, S6. **Nivel:** 1.
- **Estado:** hecha como esquema; falta el plano oficial (A1, A9). [Captura](../capturas/10-mapa.jpg).

### HU-11 · Ver cambios sin reinstalar
- **Como** cuenta general, **quiero** que un cambio publicado por el administrador aparezca solo, **para** tener la agenda al día.
- **Decisión:** D5. **Nivel:** 1.
- **Estado:** hecha (lectura en vivo de Firestore).
