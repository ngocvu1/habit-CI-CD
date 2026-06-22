import { Injectable } from '@nestjs/common';
import { CreatePostDto } from '../dto/create-post.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Post } from '../entities/post.entity';
import { Repository } from 'typeorm';
import { AuthenticatedAccount } from 'src/types/account.types';

@Injectable()
export class PostService {
    constructor(
        @InjectRepository(Post)
        private readonly postRepository: Repository<Post>,
    ) { }

    async createPost(createPostDto: CreatePostDto, account: AuthenticatedAccount) {
        console.log("create post", createPostDto);
        console.log("account", account);

        const post = await this.postRepository.save({ userId: account.id, ...createPostDto });

        return post;
    }
}
