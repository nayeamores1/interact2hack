# EP4 · Anuncios, aliados y perfil

Spec: [04 · Anuncios, aliados y perfil](../specs/04-anuncios-aliados-perfil.md).

### HU-15 · Leer los anuncios
- **Como** cuenta general, **quiero** ver los anuncios con los urgentes primero, **para** enterarme de cambios.
- **Decisión:** D11, D12, S7. **Nivel:** 2.
- **Estado:** hecha. [Captura](../capturas/12-anuncios.jpg).

### HU-16 · Conocer a auspiciantes, mentores y jueces
- **Como** cuenta general, **quiero** ver las fichas agrupadas y la especialidad de cada mentor, **para** saber a quién acudir.
- **Decisión:** D9, S10. **Nivel:** 2.
- **Estado:** hecha con fichas de muestra (A7, A8). [Captura](../capturas/13-mentores.jpg).

### HU-17 · Proteger el contacto de los aliados
- **Como** mentor, **quiero** que mi contacto solo aparezca si lo autoricé, **para** cuidar mis datos.
- **Decisión:** D10. **Nivel:** 2.
- **Estado:** hecha (validación y regla).

### HU-32 · Ver mentores y jueces en su propia sección
- **Como** cuenta general, **quiero** una sección solo de mentores y jueces, **para** encontrar rápido a quién pedir ayuda.
- **Decisión:** E8, D9. **Nivel:** 2.
- **Estado:** hecha, con fichas ficticias.

### HU-33 · Ver los auspiciantes en otra sección
- **Como** cuenta general, **quiero** ver los auspiciantes aparte, con lo que aporta cada uno, **para** conocer quién apoya el evento.
- **Decisión:** E8, S10. **Nivel:** 2.
- **Estado:** hecha, con fichas ficticias.

### HU-34 · Abrir la ficha completa
- **Como** cuenta general, **quiero** tocar una ficha y ver su información completa, **para** saber más de esa persona u organización.
- **Decisión:** E8, D10. **Nivel:** 2.
- **Estado:** hecha.

### HU-37 · Ver aliados desde la barra
- **Como** cuenta general, **quiero** una pestaña Aliados con Mentores, Jueces y Auspiciantes por separado, **para** encontrarlos sin entrar a «Más».
- **Decisión:** E11, E8. **Nivel:** 2.
- **Estado:** hecha.

### HU-38 · Reconocer a cada aliado por su foto
- **Como** cuenta general, **quiero** ver la foto o el logo en cada ficha antes de abrirla, **para** saber quién es de un vistazo.
- **Decisión:** E11, A8, D10. **Nivel:** 2.
- **Estado:** hecha. Las fichas de muestra usan ilustraciones generadas.

### HU-18 · Editar mi perfil
- **Como** cuenta general, **quiero** cambiar mi nombre y teléfono, **para** mantener mis datos al día.
- **Decisión:** D4, S4. **Nivel:** 2.
- **Estado:** hecha, contra Firestore. [Captura](../capturas/14-perfil.jpg).

### HU-19 · Que nadie vea mi perfil
- **Como** cuenta general, **quiero** que otras cuentas no puedan leer mis datos, **para** tener privacidad.
- **Decisión:** D14. **Nivel:** 2.
- **Estado:** hecha (reglas probadas en emuladores y en el proyecto real).
