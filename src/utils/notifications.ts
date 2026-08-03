export const isNotificationSupported = (): boolean => typeof window !== 'undefined' && 'Notification' in window;

export const requestNotificationPermission = async (): Promise<boolean> => {
  if (!isNotificationSupported()) return false;
  if (Notification.permission === 'granted') return true;
  const result = await Notification.requestPermission();
  return result === 'granted';
};

export const showLocalNotification = (title: string, body: string): void => {
  if (!isNotificationSupported() || Notification.permission !== 'granted') return;
  if (navigator.serviceWorker?.controller) {
    navigator.serviceWorker.ready.then((reg) => reg.showNotification(title, { body, icon: '/icons/icon-192.png' }));
  } else {
    new Notification(title, { body, icon: '/icons/icon-192.png' });
  }
};
