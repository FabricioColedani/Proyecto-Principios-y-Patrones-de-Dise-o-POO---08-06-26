export type NotificationChannel = 'email' | 'sms' | 'push';
export type PlanType = 'free' | 'premium' | 'enterprise';
export type SubscriptionStatus = 'active' | 'cancelled' | 'expired' | 'pending';
export type PaymentStatus = 'pending' | 'completed' | 'failed';

export interface User {
  id: string;
  name: string;
  email: string;
  notificationChannel: NotificationChannel;
  hasPremiumAccess: boolean;
  createdAt: Date;
}

export interface Subscription {
  id: string;
  userId: string;
  planType: PlanType;
  status: SubscriptionStatus;
  startDate: Date;
  endDate: Date;
  price: number;
}

export interface Invoice {
  id: string;
  userId: string;
  subscriptionId: string;
  amount: number;
  issuedAt: Date;
  description: string;
}

export interface Payment {
  id: string;
  userId: string;
  subscriptionId: string;
  amount: number;
  status: PaymentStatus;
  processedAt: Date;
}

export interface PaymentEvent {
  payment: Payment;
  user: User;
  subscription: Subscription;
}
