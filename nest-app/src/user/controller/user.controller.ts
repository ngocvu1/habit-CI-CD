import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiResponse } from '@nestjs/swagger';
import createUserDto from 'src/user/dto/createUser.dto';
import { UserService } from '../service/user.service';
import updateUser from 'src/user/dto/update-user.dto';
import queryUserDto from '../dto/query-user.dto';
import { AuthGuard } from 'src/auth/auth.guard';
import { TransformInterceptor } from 'src/transform/transform.interceptor';

@Controller('user')
@UseGuards(AuthGuard)
@UseInterceptors(TransformInterceptor)
export class UserController {
  constructor(private readonly userService: UserService) { }

  @Get()
  getAllUser(@Query() queryData: queryUserDto): any {
    return this.userService.getAllUser(queryData);
  }

  @Get('/:id')
  getUser(@Param('id', ParseIntPipe) id: number): any {
    return this.userService.getUserById(id);
  }

  @Post()
  @ApiResponse({
    status: 400,
  })
  create(@Body() data: createUserDto): any {
    return this.userService.createUser(data.name, data.age);
  }

  @Patch('/update/:id')
  update(@Body() data: updateUser, @Param('id') id: number): any {
    return this.userService.updateUserById(id, data);
  }

  @Delete('delete/:id')
  delete(@Param('id') id: number): any {
    return this.userService.deleteUserById(id);
  }
}
