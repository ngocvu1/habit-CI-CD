import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePostDto } from '../dto/create-post.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Post } from '../entities/post.entity';
import { Repository } from 'typeorm';
import { AuthenticatedAccount } from 'src/types/account.types';
import { PostRepository } from '../repositories/post.repository';
import { QueryPostDto } from '../dto/query-post.dto';
import { UserRepository } from 'src/user/repository/user.repository';
import { UpdatePostDto } from '../dto/update-post.dto';

@Injectable()
export class PostService {
    constructor(
        @InjectRepository(Post)
        private readonly postRepository: Repository<Post>,
        private readonly postRepo: PostRepository,
        private readonly userRepo: UserRepository,
    ) { }

    async createPost(createPostDto: CreatePostDto, account: AuthenticatedAccount) {
        const post = await this.postRepository.save({ userId: account.id, ...createPostDto });

        return post;
    }

    async getAllPost(quey: QueryPostDto) {
        return await this.postRepo.findPostByQuery(quey);
    }
    async getPostByUser(user: AuthenticatedAccount) {
        const userCheck = await this.userRepo.findUserById(user.id);
        if (!userCheck) {
            throw new NotFoundException('user not found')
        }
        return await this.postRepo.findByUser(user.id);
    }

    async updatePostById(data: UpdatePostDto, userId: string, id: string) {
        const userCheck = await this.userRepo.findUserByIdCheck(userId);
        if (!userCheck) {
            throw new NotFoundException('khong phai chinh chu xoa cai ? nha may a')
        }
        return await this.postRepo.updatePostById(data, id);
    }


    async deletePostById(userId: string, id: string) {
        const userCheck = await this.userRepo.findUserByIdCheck(userId);
        if (!userCheck) {
            throw new NotFoundException('khong phai chinh chu xoa cai ? nha may a')
        }
        return await this.postRepo.deleteById(id);
    }
}
