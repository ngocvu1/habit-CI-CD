import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Post } from "../entities/post.entity";
import { Repository } from "typeorm";
import { QueryPostDto } from "../dto/query-post.dto";

@Injectable()
export class PostRepository {
    constructor(
        @InjectRepository(Post)
        readonly postRepo: Repository<Post>
    ) { }

    async findPostByQuery(query:QueryPostDto){
        
    }

}