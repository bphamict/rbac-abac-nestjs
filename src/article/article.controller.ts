import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { ClsService } from 'nestjs-cls';
import { Auth } from '../auth/auth.decorator';
import { Action } from '../auth/permission/enums/action.enum';
import { Resource } from '../auth/permission/enums/resource.enum';
import { Permissions } from '../auth/permission/permissions.decorator';
import { CheckPolicies } from '../auth/policy/check-policies.decorator';
import { AppClsStore } from '../cls.store';
import { ArticleService } from './article.service';
import { ArticleDto } from './dto/article.dto';
import { CreateArticleDto } from './dto/create-article.dto';

@Auth()
@ApiTags('articles')
@Controller('articles')
export class ArticleController {
  constructor(
    private readonly articleService: ArticleService,
    private readonly cls: ClsService<AppClsStore>,
  ) {}

  @Permissions({ action: Action.Read, resource: Resource.Article })
  @Get()
  @ApiResponse({ status: 200, type: ArticleDto, isArray: true })
  @ApiResponse({ status: 403, description: 'Forbidden by policy' })
  findAll(): Promise<ArticleDto[]> {
    return this.articleService.findAll();
  }

  // @Permissions({ action: Action.Read, resource: Resource.Article })
  @CheckPolicies('read-article')
  @Get(':id')
  @ApiResponse({ status: 200, type: ArticleDto })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiResponse({ status: 404, description: 'Article not found' })
  findOne(@Param('id') id: string): Promise<ArticleDto> {
    return this.articleService.findOne(+id);
  }

  @Post()
  @ApiResponse({ status: 201, type: ArticleDto })
  create(@Body() dto: CreateArticleDto): Promise<ArticleDto> {
    const user = this.cls.get('user');
    return this.articleService.create(dto, user.sub);
  }

  @Permissions({ action: Action.Delete, resource: Resource.Article })
  @Delete(':id')
  @ApiResponse({ status: 200, description: 'Article deleted' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiResponse({ status: 404, description: 'Article not found' })
  remove(@Param('id') id: string): Promise<void> {
    return this.articleService.remove(+id);
  }
}
