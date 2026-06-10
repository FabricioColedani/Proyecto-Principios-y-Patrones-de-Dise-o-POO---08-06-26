import { INotifier } from './INotifier';

export class PushNotifier implements INotifier {
  send(recipient: string, subject: string, message: string): void {
    console.log(`  [PUSH → ${recipient}] ${subject}: ${message}`);
  }
}
