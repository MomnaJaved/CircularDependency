import { Injectable } from '@nestjs/common';

import { ModuleRef } from '@nestjs/core';
import { BillingService } from 'src/billings/billings.service';

@Injectable()
export class NotificationsService {
  private billingService: BillingService;

  constructor(private readonly moduleRef: ModuleRef) {}

  onModuleInit() {
    this.billingService = this.moduleRef.get(BillingService, { strict: false });
  }

  sendReceipt(userId: number) {
    return `Receipt sent. Payment details: ${this.billingService.processPayment(userId)}`;
  }
}
