import { Module } from '@nestjs/common';
import { PostService } from './service/post.service';
import { PostController } from './controller/post.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Post } from './entities/post.entity';
import { PostRepository } from './repositories/post.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([Post])
  ],
  providers: [PostService, PostRepository],
  controllers: [PostController],
  exports: [PostService, TypeOrmModule]
})
export class PostModule { }
