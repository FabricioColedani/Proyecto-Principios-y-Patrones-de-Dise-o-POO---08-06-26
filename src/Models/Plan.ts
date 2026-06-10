import { PlanType } from './types';

export abstract class Plan {
  abstract readonly type: PlanType;
  abstract readonly name: string;
  abstract readonly price: number;
  abstract readonly durationDays: number;
  abstract readonly features: string[];

  getDescription(): string {
    return `${this.name} - $${this.price}/mes - ${this.features.join(', ')}`;
  }
}
