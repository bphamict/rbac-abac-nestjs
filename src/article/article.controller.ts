import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Request,
} from '@nestjs/common';
import { ArticleService } from './article.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { ArticleDto } from './dto/article.dto';
import { CheckPolicies } from '../policy/check-policies.decorator';
import { Action } from '../policy/action.enum';
import { Resource } from '../policy/resource.enum';

@Controller('articles')
export class ArticleController {
  constructor(private readonly articleService: ArticleService) {}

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
  create(
    @Body() dto: CreateArticleDto,
    @Request() req,
  ): Promise<ArticleDto> {
    return this.articleService.create(dto, req.user.sub);
  }

  @CheckPolicies({ action: Action.Delete, resource: Resource.Article })
  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.articleService.remove(+id);
  }
}
