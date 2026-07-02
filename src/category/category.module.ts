import { Module } from '@nestjs/common';
import { CategoryService } from './service/category.service';
import { CategoryController } from './controller/category.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { category } from './entities/category.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([category])
  ],
  providers: [CategoryService],
  controllers: [CategoryController]
})
export class CategoryModule { }
