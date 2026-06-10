import { User, Subscription, Invoice, Payment } from '../Models/types';

export interface InMemoryStore {
  users: Map<string, User>;
  subscriptions: Map<string, Subscription>;
  invoices: Map<string, Invoice>;
  payments: Map<string, Payment>;
  metrics: {
    totalRevenue: number;
    paymentCount: number;
  };
}

export class DatabaseConnection {
  private static instance: DatabaseConnection;
  private store: InMemoryStore;

  private constructor() {
    this.store = {
      users: new Map(),
      subscriptions: new Map(),
      invoices: new Map(),
      payments: new Map(),
      metrics: {
        totalRevenue: 0,
        paymentCount: 0,
      },
    };
  }

  static getInstance(): DatabaseConnection {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection();
    }
    return DatabaseConnection.instance;
  }

  getStore(): InMemoryStore {
    return this.store;
  }

  reset(): void {
    this.store.users.clear();
    this.store.subscriptions.clear();
    this.store.invoices.clear();
    this.store.payments.clear();
    this.store.metrics.totalRevenue = 0;
    this.store.metrics.paymentCount = 0;
  }
}
