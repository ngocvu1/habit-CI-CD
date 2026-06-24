import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/auth/auth.guard';
import { CurrentUser } from 'src/decorators/current-user.decorator';
import { CreatePostDto } from '../dto/create-post.dto';
import { AuthenticatedAccount } from 'src/types/account.types';
import { PostService } from '../service/post.service';
import { QueryPostDto } from '../dto/query-post.dto';

@UseGuards(AuthGuard)
@Controller('post')
export class PostController {
    constructor(private readonly postService: PostService) { }
    // get
    @Get()
    async getAllPost(@Query() QueryDto: QueryPostDto) {
        return this.postService.getAllPost(QueryDto);
    }
    @Get('profile')
    async getPostByUser(@CurrentUser() user: AuthenticatedAccount) {
        return this.postService.getPostByUser(user);
    }
    // post
    @Post()
    async createPost(@Body() createPostDto: CreatePostDto,
        @CurrentUser() account: AuthenticatedAccount) {
        return this.postService.createPost(createPostDto, account);
    }



}
