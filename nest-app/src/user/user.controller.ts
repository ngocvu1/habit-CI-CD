import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiResponse } from '@nestjs/swagger';
import createUserDto from 'src/createUser.dto';
import { UserService } from './user.service';
import updateUser from 'src/update-user.dto';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) { }

    @Get('/:id')
    getUser(@Param('id') id: number): any {
        return this.userService.getUser(id);
    }
    @Post()
    @ApiResponse({
        status: 400,
    })
    createUser(@Body() data: createUserDto): any {
        return this.userService.createUser(data.name, data.age);
    }
    @Get()
    getAllUser(): any {
        return this.userService.getAllUser();
    }

    @Patch('/update/:id')
    updateUser(
        @Body() data: updateUser,
        @Param('id') id: number): any {
        return this.userService.updateUserById(id, data);
    }

    @Delete('delete/:id')
    deleteUser(
        @Param('id') id: number
    ): any {
        return this.userService.deleteUserById(id);
    }
}
