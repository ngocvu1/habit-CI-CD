import { Injectable, NotFoundException } from '@nestjs/common';
import updateUserDto from 'src/user/dto/update-user.dto';
import queryUserDto from '../dto/query-user.dto';
import { UserRepository } from '../repository/user.repository';
import registerDto from 'src/auth/dto/register.dto';
import { DataSource } from 'typeorm';
import { User } from '../entities/user.entity';
import { Post } from 'src/post/entities/post.entity';
import { Comment } from 'src/comment/entities/comment.entity';
import { RedisService } from 'src/redis/redis.service';
import { REDIS_KEYS } from '../types/redis-keys.constant';

@Injectable()
export class UserService {
  constructor(
    private readonly userRepo: UserRepository,
    private readonly dataSource: DataSource,
    private readonly redisService: RedisService,
    // private readonly postRepo: PostRepository,
    // private readonly commentRepo: CommentRepository
  ) { }

  async createUser(data: registerDto): Promise<any> {
    return await this.userRepo.createUser(data);
  }

  async findUser(username: string) {
    return await this.userRepo.findUser(username);
  }
  async getUserById(id: string) {
    const cacheKey = REDIS_KEYS.USER_PROFILE(id);
    const cachedProfile = await this.redisService.get(cacheKey);
    if (cachedProfile) {
      console.log(`⚡ [CACHE HIT] Lấy profile user [${id}] từ Redis`);
      return JSON.parse(cachedProfile);
    }
    console.log(`🐢 [CACHE MISS] Truy vấn DB lấy profile user [${id}]...`);
    const user = await this.userRepo.findUserById(id);
    if (!user) {
      throw new NotFoundException('user not found');
    }
    const { password, ...safeProfile } = user;

    await this.redisService.set(cacheKey, JSON.stringify(safeProfile), 3600);

    return safeProfile;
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
    const user = await this.userRepo.findUserByIdCheck(id)
    if (!user) {
      throw new NotFoundException('user not found')
    }
    await this.userRepo.updateUserById(id, data);
    const userUpdate = await this.userRepo.findUserById(id)

    return userUpdate;
  }

  async deleteUserById(id: string) {
    const user = await this.userRepo.findUserByIdCheck(id);
    if (!user) {
      throw new NotFoundException('user not found')
    }

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      await queryRunner.manager.softDelete(User, { id });
      await queryRunner.manager.softDelete(Post, { userId: id });
      await queryRunner.manager.softDelete(Comment, { userId: id })

      await queryRunner.commitTransaction();
      await queryRunner.release();

      return "thanh cong thi phai"
    } catch (err) {
      await queryRunner.rollbackTransaction();
      await queryRunner.release();
      throw err;
    }

  }

  async restoreUserById(userId: string, id: string) {
    const user = await this.userRepo.findUserByIdCheck(id);
    if (!user) {
      throw new NotFoundException('user not found')
    }

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      await queryRunner.manager.update(User, id, {
        deletedAt: null
      });
      await queryRunner.manager.update(Post, { userId: id }, {
        deletedAt: null
      });

      await queryRunner.commitTransaction();
      await queryRunner.release();

      return "thanh cong thi phai"
    } catch (err) {
      await queryRunner.rollbackTransaction();
      await queryRunner.release();
      throw err;
    }
  }
}
