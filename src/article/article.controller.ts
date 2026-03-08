import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ClsService } from 'nestjs-cls';
import { AppClsStore } from '../cls.store';
import { CheckPolicies } from '../policy/check-policies.decorator';
import { Action } from '../policy/enums/action.enum';
import { Resource } from '../policy/enums/resource.enum';
import { ArticleService } from './article.service';
import { ArticleDto } from './dto/article.dto';
import { CreateArticleDto } from './dto/create-article.dto';

@Controller('articles')
export class ArticleController {
  constructor(
    private readonly articleService: ArticleService,
    private readonly cls: ClsService<AppClsStore>,
  ) {}

  @CheckPolicies({ action: Action.Read, resource: Resource.Article })
  @Get()
  findAll(): Promise<ArticleDto[]> {
    return this.articleService.findAll();
  }

  @CheckPolicies({ action: Action.Read, resource: Resource.Article })
  @Get(':id')
  findOne(@Param('id') id: string): Promise<ArticleDto> {
    return this.articleService.findOne(+id);
  }

  @CheckPolicies({ action: Action.Create, resource: Resource.Article })
  @Post()
  create(@Body() dto: CreateArticleDto): Promise<ArticleDto> {
    const user = this.cls.get('user');
    return this.articleService.create(dto, user.sub);
  }

  @CheckPolicies({ action: Action.Delete, resource: Resource.Article })
  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.articleService.remove(+id);
  }
}
