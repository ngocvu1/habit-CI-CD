import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { dataService } from 'src/user.service';

@Module({
  controllers: [UserController],
  providers: [UserService, dataService]
})
export class UserModule { }
