import { Controller, Get, Param } from '@nestjs/common';
import { AppService } from './app.service';

interface User {
  id: number;
  name: string;
  email: string;
}

@Controller('users')
export class AppController {
  constructor(private readonly appService: AppService) {}

  private users: User[] = [
    { id: 1, name: 'Alice', email: 'alice@localhost' },
    { id: 2, name: 'Bob', email: 'bob@localhost' },
    { id: 3, name: 'Charlie', email: 'charlie@localhost' }
  ];

  @Get()
  getUsers() {
    if (this.users.length === 0) {
      return { message: 'No users found' };
    }
    return this.users;
  }

  @Get(':id')
  findUserById(@Param('id') id: number) {
    const user = this.users.find((user) => user.id === id);
    if (!user) {
      return { message: 'No user found' };
    }
    return user;
  }
}
