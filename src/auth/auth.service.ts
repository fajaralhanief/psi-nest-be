import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  InternalServerErrorException,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from 'src/prisma/prisma.service';
import { LoginUserDto } from './dto/login-user.dto';
import { decryptPwd } from 'src/shared/utils/hash';
import { RegisterUserDto } from './dto/register-user.dto';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.usersService.findByEmail(email);
    if (user && (await bcrypt.compare(password, user.password))) {
      const { password, ...result } = user;
      return result;
    }
    throw new UnauthorizedException('Invalid credentials');
  }

  async login(body: LoginUserDto) {
    const { username, password } = body;

    const user = await this.prisma.users.findUnique({
      where: { username: username },
      include: {
        user_roles: { include: { roles: true } },
        user_companies: { include: { companies: true } },
      },
    });

    if (!user) throw new UnauthorizedException('User tidak ditemukan');

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new UnauthorizedException('Password salah');

    const roles = user.user_roles.map((r) => r.roles.name);
    const companies = user.user_companies.map((c) => c.companies.name);

    const payload = {
      id: user.id,
      username: user.username,
      role: roles,
      company: companies,
    };

    const token = await this.jwtService.signAsync(payload, { expiresIn: '3h' });

    return {
      access_token: token,
      user: {
        id: user.id,
        username: user.username,
        roles,
        companies,
      },
    };
  }

  async register(body: RegisterUserDto) {
    const {
      username, 
      email, 
      password, 
      name, 
      phone, 
      address, 
      company_id, 
      city_id, 
      province_id, 
      country_id
    } = body;

    const existingUser = await this.prisma.users.findFirst({
      where: { OR: [{ username: username }, { email: email }] },
    });

    if (existingUser) {
      throw new BadRequestException('Username atau email sudah terdaftar');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await this.prisma.users.create({
      data: {
        name: name,
        username: username,
        password: hashedPassword,
        email,
        phone,
        address,
        city_id,
        province_id,
        country_id,
        created_by: username,
        updated_by: username
      },
    });

    const defaultRole = await this.prisma.roles.findFirst({
      where: { name: 'STAFF' },
    });

    if (defaultRole) {
      await this.prisma.user_roles.create({
        data: {
          user_id: user.id,
          role_id: defaultRole.id,
          company_id: company_id,
        },
      });
    }

    await this.prisma.employees.create({
      data: {
        code: `EM-${Date.now()}`,
        name: user.name,
        company_id: company_id,
        created_by: username,
        updated_by: username,
      },
    });

    return {
      message: 'Registrasi berhasil',
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
      },
    };
  }
}
