import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  // Database giả lập dạng In-Memory
  private readonly users: User[] = [
    {
      id: 1,
      name: 'Nguyen Van A',
      email: 'a@gmail.com',
      role: 'Admin',
      createdAt: new Date('2026-01-15T08:30:00.000Z').toISOString(),
    },
    {
      id: 2,
      name: 'Tran Thi B',
      email: 'b@gmail.com',
      role: 'User',
      createdAt: new Date('2026-02-20T10:15:00.000Z').toISOString(),
    },
  ];

  // Lấy danh sách toàn bộ User
  findAll(): User[] {
    return this.users;
  }

  // Lấy chi tiết User theo ID
  findOne(id: number): User {
    const user = this.users.find((u) => u.id === id);
    if (!user) {
      throw new NotFoundException(`Không tìm thấy người dùng có ID: ${id}`);
    }
    return user;
  }

  // Tìm User theo Email (dùng cho xác thực & kiểm tra trùng lặp)
  findByEmail(email: string): User | undefined {
    return this.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  }

  // Thêm mới User
  create(createUserDto: CreateUserDto): User {
    const existing = this.findByEmail(createUserDto.email);
    if (existing) {
      throw new ConflictException('Email này đã được đăng ký trong hệ thống.');
    }

    const newId = this.users.length > 0 ? Math.max(...this.users.map((u) => u.id)) + 1 : 1;
    const newUser: User = {
      id: newId,
      name: createUserDto.name,
      email: createUserDto.email,
      role: createUserDto.role || 'User',
      createdAt: new Date().toISOString(),
    };

    this.users.push(newUser);
    return newUser;
  }

  // Cập nhật User theo ID
  update(id: number, updateUserDto: UpdateUserDto): User {
    const user = this.findOne(id);

    // Kiểm tra trùng email nếu người dùng thay đổi email
    if (updateUserDto.email && updateUserDto.email.toLowerCase() !== user.email.toLowerCase()) {
      const existing = this.findByEmail(updateUserDto.email);
      if (existing) {
        throw new ConflictException('Email này đã được sử dụng bởi người dùng khác.');
      }
    }

    const index = this.users.findIndex((u) => u.id === id);
    this.users[index] = {
      ...user,
      ...updateUserDto,
      updatedAt: new Date().toISOString(),
    };

    return this.users[index];
  }

  // Xóa User theo ID
  remove(id: number): void {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) {
      throw new NotFoundException(`Không tìm thấy người dùng có ID: ${id} để xóa.`);
    }
    this.users.splice(index, 1);
  }
}
