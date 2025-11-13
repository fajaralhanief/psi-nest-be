import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class RegisterUserDto {
  @ApiProperty({ example: 'Fajar', description: 'Nama lengkap user' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'fajaralhanief', description: 'Username unik untuk login' })
  @IsString()
  @IsNotEmpty()
  username: string;

  @ApiProperty({ example: 'password123', description: 'Password user (akan di-hash)' })
  @IsString()
  @IsNotEmpty()
  password: string;

  @ApiProperty({ example: 'Kepala Divisi Keuangan', description: 'Jabatan user' })
  @IsString()
  @IsNotEmpty()
  position: string;

  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'ID company tempat user bekerja',
  })
  @IsString()
  @IsNotEmpty()
  company_id: string;

  @ApiProperty({ example: 'user@example.com', description: 'Email user' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '+628123456789', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  phone?: string;

  @ApiProperty({ example: 'Jl. Merdeka No. 10', required: false })
  @IsOptional()
  @IsString()
  address?: string;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000', required: false })
  @IsOptional()
  @IsString()
  city_id?: string;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000', required: false })
  @IsOptional()
  @IsString()
  province_id?: string;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000', required: false })
  @IsOptional()
  @IsString()
  country_id?: string;

  @ApiProperty({
    example: 'SUPERADMIN',
    required: false,
    enum: ['SUPERADMIN', 'KADIV', 'DEPT_HEAD', 'STAFF'],
  })
  @IsOptional()
  @IsString()
  role?: string;
}
