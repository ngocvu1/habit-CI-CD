import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { AppService } from './app.service';
import createUserDto from './user/dto/createUser.dto';
import { ApiResponse } from '@nestjs/swagger';
import updateUser from './user/dto/update-user.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/user/:id')
  getUser(@Param('id') id: number): any {
    return this.appService.getUser(id);
  }
  @Post()
  @ApiResponse({
    status: 400,
  })
  createUser(@Body() data: createUserDto): any {
    return this.appService.createUser(data.name, data.age);
  }
  // @Get('user')
  // getAllUser(): any {
  //   return this.appService.getAllUser();
  // }

  @Patch('/update/:id')
  updateUser(
    @Body() data: updateUser,
    @Param('id') id: number): any {
    return this.appService.updateUserById(id, data);
  }

  @Delete('delete/:id')
  deleteUser(
    @Param('id') id: number
  ): any {
    return this.appService.deleteUserById(id);
  }
}
