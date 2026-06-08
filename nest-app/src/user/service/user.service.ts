import { Injectable } from '@nestjs/common';
import updateUserDto from 'src/user/dto/update-user.dto';
import { dataService } from 'src/user/service/data.service';
import queryUserDto from '../dto/query-user.dto';

@Injectable()
export class UserService {
    constructor(private readonly dataService: dataService) { }
    getUserById(id: number): any {
        const userByid = this.dataService.users.find((u) => u.id == id);
        if (userByid) {
            return userByid;
        } else {
            return { error: 'User not found' };
        }
    }
    createUser(name: string, age: number): any {
        const length = this.dataService.users.length;
        const usersMax = this.dataService.users[length - 1];
        const idH = usersMax?.id + 1;
        const newUser = this.dataService.users.push({
            id: idH,
            name: name,
            age: age,
        });
        return this.dataService.users[newUser - 1];
    }
    async getAllUser(queryData: queryUserDto): Promise<any> {
        const users = await this.dataService.users;
        const newUsers = users.filter((u) => u.name === queryData.name && u.age > queryData.age);
        console.log(newUsers);

        return newUsers;
    }

    async updateUserById(id: number, data: updateUserDto) {
        const user = await this.dataService.users.find(u => u.id == id);
        if (user) {
            if (data.name) {
                user.name = data.name || '';
            }
            if (data.age) {
                user.age = data.age || 0;
            }

            return await this.dataService.users;
        } else {
            return { "error": "User not found" }
        }

    }

    async deleteUserById(id: number) {
        const users = await this.dataService.users;
        const userIndex = users.findIndex((u) => u.id == id);

        if (userIndex !== -1) {
            users.splice(userIndex, 1);
            return users;
        } else {
            return { "error": "User not found" }
        }
    }
}
