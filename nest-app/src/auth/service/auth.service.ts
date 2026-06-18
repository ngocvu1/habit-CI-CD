import { Injectable, NotFoundException } from '@nestjs/common';
import loginDto from '../dto/login.dto';
import { dataService } from 'src/user/service/data.service';
import registerDto from '../dto/register.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UserService } from 'src/user/service/user.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly dataService: dataService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly userService: UserService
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
    });
    const newUser = await this.userService.createUser(dataSave);
    return newUser;
  }

  async loginUser(data: loginDto): Promise<any> {
    const user = await this.userService.findUser(data.username);
    if (!user?.username) {
      throw new NotFoundException('sai tài khoản rồi con lợn này ')
    }

    const passwordCheck = await bcrypt.compare(data.password, user.password);
    const payload = { username: user.username, sub: user.id };
    if (!passwordCheck) {
      throw new NotFoundException('sai mk rồi con lợn này ')
    }
    return {
      access_token: this.jwtService.sign(payload),
      message: 'Login success',
    };
  }
}
