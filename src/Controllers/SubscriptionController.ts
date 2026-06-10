import { SubscriptionService } from '../Services/SubscriptionService';
import { PlanType, Subscription } from '../Models/types';

export class SubscriptionController {
  constructor(private readonly subscriptionService: SubscriptionService) {}

  subscribe(
    userId: string,
    planType: PlanType
  ): { success: boolean; data?: Subscription; error?: string } {
    try {
      const subscription = this.subscriptionService.subscribe(userId, planType);
      return { success: true, data: subscription };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Error desconocido',
      };
    }
  }

  getUserSubscriptions(userId: string): Subscription[] {
    return this.subscriptionService.getByUserId(userId);
  }
}
