import { IPaymentObserver } from './IPaymentObserver';
import { IUserRepository } from '../Repositories/IUserRepository';
import { ISubscriptionRepository } from '../Repositories/ISubscriptionRepository';
import { PaymentEvent } from '../Models/types';

export class AccessControlObserver implements IPaymentObserver {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly subscriptionRepository: ISubscriptionRepository
  ) {}

  update(event: PaymentEvent): void {
    const subscription = { ...event.subscription, status: 'active' as const };
    this.subscriptionRepository.update(subscription);

    const user = { ...event.user, hasPremiumAccess: true };
    this.userRepository.update(user);

    console.log(
      `  [Observer: AccessControl] Acceso premium activado para ${event.user.name}`
    );
  }
}
