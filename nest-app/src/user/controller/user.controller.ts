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
  getUser(@Param('id') id: string): any {
    return this.userService.getUserById(id);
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
