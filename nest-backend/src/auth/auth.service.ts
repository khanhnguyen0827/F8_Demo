import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}

  login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    // 1. Tìm user theo email sử dụng UsersService đã được tiêm (inject)
    const user = this.usersService.findByEmail(email);
    if (!user) {
      throw new NotFoundException('Email này chưa được đăng ký trong hệ thống.');
    }

    // 2. Xác thực mật khẩu giả lập
    const MOCK_PASSWORD = 'password123';
    if (password !== MOCK_PASSWORD) {
      throw new UnauthorizedException("Mật khẩu không chính xác. Hãy thử lại với 'password123'.");
    }

    // 3. Sinh Mock JWT Token
    const mockToken = `mock_jwt_token_for_user_${user.id}_${Buffer.from(user.email).toString('base64')}`;

    // 4. Trả về kết quả
    return {
      success: true,
      message: 'Đăng nhập thành công!',
      token: mockToken,
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
      },
    };
  }
}
