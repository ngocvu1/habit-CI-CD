import { Injectable } from '@nestjs/common';
import loginDto from '../dto/login.dto';
import { dataService } from 'src/user/service/data.service';
import registerDto from '../dto/register.dto';

@Injectable()
export class AuthService {
  constructor(private readonly dataService: dataService) {}

  registerUser(data: registerDto) {
    const users = this.dataService.users;
    const idH = users[users.length - 1]?.id;
    const usernameCheck = users.find((u) => u.username == data.username);
    if (usernameCheck) {
      return { error: 'User đã tồn tại' };
    }
    users.push({
      id: idH,
      name: data.name,
      age: data.age,
      username: data.username,
      password: data.password,
    });
    return users;
  }

  loginUser(data: loginDto) {
    const users = this.dataService.users;
    const loginCheck = users.filter(
      (u) => u.username === data.username && u.password === data.password,
    );

    if (loginCheck.length == 0) {
      return { error: 'Invalid credentials' };
    }
    return { message: 'Login success' };
  }
}
