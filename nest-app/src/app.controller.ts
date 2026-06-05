import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AppService } from './app.service';
import createUserDto from './createUser.dto';
import { ApiResponse } from '@nestjs/swagger';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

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
  @Get('user')
  getAllUser(): any {
    return this.appService.getAllUser();
  }
}
