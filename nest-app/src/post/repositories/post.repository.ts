import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Post } from "../entities/post.entity";
import { Repository } from "typeorm";
import { QueryPostDto } from "../dto/query-post.dto";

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
        return await queryBuilder.getMany();
    }
    async findByUser(userId: string) {
        return await this.postRepo.findBy({
            userId: userId
        })
    }
}