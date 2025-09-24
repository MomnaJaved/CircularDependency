import { Module } from '@nestjs/common';
import { BillingModule } from './billings/billings.module';
import { NotificationsModule } from './notifications/notifications.module';
import { UsersModule } from './users/users.module';
import { OrdersModule } from './orders/orders.module';
import { PaymentsModule } from './payments/payments.module';
import { InvoicesModule } from './invoices/invoices.module';

@Module({
  imports: [ BillingModule, NotificationsModule, UsersModule, OrdersModule, PaymentsModule, InvoicesModule],
})
export class AppModule {}
