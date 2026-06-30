import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Post } from "../entities/post.entity";
import { Repository } from "typeorm";
import { QueryPostDto } from "../dto/query-post.dto";
import { UpdatePostDto } from "../dto/update-post.dto";

@Injectable()
export class PostRepository {
    constructor(
        @InjectRepository(Post)
        readonly postRepo: Repository<Post>
    ) { }

    async findPostByQuery(query: QueryPostDto) {
        const { title } = query;
        const queryBuilder = this.postRepo.createQueryBuilder('p')

        if (title) {
            queryBuilder.andWhere('p.title = :title', { title })
        }
        queryBuilder.leftJoinAndSelect('p.comment', 'c')
        return await queryBuilder.getMany();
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

    async updatePostById(data: UpdatePostDto, id: string) {
        return await this.postRepo.update(id, data)
    }

    async deleteById(id: string) {
        return await this.postRepo.softDelete(id);
    }
}