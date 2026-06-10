export interface IPaymentProcessor {
  process(amount: number, paymentDetails: Record<string, string>): boolean;
}
