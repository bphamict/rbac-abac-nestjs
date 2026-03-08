import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ClsService } from 'nestjs-cls';
import { AppClsStore } from '../cls.store';
import { Action } from '../permission/enums/action.enum';
import { Resource } from '../permission/enums/resource.enum';
import { Permissions } from '../permission/permissions.decorator';
import { ArticleService } from './article.service';
import { ArticleDto } from './dto/article.dto';
import { CreateArticleDto } from './dto/create-article.dto';

@Controller('articles')
export class ArticleController {
  constructor(
    private readonly articleService: ArticleService,
    private readonly cls: ClsService<AppClsStore>,
  ) {}

  @Permissions({ action: Action.Read, resource: Resource.Article })
  @Get()
  findAll(): Promise<ArticleDto[]> {
    return this.articleService.findAll();
  }

  @Permissions({ action: Action.Read, resource: Resource.Article })
  @Get(':id')
  findOne(@Param('id') id: string): Promise<ArticleDto> {
    return this.articleService.findOne(+id);
  }

  @Permissions({ action: Action.Create, resource: Resource.Article })
  @Post()
  create(@Body() dto: CreateArticleDto): Promise<ArticleDto> {
    const user = this.cls.get('user');
    return this.articleService.create(dto, user.sub);
  }

  @Permissions({ action: Action.Delete, resource: Resource.Article })
  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.articleService.remove(+id);
  }
}
