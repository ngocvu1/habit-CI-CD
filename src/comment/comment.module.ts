import { Module } from '@nestjs/common';
import { CommentController } from './controller/comment.controller';
import { CommentService } from './service/comment.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Comment } from './entities/comment.entity';
import { UserModule } from 'src/user/user.module';
import { PostModule } from 'src/post/post.module';
import { CommentRepository } from './repositories/comment.repository';
import { Repository } from 'typeorm';

@Module({
  imports: [
    TypeOrmModule.forFeature([Comment]),
    UserModule,
    PostModule
  ],
  controllers: [CommentController],
  providers: [CommentService, CommentRepository, Repository]
})
export class CommentModule { }
