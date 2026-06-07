import { Injectable } from '@nestjs/common';
import updateUserDto from 'src/update-user.dto';
import { dataService } from 'src/user.service';

@Injectable()
export class UserService {
    constructor(private readonly userService: dataService) { }


    getUser(id: number): any {
        const userByid = this.userService.users.find((u) => u.id == id);
        if (userByid) {
            return userByid;
        } else {
            return { error: 'User not found' };
        }
    }
    createUser(name: string, age: number): any {
        const length = this.userService.users.length;
        const usersMax = this.userService.users[length - 1];
        const idH = usersMax?.id + 1;
        const newUser = this.userService.users.push({
            id: idH,
            name: name,
            age: age,
        });
        return this.userService.users[newUser - 1];
    }
    getAllUser(): any {
        return this.userService.users;
    }

    async updateUserById(id: number, data: updateUserDto) {
        const user = await this.userService.users.find(u => u.id == id);
        if (user) {
            if (data.name) {
                user.name = data.name || '';
            }
            if (data.age) {
                user.age = data.age || 0;
            }

            return await this.userService.users;
        } else {
            return { "error": "User not found" }
        }

    }

    async deleteUserById(id: number) {
        const users = await this.userService.users;
        const userIndex = users.findIndex((u) => u.id == id);

        if (userIndex !== -1) {
            users.splice(userIndex, 1);
            return users;
        } else {
            return { "error": "User not found" }
        }
    }
}
