import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Post } from "../entities/post.entity";
import { Repository } from "typeorm";
import { QueryPostDto } from "../dto/query-post.dto";
import { UpdatePostDto } from "../dto/update-post.dto";
import { Status } from "../types/status.enum";

@Injectable()
export class PostRepository {
    constructor(
        @InjectRepository(Post)
        readonly postRepo: Repository<Post>
    ) { }

    async findPostByQuery(queryDto: QueryPostDto): Promise<{
        items: Post[];
        totalItems: number;
    }> {
        const {
            page = 1,
            limit = 10,
            title,
            sortBy = 'createdAt',
            sortOrder = 'DESC',
        } = queryDto;
        const status = Status.PUBLISHED;
        const queryBuilder = this.postRepo.createQueryBuilder('p')
        queryBuilder.andWhere('p.status = :status', { status })

        if (title) {
            queryBuilder.andWhere('p.title = :title', { title })
        }
        queryBuilder.leftJoinAndSelect('p.comment', 'c')
        const validSortFields = [
            'title',
        ];
        const sortField = validSortFields.includes(sortBy) ? sortBy : 'createdAt';
        queryBuilder.orderBy(`p.${sortField}`, sortOrder);


        const skip = (page - 1) * limit;
        queryBuilder.skip(skip).take(limit);
        const [[items, totalItems]] = await Promise.all([queryBuilder.getManyAndCount()]);
        return { items, totalItems };
    }
    async findByUser(userId: string) {
        return await this.postRepo.findBy({
            userId: userId
        })
    }
    async findById(id: string) {
        return await this.postRepo.findOne({
            where: { id }
        })
    }

    async updatePostById(data: UpdatePostDto, id: string, publishedAt?: Date, status?: Status) {

        return await this.postRepo.update({ id }, { title: data.title, content: data.content, publishedAt: publishedAt, status: status })
    }

    async deleteById(id: string) {
        return await this.postRepo.softDelete(id);
    }
}