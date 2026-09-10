import { Injectable } from "@nestjs/common";
import { User } from "../entities/user.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { IsNull, Repository } from "typeorm";
import registerDto from "src/auth/dto/register.dto";
import queryUserDto from "../dto/query-user.dto";
import updateUserDto from "../dto/update-user.dto";

@Injectable()
export class UserRepository {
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
    async findUserById(id: string): Promise<User | null> {
        return await this.userRepo.findOne({
            where: { id },
            select: {
                id: true,
                fullname: true,
                age: true,
                roles: true,
                posts: {
                    id: true,
                    title: true,
                    content: true,
                },
            },
            relations: {
                posts: true,
            },
        });
    }
    async findUserByIdCheck(
        id: string,
    ): Promise<User | null> {
        return await this.userRepo.findOne({
            where: { id },
        })
    }
    async findUserByFilter(
        queryDto: queryUserDto
    ): Promise<{
        items: User[];
        totalItems: number;
    }> {
        const {
            page = 1,
            limit = 10,
            search,
            age,
            sortBy = 'createdAt',
            sortOrder = 'DESC',
        } = queryDto;

        const queryBuilder = this.userRepo.createQueryBuilder('u')

        if (search) {
            queryBuilder.andWhere('u.fullname = :search', { search });
        }
        if (age) queryBuilder.andWhere('u.age > :age ', { age });
        const validSortFields = [
            'createdAt',
            'fullName',
        ];
        const sortField = validSortFields.includes(sortBy) ? sortBy : 'createdAt';
        queryBuilder.orderBy(`u.${sortField}`, sortOrder);


        const skip = (page - 1) * limit;
        queryBuilder.skip(skip).take(limit);
        const [[items, totalItems]] = await Promise.all([queryBuilder.getManyAndCount()]);
        return { items, totalItems };
    }

    async updateUserById(id: string, data: updateUserDto) {
        return this.userRepo.update(id, data)
    }
    async deleteUserById(id: string) {
        return this.userRepo.softDelete(id);
    }
    async restoreUserById(id: string) {
        return this.userRepo.update(id, { deletedAt: null })
    }

}