import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Article } from './article.entity';
import { CreateArticleDto } from './dto/create-article.dto';
import { ArticleDto } from './dto/article.dto';

@Injectable()
export class ArticleService {
  constructor(
    @InjectRepository(Article)
    private readonly articleRepository: Repository<Article>,
  ) {}

  findAll(): Promise<ArticleDto[]> {
    return this.articleRepository.find();
  }

  async findOne(id: number): Promise<ArticleDto> {
    const article = await this.articleRepository.findOne({ where: { id } });
    if (!article) {
      throw new NotFoundException(`Article #${id} not found`);
    }
    return article;
  }

  async create(dto: CreateArticleDto, authorId: number): Promise<ArticleDto> {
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
