# EP4 · Anuncios, aliados y perfil

Spec: [04 · Anuncios, aliados y perfil](../specs/04-anuncios-aliados-perfil.md).

### HU-15 · Leer los anuncios
- **Como** cuenta general, **quiero** ver los anuncios con los urgentes primero, **para** enterarme de cambios.
- **Decisión:** D11, D12, S7. **Nivel:** 2.
- **Estado:** hecha. [Captura](../capturas/12-anuncios.jpg).

### HU-16 · Conocer a auspiciantes, mentores y jueces
- **Como** cuenta general, **quiero** ver las fichas agrupadas y la especialidad de cada mentor, **para** saber a quién acudir.
- **Decisión:** D9, S10. **Nivel:** 2.
- **Estado:** hecha con fichas de muestra (A7, A8). [Captura](../capturas/13-aliados.jpg).

### HU-17 · Proteger el contacto de los aliados
- **Como** mentor, **quiero** que mi contacto solo aparezca si lo autoricé, **para** cuidar mis datos.
- **Decisión:** D10. **Nivel:** 2.
- **Estado:** hecha (validación y regla).

### HU-18 · Editar mi perfil
- **Como** cuenta general, **quiero** cambiar mi nombre y teléfono, **para** mantener mis datos al día.
- **Decisión:** D4, S4. **Nivel:** 2.
- **Estado:** hecha, contra Firestore. [Captura](../capturas/14-perfil.jpg).

### HU-19 · Que nadie vea mi perfil
- **Como** cuenta general, **quiero** que otras cuentas no puedan leer mis datos, **para** tener privacidad.
- **Decisión:** D14. **Nivel:** 2.
- **Estado:** hecha (reglas probadas en emuladores y en el proyecto real).
