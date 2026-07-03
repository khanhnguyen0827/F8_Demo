import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

/**
 * Users Controller
 * Nhận các REST API Requests gửi tới '/api/users'
 */
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // GET /api/users
  @Get()
  findAll(): { success: boolean; count: number; data: User[] } {
    const data = this.usersService.findAll();
    return {
      success: true,
      count: data.length,
      data,
    };
  }

  // GET /api/users/:id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): { success: boolean; data: User } {
    const data = this.usersService.findOne(id);
    return {
      success: true,
      data,
    };
  }

  // POST /api/users
  @Post()
  create(@Body() createUserDto: CreateUserDto): { success: boolean; message: string; data: User } {
    const data = this.usersService.create(createUserDto);
    return {
      success: true,
      message: 'Đăng ký người dùng thành công.',
      data,
    };
  }

  // PUT /api/users/:id
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
  ): { success: boolean; message: string; data: User } {
    const data = this.usersService.update(id, updateUserDto);
    return {
      success: true,
      message: 'Cập nhật thông tin người dùng thành công.',
      data,
    };
  }

  // DELETE /api/users/:id
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number): { success: boolean; message: string } {
    this.usersService.remove(id);
    return {
      success: true,
      message: `Xóa thành công người dùng có ID: ${id}`,
    };
  }
}
