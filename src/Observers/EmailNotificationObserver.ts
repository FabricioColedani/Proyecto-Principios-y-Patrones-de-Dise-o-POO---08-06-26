import { IPaymentObserver } from './IPaymentObserver';
import { InvoiceService } from '../Services/InvoiceService';
import { NotificationFactory } from '../Factories/NotificationFactory';
import { PaymentEvent } from '../Models/types';

export class EmailNotificationObserver implements IPaymentObserver {
  constructor(
    private readonly invoiceService: InvoiceService,
    private readonly notificationFactory: NotificationFactory
  ) {}

  update(event: PaymentEvent): void {
    const invoice = this.invoiceService.generateFromPayment(
      event.payment,
      event.user,
      event.subscription
    );

    const notifier = this.notificationFactory.create(
      event.user.notificationChannel
    );

    notifier.send(
      event.user.email,
      'Factura de suscripción',
      `Pago de $${event.payment.amount.toFixed(2)} confirmado. Factura #${invoice.id.slice(0, 8)}`
    );

    console.log('  [Observer: EmailNotification] Factura generada y enviada');
  }
}
