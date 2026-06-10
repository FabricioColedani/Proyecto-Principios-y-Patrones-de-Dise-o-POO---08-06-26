import { randomUUID } from 'crypto';
import { ISubscriptionRepository } from '../Repositories/ISubscriptionRepository';
import { IUserRepository } from '../Repositories/IUserRepository';
import { PlanFactory } from '../Factories/PlanFactory';
import { Subscription, PlanType } from '../Models/types';

export class SubscriptionService {
  constructor(
    private readonly subscriptionRepository: ISubscriptionRepository,
    private readonly userRepository: IUserRepository,
    private readonly planFactory: PlanFactory
  ) {}

  subscribe(userId: string, planType: PlanType): Subscription {
    const user = this.userRepository.findById(userId);
    if (!user) {
      throw new Error(`Usuario ${userId} no encontrado`);
    }

    const plan = this.planFactory.create(planType);
    const startDate = new Date();
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + plan.durationDays);

    const subscription: Subscription = {
      id: randomUUID(),
      userId,
      planType: plan.type,
      status: plan.price === 0 ? 'active' : 'pending',
      startDate,
      endDate,
      price: plan.price,
    };

    return this.subscriptionRepository.create(subscription);
  }

  getById(id: string): Subscription | undefined {
    return this.subscriptionRepository.findById(id);
  }

  getByUserId(userId: string): Subscription[] {
    return this.subscriptionRepository.findByUserId(userId);
  }

  activate(subscriptionId: string): Subscription {
    const subscription = this.subscriptionRepository.findById(subscriptionId);
    if (!subscription) {
      throw new Error(`Suscripción ${subscriptionId} no encontrada`);
    }
    subscription.status = 'active';
    return this.subscriptionRepository.update(subscription);
  }
}
