import Constants, { ExecutionEnvironment } from 'expo-constants';
import { Platform } from 'react-native';

import { api } from '@/services/endpoints';
import { t } from '@/i18n';

/**
 * Notifications push. Indisponibles sur le web et dans Expo Go (retirées d'Expo Go sur Android) : il faut une
 * version compilée de l'app. Le module n'est chargé que s'il est utilisable, car son simple import échoue ailleurs.
 */
export const pushSupported = Platform.OS !== 'web' && Constants.executionEnvironment !== ExecutionEnvironment.StoreClient;

export const loadNotifications = () => import('expo-notifications');

/** Jeton enregistré sur le serveur pour ce téléphone, à retirer à la déconnexion. */
let registeredToken: string | null = null;

/** Demande l'autorisation puis enregistre ce téléphone. Sans effet si l'utilisateur refuse. */
export async function registerForPush(): Promise<void> {
  if (!pushSupported) return;
  // Créé par `eas init` dans app.json (extra.eas.projectId).
  const projectId: string | undefined = Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;
  if (!projectId) {
    console.warn('Notifications push inactives : lancez « npx eas-cli@latest init » (voir docs/production.md).');
    return;
  }
  const Notifications = await loadNotifications();
  if (Platform.OS === 'android') {
    // À créer avant la demande : Android 13+ n'affiche pas l'autorisation sans canal.
    await Notifications.setNotificationChannelAsync('default', {
      name: t('Notifications'),
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
  let { granted } = await Notifications.getPermissionsAsync();
  if (!granted) ({ granted } = await Notifications.requestPermissionsAsync());
  if (!granted) return;

  const { data: token } = await Notifications.getExpoPushTokenAsync({ projectId });
  await api.registerPushToken(token, Platform.OS);
  registeredToken = token;
}

/** À appeler avant d'effacer la session : un téléphone déconnecté ne doit plus rien recevoir. */
export async function unregisterFromPush(): Promise<void> {
  const token = registeredToken;
  if (!token) return;
  registeredToken = null;
  // Hors ligne, on ne bloque pas la déconnexion plus de 3 secondes.
  await Promise.race([
    api.unregisterPushToken(token).catch(() => undefined),
    new Promise((resolve) => setTimeout(resolve, 3000)),
  ]);
}
