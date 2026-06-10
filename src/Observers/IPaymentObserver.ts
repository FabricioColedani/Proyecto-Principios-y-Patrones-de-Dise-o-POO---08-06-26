import { PaymentEvent } from '../Models/types';

export interface IPaymentObserver {
  update(event: PaymentEvent): void;
}
