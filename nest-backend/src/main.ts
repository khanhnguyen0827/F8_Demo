import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 1. Cấu hình tiền tố đường dẫn toàn cục (Tất cả APIs sẽ bắt đầu bằng /api)
  app.setGlobalPrefix('api');

  // 2. Kích hoạt ValidationPipe để tự động kiểm tra DTO dữ liệu đầu vào
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // Tự động loại bỏ các field không hợp lệ (không khai báo trong DTO)
    transform: true, // Tự động ép kiểu dữ liệu đầu vào (ví dụ: chuỗi ID sang số number)
  }));

  // 3. Kích hoạt CORS hỗ trợ Frontend Next.js gọi API không bị block
  app.enableCors();

  const PORT = process.env.PORT || 5000;
  await app.listen(PORT);
  
  console.log(`====================================================`);
  console.log(`🎉 NestJS Backend API đã khởi động thành công!`);
  console.log(`📡 URL local của bạn: http://localhost:${PORT}/api`);
  console.log(`====================================================`);
}
bootstrap();
