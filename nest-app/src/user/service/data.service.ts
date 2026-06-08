import { Injectable } from '@nestjs/common';

@Injectable()
export class dataService {
  users = [
    { id: 1, name: 'vu', age: 23 },
    { id: 2, name: 'vu', age: 17 },
    { id: 3, name: 'vu3', age: 15 },
  ];
}
