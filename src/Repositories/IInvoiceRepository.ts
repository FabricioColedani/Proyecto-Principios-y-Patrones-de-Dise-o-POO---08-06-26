import { Invoice } from '../Models/types';

export interface IInvoiceRepository {
  create(invoice: Invoice): Invoice;
  findById(id: string): Invoice | undefined;
  findByUserId(userId: string): Invoice[];
  findAll(): Invoice[];
}
