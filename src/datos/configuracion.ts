/** Variables públicas de Firebase. Ver `.env.example` y `docs/firebase.md`. */
export const configuracionFirebase = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY ?? '',
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN ?? '',
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID ?? '',
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID ?? '',
};

/** Equipo que corre los emuladores. Desde el emulador de Android es 10.0.2.2. */
export const equipoEmuladores = process.env.EXPO_PUBLIC_FIREBASE_EMULADOR ?? '';

export const hayFirebase = Boolean(
  configuracionFirebase.apiKey && configuracionFirebase.projectId && configuracionFirebase.appId,
);
