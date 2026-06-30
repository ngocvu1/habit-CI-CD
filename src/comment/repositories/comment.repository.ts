import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Comment } from "../entities/comment.entity";
import { Repository } from "typeorm";
import createCommentDto from "../dto/create-comment.dto";

@Injectable()
export class CommentRepository {
    constructor(
        @InjectRepository(Comment)
        readonly commentRepo: Repository<Comment>
    ) { }


    async findCommnetById(id: string) {
        return await this.commentRepo.findOne({
            where: { id }
        })
    }
    async createComment(postId: string, userId: string, data: createCommentDto) {
        return await this.commentRepo.save({
            postId: postId, userId: userId, ...data
        })

    }

    async updateCommentById(id: string, data: createCommentDto) {
        return await this.commentRepo.update(id, data)
    }

    async deleteCommentById(id: string) {
        return await this.commentRepo.softDelete(id)
    }
}