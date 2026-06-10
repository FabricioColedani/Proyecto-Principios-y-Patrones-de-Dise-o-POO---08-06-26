import { Subscription } from '../Models/types';

export interface ISubscriptionRepository {
  create(subscription: Subscription): Subscription;
  findById(id: string): Subscription | undefined;
  findByUserId(userId: string): Subscription[];
  findAll(): Subscription[];
  update(subscription: Subscription): Subscription;
  delete(id: string): boolean;
}
