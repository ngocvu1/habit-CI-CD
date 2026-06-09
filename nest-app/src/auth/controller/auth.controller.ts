import { Body, Controller, Post } from '@nestjs/common';
import loginDto from '../dto/login.dto';
import { AuthService } from '../service/auth.service';
import registerDto from '../dto/register.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('register')
  register(@Body() data: registerDto) {
    return this.authService.registerUser(data);
  }
  @Post('login')
  login(@Body() data: loginDto) {
    return this.authService.loginUser(data);
  }
}
