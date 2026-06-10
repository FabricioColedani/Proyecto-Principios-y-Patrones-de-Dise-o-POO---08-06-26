import { randomUUID } from 'crypto';
import { IInvoiceRepository } from '../Repositories/IInvoiceRepository';
import { Invoice, Payment, Subscription, User } from '../Models/types';

export class InvoiceService {
  constructor(private readonly invoiceRepository: IInvoiceRepository) {}

  generateFromPayment(
    payment: Payment,
    user: User,
    subscription: Subscription
  ): Invoice {
    const invoice: Invoice = {
      id: randomUUID(),
      userId: user.id,
      subscriptionId: subscription.id,
      amount: payment.amount,
      issuedAt: new Date(),
      description: `Factura - Plan ${subscription.planType} para ${user.name}`,
    };

    return this.invoiceRepository.create(invoice);
  }

  getByUserId(userId: string): Invoice[] {
    return this.invoiceRepository.findByUserId(userId);
  }
}
