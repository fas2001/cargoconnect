import { router } from 'expo-router';

import type { AppNotification } from '@/types/api';

/** Ouvre l'écran concerné par une notification. Renvoie false si elle ne désigne aucun écran. */
export function openNotificationTarget(data: AppNotification['data']): boolean {
  if (data.shipment_id) router.push({ pathname: '/shipment/[id]', params: { id: data.shipment_id } });
  else if (data.cargo_id) router.push({ pathname: '/cargo/[id]', params: { id: data.cargo_id } });
  else return false;
  return true;
}
