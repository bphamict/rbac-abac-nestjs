import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UserResponseDto } from './dto/user-response.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  private toResponse(user: User): UserResponseDto {
    const { password: _p, ...rest } = user;
    return rest;
  }

  async findAll(): Promise<UserResponseDto[]> {
    const users = await this.userRepository.find();
    return users.map((u) => this.toResponse(u));
  }

  async findOne(id: number): Promise<UserResponseDto | null> {
    const user = await this.userRepository.findOneBy({ id });
    return user ? this.toResponse(user) : null;
  }

  findByUsername(username: string): Promise<User | null> {
    return this.userRepository.findOneBy({ username });
  }

  async create(dto: CreateUserDto): Promise<UserResponseDto> {
    const user = await this.userRepository.save(dto);
    return this.toResponse(user);
  }

  async remove(id: number): Promise<void> {
    await this.userRepository.delete(id);
  }
}
