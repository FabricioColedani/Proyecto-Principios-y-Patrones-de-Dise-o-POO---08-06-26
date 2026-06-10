import { INotifier } from './INotifier';

export class SmsNotifier implements INotifier {
  send(recipient: string, subject: string, message: string): void {
    console.log(`  [SMS → ${recipient}] ${subject}: ${message}`);
  }
}
