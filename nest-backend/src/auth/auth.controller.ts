import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // API Đăng nhập: POST /api/auth/login
  @Post('login')
  @HttpCode(HttpStatus.OK) // NestJS POST mặc định trả về 201, ta đổi thành 200 OK
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }
}
