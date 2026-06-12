import { Injectable } from '@nestjs/common';
import loginDto from '../dto/login.dto';
import { dataService } from 'src/user/service/data.service';
import registerDto from '../dto/register.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly dataService: dataService,
    private readonly jwtService: JwtService,
  ) {}

  async registerUser(data: registerDto): Promise<any> {
    const users = this.dataService.users;
    const idH = users[users.length - 1]?.id;
    const usernameCheck = users.find((u) => u.username == data.username);
    if (usernameCheck) {
      return { error: 'User đã tồn tại' };
    }
    const key = 7;
    const hashPassword = await bcrypt.hash(data.password, key);
    users.push({
      id: idH,
      name: data.name,
      age: data.age,
      username: data.username,
      password: hashPassword,
    });
    return users;
  }

  async loginUser(data: loginDto): Promise<any> {
    const users = this.dataService.users;
    const userCheck = users.find((u) => u.username === data.username);
    if (!userCheck?.username) {
      return { error: 'sai tài khoản rồi con lợn này ' };
    }
    const passwordHash = userCheck.password;
    const passwordCheck = await bcrypt.compare(data.password, passwordHash);
    const payload = { username: userCheck.username, sub: userCheck.id };
    if (!passwordCheck) {
      return { error: 'sai mật khẩu rồi con lợn béo này' };
    }
    return {
      access_token: this.jwtService.sign(payload),
      message: 'Login success',
    };
  }
}
