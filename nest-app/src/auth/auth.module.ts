import { Module } from '@nestjs/common';
import { AuthController } from './controller/auth.controller';
import { AuthService } from './service/auth.service';
import { dataService } from 'src/user/service/data.service';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';

@Module({
  controllers: [AuthController],
  providers: [AuthService, dataService],
  imports: [
    PassportModule,
    JwtModule.register({
      secret: 'ngocvu',
      signOptions: { expiresIn: '24h' },
    }),
  ],
})
export class AuthModule {}
