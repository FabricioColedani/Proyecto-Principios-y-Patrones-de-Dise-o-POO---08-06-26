import { UserController } from './Controllers/UserController';
import { SubscriptionController } from './Controllers/SubscriptionController';
import { PaymentController } from './Controllers/PaymentController';
import { UserRepository } from './Repositories/UserRepository';
import { SubscriptionRepository } from './Repositories/SubscriptionRepository';
import { InvoiceRepository } from './Repositories/InvoiceRepository';
import { UserService } from './Services/UserService';
import { SubscriptionService } from './Services/SubscriptionService';
import { PaymentService } from './Services/PaymentService';
import { InvoiceService } from './Services/InvoiceService';
import { MetricsService } from './Services/MetricsService';
import { CreditCardProcessor } from './Services/CreditCardProcessor';
import { NotificationFactory } from './Factories/NotificationFactory';
import { PlanFactory } from './Factories/PlanFactory';
import { EmailNotificationObserver } from './Observers/EmailNotificationObserver';
import { MetricsServiceObserver } from './Observers/MetricsServiceObserver';
import { AccessControlObserver } from './Observers/AccessControlObserver';
import { AppConfig } from './Config/AppConfig';

export interface AppContainer {
  userController: UserController;
  subscriptionController: SubscriptionController;
  paymentController: PaymentController;
  planFactory: PlanFactory;
  metricsService: MetricsService;
  config: AppConfig;
}

export function createContainer(): AppContainer {
  const config = AppConfig.getInstance();

  const userRepository = new UserRepository();
  const subscriptionRepository = new SubscriptionRepository();
  const invoiceRepository = new InvoiceRepository();

  const planFactory = new PlanFactory();
  const notificationFactory = new NotificationFactory();

  const userService = new UserService(userRepository);
  const subscriptionService = new SubscriptionService(
    subscriptionRepository,
    userRepository,
    planFactory
  );
  const invoiceService = new InvoiceService(invoiceRepository);
  const metricsService = new MetricsService();

  const paymentService = new PaymentService(
    userRepository,
    subscriptionRepository,
    new CreditCardProcessor()
  );

  paymentService.attach(
    new EmailNotificationObserver(invoiceService, notificationFactory)
  );
  paymentService.attach(new MetricsServiceObserver(metricsService));
  paymentService.attach(
    new AccessControlObserver(userRepository, subscriptionRepository)
  );

  return {
    userController: new UserController(userService),
    subscriptionController: new SubscriptionController(subscriptionService),
    paymentController: new PaymentController(paymentService),
    planFactory,
    metricsService,
    config,
  };
}
