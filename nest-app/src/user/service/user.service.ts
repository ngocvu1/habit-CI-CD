import { Injectable, NotFoundException } from '@nestjs/common';
import updateUserDto from 'src/user/dto/update-user.dto';
import queryUserDto from '../dto/query-user.dto';
import { UserRepository } from '../repository/user.repository';
import registerDto from 'src/auth/dto/register.dto';

@Injectable()
export class UserService {
  constructor(
    private userRepo: UserRepository,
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
  async getAllUser(queryDto: queryUserDto) {
    const { items, totalItems } = await this.userRepo.findUserByFilter(queryDto);
    const dataConvert = items.map((u) => ({
      id: u.id,
      fullname: u.fullname,
      age: u.age,
      username: u.username,
    }));
    const meta = {
      page: queryDto.page,
      limit: queryDto.limit,
      totalItems,
      totalPages: Math.ceil(totalItems / (queryDto.limit || 10)),
    }
    return { items: dataConvert, meta };
  }

  async updateUserById(id: string, data: updateUserDto) {
    const user = await this.userRepo.findUserById(id)
    if (!user) {
      throw new NotFoundException('user not found')
    }
    await this.userRepo.updateUserById(id, data);
    const userUpdate = await this.userRepo.findUserById(id)

    return userUpdate;
  }

  async deleteUserById(id: string) {
    const user = await this.userRepo.findUserById(id);
    if (!user) {
      throw new NotFoundException('user not found')
    }

    return await this.userRepo.deleteUserById(id);
  }
}
