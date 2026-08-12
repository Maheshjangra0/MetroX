export interface TripAlertOptions {
  body: string;
  icon?: string;
  tag?: string;
  renotify?: boolean;
  silent?: boolean;
  data?: any;
}

export type NotificationPermissionState = NotificationPermission | 'unsupported';

class NotificationService {
  private enabled: boolean = true;
  private listeners: Set<(permission: NotificationPermissionState) => void> = new Set();

  constructor() {
    if (typeof window !== 'undefined' && 'localStorage' in window) {
      try {
        const saved = localStorage.getItem('metrox_settings');
        if (saved) {
          const parsed = JSON.parse(saved);
          this.enabled = parsed.notifications !== false;
        }
      } catch {
        this.enabled = true;
      }
    }
  }

  public isSupported(): boolean {
    return typeof window !== 'undefined' && 'Notification' in window;
  }

  public getPermission(): NotificationPermissionState {
    if (!this.isSupported()) return 'unsupported';
    return Notification.permission;
  }

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public async requestPermission(): Promise<NotificationPermissionState> {
    if (!this.isSupported()) {
      console.warn('Browser Notification API is not supported in this browser environment.');
      return 'unsupported';
    }

    try {
      const permission = await Notification.requestPermission();
      this.notifyListeners(permission);
      return permission;
    } catch (err) {
      console.error('Error requesting notification permission:', err);
      return this.getPermission();
    }
  }

  public subscribePermissionChange(listener: (permission: NotificationPermissionState) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notifyListeners(permission: NotificationPermissionState) {
    this.listeners.forEach((listener) => listener(permission));
  }

  public sendNotification(title: string, options?: TripAlertOptions): Notification | null {
    if (!this.enabled) {
      console.log('Notification skipped: Notifications disabled in app settings.');
      return null;
    }

    if (!this.isSupported()) {
      console.warn('Browser Notification API is not supported.');
      return null;
    }

    if (Notification.permission !== 'granted') {
      console.warn('Notification skipped: Permission not granted (current state: ' + Notification.permission + ')');
      return null;
    }

    try {
      const notifOptions: Record<string, any> = {
        body: options?.body || '',
        tag: options?.tag || 'metrox-trip-alert',
        renotify: options?.renotify ?? true,
        silent: options?.silent ?? false,
        data: options?.data,
      };

      const notification = new Notification(title, notifOptions as NotificationOptions);

      notification.onclick = () => {
        window.focus();
        notification.close();
      };

      return notification;
    } catch (err) {
      console.error('Failed to dispatch browser notification:', err);
      return null;
    }
  }

  public sendTripAlert(stationName: string, message: string, options?: { tag?: string; icon?: string }) {
    return this.sendNotification(`MetroX Trip Alert: ${stationName}`, {
      body: message,
      tag: options?.tag || `trip-${stationName}`,
      renotify: true,
    });
  }

  public sendServiceUpdate(title: string, updateText: string) {
    return this.sendNotification(`MetroX Service Update: ${title}`, {
      body: updateText,
      tag: 'metrox-service-update',
      renotify: true,
    });
  }
}

export const notificationService = new NotificationService();
export default notificationService;
