import { IsOptional, IsString, IsBoolean, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class CaseQueryDto {
  @ApiPropertyOptional({ description: '项目类型', example: 'miniprogram' })
  @IsOptional()
  @IsString()
  category?: string;

  @ApiPropertyOptional({ description: '行业分类', example: '电商' })
  @IsOptional()
  @IsString()
  industry?: string;

  @ApiPropertyOptional({ description: '关键词搜索', example: '电商' })
  @IsOptional()
  @IsString()
  keyword?: string;

  @ApiPropertyOptional({ description: '是否精选', example: true })
  @IsOptional()
  @IsBoolean()
  @Type(() => Boolean)
  isFeatured?: boolean;

  @ApiPropertyOptional({ description: '页码', example: 1, default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ description: '每页数量', example: 10, default: 10 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  pageSize?: number = 10;
}

