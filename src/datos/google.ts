import Constants, { ExecutionEnvironment } from 'expo-constants';
import { Platform } from 'react-native';

/** Client ID web de OAuth que Firebase crea al habilitar Google (ver `.env.example`). */
const webClientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ?? '';

/** HU-06: Google necesita la app instalada (APK de EAS Build); Expo Go y la web no traen el módulo nativo. */
export const googleDisponible =
  Platform.OS === 'android' && Constants.executionEnvironment !== ExecutionEnvironment.StoreClient && Boolean(webClientId);

/** Abre la elección de cuenta y devuelve el idToken, o null si la persona cancela. */
export async function pedirTokenDeGoogle(): Promise<string | null> {
  // require y no import: en Expo Go el módulo nativo no existe y romper la carga dejaría la app en blanco.
  const { GoogleSignin, isSuccessResponse, statusCodes } = require('@react-native-google-signin/google-signin');
  GoogleSignin.configure({ webClientId });
  try {
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    const respuesta = await GoogleSignin.signIn();
    if (!isSuccessResponse(respuesta)) return null;
    return respuesta.data.idToken ?? null;
  } catch (e) {
    if ((e as { code?: string }).code === statusCodes.SIGN_IN_CANCELLED) return null;
    throw e;
  }
}

/** Cierra también la sesión de Google, para que la próxima vez se pueda elegir otra cuenta. */
export async function salirDeGoogle(): Promise<void> {
  if (!googleDisponible) return;
  const { GoogleSignin } = require('@react-native-google-signin/google-signin');
  await GoogleSignin.signOut().catch(() => undefined);
}

/** Nombre para el perfil: el de Google, o la parte del correo antes de la @ (2 a 80 caracteres, D4). */
export function nombreDesdeGoogle(nombre: string | null | undefined, correo: string): string {
  const base = (nombre ?? '').trim() || correo.split('@')[0] || 'Participante';
  return (base.length < 2 ? `${base} ·` : base).slice(0, 80);
}
