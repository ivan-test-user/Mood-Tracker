import { LocalNotifications } from '@capacitor/local-notifications';

export const notificationService = {
  async requestPermissions() {
    try {
      const permission = await LocalNotifications.requestPermissions();
      return permission.display === 'granted';
    } catch (error) {
      console.error('Failed to request notification permissions:', error);
      return false;
    }
  },

  async scheduleDailyReminder(time: string) {
    try {
      // Cancel existing reminders first
      await this.cancelAll();

      const [hours, minutes] = time.split(':').map(Number);

      await LocalNotifications.schedule({
        notifications: [
          {
            title: "Как твое настроение? 🌿",
            body: "Не забудь отметить свой день в Pulse",
            id: 1,
            schedule: {
              on: {
                hour: hours,
                minute: minutes
              },
              repeats: true,
              allowWhileIdle: true
            },
            actionTypeId: "",
            extra: null
          }
        ]
      });
      console.log(`Reminder scheduled for ${time}`);
    } catch (error) {
      console.error('Failed to schedule notification:', error);
    }
  },

  async cancelAll() {
    try {
      const pending = await LocalNotifications.getPending();
      if (pending.notifications.length > 0) {
        await LocalNotifications.cancel(pending);
      }
    } catch (error) {
      console.error('Failed to cancel notifications:', error);
    }
  }
};
