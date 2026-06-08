import { Module } from '@nestjs/common';
import { UserController } from './controller/user.controller';
import { UserService } from './service/user.service';
import { dataService } from 'src/user/service/data.service';

@Module({
  controllers: [UserController],
  providers: [UserService, dataService]
})
export class UserModule { }
