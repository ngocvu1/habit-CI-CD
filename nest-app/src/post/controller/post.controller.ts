import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/auth/auth.guard';
import { CurrentUser } from 'src/decorators/current-user.decorator';
import { CreatePostDto } from '../dto/create-post.dto';
import { AuthenticatedAccount } from 'src/types/account.types';
import { PostService } from '../service/post.service';

@UseGuards(AuthGuard)
@Controller('post')
export class PostController {
    constructor(private readonly postService: PostService) { }

    @Post()
    async createPost(@Body() createPostDto: CreatePostDto,
        @CurrentUser() account: AuthenticatedAccount) {
        return this.postService.createPost(createPostDto, account);
    }

}
