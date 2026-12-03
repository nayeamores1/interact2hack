# Firebase · crear, compartir y mantener

Todavía no existe un proyecto de Firebase real. Esta guía lo crea desde cero.
La app ya se probó contra los emuladores locales.

## 1. Crear el proyecto (una persona)

1. Entra a <https://console.firebase.google.com> con tu cuenta de Google.
2. **Crear proyecto.** Nombre sugerido: `interact2hack`. Google Analytics no hace falta.
3. Quédate en el plan gratuito (**Spark**).

## 2. Compartirlo con tu compañera

1. En la consola: ⚙ **Configuración del proyecto** → **Usuarios y permisos**.
2. **Agregar miembro** → escribe su correo de Google.
3. Elige el rol:
   - **Editor:** puede ver y cambiar reglas, datos y autenticación.
   - **Propietario:** además puede agregar o quitar miembros y borrar el proyecto.
4. Ella acepta la invitación del correo y verá el proyecto en su consola.

Ambos roles pueden ver los datos personales de las cuentas. Inviten solo al equipo (PRD, A6).

## 3. Activar los servicios

| Servicio | Pasos |
| --- | --- |
| Authentication | **Comenzar** → **Correo electrónico/contraseña** → habilitar → guardar |
| Firestore Database | **Crear base de datos** → **modo de producción** → elige región. La región no se puede cambiar después |
| App web | ⚙ Configuración → **Tus apps** → icono `</>` → registrar → copiar `firebaseConfig` |

## 4. Conectar la app

Copia `.env.example` como `.env` y completa:

| Variable | Valor de `firebaseConfig` |
| --- | --- |
| `EXPO_PUBLIC_FIREBASE_API_KEY` | `apiKey` |
| `EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN` | `authDomain` |
| `EXPO_PUBLIC_FIREBASE_PROJECT_ID` | `projectId` |
| `EXPO_PUBLIC_FIREBASE_APP_ID` | `appId` |

Deja `EXPO_PUBLIC_FIREBASE_EMULADOR` vacío. Reinicia con `npx expo start --clear`.
`.env` no se sube a Git: compártanlo entre ustedes.

## 5. Publicar las reglas

Las reglas viven en [`firestore.rules`](../firestore.rules). **El repositorio manda.**

Opción A, desde la consola: Firestore → **Reglas** → pega el archivo → **Publicar**.

Opción B, desde la terminal:

```powershell
firebase login
```

```powershell
firebase use --add
```

```powershell
firebase deploy --only firestore:rules
```

Para cambiar una regla:

1. Edita `firestore.rules`.
2. Prueba con `npm run test:reglas`.
3. Haz commit.
4. Publica.

Si alguien cambia algo en la consola, cópienlo al archivo. La siguiente publicación lo sobrescribe.

## 6. Crear la primera cuenta administradora

1. Regístrate en la app.
2. Consola → **Authentication** → copia el **UID** de esa cuenta.
3. Consola → **Firestore** → **Iniciar colección** `admins`.
4. **ID del documento:** el UID. Agrega un campo cualquiera, por ejemplo `rol` = `admin`.
5. En la app aparece **Más → Administrar**.
6. En cada sección vacía usa **Cargar contenido de muestra** o crea el contenido real.

Nadie puede hacerse administrador desde la app. Las reglas lo impiden.

## 7. Probar sin proyecto real (emuladores)

Requiere Java 11 o superior y Firebase CLI (`npm install -g firebase-tools`).

1. En una terminal: `npm run emuladores`.
2. En otra: `npm run emuladores:preparar`. Crea la cuenta de prueba y las muestras.
3. Crea `.env.local` con valores ficticios y `EXPO_PUBLIC_FIREBASE_EMULADOR`:

   ```
   EXPO_PUBLIC_FIREBASE_API_KEY=demo-clave-local
   EXPO_PUBLIC_FIREBASE_PROJECT_ID=demo-interact2hack
   EXPO_PUBLIC_FIREBASE_APP_ID=1:1:web:demo
   EXPO_PUBLIC_FIREBASE_EMULADOR=127.0.0.1
   ```

4. Con el emulador de Android, reenvía los puertos:

   ```powershell
   adb reverse tcp:8080 tcp:8080; adb reverse tcp:9099 tcp:9099; adb reverse tcp:8081 tcp:8081
   ```

5. `npx expo start --clear`.
6. Al terminar, borra `.env.local`.

Las cuentas de prueba están en [`pruebas/cuentas-de-prueba.json`](../pruebas/cuentas-de-prueba.json).

## Colecciones

La tabla de quién lee y escribe está en la [spec 05](specs/05-administracion-y-firebase.md).
