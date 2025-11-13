import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'user@example.com', description: 'Email pengguna unik' })
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'Fajar', description: 'Nama pengguna opsional' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'strongPassword123', description: 'Password minimal 8 karakter' })
  @IsNotEmpty()
  password: string;
}
