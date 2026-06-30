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
import { CurrentUser } from 'src/decorators/current-user.decorator';
import { AuthenticatedAccount } from 'src/types/account.types';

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

  @Get('/profile/aync')
  getCurrentUser(@CurrentUser() account: AuthenticatedAccount) {
    return this.userService.getUserById(account.id);
  }

  @Patch('/update/:id')
  update(@Body() data: updateUser, @Param('id') id: string) {
    return this.userService.updateUserById(id, data);
  }

  @Post('/delete/:id')
  delete(@Param('id') id: string): any {
    return this.userService.deleteUserById(id);
  }

  @Post('/restore/:id')
  restore(
    @CurrentUser('id') userId: string,
    @Param('id') id: string
  ) {
    return this.userService.restoreUserById(userId, id)
  }
}
