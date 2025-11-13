import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString } from 'class-validator';

export class UpdateUserDto {
  @ApiProperty({ example: 'user@example.com', description: 'Email pengguna unik' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ example: 'Fajar', description: 'Nama pengguna opsional' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({ example: 'strongPassword123', description: 'Password minimal 8 karakter' })
  @IsOptional()
  @IsString()
  password?: string;
}
