import { createContainer } from './container';
import { ConsoleView } from './Views/ConsoleView';

function runDemo(): void {
  const container = createContainer();
  const view = new ConsoleView();

  view.printHeader(container.config.appName);
  console.log('  Prueba de Concepto - Flujo completo automático\n');

  view.printSection('1. Registro de Usuario');
  const registerResult = container.userController.register({
    name: 'Ana García',
    email: 'ana.garcia@example.com',
    notificationChannel: 'email',
  });

  if (!registerResult.success || !registerResult.data) {
    view.printError(registerResult.error ?? 'Registro fallido');
    process.exit(1);
  }

  const user = registerResult.data;
  view.printUser(user);
  view.printSuccess('Usuario registrado correctamente');

  view.printSection('2. Planes Disponibles (Factory Method)');
  const plans = container.planFactory.getAvailablePlans();
  view.printPlans(plans);

  view.printSection('3. Suscripción a Plan Premium');
  const subscribeResult = container.subscriptionController.subscribe(
    user.id,
    'premium'
  );

  if (!subscribeResult.success || !subscribeResult.data) {
    view.printError(subscribeResult.error ?? 'Suscripción fallida');
    process.exit(1);
  }

  const subscription = subscribeResult.data;
  view.printSubscription(subscription);
  view.printSuccess('Suscripción creada (pendiente de pago)');

  view.printSection('4. Procesamiento de Pago (Observer Pattern)');
  console.log('  Procesando pago con tarjeta de crédito...\n');

  const paymentResult = container.paymentController.processPayment(
    user.id,
    subscription.id,
    { cardNumber: '4111111111111234' }
  );

  if (!paymentResult.success || !paymentResult.data) {
    view.printError(paymentResult.error ?? 'Pago fallido');
    process.exit(1);
  }

  view.printPayment(paymentResult.data);
  view.printSuccess('Pago completado - Observadores ejecutados');

  view.printSection('5. Estado Final del Usuario');
  const updatedUser = container.userController.getUser(user.id);
  if (updatedUser.success && updatedUser.data) {
    view.printUser(updatedUser.data);
  }

  view.printSection('6. Métricas del Sistema');
  const metrics = container.metricsService.getSnapshot();
  view.printMetrics(metrics.totalRevenue, metrics.paymentCount);

  view.printHeader('Demo completada exitosamente');
}

const isDemo = process.argv.includes('--demo');

if (isDemo) {
  runDemo();
} else {
  console.log('Use --demo para ejecutar la prueba de concepto automática.');
  console.log('  npm run dev -- --demo');
  console.log('  npm run demo');
}
