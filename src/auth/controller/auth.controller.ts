import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import loginDto from '../dto/login.dto';
import { AuthService } from '../service/auth.service';
import registerDto from '../dto/register.dto';
import { AuthGuard } from '../guards/auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }
  @Post('register')
  register(@Body() data: registerDto) {
    return this.authService.registerUser(data);
  }
  @Post('login')
  async login(@Body() body: loginDto, @Req() req: any) {
    const deviceId = req.headers['x-device-id'] || 'default';
    return this.authService.loginUser(body, deviceId);
  }
  @Post('refresh')
  refresh(@Body() data: { refresh_token: string }) {
    return this.authService.refreshToken(data.refresh_token);
  }
  @UseGuards(AuthGuard)
  @Post('logout')
  async logout(@Req() req: any) {
    const userId = req.user.id;
    const deviceId = req.headers['x-device-id'] || 'default';
    return this.authService.logout(userId, deviceId);
  }
  @UseGuards(AuthGuard)
  @Post('logout-all')
  async logoutAll(@Req() req: any) {
    const userId = req.user.id;
    return this.authService.logoutAll(userId);
  }
}
