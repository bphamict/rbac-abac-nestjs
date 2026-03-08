import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import { LoginResponseDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async login(username: string, password: string): Promise<LoginResponseDto> {
    const user = await this.userService.findByUsername(username);
    if (!user || user.password !== password) {
      throw new UnauthorizedException();
    }
    const roles = user.roles.map((r) => r.name);
    const payload = { sub: user.id, username: user.username, roles };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
