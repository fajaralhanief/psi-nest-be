import {
  Injectable,
  ConflictException,
  InternalServerErrorException,
  NotFoundException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { users } from '@prisma/client';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);

  constructor(private prisma: PrismaService) {}

  async create(data: any) {
    try {
      const user = await this.prisma.users.create({ data });
      this.logger.log(`User created with email: ${data.email}`);
      return user;
    } catch (error) {
      this.logger.error(`Failed to create user: ${error.message}`, error.stack);

      if (error.code === 'P2002') {
        throw new ConflictException('Email sudah terdaftar');
      }
      throw new InternalServerErrorException('Terjadi kesalahan pada server');
    }
  }

  async findAll(): Promise<users[]> {
    try {
      const users = await this.prisma.users.findMany();
      this.logger.log(`Retrieved ${users.length} users`);
      return users;
    } catch (error) {
      this.logger.error(`Gagal mengambil data user: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Gagal mengambil data user');
    }
  }

  async findOne(id: string): Promise<users> {
    try {
      const user = await this.prisma.users.findUnique({ where: { id } });
      if (!user) {
        this.logger.warn(`User dengan id ${id} tidak ditemukan`);
        throw new NotFoundException(`User dengan id ${id} tidak ditemukan`);
      }
      this.logger.log(`User ditemukan: ${user.email}`);
      return user;
    } catch (error) {
      this.logger.error(`Gagal mengambil user: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Gagal mengambil user');
    }
  }

  async findByEmail(email: string): Promise<users> {
    try {
      const user = await this.prisma.users.findFirst({ where: { email } });
      if (!user) {
        this.logger.warn(`User dengan email ${email} tidak ditemukan`);
        throw new NotFoundException(`User dengan email ${email} tidak ditemukan`);
      }
      return user;
    } catch (error) {
      this.logger.error(`Gagal mengambil user berdasarkan email: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Gagal mengambil user berdasarkan email');
    }
  }

  async update(id: string, data: UpdateUserDto) {
    try {
      const user = await this.prisma.users.update({ where: { id }, data });
      this.logger.log(`User dengan ID ${id} berhasil diperbarui`);
      return user;
    } catch (error) {
      this.logger.error(`Gagal memperbarui user: ${error.message}`, error.stack);
      if (error.code === 'P2025') {
        throw new NotFoundException(`User dengan ID ${id} tidak ditemukan`);
      }
      throw new InternalServerErrorException('Gagal memperbarui user');
    }
  }

  async delete(id: string) {
    try {
      const deleted = await this.prisma.users.delete({ where: { id } });
      this.logger.log(`User dengan ID ${id} berhasil dihapus`);
      return deleted;
    } catch (error) {
      this.logger.error(`Gagal menghapus user: ${error.message}`, error.stack);
      if (error.code === 'P2025') {
        throw new NotFoundException(`User dengan ID ${id} tidak ditemukan`);
      }
      throw new InternalServerErrorException('Gagal menghapus user');
    }
  }
}
