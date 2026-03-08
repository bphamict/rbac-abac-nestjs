import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UserDto } from './dto/user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  private toResponse(user: User): UserDto {
    const { password: _p, ...rest } = user;
    return rest;
  }

  async findAll(): Promise<UserDto[]> {
    const users = await this.userRepository.find();
    return users.map((u) => this.toResponse(u));
  }

  async findOne(id: number): Promise<UserDto | null> {
    const user = await this.userRepository.findOneBy({ id });
    return user ? this.toResponse(user) : null;
  }

  findByUsername(username: string): Promise<User | null> {
    return this.userRepository.findOneBy({ username });
  }

  async create(dto: CreateUserDto): Promise<UserDto> {
    const user = await this.userRepository.save(dto);
    return this.toResponse(user);
  }

  async remove(id: number): Promise<void> {
    await this.userRepository.delete(id);
  }
}
