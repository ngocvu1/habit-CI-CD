import { Body, Controller, Get, Param, Patch, Post, UseGuards, UseInterceptors } from '@nestjs/common';
import { CommentService } from '../service/comment.service';
import { CurrentUser } from 'src/decorators/current-user.decorator';
import { AuthenticatedAccount } from 'src/types/account.types';
import createCommentDto from '../dto/create-comment.dto';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { TransformInterceptor } from 'src/transform/transform.interceptor';

@Controller('comment')
@UseGuards(AuthGuard)
@UseInterceptors(TransformInterceptor)
export class CommentController {
    constructor(private readonly commentService: CommentService) { }

    @Get()
    async getComment(@CurrentUser() user: AuthenticatedAccount) {
        return this.commentService.getCommentByUser(user.id);
    }
    @Post(':id')
    async createComment(
        @CurrentUser('id') userId: string,
        @Param('id') id: string,
        @Body() data: createCommentDto
    ) {
        return this.commentService.createCommnet(userId, id, data);
    }

    @Post('/delete/:id')
    async deleteComment(
        @CurrentUser('id') userId: string,
        @Param('id') id: string,
    ) {

        return this.commentService.deleteComment(userId, id);
    }

    @Patch('/update/:id')
    async updateComment(
        @CurrentUser('id') userId: string,
        @Param('id') id: string,
        @Body() data: createCommentDto
    ) {
        return this.commentService.updateComment(userId, id, data);
    }

}
