import { Injectable, NotFoundException } from '@nestjs/common';
import updateUserDto from 'src/user/dto/update-user.dto';
import { dataService } from 'src/user/service/data.service';
import queryUserDto from '../dto/query-user.dto';
import { UserRepsitory } from '../repository/user.repository';
import registerDto from 'src/auth/dto/register.dto';

@Injectable()
export class UserService {
  constructor(private readonly dataService: dataService,
    private userRepo: UserRepsitory,
  ) { }

  async createUser(data: registerDto): Promise<any> {
    return await this.userRepo.createUser(data);
  }

  async findUser(username: string) {
    return await this.userRepo.findUser(username);
  }
  async getUserById(id: string) {
    const userByid = await this.userRepo.findUserById(id);
    if (!userByid) {
      throw new NotFoundException('user not found');
    } else {
      return userByid;
    }
  }
  async getAllUser(queryData: queryUserDto) {
    const users = await this.userRepo.findUserByFilter(queryData);
    const dataConvert = users.map((u) => ({
      id: u.id,
      fullname: u.fullname,
      age: u.age,
      username: u.username,
    }));
    return dataConvert;
  }

  updateUserById(id: number, data: updateUserDto): any {
    const user = this.dataService.users.find((u) => u.id == id);
    if (!user) {
      throw new NotFoundException('user not found')
    } else {
      if (data.name) {
        user.name = data.name || '';
      }
      if (data.age) {
        user.age = data.age || 0;
      }

      return this.dataService.users;
    }
  }

  deleteUserById(id: number) {
    const users = this.dataService.users;
    const userIndex = users.findIndex((u) => u.id == id);

    if (userIndex !== -1) {
      users.splice(userIndex, 1);
      return users;
    } else {
      return { error: 'User not found' };
    }
  }
}
