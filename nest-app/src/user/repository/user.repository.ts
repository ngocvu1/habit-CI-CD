import { Injectable } from "@nestjs/common";
import { User } from "../entity/user.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import registerDto from "src/auth/dto/register.dto";
import { FindOneOptions } from "typeorm/browser";
import queryUserDto from "../dto/query-user.dto";

@Injectable()
export class UserRepsitory {
    constructor(
        @InjectRepository(User)
        readonly userRepo: Repository<User>
    ) { }

    async createUser(data: registerDto) {
        return await this.userRepo.save(data);
    }
    async findUser(username: string) {
        const user = await this.userRepo.findOne({
            where: { username },
        });

        return user;
    }
    async findUserById(
        id: string,
    ): Promise<User | null> {
        console.log(id);
        return await this.userRepo.findOne({
            where: { id },
            select: { 'fullname': true, 'age': true }
        })
    }
    async findUserByFilter(
        queryDto: queryUserDto
    ) {
        const {

            fullname,
            age
        } = queryDto;

        const queryBuilder = this.userRepo.createQueryBuilder('u')

        if (fullname) {
            queryBuilder.andWhere('u.fullname = :fullname', { fullname });
        }
        if (age) queryBuilder.andWhere('u.age > :age ', { age });
        const items = await queryBuilder.getMany();
        return items;
    }
}