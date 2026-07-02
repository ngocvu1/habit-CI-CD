import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePostDto } from '../dto/create-post.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Post } from '../entities/post.entity';
import { DataSource, Repository } from 'typeorm';
import { AuthenticatedAccount } from 'src/types/account.types';
import { PostRepository } from '../repositories/post.repository';
import { QueryPostDto } from '../dto/query-post.dto';
import { UserRepository } from 'src/user/repository/user.repository';
import { UpdatePostDto } from '../dto/update-post.dto';
import { Comment } from 'src/comment/entities/comment.entity';
import { Status } from '../types/status.enum';

@Injectable()
export class PostService {
    constructor(
        @InjectRepository(Post)
        private readonly postRepository: Repository<Post>,
        private readonly postRepo: PostRepository,
        private readonly userRepo: UserRepository,
        private readonly dataSource: DataSource
    ) { }

    async createPost(createPostDto: CreatePostDto, account: AuthenticatedAccount) {
        let publishedAt!: Date | null;
        if (createPostDto.status === Status.PUBLISHED) {
            publishedAt = new Date();
        }
        const post = await this.postRepository.save({ userId: account.id, ...createPostDto, publishedAt: publishedAt });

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
        const postCheck = await this.postRepo.findById(id);

        if (userCheck?.id !== postCheck?.userId) {
            throw new NotFoundException('khong phai chinh chu xoa cai ? nha may a')
        }

        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
            await queryRunner.manager.softDelete(Post, { id })
            await queryRunner.manager.softDelete(Comment, { postId: id })

            await queryRunner.commitTransaction();
            await queryRunner.release();

            return "deo biet noi gi chac duoc roi"
        } catch (err) {
            await queryRunner.rollbackTransaction();
            await queryRunner.release();
            throw err;
        }
    }
}
