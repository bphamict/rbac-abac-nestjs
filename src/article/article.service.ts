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

  private toResponse(article: Article): ArticleDto {
    return {
      id: article.id,
      title: article.title,
      content: article.content,
      authorId: article.author.id,
      createdAt: article.createdAt,
      updatedAt: article.updatedAt,
    };
  }

  async findAll(): Promise<ArticleDto[]> {
    const articles = await this.articleRepository.find({
      relations: ['author'],
    });
    return articles.map((a) => this.toResponse(a));
  }

  async findOne(id: number): Promise<ArticleDto> {
    const article = await this.articleRepository.findOne({
      where: { id },
      relations: ['author'],
    });
    if (!article) {
      throw new NotFoundException(`Article #${id} not found`);
    }
    return this.toResponse(article);
  }

  async create(
    dto: CreateArticleDto,
    authorId: number,
  ): Promise<ArticleDto> {
    const article = this.articleRepository.create({
      ...dto,
      author: { id: authorId },
    });
    const saved = await this.articleRepository.save(article);
    const withRelation = await this.articleRepository.findOne({
      where: { id: saved.id },
      relations: ['author'],
    });
    return this.toResponse(withRelation!);
  }

  async remove(id: number): Promise<void> {
    const article = await this.articleRepository.findOne({ where: { id } });
    if (!article) {
      throw new NotFoundException(`Article #${id} not found`);
    }
    await this.articleRepository.delete(id);
  }
}
