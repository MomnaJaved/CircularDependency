import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';

@Injectable()
export class OrdersService {
  constructor(@Inject(forwardRef(() => UsersService))  //FIX
    private readonly usersService: UsersService,) {}

  findOrdersByUser(userId: number) {
    const user = this.usersService.findUser(userId);
    return [`Order1 for ${user.name}`, `Order2 for ${user.name}`];
  }
  
}
