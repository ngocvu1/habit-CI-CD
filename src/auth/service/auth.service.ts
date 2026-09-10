import { ForbiddenException, Inject, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import loginDto from '../dto/login.dto';
import registerDto from '../dto/register.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UserService } from 'src/user/service/user.service';
import { ClientProxy } from '@nestjs/microservices';
import { RedisService } from 'src/redis/redis.service';
import { Role } from 'src/user/types/role.enum';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly userService: UserService,
    @Inject('EMAIL_SERVICE') private readonly rabbitClient: ClientProxy,
    private readonly redisService: RedisService,
  ) { }

  async registerUser(data: registerDto): Promise<any> {

    const userCheck = await this.userService.findUser(data.username);
    if (userCheck) {
      throw new NotFoundException('user da ton tai')
    }
    const key = Number(this.configService.get<string>('KEY') || 10);

    const hashPassword = await bcrypt.hash(data.password, key);
    const dataSave: registerDto = ({
      fullname: data.fullname,
      age: data.age,
      username: data.username,
      password: hashPassword,
      email: data.email,
    });
    const newUser = await this.userService.createUser(dataSave);
    this.rabbitClient.emit('user_registered', {
      email: newUser.email,
      fullname: newUser.fullname,
    });
    return newUser;
  }

  async loginUser(data: loginDto, deviceId: string = 'default'): Promise<any> {
    const user = await this.userService.findUser(data.username);
    if (!user?.username) {
      throw new NotFoundException('sai tài khoản rồi con lợn này ')
    }

    const passwordCheck = await bcrypt.compare(data.password, user.password);
    if (!passwordCheck) {
      throw new NotFoundException('sai mk rồi con lợn này ')
    }
    const payload = {
      username: user.username,
      id: user.id,
      deviceId,
      roles: user.roles || [Role.USER]
    };
    const accessToken = await this.jwtService.signAsync(payload);

    const refreshToken = await this.jwtService.signAsync(payload, {
      secret: this.configService.get<string>('JWT_REFRESH'),
      expiresIn: '7d',
    });

    const redisKey = `refresh_token:${user.id}:${deviceId}`;
    const SEVEN_DAYS_IN_SECONDS = 7 * 24 * 60 * 60;

    await this.redisService.set(redisKey, refreshToken, SEVEN_DAYS_IN_SECONDS);

    return {
      access_token: accessToken,
      refresh_token: refreshToken,
      message: 'Login success',
    };
  }
  async refreshToken(oldRefreshToken: string) {
    let payload: any;

    try {
      payload = await this.jwtService.verifyAsync(oldRefreshToken, {
        secret: this.configService.get<string>('JWT_REFRESH'),
      });
    } catch (error) {
      throw new UnauthorizedException('Refresh token không hợp lệ hoặc đã hết hạn');
    }

    const userId = payload.id;
    const deviceId = payload.deviceId || 'default';
    const redisKey = `refresh_token:${userId}:${deviceId}`;

    const storedRefreshToken = await this.redisService.get(redisKey);

    if (!storedRefreshToken || storedRefreshToken !== oldRefreshToken) {
      await this.redisService.del(redisKey);

      throw new ForbiddenException(
        'Cảnh báo bảo mật: Phát hiện mã xác thực cũ bị sử dụng lại! Vui lòng đăng nhập lại.',
      );
    }

    const newPayload = { username: payload.username, id: userId, deviceId };

    const newAccessToken = await this.jwtService.signAsync(newPayload);

    const newRefreshToken = await this.jwtService.signAsync(newPayload, {
      secret: this.configService.get<string>('JWT_REFRESH'),
      expiresIn: '7d',
    });

    const SEVEN_DAYS_IN_SECONDS = 7 * 24 * 60 * 60;
    await this.redisService.set(redisKey, newRefreshToken, SEVEN_DAYS_IN_SECONDS);

    return {
      access_token: newAccessToken,
      refresh_token: newRefreshToken,
      message: 'Refresh token thành công (Rotated)',
    };
  }

  async logout(userId: number, deviceId: string = 'default') {
    const redisKey = `refresh_token:${userId}:${deviceId}`;
    await this.redisService.del(redisKey);
    return { message: 'Đăng xuất thành công' };
  }

  async logoutAll(userId: number) {
    const pattern = `refresh_token:${userId}:*`;
    await this.redisService.delByPattern(pattern);
    return { message: 'Đã đăng xuất khỏi tất cả thiết bị' };
  }

}
