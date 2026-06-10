import { IPaymentProcessor } from './IPaymentProcessor';

export class CryptoPaymentProcessor implements IPaymentProcessor {
  process(amount: number, paymentDetails: Record<string, string>): boolean {
    const wallet = paymentDetails.walletAddress ?? '';
    if (wallet.length < 10) {
      return false;
    }
    console.log(
      `  [Pago] Crypto wallet ${wallet.slice(0, 6)}...${wallet.slice(-4)}: $${amount.toFixed(2)}`
    );
    return true;
  }
}
