import { User, Subscription, Payment } from '../Models/types';
import { Plan } from '../Models/Plan';

export class ConsoleView {
  printHeader(title: string): void {
    console.log('\n' + '='.repeat(60));
    console.log(`  ${title}`);
    console.log('='.repeat(60));
  }

  printSection(title: string): void {
    console.log(`\n--- ${title} ---`);
  }

  printUser(user: User): void {
    console.log(`  ID: ${user.id}`);
    console.log(`  Nombre: ${user.name}`);
    console.log(`  Email: ${user.email}`);
    console.log(`  Canal: ${user.notificationChannel}`);
    console.log(`  Premium: ${user.hasPremiumAccess ? 'Sí' : 'No'}`);
  }

  printSubscription(sub: Subscription): void {
    console.log(`  ID: ${sub.id}`);
    console.log(`  Plan: ${sub.planType}`);
    console.log(`  Estado: ${sub.status}`);
    console.log(`  Precio: $${sub.price.toFixed(2)}`);
  }

  printPayment(payment: Payment): void {
    console.log(`  ID: ${payment.id}`);
    console.log(`  Monto: $${payment.amount.toFixed(2)}`);
    console.log(`  Estado: ${payment.status}`);
  }

  printPlans(plans: Plan[]): void {
    plans.forEach((plan, i) => {
      console.log(`  ${i + 1}. ${plan.getDescription()}`);
    });
  }

  printSuccess(message: string): void {
    console.log(`\n✓ ${message}`);
  }

  printError(message: string): void {
    console.log(`\n✗ Error: ${message}`);
  }

  printMetrics(totalRevenue: number, paymentCount: number): void {
    console.log(`  Ingresos totales: $${totalRevenue.toFixed(2)}`);
    console.log(`  Pagos procesados: ${paymentCount}`);
  }
}
