import { Injectable } from '@nestjs/common';
import { dataService } from './user/service/data.service';

@Injectable()
export class AppService {
  constructor(private readonly userService: dataService) {}
  getHello(): string {
    return 'Hello World!';
  }
}
