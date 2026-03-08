import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { ClsService } from 'nestjs-cls';
import type { AppClsStore, JwtPayload } from '../cls.store';
import { Auth } from './auth.decorator';
import { AuthService } from './auth.service';
import { LoginDto, LoginResponseDto } from './dto/auth.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly cls: ClsService<AppClsStore>,
  ) {}

  @Post('login')
  @ApiResponse({ status: 200, type: LoginResponseDto })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })
  login(@Body() dto: LoginDto): Promise<LoginResponseDto> {
    return this.authService.login(dto.username, dto.password);
  }

  @Auth()
  @Get('profile')
  @ApiResponse({ status: 200, description: 'Current user JWT payload' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  getProfile(): JwtPayload {
    return this.cls.get('user');
  }
}
