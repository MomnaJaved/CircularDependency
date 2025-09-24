import { Controller, Get, Param } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get(':id/orders')
  getUserOrders(@Param('id') id: number) {
    return this.usersService.getUserOrders(+id);
  }
}
