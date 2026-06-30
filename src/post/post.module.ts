import { Module } from '@nestjs/common';
import { PostService } from './service/post.service';
import { PostController } from './controller/post.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Post } from './entities/post.entity';
import { PostRepository } from './repositories/post.repository';
import { UserModule } from 'src/user/user.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Post]),
    UserModule
  ],
  providers: [PostService, PostRepository],
  controllers: [PostController],
  exports: [PostService, TypeOrmModule, PostRepository]
})
export class PostModule { }
