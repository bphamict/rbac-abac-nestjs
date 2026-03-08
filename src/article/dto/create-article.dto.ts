import { OmitType } from '@nestjs/mapped-types';
import { ArticleDto } from './article.dto';

export class CreateArticleDto extends OmitType(ArticleDto, [
  'id',
  'authorId',
  'createdAt',
  'updatedAt',
] as const) {}
