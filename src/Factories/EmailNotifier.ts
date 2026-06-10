import { INotifier } from './INotifier';

export class EmailNotifier implements INotifier {
  send(recipient: string, subject: string, message: string): void {
    console.log(`  [EMAIL → ${recipient}] ${subject}: ${message}`);
  }
}
