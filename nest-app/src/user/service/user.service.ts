import { Injectable, NotFoundException } from '@nestjs/common';
import updateUserDto from 'src/user/dto/update-user.dto';
import { dataService } from 'src/user/service/data.service';
import queryUserDto from '../dto/query-user.dto';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entity/user.entity';
import { Repository } from 'typeorm';
import createUserDto from '../dto/createUser.dto';

@Injectable()
export class UserService {
  constructor(private readonly dataService: dataService,
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) { }
  getUserById(id: number): any {
    const userByid = this.dataService.users.find((u) => u.id == id);
    if (!userByid) {
      throw new NotFoundException('user not found');
    } else {
      return userByid;
    }
  }
  // createUser(name: string, age: number): any {
  //   const length = this.dataService.users.length;
  //   const usersMax = this.dataService.users[length - 1];
  //   const idH = usersMax?.id + 1;
  //   const newUser = this.dataService.users.push({
  //     id: idH,
  //     name: name,
  //     age: age,
  //   });
  //   return this.dataService.users[newUser - 1];
  // }
  async createUser(data: createUserDto): Promise<any> {
    return await this.userRepo.save(data);

  }
  getAllUser(queryData: queryUserDto): any {
    const users = this.dataService.users;
    if (queryData.name || queryData.age) {
      const age = queryData?.age ?? 0;
      const newUsers = users.filter(
        (u) => u.name === queryData.name && u.age > age,
      );
      return newUsers;
    }
    return users;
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
