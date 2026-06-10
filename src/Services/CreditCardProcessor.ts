import { IPaymentProcessor } from './IPaymentProcessor';

export class CreditCardProcessor implements IPaymentProcessor {
  process(amount: number, paymentDetails: Record<string, string>): boolean {
    const cardNumber = paymentDetails.cardNumber ?? '';
    if (cardNumber.length < 4) {
      return false;
    }
    console.log(`  [Pago] Tarjeta ****${cardNumber.slice(-4)} procesada: $${amount.toFixed(2)}`);
    return true;
  }
}
