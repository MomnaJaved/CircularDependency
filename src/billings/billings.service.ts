import { Injectable } from '@nestjs/common';
import { ModuleRef } from '@nestjs/core';
import { NotificationsService } from 'src/notifications/notifications.service';

@Injectable()
export class BillingService {
  private notificationsService: NotificationsService;

  constructor(private readonly moduleRef: ModuleRef) {}

  onModuleInit() {
    this.notificationsService = this.moduleRef.get(NotificationsService, { strict: false });
  }

  processPayment(userId: number) {
    return this.notificationsService.sendReceipt(userId);
  }
}
