import { IPaymentObserver } from './IPaymentObserver';
import { MetricsService } from '../Services/MetricsService';
import { PaymentEvent } from '../Models/types';

export class MetricsServiceObserver implements IPaymentObserver {
  constructor(private readonly metricsService: MetricsService) {}

  update(event: PaymentEvent): void {
    this.metricsService.recordPayment(event.payment.amount);
    const snapshot = this.metricsService.getSnapshot();
    console.log(
      `  [Observer: Metrics] Ingresos totales: $${snapshot.totalRevenue.toFixed(2)} | Pagos: ${snapshot.paymentCount}`
    );
  }
}
