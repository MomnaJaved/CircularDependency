import { forwardRef, Inject, Injectable} from '@nestjs/common';
import { PaymentsService } from '../payments/payments.service';

@Injectable()
export class InvoicesService {
  constructor(
    @Inject(forwardRef(() => PaymentsService))
    private readonly paymentsService: PaymentsService,
  ) {}

  generateInvoice(userId: number, amount: number) {
    const status = this.paymentsService.checkPaymentStatus(userId);
    return `Invoice for $${amount} - Payment ${status}`;
  }
}

