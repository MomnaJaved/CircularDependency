import { Module } from '@nestjs/common';
import { BillingService } from './billings.service';


@Module({
  providers: [BillingService],
  exports: [BillingService],
})
export class BillingModule {}
