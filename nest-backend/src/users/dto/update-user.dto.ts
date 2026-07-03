import { IsEmail, IsOptional, IsString } from 'class-validator';

export class UpdateUserDto {
  @IsOptional()
  @IsString({ message: 'Tên phải là một chuỗi ký tự.' })
  name?: string;

  @IsOptional()
  @IsEmail({}, { message: 'Định dạng email không hợp lệ.' })
  email?: string;

  @IsOptional()
  @IsString({ message: 'Role phải là một chuỗi ký tự.' })
  role?: string;
}
