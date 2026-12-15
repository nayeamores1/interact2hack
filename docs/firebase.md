# Firebase · crear, compartir y mantener

## Estado (14 de diciembre de 2026)

El proyecto real ya existe y la app está conectada:

| Dato | Valor |
| --- | --- |
| Proyecto | `interact2hack-usfq`, plan gratuito Spark |
| Authentication | Correo y contraseña, habilitado |
| Firestore | Base `(default)` en `nam5`, reglas de `firestore.rules` publicadas |
| Contenido | Muestras cargadas con `npm run cargar-muestras` (todo marcado `muestra: true`) |
| Administrador | Una cuenta en `admins/{uid}`. Su correo y contraseña están en `pruebas/cuentas-firebase.local.json`, que **no se sube** |

Para usarlo en otra computadora: pide a quien lo creó que te agregue como miembro (paso 2), copia la configuración desde la consola a tu `.env` (paso 4) y nunca la pegues en un chat ni en un commit.

Comprobación rápida de las reglas publicadas, sin Java:

```powershell
npm run test:produccion
```

Las secciones siguientes explican cómo se creó, por si hay que repetirlo.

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

## APK con Google (HU-06)

Google no funciona en Expo Go, solo en la app instalada. El APK se compila en los servidores de Expo (EAS Build), con el perfil `preview` de `eas.json`.

1. En Firebase › Authentication › Sign-in method, habilita **Google**. Copia el «ID de cliente web» en `.env` como `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID`.
2. Sube las variables a EAS sin pasarlas por el repositorio: `npx eas-cli env:push --environment preview --path .env`. `EXPO_PUBLIC_FIREBASE_EMULADOR` tiene que estar vacío.
3. Compila: `npx eas-cli build --platform android --profile preview`. La primera vez EAS crea la llave de firma.
4. Copia la huella SHA-1 de esa llave (`npx eas-cli credentials`) en Firebase › Configuración del proyecto › app Android `ec.edu.usfq.interact2hack`. Sin la huella, Google responde «DEVELOPER_ERROR».
