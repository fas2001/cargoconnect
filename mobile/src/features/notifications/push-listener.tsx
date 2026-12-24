import { useQueryClient } from '@tanstack/react-query';
import type { NotificationResponse } from 'expo-notifications';
import { router } from 'expo-router';
import { useEffect } from 'react';

import type { AppNotification } from '@/types/api';

import { openNotificationTarget } from './open-target';
import { loadNotifications, pushSupported, registerForPush } from './push';

/** Monté tant que l'utilisateur est connecté : enregistre le téléphone et réagit aux notifications push. */
export function PushListener() {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!pushSupported) return;
    let active = true;
    const cleanups: (() => void)[] = [];

    (async () => {
      const Notifications = await loadNotifications();
      if (!active) return;

      // Application ouverte : la notification s'affiche aussi, et la cloche se met à jour.
      Notifications.setNotificationHandler({
        handleNotification: async () => ({
          shouldShowBanner: true,
          shouldShowList: true,
          shouldPlaySound: true,
          shouldSetBadge: false,
        }),
      });
      const refresh = () => void queryClient.invalidateQueries({ queryKey: ['notifications'] });

      let lastOpened: string | null = null;
      const open = (response: NotificationResponse) => {
        const { identifier, content } = response.notification.request;
        if (identifier === lastOpened) return;
        lastOpened = identifier;
        Notifications.clearLastNotificationResponse();
        refresh();
        if (!openNotificationTarget((content.data ?? {}) as AppNotification['data'])) router.push('/notifications');
      };

      const received = Notifications.addNotificationReceivedListener(refresh);
      const opened = Notifications.addNotificationResponseReceivedListener(open);
      cleanups.push(() => received.remove(), () => opened.remove());

      // Application lancée en touchant une notification.
      const initial = Notifications.getLastNotificationResponse();
      if (initial) open(initial);

      await registerForPush();
    })().catch((e) => console.warn('Notifications push indisponibles', e));

    return () => {
      active = false;
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [queryClient]);

  return null;
}
