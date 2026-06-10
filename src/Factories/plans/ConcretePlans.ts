import { Plan } from '../../Models/Plan';
import { PlanType } from '../../Models/types';

export class FreePlan extends Plan {
  readonly type: PlanType = 'free';
  readonly name = 'Plan Free';
  readonly price = 0;
  readonly durationDays = 30;
  readonly features = ['Acceso básico', 'Soporte por email'];
}

export class PremiumPlan extends Plan {
  readonly type: PlanType = 'premium';
  readonly name = 'Plan Premium';
  readonly price = 19.99;
  readonly durationDays = 30;
  readonly features = ['Acceso premium', 'Sin anuncios', 'Soporte prioritario'];
}

export class EnterprisePlan extends Plan {
  readonly type: PlanType = 'enterprise';
  readonly name = 'Plan Enterprise';
  readonly price = 49.99;
  readonly durationDays = 30;
  readonly features = ['Todo Premium', 'API ilimitada', 'Soporte 24/7', 'SLA garantizado'];
}
