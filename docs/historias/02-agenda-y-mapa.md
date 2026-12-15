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

### HU-30 · Ver el campus real en 3D
- **Como** cuenta general, **quiero** ver el campus de la USFQ en un mapa 3D que pueda girar, inclinar y acercar, **para** reconocer los edificios antes de llegar.
- **Decisión:** E9, D8. **Nivel:** 2.
- **Estado:** hecha. Las sedes se marcan cuando el equipo confirme su ubicación (A1, A9).

### HU-35 · Encontrar cada sede en el mapa
- **Como** cuenta general, **quiero** ver cada sede marcada sobre su edificio en el mapa 3D, **para** llegar sin perderme.
- **Decisión:** E9, D8, S2. **Nivel:** 1.
- **Estado:** hecha. Ubicación tomada del plano oficial del campus y de OpenStreetMap.

### HU-36 · Llegar a una sede desde donde estoy
- **Como** persona que no conoce el campus, **quiero** tocar «Cómo llegar» en una sede y ver mi ubicación y el camino a pie, **para** llegar sin preguntar.
- **Decisión:** E10, D8, P22. **Nivel:** 2.
- **Estado:** hecha. La ubicación no se guarda ni se envía. Falta confirmación del cliente (A14).

### HU-31 · Moverme por la app con íconos
- **Como** cuenta general, **quiero** un ícono en cada pestaña de la barra, **para** reconocer cada sección de un vistazo.
- **Decisión:** E7. **Nivel:** 2.
- **Estado:** hecha.
