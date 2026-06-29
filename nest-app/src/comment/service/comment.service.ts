import { Injectable, NotFoundException } from '@nestjs/common';
import { UserRepository } from 'src/user/repository/user.repository';
import { CommentRepository } from '../repositories/comment.repository';
import { Repository } from 'typeorm';
import { Comment } from '../entities/comment.entity';
import createCommentDto from '../dto/create-comment.dto';

@Injectable()
export class CommentService {
    constructor(
        private readonly commentRepository: Repository<Comment>,
        private readonly commentRepo: CommentRepository,
        private readonly userRepo: UserRepository

    ) { }

    async getCommentByUser(id: string) {
        const userCheck = this.userRepo.findUserById(id);
        if (!userCheck) {
            throw new NotFoundException('user not found')
        }
        return await this.commentRepository.findBy({ userId: id });
    }

    async createCommnet(userId: string, postId: string, data: createCommentDto) {
        const userCheck = await this.userRepo.findUserById(userId);
        if (!userCheck) {
            throw new NotFoundException('user not found')
        }

        const commnet = await this.commentRepo.createComment(postId, userId, data);
        return commnet;
    }

    async updateComment(userId: string, id: string, data: createCommentDto) {
        const userCheck = await this.userRepo.findUserByIdCheck(userId);
        if (!userCheck) {
            throw new NotFoundException('user not found')
        }

        return await this.commentRepository.update(id, data)
    }
    async deleteComment(userId: string, id: string) {
        const userCheck = await this.userRepo.findUserByIdCheck(userId);
        if (!userCheck) {
            throw new NotFoundException('user not found')
        }

        return await this.commentRepository.softDelete(id)
    }
}
