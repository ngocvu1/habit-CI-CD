import { Injectable } from '@nestjs/common';
import { CreatePostDto } from '../dto/create-post.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Post } from '../entities/post.entity';
import { Repository } from 'typeorm';
import { AuthenticatedAccount } from 'src/types/account.types';
import { PostRepository } from '../repositories/post.repository';
import { QueryPostDto } from '../dto/query-post.dto';

@Injectable()
export class PostService {
    constructor(
        @InjectRepository(Post)
        private readonly postRepository: Repository<Post>,
        private readonly postRepo: PostRepository,
    ) { }

    async createPost(createPostDto: CreatePostDto, account: AuthenticatedAccount) {
        const post = await this.postRepository.save({ userId: account.id, ...createPostDto });

        return post;
    }

    async getAllPost(quey:QueryPostDto) {
         const posts = await this.postRepo.findPostByQuery(quey); 
    }
}
