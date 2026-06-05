import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
  users = [
    { id: 1, name: 'vu1', age: 23 },
    { id: 2, name: 'vu2', age: 18 },
    { id: 3, name: 'vu3', age: 15 },
  ];
}
