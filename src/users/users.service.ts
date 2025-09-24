import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { OrdersService } from '../orders/orders.service';

@Injectable()
export class UsersService {
  constructor( @Inject(forwardRef(() => OrdersService))  //FIX
    private readonly ordersService: OrdersService,) {}

  getUserOrders(userId: number) {
    return this.ordersService.findOrdersByUser(userId);
  }

   findUser(userId: number) {
    return { id: userId, name: 'Momna' }; 
  }
}
