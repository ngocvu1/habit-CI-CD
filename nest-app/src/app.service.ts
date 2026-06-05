import { Injectable } from '@nestjs/common';
import { dataUser } from './data.util';
import { UserService } from './user.service';

@Injectable()
export class AppService {
  constructor(private readonly userService: UserService) {}
  getHello(): string {
    return 'Hello World!';
  }

  getUser(id: number): any {
    const userByid = this.userService.users.find((u) => u.id == id);
    if (userByid) {
      return userByid;
    } else {
      return { error: 'User not found' };
    }
  }
  createUser(data: { name: string; age: number }): any {
    const length = this.userService.users.length;
    const usersMax = this.userService.users[length - 1];
    const idH = usersMax?.id + 1;
    const newUser = this.userService.users.push({
      id: idH,
      name: data.name,
      age: data.age,
    });
    return this.userService.users[newUser - 1];
  }
  getAllUser(): any {
    return this.userService.users;
  }
}
