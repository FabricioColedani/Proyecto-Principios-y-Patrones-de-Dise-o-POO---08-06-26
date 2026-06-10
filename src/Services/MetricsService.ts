import { DatabaseConnection } from '../Config/DatabaseConnection';

export interface MetricsSnapshot {
  totalRevenue: number;
  paymentCount: number;
}

export class MetricsService {
  private readonly store = DatabaseConnection.getInstance().getStore();

  recordPayment(amount: number): void {
    this.store.metrics.totalRevenue += amount;
    this.store.metrics.paymentCount += 1;
  }

  getSnapshot(): MetricsSnapshot {
    return { ...this.store.metrics };
  }
}
