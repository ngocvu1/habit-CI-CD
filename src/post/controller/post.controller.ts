import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards, UseInterceptors } from '@nestjs/common';
import { AuthGuard } from 'src/auth/auth.guard';
import { CurrentUser } from 'src/decorators/current-user.decorator';
import { CreatePostDto } from '../dto/create-post.dto';
import { AuthenticatedAccount } from 'src/types/account.types';
import { PostService } from '../service/post.service';
import { QueryPostDto } from '../dto/query-post.dto';
import { UpdatePostDto } from '../dto/update-post.dto';
import { TransformInterceptor } from 'src/transform/transform.interceptor';

@UseGuards(AuthGuard)
@UseInterceptors(TransformInterceptor)
@Controller('post')
export class PostController {
    constructor(private readonly postService: PostService) { }
    // get
    @Get()
    async getAllPost(@Query() QueryDto: QueryPostDto) {
        return this.postService.getAllPost(QueryDto);
    }
    @Get('/profile')
    async getPostByUser(@CurrentUser() user: AuthenticatedAccount) {
        return this.postService.getPostByUser(user);
    }
    // post
    @Post()
    async createPost(@Body() createPostDto: CreatePostDto,
        @CurrentUser() account: AuthenticatedAccount) {
        return this.postService.createPost(createPostDto, account);
    }

    @Patch('/update/:id')
    async updatePost(
        @CurrentUser('id') userId: string,
        @Body() data: UpdatePostDto,
        @Param('id') id: string
    ) {
        return this.postService.updatePostById(data, userId, id);
    }

    @Post('/delete/:id')
    async deletePost(
        @CurrentUser('id') userId: string,
        @Param('id') id: string
    ) {
        return this.postService.deletePostById(userId, id)
    }


}
