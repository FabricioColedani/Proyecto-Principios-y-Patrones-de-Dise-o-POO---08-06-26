import { Subscription } from '../Models/types';
import { DatabaseConnection } from '../Config/DatabaseConnection';
import { ISubscriptionRepository } from './ISubscriptionRepository';

export class SubscriptionRepository implements ISubscriptionRepository {
  private readonly store = DatabaseConnection.getInstance().getStore();

  create(subscription: Subscription): Subscription {
    this.store.subscriptions.set(subscription.id, subscription);
    return subscription;
  }

  findById(id: string): Subscription | undefined {
    return this.store.subscriptions.get(id);
  }

  findByUserId(userId: string): Subscription[] {
    return Array.from(this.store.subscriptions.values()).filter(
      (s) => s.userId === userId
    );
  }

  findAll(): Subscription[] {
    return Array.from(this.store.subscriptions.values());
  }

  update(subscription: Subscription): Subscription {
    this.store.subscriptions.set(subscription.id, subscription);
    return subscription;
  }

  delete(id: string): boolean {
    return this.store.subscriptions.delete(id);
  }
}
