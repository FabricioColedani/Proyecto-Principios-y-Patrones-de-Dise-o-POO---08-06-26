import { PaymentService } from '../Services/PaymentService';
import { Payment } from '../Models/types';

export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  processPayment(
    userId: string,
    subscriptionId: string,
    paymentDetails: Record<string, string>
  ): { success: boolean; data?: Payment; error?: string } {
    try {
      const payment = this.paymentService.processPayment(
        userId,
        subscriptionId,
        paymentDetails
      );
      return { success: true, data: payment };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Error desconocido',
      };
    }
  }
}
