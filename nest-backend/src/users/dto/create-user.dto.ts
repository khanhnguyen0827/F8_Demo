import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty({ message: 'Tên không được bỏ trống.' })
  @IsString({ message: 'Tên phải là một chuỗi ký tự.' })
  name: string;

  @IsNotEmpty({ message: 'Email không được bỏ trống.' })
  @IsEmail({}, { message: 'Định dạng email không hợp lệ.' })
  email: string;

  @IsOptional()
  @IsString({ message: 'Role phải là một chuỗi ký tự.' })
  role?: string;
}
