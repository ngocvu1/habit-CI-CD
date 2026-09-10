import { Body, Controller, Get, Param, Patch, Post, Query, UseFilters, UseGuards, UseInterceptors } from '@nestjs/common';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { CurrentUser } from 'src/decorators/current-user.decorator';
import { CreatePostDto } from '../dto/create-post.dto';
import { AuthenticatedAccount } from 'src/types/account.types';
import { PostService } from '../service/post.service';
import { QueryPostDto } from '../dto/query-post.dto';
import { UpdatePostDto } from '../dto/update-post.dto';
import { TransformInterceptor } from 'src/transform/transform.interceptor';
import { ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { GlobalHttpExceptionFilter } from 'src/filters/http-exception.filter';
import { RateLimiterGuard } from 'src/redis/RateLimiterGuard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/decorators/roles.decorator';
import { Role } from 'src/user/types/role.enum';

@UseGuards(AuthGuard, RolesGuard)
@UseInterceptors(TransformInterceptor)
@UseFilters(new GlobalHttpExceptionFilter)
@Controller('post')
@ApiBearerAuth()
export class PostController {
    constructor(private readonly postService: PostService) { }
    // get
    @Get()
    async getAllPost(@Query() QueryDto: QueryPostDto) {
        return this.postService.getAllPost(QueryDto);
    }
    @Roles(Role.ADMIN)
    @Get('/profile')
    @UseGuards(RateLimiterGuard)
    @ApiResponse({ status: 200, description: 'Posts retrieved successfully' })
    @ApiOperation({ summary: 'Get all posts by user with pagination' })
    async getPostByUser(@CurrentUser() user: AuthenticatedAccount) {
        return this.postService.getPostByUser(user);
    }
    @Get('/detail/:id')
    @ApiResponse({ status: 200, description: 'Posts retrieved successfully' })
    @ApiOperation({ summary: 'Get all posts by user with pagination' })
    async getPostById(
        @CurrentUser() user: AuthenticatedAccount,
        @Param('id') id: string
    ) {
        return this.postService.getPostById(user, id);
    }
    // post
    @Post()
    @ApiResponse({ status: 201, description: 'Post created successfully' })
    @ApiOperation({ summary: 'Create a new post' })
    async createPost(@Body() createPostDto: CreatePostDto,
        @CurrentUser() account: AuthenticatedAccount) {
        return this.postService.createPost(createPostDto, account);
    }

    // post
    @Post('/storage/:id')
    @ApiResponse({ status: 201, description: 'Post storage successfully' })
    @ApiOperation({ summary: 'storage  post' })
    async storagePostById(@Param('id') id: string,
        @CurrentUser('id') userId: string) {
        return this.postService.storagePostById(userId, id);
    }

    @Post('/restore/:id')
    @ApiResponse({ status: 201, description: 'Post restore successfully' })
    @ApiOperation({ summary: 'restore  post' })
    async restorePostById(@Param('id') id: string,
        @CurrentUser('id') userId: string) {
        return this.postService.restorePostById(userId, id);
    }

    @Patch('/update/:id')
    @ApiResponse({ status: 200, description: 'Post updated successfully' })
    @ApiOperation({ summary: 'Update a post by ID' })
    async updatePost(
        @CurrentUser('id') userId: string,
        @Body() data: UpdatePostDto,
        @Param('id') id: string
    ) {
        return this.postService.updatePostById(data, userId, id);
    }

    @Post('/delete/:id')
    @ApiResponse({ status: 200, description: 'Post deleted successfully' })
    @ApiOperation({ summary: 'Delete a post by ID' })
    async deletePost(
        @CurrentUser('id') userId: string,
        @Param('id') id: string
    ) {
        return this.postService.deletePostById(userId, id)
    }


}
