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
  UseFilters,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { UserService } from '../service/user.service';
import updateUser from 'src/user/dto/update-user.dto';
import queryUserDto from '../dto/query-user.dto';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { TransformInterceptor } from 'src/transform/transform.interceptor';
import { CurrentUser } from 'src/decorators/current-user.decorator';
import { AuthenticatedAccount } from 'src/types/account.types';
import { ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { GlobalHttpExceptionFilter } from 'src/filters/http-exception.filter';

@Controller('user')
@UseGuards(AuthGuard)
@UseInterceptors(TransformInterceptor)
@UseFilters(new GlobalHttpExceptionFilter)
@ApiBearerAuth()
export class UserController {
  constructor(private readonly userService: UserService) { }

  @Get()
  @ApiResponse({ status: 200, description: 'Accounts retrieved successfully' })
  @ApiOperation({ summary: 'Get all accounts with pagination' })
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
