import { forwardRef, Inject, Injectable} from '@nestjs/common';
import { InvoicesService } from '../invoices/invoices.service';

@Injectable()
export class PaymentsService {
  constructor(
    @Inject(forwardRef(() => InvoicesService))  //FIX   
    private readonly invoicesService: InvoicesService,
  ) {}

  processPayment(userId: number, amount: number) {
    return this.invoicesService.generateInvoice(userId, amount);
  }

  checkPaymentStatus(userId: number) {
    return 'SUCCESS'; // mock status
  }
}
