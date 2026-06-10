import { NotificationChannel } from '../Models/types';
import { INotifier } from './INotifier';
import { EmailNotifier } from './EmailNotifier';
import { SmsNotifier } from './SmsNotifier';
import { PushNotifier } from './PushNotifier';

export class NotificationFactory {
  create(channel: NotificationChannel): INotifier {
    switch (channel) {
      case 'email':
        return new EmailNotifier();
      case 'sms':
        return new SmsNotifier();
      case 'push':
        return new PushNotifier();
      default: {
        const exhaustive: never = channel;
        throw new Error(`Canal de notificación no soportado: ${exhaustive}`);
      }
    }
  }
}
