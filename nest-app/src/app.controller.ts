import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AppService } from './app.service';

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
  createUser(@Body() data: { name: string; age: number }): any {
    return this.appService.createUser(data);
  }
  @Get('user')
  getAllUser(): any {
    return this.appService.getAllUser();
  }
}
