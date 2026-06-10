import { randomUUID } from 'crypto';
import { IPaymentObserver } from '../Observers/IPaymentObserver';
import { IUserRepository } from '../Repositories/IUserRepository';
import { ISubscriptionRepository } from '../Repositories/ISubscriptionRepository';
import { DatabaseConnection } from '../Config/DatabaseConnection';
import { IPaymentProcessor } from './IPaymentProcessor';
import { Payment, PaymentEvent } from '../Models/types';

export class PaymentService {
  private readonly observers: IPaymentObserver[] = [];
  private readonly store = DatabaseConnection.getInstance().getStore();

  constructor(
    private readonly userRepository: IUserRepository,
    private readonly subscriptionRepository: ISubscriptionRepository,
    private readonly paymentProcessor: IPaymentProcessor
  ) {}

  attach(observer: IPaymentObserver): void {
    this.observers.push(observer);
  }

  detach(observer: IPaymentObserver): void {
    const index = this.observers.indexOf(observer);
    if (index !== -1) {
      this.observers.splice(index, 1);
    }
  }

  private notify(event: PaymentEvent): void {
    console.log('\n  [Observer] Notificando a observadores...');
    for (const observer of this.observers) {
      observer.update(event);
    }
  }

  processPayment(
    userId: string,
    subscriptionId: string,
    paymentDetails: Record<string, string>
  ): Payment {
    const user = this.userRepository.findById(userId);
    if (!user) {
      throw new Error(`Usuario ${userId} no encontrado`);
    }

    const subscription = this.subscriptionRepository.findById(subscriptionId);
    if (!subscription) {
      throw new Error(`Suscripción ${subscriptionId} no encontrada`);
    }

    if (subscription.userId !== userId) {
      throw new Error('La suscripción no pertenece al usuario');
    }

    if (subscription.price === 0) {
      throw new Error('El plan gratuito no requiere pago');
    }

    const success = this.paymentProcessor.process(
      subscription.price,
      paymentDetails
    );

    const payment: Payment = {
      id: randomUUID(),
      userId,
      subscriptionId,
      amount: subscription.price,
      status: success ? 'completed' : 'failed',
      processedAt: new Date(),
    };

    this.store.payments.set(payment.id, payment);

    if (!success) {
      throw new Error('El procesamiento del pago falló');
    }

    const event: PaymentEvent = { payment, user, subscription };
    this.notify(event);

    return payment;
  }
}
