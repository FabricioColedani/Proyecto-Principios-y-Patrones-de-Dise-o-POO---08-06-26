import { Plan } from '../Models/Plan';
import { PlanType } from '../Models/types';
import { FreePlan, PremiumPlan, EnterprisePlan } from './plans/ConcretePlans';

export class PlanFactory {
  create(type: PlanType): Plan {
    switch (type) {
      case 'free':
        return new FreePlan();
      case 'premium':
        return new PremiumPlan();
      case 'enterprise':
        return new EnterprisePlan();
      default: {
        const exhaustive: never = type;
        throw new Error(`Tipo de plan no soportado: ${exhaustive}`);
      }
    }
  }

  getAvailablePlans(): Plan[] {
    return (['free', 'premium', 'enterprise'] as PlanType[]).map((t) =>
      this.create(t)
    );
  }
}
