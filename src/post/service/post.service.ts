import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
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
import { RedisService } from 'src/redis/redis.service';

@Injectable()
export class PostService {
    constructor(
        @InjectRepository(Post)
        private readonly postRepository: Repository<Post>,
        private readonly postRepo: PostRepository,
        private readonly userRepo: UserRepository,
        private readonly dataSource: DataSource,
        private readonly redisService: RedisService
    ) { }

    async createPost(createPostDto: CreatePostDto, account: AuthenticatedAccount) {

        let publishedAt: Date | null = null;
        if (createPostDto.isDraft === false) {
            publishedAt = new Date();
        }
        const post = await this.postRepository.save({ userId: account.id, ...createPostDto, publishedAt: publishedAt });

        return post;
    }

    async getAllPost(quey: QueryPostDto) {
        const cacheKey = `GetAllPost`;

        const cachedData = await this.redisService.get(cacheKey);

        if (cachedData) {
            console.log(`⚡ [CACHE HIT] Lấy bài viết từ Redis`);
            return JSON.parse(cachedData);
        }
        const { items, totalItems } = await this.postRepo.findPostByQuery(quey);

        await this.redisService.set(cacheKey, JSON.stringify(items), 300);

        const meta = {
            page: quey.page,
            limit: quey.limit,
            totalItems,
            totalPages: Math.ceil(totalItems / (quey.limit || 10)),
        }
        return { items, meta }
    }
    async getPostByUser(user: AuthenticatedAccount) {
        const userCheck = await this.userRepo.findUserById(user.id);
        if (!userCheck) {
            throw new NotFoundException('user not found')
        }
        return await this.postRepo.findByUser(user.id);
    }
    async getPostById(user: AuthenticatedAccount, id: string) {
        console.log("vcl12 sssssssssss3");

        const cacheKey = `web:post:${id}`;

        const cachedData = await this.redisService.get(cacheKey);

        if (cachedData) {
            console.log(`⚡ [CACHE HIT] Lấy bài viết từ Redis`);
            return JSON.parse(cachedData);
        }

        const userCheck = await this.userRepo.findUserById(user.id);

        const post = await this.postRepo.findById(id);
        if (!userCheck) {
            throw new NotFoundException('user not found')
        }
        if (!post) {
            throw new NotFoundException('post not found')
        }
        if (userCheck?.id !== post?.userId) {
            if (post.status === Status.PUBLISHED) {
                return await this.postRepo.findById(id);
            } else {
                throw new ForbiddenException('khong truy cap duoc')
            }
        }
        await this.redisService.set(cacheKey, JSON.stringify(post), 300);
        return post;
    }

    async updatePostById(data: UpdatePostDto, userId: string, id: string) {
        const userCheck = await this.userRepo.findUserByIdCheck(userId);
        const postCheck = await this.postRepo.findById(id);
        if (!postCheck) {
            throw new NotFoundException('post not found')

        }
        if (userCheck?.id !== postCheck?.userId) {
            throw new NotFoundException('khong phai chinh chu xoa cai ? nha may a')
        }

        if (data?.isDraft === false) {
            if (postCheck?.status === Status.DRAFT) {
                let publishedAt = new Date();
                await this.postRepo.updatePostById(data, id, publishedAt, Status.PUBLISHED);
                return await this.postRepo.findById(id)
            } else if (postCheck?.status === Status.PUBLISHED) {
                await this.postRepo.updatePostById(data, id);
                return await this.postRepo.findById(id)
            }
        }

        if (data?.isDraft === true) {
            if (postCheck?.status === Status.DRAFT) {
                await this.postRepo.updatePostById(data, id);
                return await this.postRepo.findById(id)
            } else if (postCheck?.status === Status.PUBLISHED) {
                throw new BadRequestException('bai viet da duoc dang tai roi thang ngu')
            }
        }
        await this.postRepo.updatePostById(data, id);
        return await this.postRepo.findById(id)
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

            return;
        } catch (err) {
            await queryRunner.rollbackTransaction();
            await queryRunner.release();
            throw err;
        }
    }

    async storagePostById(userId: string, id: string) {
        const userCheck = await this.userRepo.findUserByIdCheck(userId);
        const postCheck = await this.postRepo.findById(id);
        if (!postCheck) {
            throw new NotFoundException('post not found')
        }
        if (userCheck?.id !== postCheck?.userId) {
            throw new NotFoundException('khong phai chinh chu lưu cai ? nha may a')
        } if (postCheck.status === Status.ARCHIVED) {
            throw new NotFoundException('lưu trữ rồi bố ơi, lạy bố')

        }
        await this.postRepository.update(id, { status: Status.ARCHIVED })
        return await this.postRepo.findById(id)
    }

    async restorePostById(userId: string, id: string) {
        const userCheck = await this.userRepo.findUserByIdCheck(userId);
        const postCheck = await this.postRepo.findById(id);

        if (userCheck?.id !== postCheck?.userId) {
            throw new NotFoundException('khong phai chinh chu lưu cai ? nha may a')
        }
        await this.postRepository.update(id, { status: Status.DRAFT, deletedAt: null })
        return await this.postRepo.findById(id)
    }
}
