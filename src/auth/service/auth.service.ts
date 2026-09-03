import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import loginDto from '../dto/login.dto';
import registerDto from '../dto/register.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UserService } from 'src/user/service/user.service';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly userService: UserService,
    @Inject('EMAIL_SERVICE') private readonly rabbitClient: ClientProxy,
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

  async loginUser(data: loginDto): Promise<any> {
    const user = await this.userService.findUser(data.username);
    if (!user?.username) {
      throw new NotFoundException('sai tài khoản rồi con lợn này ')
    }

    const passwordCheck = await bcrypt.compare(data.password, user.password);
    const payload = { username: user.username, id: user.id };
    if (!passwordCheck) {
      throw new NotFoundException('sai mk rồi con lợn này ')
    }
    return {
      access_token: this.jwtService.sign(payload),
      message: 'Login success',
    };
  }
}
