import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ClsService } from 'nestjs-cls';
import { Repository } from 'typeorm';
import { AppClsStore } from '../cls.store';
import { ArticleDto } from './dto/article.dto';
import { CreateArticleDto } from './dto/create-article.dto';
import { Article } from './entities/article.entity';

@Injectable()
export class ArticleService {
  constructor(
    @InjectRepository(Article)
    private readonly articleRepository: Repository<Article>,
    private readonly cls: ClsService<AppClsStore>,
  ) {}

  findAll(): Promise<ArticleDto[]> {
    return this.articleRepository.find();
  }

  async findOne(id: number): Promise<ArticleDto> {
    const article = await this.articleRepository.findOne({ where: { id } });

    if (!article) {
      throw new NotFoundException(`Article #${id} not found`);
    }

    const ability = this.cls.get('ability');

    if (!ability.can('read', article)) {
      throw new ForbiddenException(
        'You are not allowed to access this article',
      );
    }

    return article;
  }

  async create(dto: CreateArticleDto, authorId: string): Promise<ArticleDto> {
    const article = this.articleRepository.create({ ...dto, authorId });
    const saved = await this.articleRepository.save(article);
    return this.findOne(saved.id as number);
  }

  async remove(id: number): Promise<void> {
    const article = await this.articleRepository.findOne({ where: { id } });
    if (!article) {
      throw new NotFoundException(`Article #${id} not found`);
    }
    await this.articleRepository.delete(id);
  }
}
