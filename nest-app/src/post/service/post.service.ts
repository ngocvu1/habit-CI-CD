import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePostDto } from '../dto/create-post.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Post } from '../entities/post.entity';
import { Repository } from 'typeorm';
import { AuthenticatedAccount } from 'src/types/account.types';
import { PostRepository } from '../repositories/post.repository';
import { QueryPostDto } from '../dto/query-post.dto';
import { UserRepository } from 'src/user/repository/user.repository';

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
        console.log("vux");

        return await this.postRepo.findPostByQuery(quey);
    }
    async getPostByUser(user: AuthenticatedAccount) {
        const userCheck = this.userRepo.findUserById(user.id);
        if (!userCheck) {
            throw new NotFoundException('user not found')
        }
        return await this.postRepo.findByUser(user.id);
    }
}
