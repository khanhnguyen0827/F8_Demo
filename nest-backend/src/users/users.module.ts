import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService], // Xuất ra UsersService để AuthModule có thể import và sử dụng
})
export class UsersModule {}
