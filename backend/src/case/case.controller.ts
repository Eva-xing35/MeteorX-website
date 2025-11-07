import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards, Query, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery, ApiParam } from '@nestjs/swagger';
import { CaseService } from './case.service';
import { CaseQueryDto } from './dto/case-query.dto';
import { JwtAuthGuard } from '../admin/jwt-auth.guard';

@ApiTags('案例管理')
@Controller('case')
export class CaseController {
  constructor(private readonly caseService: CaseService) {}

  @Get()
  @ApiOperation({ summary: '查询案例列表（支持筛选和分页）' })
  @ApiQuery({ name: 'category', required: false, description: '项目类型：miniprogram/app/website/system' })
  @ApiQuery({ name: 'industry', required: false, description: '行业分类' })
  @ApiQuery({ name: 'keyword', required: false, description: '关键词搜索' })
  @ApiQuery({ name: 'isFeatured', required: false, description: '是否精选' })
  @ApiQuery({ name: 'page', required: false, description: '页码，默认1' })
  @ApiQuery({ name: 'pageSize', required: false, description: '每页数量，默认10' })
  async getCases(@Query() queryDto: CaseQueryDto) {
    return this.caseService.getCases(queryDto);
  }

  @Get('categories/list')
  @ApiOperation({ summary: '获取案例分类列表' })
  async getCategories() {
    return this.caseService.getCategories();
  }

  @Get(':id')
  @ApiOperation({ summary: '获取案例详情' })
  @ApiParam({ name: 'id', description: '案例ID' })
  async getCaseById(@Param('id', ParseUUIDPipe) id: string) {
    return this.caseService.getCaseById(id);
  }

  @Post()
  @ApiOperation({ summary: '创建案例（需要管理员权限）' })
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  async create(@Body() data: any) {
    return this.caseService.create(data);
  }

  @Put(':id')
  @ApiOperation({ summary: '更新案例（需要管理员权限）' })
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  async update(@Param('id', ParseUUIDPipe) id: string, @Body() data: any) {
    return this.caseService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: '删除案例（需要管理员权限）' })
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  async delete(@Param('id', ParseUUIDPipe) id: string) {
    return this.caseService.delete(id);
  }
}
