import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @IsNotEmpty({ message: 'Email không được bỏ trống.' })
  @IsEmail({}, { message: 'Định dạng email không hợp lệ.' })
  email: string;

  @IsNotEmpty({ message: 'Mật khẩu không được bỏ trống.' })
  @IsString({ message: 'Mật khẩu phải là một chuỗi ký tự.' })
  @MinLength(6, { message: 'Mật khẩu phải chứa ít nhất 6 ký tự.' })
  password: string;
}
