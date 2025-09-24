import { Controller, Post, Body } from '@nestjs/common';
import { InvoicesService } from './invoices.service';

@Controller('invoices')
export class InvoicesController {
  constructor(private readonly invoicesService: InvoicesService) {}

  @Post('generate')
  generateInvoice(@Body() body: { userId: number; amount: number }) {
    return this.invoicesService.generateInvoice(body.userId, body.amount);
  }
}
