import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UserDto } from './dto/user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  findAll(): Promise<UserDto[]> {
    return this.userRepository.find();
  }

  findOne(id: string): Promise<UserDto | null> {
    return this.userRepository.findOne({ where: { id } });
  }

  findByUsername(username: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { username },
      relations: { roles: { permissions: true } },
    });
  }

  async create(dto: CreateUserDto): Promise<UserDto> {
    const saved = await this.userRepository.save(dto);
    return this.findOne(saved.id) as Promise<UserDto>;
  }

  async remove(id: string): Promise<void> {
    await this.userRepository.delete(id);
  }
}
