export interface INotifier {
  send(recipient: string, subject: string, message: string): void;
}
