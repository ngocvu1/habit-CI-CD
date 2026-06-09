import { Module } from '@nestjs/common';
import { AuthController } from './controller/auth.controller';
import { AuthService } from './service/auth.service';
import { dataService } from 'src/user/service/data.service';

@Module({
  controllers: [AuthController],
  providers: [AuthService, dataService],
})
export class AuthModule {}
