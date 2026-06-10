import { Invoice } from '../Models/types';
import { DatabaseConnection } from '../Config/DatabaseConnection';
import { IInvoiceRepository } from './IInvoiceRepository';

export class InvoiceRepository implements IInvoiceRepository {
  private readonly store = DatabaseConnection.getInstance().getStore();

  create(invoice: Invoice): Invoice {
    this.store.invoices.set(invoice.id, invoice);
    return invoice;
  }

  findById(id: string): Invoice | undefined {
    return this.store.invoices.get(id);
  }

  findByUserId(userId: string): Invoice[] {
    return Array.from(this.store.invoices.values()).filter(
      (i) => i.userId === userId
    );
  }

  findAll(): Invoice[] {
    return Array.from(this.store.invoices.values());
  }
}
